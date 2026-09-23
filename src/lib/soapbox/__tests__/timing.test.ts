import fc from "fast-check";
import { describe, expect, it } from "vitest";
import {
  INTERRUPT_MIN_GAP_MS,
  INTERRUPT_WINDOW,
  type RepAction,
  type RepPlan,
  type RepState,
  elapsedMs,
  finishFor,
  initialRep,
  lightFor,
  remainingMs,
  repReducer,
  scheduleInterruptions,
  spokeMs,
} from "../timing";

const PLAN: RepPlan = {
  thinkMs: 15_000,
  speakMs: 60_000,
  speakCapMs: null,
  curveballs: 1,
  curveballMs: 20_000,
};

function run(plan: RepPlan, actions: RepAction[]): RepState {
  return actions.reduce(repReducer, initialRep(plan));
}

describe("rep clock — the happy path", () => {
  it("thinks, then speaks from the exact boundary", () => {
    const s = run(PLAN, [
      { type: "start", now: 1_000 },
      { type: "tick", now: 16_500 },
    ]);
    expect(s.phase).toBe("speak");
    expect(s.phaseStartedAt).toBe(16_000);
    expect(elapsedMs(s, 20_000)).toBe(4_000);
  });

  it("lets the speaker run into overtime when there is no cap", () => {
    const s = run(PLAN, [
      { type: "start", now: 0 },
      { type: "tick", now: 100_000 },
    ]);
    expect(s.phase).toBe("speak");
    expect(remainingMs(s, 100_000)).toBe(60_000 - 85_000);
  });

  it("walks every missed boundary after a backgrounded tab, dating each phase correctly", () => {
    const plan = { ...PLAN, speakCapMs: 90_000 };
    const s = run(plan, [
      { type: "start", now: 0 },
      { type: "tick", now: 500_000 },
    ]);
    expect(s.phase).toBe("review");
    expect(s.endedBy).toBe("complete");
    expect(s.log).toEqual([
      { phase: "think", index: 0, elapsedMs: 15_000, skipped: false },
      { phase: "speak", index: 0, elapsedMs: 90_000, skipped: false },
      { phase: "curveball", index: 0, elapsedMs: 20_000, skipped: false },
    ]);
  });

  it("goes straight to speaking with no think time", () => {
    const s = run({ ...PLAN, thinkMs: 0 }, [{ type: "start", now: 5 }]);
    expect(s.phase).toBe("speak");
    expect(s.phaseStartedAt).toBe(5);
  });

  it("goes from speaking to review when there are no curveballs", () => {
    const s = run({ ...PLAN, curveballs: 0 }, [
      { type: "start", now: 0 },
      { type: "next", now: 5_000 },
      { type: "next", now: 50_000 },
    ]);
    expect(s.phase).toBe("review");
    expect(spokeMs(s)).toBe(45_000);
  });

  it("runs several curveballs in order", () => {
    const s = run({ ...PLAN, curveballs: 3 }, [
      { type: "start", now: 0 },
      { type: "next", now: 1_000 },
      { type: "next", now: 61_000 },
      { type: "tick", now: 81_000 },
    ]);
    expect(s.phase).toBe("curveball");
    expect(s.curveballIndex).toBe(1);
    const done = repReducer(s, { type: "tick", now: 121_000 });
    expect(done.phase).toBe("review");
    expect(
      done.log.filter((r) => r.phase === "curveball").map((r) => r.index),
    ).toEqual([0, 1, 2]);
  });
});

