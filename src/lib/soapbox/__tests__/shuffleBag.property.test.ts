import fc from "fast-check";
import { describe, expect, it } from "vitest";
import {
  type Bag,
  createBag,
  draw,
  isEmpty,
  peek,
  restoreBag,
} from "../shuffleBag";

const ids = (n: number) => Array.from({ length: n }, (_, i) => `card.${i}`);
const pool = fc.integer({ min: 1, max: 60 }).map(ids);
const seed = fc.nat();

function drawN(bag: Bag, n: number): { out: string[]; bag: Bag } {
  const out: string[] = [];
  let current = bag;
  for (let i = 0; i < n; i++) {
    const next = draw(current);
    out.push(next.id);
    current = next.bag;
  }
  return { out, bag: current };
}

describe("shuffle bag", () => {
  it("deals every card exactly once per round", () => {
    fc.assert(
      fc.property(
        pool,
        seed,
        fc.integer({ min: 1, max: 4 }),
        (pool, seed, rounds) => {
          const { out } = drawN(createBag(pool, seed), pool.length * rounds);
          for (let r = 0; r < rounds; r++) {
            const round = out.slice(r * pool.length, (r + 1) * pool.length);
            expect([...round].sort()).toEqual([...pool].sort());
          }
        },
      ),
      { numRuns: 150 },
    );
  });

  it("never repeats a card across a round boundary", () => {
    fc.assert(
      fc.property(
        fc.integer({ min: 2, max: 40 }).map(ids),
        seed,
        (pool, seed) => {
          const { out } = drawN(createBag(pool, seed), pool.length * 5);
          for (let i = 1; i < out.length; i++)
            expect(out[i]).not.toBe(out[i - 1]);
        },
      ),
      { numRuns: 150 },
    );
  });

  it("is reproducible from the seed", () => {
    fc.assert(
      fc.property(pool, seed, (pool, seed) => {
        const a = drawN(createBag(pool, seed), pool.length * 2).out;
        const b = drawN(createBag(pool, seed), pool.length * 2).out;
        expect(a).toEqual(b);
      }),
      { numRuns: 100 },
    );
  });

  it("peeks exactly what the next draws will return, without drawing", () => {
    fc.assert(
      fc.property(
        pool,
        seed,
        fc.nat({ max: 90 }),
        fc.integer({ min: 1, max: 5 }),
        (pool, seed, skip, k) => {
          const { bag } = drawN(createBag(pool, seed), skip);
          const seen = peek(bag, k);
          expect(seen).toEqual(drawN(bag, k).out);
          expect(peek(bag, k)).toEqual(seen);
        },
      ),
      { numRuns: 150 },
    );
  });

  it("survives a JSON round trip mid-round", () => {
    fc.assert(
      fc.property(pool, seed, fc.nat({ max: 90 }), (pool, seed, skip) => {
        const { bag } = drawN(createBag(pool, seed), skip);
        const restored = restoreBag(JSON.parse(JSON.stringify(bag)), pool, 999);
        expect(drawN(restored, pool.length).out).toEqual(
          drawN(bag, pool.length).out,
        );
      }),
      { numRuns: 100 },
    );
  });

  it("gets different orders from different seeds (almost always)", () => {
    const pool = ids(30);
    const orders = new Set(
      Array.from({ length: 20 }, (_, s) =>
        drawN(createBag(pool, s), 30).out.join(","),
      ),
    );
    expect(orders.size).toBeGreaterThan(15);
  });
});

describe("restoreBag", () => {
  const good = createBag(ids(5), 7);

  it("starts fresh when the pool has changed", () => {
    const restored = restoreBag(good, ids(6), 7);
    expect(restored.ids).toEqual(ids(6));
    expect(restored.cursor).toBe(0);
  });

  it("starts fresh on malformed input", () => {
    const fresh = createBag(ids(5), 42);
    for (const bad of [
      null,
      "nope",
      42,
      { ...good, order: [0, 1, 2, 3] },
      { ...good, order: [0, 1, 2, 3, 3] },
      { ...good, order: [0, 1, 2, 3, 9] },
      { ...good, cursor: 6 },
      { ...good, cursor: -1 },
      { ...good, round: 1.5 },
      { ...good, ids: "card.0" },
    ]) {
      expect(restoreBag(bad, ids(5), 42)).toEqual(fresh);
    }
  });

  it("keeps a valid stored bag", () => {
    const { bag } = drawN(good, 3);
    expect(restoreBag(bag, ids(5), 1)).toEqual(bag);
  });
});

describe("empty pool", () => {
  it("is empty, peeks nothing and refuses to draw", () => {
    const bag = createBag([], 1);
    expect(isEmpty(bag)).toBe(true);
    expect(peek(bag, 3)).toEqual([]);
    expect(() => draw(bag)).toThrow();
  });
});
