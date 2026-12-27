/**
 * Seeded PRNG. Mulberry32 — small, fast, and good enough for text selection.
 *
 * This is a compatibility contract, not an implementation detail: a result
 * stores (pack, seed, modifiers) instead of its text, so changing this function
 * silently rewrites the history of every stored result and breaks ghost racing.
 * If it ever must change, version it and keep the old one.
 */
export function rng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Integer in [0, n). */
export function randInt(rand: () => number, n: number): number {
  return Math.floor(rand() * n);
}

/** Uniform pick. Throws on an empty pool rather than returning undefined. */
export function pick<T>(rand: () => number, pool: readonly T[]): T {
  if (pool.length === 0) throw new Error("pick from empty pool");
  return pool[randInt(rand, pool.length)];
}

/** A fresh seed for a new test. Not cryptographic; it only needs to differ. */
export function freshSeed(): number {
  return (Math.random() * 0xffffffff) >>> 0;
}
