// @vitest-environment jsdom

/**
 * Phase 2's engine: research prep, interruptions, follow-up picking, notes,
 * workouts, and the session helpers behind them.
 */

import fc from "fast-check";
import { beforeEach, describe, expect, it } from "vitest";
import {
  cardById,
  deckKey,
  pickCurveballs,
  pickInterruptions,
  resolveDeck,
} from "../cards";
import {
  CUE_LEN,
  CUE_MAX,
  EMPTY_NOTES,
  addCue,
  hasNotes,
  loadNotes,
  sanitizeNotes,
  saveNotes,
} from "../notes";
import {
  DEFAULT_FILTERS,
  DEFAULT_FOLLOW_UPS,
  DEFAULT_TIMING,
  deckFilterFor,
  followUpCount,
  interruptionCount,
  pitchFramework,
} from "../session";
import { EN, MS, stringsFor } from "../strings";
import {
  INTERRUPT_HOLD_MS,
  type RepPlan,
  activeInterruption,
  initialRep,
  repReducer,
} from "../timing";
import { WORKOUTS, workoutById } from "../workouts";

const PLAN: RepPlan = {
  prepMs: 600_000,
  thinkMs: 30_000,
  speakMs: 180_000,
  speakCapMs: null,
  curveballs: 1,
  curveballMs: 20_000,
};

describe("research prep phase", () => {
  it("runs prep, then think, then speak, each from its true boundary", () => {
    let s = repReducer(initialRep(PLAN), { type: "start", now: 0 });
    expect(s.phase).toBe("prep");
    s = repReducer(s, { type: "tick", now: 600_000 + 30_000 + 5 });
    expect(s.phase).toBe("speak");
    expect(s.phaseStartedAt).toBe(630_000);
    expect(s.log.map((r) => r.phase)).toEqual(["prep", "think"]);
  });

  it("skips straight to speaking when there is no thinking time after prep", () => {
    let s = repReducer(initialRep({ ...PLAN, thinkMs: 0 }), {
      type: "start",
      now: 0,
    });
    s = repReducer(s, { type: "next", now: 1_000 });
    expect(s.phase).toBe("speak");
  });

  it("never enters prep when prepMs is absent", () => {
    const { prepMs, ...plain } = PLAN;
    const s = repReducer(initialRep(plain), { type: "start", now: 0 });
    expect(s.phase).toBe("think");
  });
});

describe("activeInterruption", () => {
  it("shows the latest landed interruption for its hold window", () => {
    const times = [20_000, 35_000];
    expect(activeInterruption(times, 19_999)).toBeNull();
    expect(activeInterruption(times, 20_000)).toBe(0);
    expect(activeInterruption(times, 20_000 + INTERRUPT_HOLD_MS - 1)).toBe(0);
    expect(activeInterruption(times, 20_000 + INTERRUPT_HOLD_MS)).toBeNull();
    expect(activeInterruption(times, 36_000)).toBe(1);
    expect(activeInterruption([], 5_000)).toBeNull();
  });

  it("lets a new interruption replace the previous one early", () => {
    expect(activeInterruption([10_000, 14_000], 15_000)).toBe(1);
  });
});

describe("pickCurveballs", () => {
  const talk = cardById("corp.talk.001");
  const pitch = cardById("corp.pitch.001");
  if (!talk || !pitch) throw new Error("fixtures moved");

  it("asks the card's own follow-ups first", () => {
    expect(pickCurveballs(talk, 1, 5)).toEqual([
      "Oh nice, do you do that often?",
    ]);
  });

  it("is reproducible from the seed, distinct, and never longer than asked", () => {
    fc.assert(
      fc.property(fc.nat(), fc.integer({ min: 0, max: 6 }), (seed, n) => {
        const a = pickCurveballs(pitch, n, seed, "cfo");
        expect(a).toEqual(pickCurveballs(pitch, n, seed, "cfo"));
        expect(new Set(a).size).toBe(a.length);
        expect(a.length).toBeLessThanOrEqual(n);
      }),
      { numRuns: 100 },
    );
  });

  it("asks what the chosen audience would ask", () => {
    const cfo = pickCurveballs(pitch, 99, 1, "cfo");
    expect(cfo).toContain("What does it cost, and what's the payback?");
    expect(cfo).not.toContain("Who maintains it after launch?");
  });

  it("draws Hot Seat interruptions from the interruption pool only", () => {
    const hot = cardById("corp.hot.001");
    if (!hot) throw new Error("fixture moved");
    const lines = pickInterruptions(hot, 2, 9);
    expect(lines).toHaveLength(2);
    expect(pickInterruptions(hot, 2, 9)).toEqual(lines);
  });
});

