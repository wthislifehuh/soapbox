/**
 * The reel's draw order: a seeded shuffle bag.
 *
 * Plan: §5 (Spin)
 *
 * A bag deals every card in the pool once, in a shuffled order, before any
 * card repeats. When it runs out it reshuffles for a new round, and makes sure
 * the first card of the new round is not the card you just saw. Uniform random
 * picks feel broken on a pool of forty: the same prompt turns up twice in five
 * spins, which is fine statistically and bad for practice.
 *
 * The bag is plain JSON and every function is pure, so the UI can keep it in
 * state, persist it, and `peek` the next row of the reel without drawing it.
 */

import { randInt, rng } from "@/lib/typewright/rng";

export interface Bag {
  /** The pool in its canonical order. Order positions index into this. */
  readonly ids: readonly string[];
  /** A permutation of `0..ids.length-1` for the current round. */
  readonly order: readonly number[];
  /** How many of this round's cards have been drawn. */
  readonly cursor: number;
  readonly round: number;
  readonly seed: number;
}

/** A distinct, stable seed per round, so round N always shuffles the same way. */
function roundSeed(seed: number, round: number): number {
  return (seed ^ Math.imul(round + 1, 0x9e3779b1)) >>> 0;
}

function shuffledOrder(
  length: number,
  seed: number,
  round: number,
  avoidFirst: number | null,
): number[] {
  const order = Array.from({ length }, (_, i) => i);
  const rand = rng(roundSeed(seed, round));
  for (let i = length - 1; i > 0; i--) {
    const j = randInt(rand, i + 1);
    [order[i], order[j]] = [order[j], order[i]];
  }
  // Never open a round with the card that closed the last one. Swapping with
  // the second slot keeps the round a permutation.
  if (avoidFirst !== null && length > 1 && order[0] === avoidFirst) {
    [order[0], order[1]] = [order[1], order[0]];
  }
  return order;
}

export function createBag(ids: readonly string[], seed: number): Bag {
  return {
    ids: [...ids],
    order: shuffledOrder(ids.length, seed >>> 0, 0, null),
    cursor: 0,
    round: 0,
    seed: seed >>> 0,
  };
}

export function isEmpty(bag: Bag): boolean {
  return bag.ids.length === 0;
}

function nextRound(bag: Bag): Bag {
  const last = bag.order.length > 0 ? bag.order[bag.order.length - 1] : null;
  const round = bag.round + 1;
  return {
    ...bag,
    order: shuffledOrder(bag.ids.length, bag.seed, round, last),
    cursor: 0,
    round,
  };
}

/** Take the next card. Throws on an empty pool rather than inventing one. */
export function draw(bag: Bag): { id: string; bag: Bag } {
  if (isEmpty(bag)) throw new Error("draw from an empty bag");
  const current = bag.cursor >= bag.order.length ? nextRound(bag) : bag;
  const id = current.ids[current.order[current.cursor]];
  return { id, bag: { ...current, cursor: current.cursor + 1 } };
}

/** The next `count` cards, in the order `draw` would return them. Does not draw. */
export function peek(bag: Bag, count: number): string[] {
  const out: string[] = [];
  if (isEmpty(bag)) return out;
  let current = bag;
  for (let i = 0; i < count; i++) {
    const next = draw(current);
    out.push(next.id);
    current = next.bag;
  }
  return out;
}

/**
 * Accept a stored bag only if it still describes this pool. New content ships
 * between visits, and a bag built for the old pool would index the wrong
 * cards, so any mismatch or malformed field starts a fresh bag instead.
 */
export function restoreBag(
  stored: unknown,
  ids: readonly string[],
  seed: number,
): Bag {
  const fresh = () => createBag(ids, seed);
  if (typeof stored !== "object" || stored === null) return fresh();
  const bag = stored as Partial<Bag>;
  if (!Array.isArray(bag.ids) || !Array.isArray(bag.order)) return fresh();
  if (bag.ids.length !== ids.length || bag.ids.some((id, i) => id !== ids[i]))
    return fresh();
  const n = ids.length;
  const seen = new Set(bag.order);
  const isPermutation =
    bag.order.length === n &&
    seen.size === n &&
    bag.order.every((i) => Number.isInteger(i) && i >= 0 && i < n);
  const numbersOk = [bag.cursor, bag.round, bag.seed].every(
    (v) => Number.isInteger(v) && (v as number) >= 0,
  );
  if (!isPermutation || !numbersOk || (bag.cursor as number) > n)
    return fresh();
  return {
    ids: [...ids],
    order: [...bag.order],
    cursor: bag.cursor as number,
    round: bag.round as number,
    seed: (bag.seed as number) >>> 0,
  };
}
