import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { createOnsetDetector } from "../audio/onset";

/** Feed a detector samples every 50 ms; return when it fired, or null. */
function run(levels: (t: number) => number, until = 5_000): number | null {
  const detect = createOnsetDetector();
  for (let t = 0; t <= until; t += 50) if (detect(t, levels(t))) return t;
  return null;
}

describe("voice onset", () => {
  it("fires once speech has lasted long enough, not at its first sample", () => {
    const at = run((t) => (t >= 2_000 ? 0.2 : 0.004));
    expect(at).not.toBeNull();
    expect(at).toBeGreaterThanOrEqual(2_300);
    expect(at).toBeLessThan(2_500);
  });

  it("ignores a cough, a click and a quiet room", () => {
    expect(run((t) => (t >= 2_000 && t < 2_150 ? 0.4 : 0.004))).toBeNull();
    expect(run(() => 0.005)).toBeNull();
  });

  it("adapts to a noisy room instead of calling the noise speech", () => {
    // Steady 0.05 hum: speech has to be clearly louder than it.
    expect(run(() => 0.05)).toBeNull();
    expect(run((t) => (t >= 1_500 ? 0.3 : 0.05))).not.toBeNull();
  });

  it("fires at most once, whatever follows", () => {
    fc.assert(
      fc.property(
        fc.array(fc.float({ min: 0, max: 1, noNaN: true }), { maxLength: 200 }),
        (rms) => {
          const detect = createOnsetDetector();
          const fired = rms.filter((v, i) => detect(i * 50, v)).length;
          expect(fired).toBeLessThanOrEqual(1);
        },
      ),
    );
  });
});