describe("rep clock — skipping, pausing, stopping", () => {
  it("marks a phase ended early as skipped", () => {
    const s = run(PLAN, [
      { type: "start", now: 0 },
      { type: "next", now: 4_000 },
    ]);
    expect(s.phase).toBe("speak");
    expect(s.log[0]).toEqual({
      phase: "think",
      index: 0,
      elapsedMs: 4_000,
      skipped: true,
    });
  });

  it("excludes paused time from the clock", () => {
    const paused = run(PLAN, [
      { type: "start", now: 0 },
      { type: "pause", now: 5_000 },
      { type: "tick", now: 60_000 },
    ]);
    expect(paused.phase).toBe("think");
    expect(elapsedMs(paused, 60_000)).toBe(5_000);

    const resumed = repReducer(paused, { type: "resume", now: 60_000 });
    expect(repReducer(resumed, { type: "tick", now: 69_999 }).phase).toBe(
      "think",
    );
    expect(repReducer(resumed, { type: "tick", now: 70_000 }).phase).toBe(
      "speak",
    );
  });

  it("settles missed boundaries before pausing, so the pause lands in the right phase", () => {
    const s = run(PLAN, [
      { type: "start", now: 0 },
      { type: "pause", now: 20_000 },
    ]);
    expect(s.phase).toBe("speak");
    expect(elapsedMs(s, 99_000)).toBe(5_000);
  });

  it("ignores next while paused", () => {
    const s = run(PLAN, [
      { type: "start", now: 0 },
      { type: "pause", now: 1_000 },
      { type: "next", now: 2_000 },
    ]);
    expect(s.phase).toBe("think");
  });

  it("stops into review, closing the phase at the pause if paused", () => {
    const s = run(PLAN, [
      { type: "start", now: 0 },
      { type: "next", now: 1_000 },
      { type: "pause", now: 31_000 },
      { type: "stop", now: 90_000 },
    ]);
    expect(s.phase).toBe("review");
    expect(s.endedBy).toBe("stopped");
    expect(s.log.at(-1)).toEqual({
      phase: "speak",
      index: 0,
      elapsedMs: 30_000,
      skipped: true,
    });
  });

  it("does nothing on start when running, or stop when idle", () => {
    const running = run(PLAN, [{ type: "start", now: 0 }]);
    expect(repReducer(running, { type: "start", now: 10 })).toBe(running);
    const idle = initialRep(PLAN);
    expect(repReducer(idle, { type: "stop", now: 10 })).toBe(idle);
  });

  it("resets to idle, optionally with a new plan", () => {
    const s = run(PLAN, [
      { type: "start", now: 0 },
      { type: "reset", plan: { ...PLAN, speakMs: 30_000 } },
    ]);
    expect(s.phase).toBe("idle");
    expect(s.log).toEqual([]);
    expect(s.plan.speakMs).toBe(30_000);
  });

  it("never reports negative elapsed time, whatever the action order", () => {
    const action = fc.oneof(
      fc.record({
        type: fc.constantFrom(
          "start",
          "tick",
          "next",
          "pause",
          "resume",
          "stop",
        ),
        now: fc.nat(400_000),
      }),
    ) as fc.Arbitrary<RepAction>;
    fc.assert(
      fc.property(fc.array(action, { maxLength: 30 }), (actions) => {
        const sorted = [...actions].sort((a, b) =>
          "now" in a && "now" in b ? a.now - b.now : 0,
        );
        const s = run(PLAN, sorted);
        const last = sorted.length ? (sorted.at(-1) as { now: number }).now : 0;
        expect(elapsedMs(s, last)).toBeGreaterThanOrEqual(0);
        for (const record of s.log)
          expect(record.elapsedMs).toBeGreaterThanOrEqual(0);
        expect(s.log.length).toBeLessThanOrEqual(2 + PLAN.curveballs);
      }),
      { numRuns: 300 },
    );
  });
});

describe("timing lights and finish", () => {
  it("steps green, amber, red at half, four fifths, and the target", () => {
    expect(lightFor(29_999, 60_000)).toBe("none");
    expect(lightFor(30_000, 60_000)).toBe("green");
    expect(lightFor(48_000, 60_000)).toBe("amber");
    expect(lightFor(60_000, 60_000)).toBe("red");
    expect(lightFor(90_000, 60_000)).toBe("red");
    expect(lightFor(10, 0)).toBe("none");
  });

  it("calls a talk short, on time, or over", () => {
    expect(finishFor(44_000, 60_000)).toBe("short");
    expect(finishFor(45_000, 60_000)).toBe("on-time");
    expect(finishFor(66_000, 60_000)).toBe("on-time");
    expect(finishFor(66_001, 60_000)).toBe("over");
  });
});

describe("Hot Seat interruptions", () => {
  it("lands two interruptions inside a one-minute talk's window", () => {
    const times = scheduleInterruptions(7, 60_000, 2);
    expect(times).toHaveLength(2);
    for (const t of times) {
      expect(t).toBeGreaterThanOrEqual(20_000);
      expect(t).toBeLessThanOrEqual(45_000);
    }
  });

  it("is sorted, spaced, bounded and reproducible", () => {
    fc.assert(
      fc.property(
        fc.nat(),
        fc.integer({ min: 0, max: 600_000 }),
        fc.integer({ min: 0, max: 8 }),
        (seed, speak, count) => {
          const times = scheduleInterruptions(seed, speak, count);
          expect(times).toEqual(scheduleInterruptions(seed, speak, count));
          expect(times.length).toBeLessThanOrEqual(count);
          for (let i = 0; i < times.length; i++) {
            expect(times[i]).toBeGreaterThanOrEqual(
              Math.round(speak * INTERRUPT_WINDOW.from),
            );
            expect(times[i]).toBeLessThanOrEqual(
              Math.round(speak * INTERRUPT_WINDOW.to),
            );
            if (i > 0)
              expect(times[i] - times[i - 1]).toBeGreaterThanOrEqual(
                INTERRUPT_MIN_GAP_MS,
              );
          }
        },
      ),
      { numRuns: 300 },
    );
  });

  it("returns as many as fit instead of crowding them", () => {
    // A 30s talk has a 12.5s window: room for two interruptions 8s apart, not five.
    expect(scheduleInterruptions(1, 30_000, 5)).toHaveLength(2);
    expect(scheduleInterruptions(1, 60_000, 0)).toEqual([]);
  });
});