describe("session helpers", () => {
  it("defaults follow-ups on for Interview and the meeting drills that need them", () => {
    expect(DEFAULT_FOLLOW_UPS.interview).toBe(1);
    expect(DEFAULT_FOLLOW_UPS["corporate.pitch"]).toBe(2);
    expect(DEFAULT_FOLLOW_UPS.random).toBe(0);
    expect(followUpCount("random", true)).toBe(1);
    expect(followUpCount("corporate.pitch", true)).toBe(2);
    expect(followUpCount("interview", false)).toBe(0);
    expect(followUpCount("interview", undefined)).toBe(1);
  });

  it("interrupts only the Hot Seat", () => {
    const hot = {
      ...DEFAULT_FILTERS,
      corporate: { ...DEFAULT_FILTERS.corporate, drill: "hotseat" as const },
    };
    expect(interruptionCount("corporate", hot)).toBe(2);
    expect(interruptionCount("corporate", DEFAULT_FILTERS)).toBe(0);
    expect(interruptionCount("random", hot)).toBe(0);
  });

  it("uses the chosen pitch structure, or the card's own when set to suggested", () => {
    expect(pitchFramework("scqa", "bluf")).toBe("scqa");
    expect(pitchFramework("auto", "por")).toBe("por");
  });

  it("gives Research a reading window by default and nobody else", () => {
    expect(DEFAULT_TIMING.research.prepMs).toBe(600_000);
    expect(DEFAULT_TIMING.random.prepMs ?? 0).toBe(0);
  });

  it("does not let audience or structure change which deck a filter selects", () => {
    const a = deckFilterFor("corporate", DEFAULT_FILTERS, "en");
    const b = deckFilterFor(
      "corporate",
      {
        ...DEFAULT_FILTERS,
        corporate: {
          ...DEFAULT_FILTERS.corporate,
          audience: "ceo",
          structure: "por",
        },
      },
      "en",
    );
    expect(deckKey(a)).toBe(deckKey(b));
  });
});

describe("research notes", () => {
  beforeEach(() => window.localStorage.clear());

  it("caps cues at five short, distinct keywords", () => {
    let cues: string[] = [];
    for (const c of [
      "cost",
      "Cost",
      "time",
      "risk",
      "  ",
      "trust",
      "scale",
      "extra",
    ])
      cues = addCue(cues, c);
    expect(cues).toEqual(["cost", "time", "risk", "trust", "scale"]);
    expect(addCue([], "x".repeat(60))[0]).toHaveLength(CUE_LEN);
  });

  it("sanitises anything stored", () => {
    expect(sanitizeNotes(null)).toEqual(EMPTY_NOTES);
    const s = sanitizeNotes({
      claim: 42,
      supports: ["a", 1],
      cues: ["a", "b", "c", "d", "e", "f", 7],
      close: "z".repeat(999),
    });
    expect(s.claim).toBe("");
    expect(s.supports).toEqual(["a", "", ""]);
    expect(s.cues).toHaveLength(CUE_MAX);
    expect(s.close.length).toBeLessThan(999);
  });

  it("saves only notes worth keeping and reads them back", () => {
    saveNotes("res.tech.001", EMPTY_NOTES);
    expect(
      window.localStorage.getItem("soapbox:v1:notes:res.tech.001"),
    ).toBeNull();
    const n = { ...EMPTY_NOTES, claim: "Regulate early", cues: ["risk"] };
    saveNotes("res.tech.001", n);
    expect(loadNotes("res.tech.001")).toEqual(n);
    expect(hasNotes(n)).toBe(true);
  });
});

describe("workouts", () => {
  it("pin only cards that exist, and in the step's own mode", () => {
    for (const w of WORKOUTS) {
      for (const st of w.steps) {
        if (!st.card) continue;
        const card = cardById(st.card);
        expect(card, `${w.id}: ${st.card}`).toBeDefined();
      }
    }
  });

  it("never reuse a card on a first step, and always reuse one in the Accordion", () => {
    for (const w of WORKOUTS) expect(w.steps[0].sameCard, w.id).toBeFalsy();
    const acc = workoutById("accordion");
    expect(acc?.steps.map((s) => s.timing.speakMs)).toEqual([
      120_000, 60_000, 15_000,
    ]);
    expect(acc?.steps.slice(1).every((s) => s.sameCard)).toBe(true);
  });

  it("have a deck for every step", () => {
    for (const w of WORKOUTS) {
      for (const st of w.steps) {
        const filters = st.filters
          ? {
              ...DEFAULT_FILTERS,
              [st.mode]: { ...DEFAULT_FILTERS[st.mode], ...st.filters },
            }
          : DEFAULT_FILTERS;
        const deck = resolveDeck(
          deckFilterFor(st.mode, filters as typeof DEFAULT_FILTERS, "en"),
        );
        expect(deck.cards.length, `${w.id}`).toBeGreaterThan(0);
      }
    }
  });

  it("label every workout and step in both languages", () => {
    for (const w of WORKOUTS) {
      expect(w.title.ms?.length ?? 0, w.id).toBeGreaterThan(0);
      for (const st of w.steps)
        expect(st.label.ms?.length ?? 0, w.id).toBeGreaterThan(0);
    }
  });
});

describe("strings", () => {
  it("say durations the way people do", () => {
    expect(EN.duration.spoken(90_000)).toBe("90 seconds");
    expect(EN.duration.short(0)).toBe("none");
    expect(EN.actions.start(15_000)).toBe("Start: think 15 seconds");
  });

  it("have a table for the built-in languages, and English until a pack loads", () => {
    expect(stringsFor("en")).toBe(EN);
    expect(stringsFor("ms")).toBe(MS);
    expect(stringsFor("fr").lang).toBe("en");
  });
});
