// @vitest-environment jsdom

import { beforeEach, describe, expect, it } from "vitest";
import { ALL_CARDS, resolveDeck } from "../cards";
import {
  DEFAULT_FILTERS,
  DEFAULT_TIMING,
  SHEET_FOR,
  SPEAK_CHOICES,
  THINK_CHOICES,
  clock,
  deckFilterFor,
  placeCard,
  scenarioFor,
  shortDuration,
  spokenDuration,
  timingKey,
} from "../session";
import { createBag, draw } from "../shuffleBag";
import {
  DEFAULT_PREFS,
  loadBag,
  loadPrefs,
  sanitizePrefs,
  saveBag,
  savePrefs,
} from "../storage";
import { MODES } from "../types";

describe("sheets", () => {
  it("gives every mode a sheet, and Corporate the agenda", () => {
    for (const mode of MODES) expect(SHEET_FOR[mode]).toBeDefined();
    expect(SHEET_FOR.random).toBe("stage");
    expect(SHEET_FOR.interview).toBe("notebook");
    expect(SHEET_FOR.corporate).toBe("agenda");
  });
});

describe("timing", () => {
  it("keys timings per corporate drill, and per mode elsewhere", () => {
    expect(timingKey("random", DEFAULT_FILTERS)).toBe("random");
    expect(
      timingKey("corporate", {
        ...DEFAULT_FILTERS,
        corporate: { ...DEFAULT_FILTERS.corporate, drill: "pitch" },
      }),
    ).toBe("corporate.pitch");
  });

  it("only defaults to durations the pills can show", () => {
    for (const t of Object.values(DEFAULT_TIMING)) {
      expect(THINK_CHOICES).toContain(t.thinkMs);
      expect(SPEAK_CHOICES).toContain(t.speakMs);
    }
  });

  it("writes durations for clocks, pills and sentences", () => {
    expect(clock(45_000)).toBe("0:45");
    expect(clock(300_000)).toBe("5:00");
    expect(clock(-5)).toBe("0:00");
    expect(shortDuration(0)).toBe("none");
    expect(shortDuration(90_000)).toBe("90s");
    expect(shortDuration(120_000)).toBe("2 min");
    expect(spokenDuration(1_000)).toBe("1 second");
    expect(spokenDuration(60_000)).toBe("1 minute");
    expect(spokenDuration(90_000)).toBe("90 seconds");
  });
});

describe("placeCard", () => {
  it("opens every card's mode with a deck that contains it", () => {
    for (const card of ALL_CARDS) {
      const placed = placeCard(card, DEFAULT_FILTERS);
      const deck = resolveDeck(
        deckFilterFor(placed.mode, placed.filters, card.lang),
      );
      expect(
        deck.cards.map((c) => c.id),
        card.id,
      ).toContain(card.id);
    }
  });

  it("widens narrower filters rather than hiding the shared card", () => {
    const narrow = {
      ...DEFAULT_FILTERS,
      interview: {
        category: "about",
        difficulty: "easy" as const,
        role: "sales" as const,
      },
    };
    const card = ALL_CARDS.find((c) => c.id === "int.technical.004");
    if (!card) throw new Error("fixture moved");
    const placed = placeCard(card, narrow);
    expect(placed.filters.interview).toEqual({
      category: "technical",
      difficulty: "all",
      role: "general",
    });
  });
});

describe("scenarioFor", () => {
  it("rotates a term's scenarios by round, and ignores other cards", () => {
    const term = ALL_CARDS.find(
      (c) => c.kind === "term" && c.scenarios.length === 1,
    );
    const move = ALL_CARDS.find(
      (c) => c.kind === "move" && c.scenarios.length === 2,
    );
    if (!term || !move || move.kind !== "move")
      throw new Error("fixtures moved");
    expect(scenarioFor(move, 0)).toBe(move.scenarios[0]);
    expect(scenarioFor(move, 1)).toBe(move.scenarios[1]);
    expect(scenarioFor(move, 2)).toBe(move.scenarios[0]);
    expect(scenarioFor(term, 7)).not.toBeNull();
    const prompt = ALL_CARDS.find((c) => c.kind === "prompt");
    if (!prompt) throw new Error("fixture moved");
    expect(scenarioFor(prompt, 0)).toBeNull();
  });
});

describe("storage", () => {
  beforeEach(() => window.localStorage.clear());

  it("round-trips prefs", () => {
    const prefs = {
      lang: "en" as const,
      mode: "corporate" as const,
      filters: {
        ...DEFAULT_FILTERS,
        corporate: {
          ...DEFAULT_FILTERS.corporate,
          drill: "moves" as const,
          audience: "cfo" as const,
          structure: "scqa" as const,
        },
      },
      timings: {
        "corporate.moves": { thinkMs: 5_000, speakMs: 45_000 },
        research: { prepMs: 300_000, thinkMs: 30_000, speakMs: 180_000 },
      },
      followUps: { interview: false },
      silent: true,
      muted: false,
      record: true,
      transcript: false,
      buzzer: true,
    };
    savePrefs(prefs);
    expect(loadPrefs()).toEqual(prefs);
  });

  it("falls back to defaults for anything it would not have written", () => {
    expect(sanitizePrefs(null)).toEqual(DEFAULT_PREFS);
    expect(sanitizePrefs("nonsense")).toEqual(DEFAULT_PREFS);
    const tampered = sanitizePrefs({
      mode: "karaoke",
      filters: {
        random: { category: "<script>", difficulty: "impossible" },
        corporate: { drill: "golf", register: "cringe" },
      },
      timings: {
        random: { thinkMs: 7, speakMs: 60_000 },
        vocab: { thinkMs: 10_000, speakMs: 30_000 },
      },
    });
    expect(tampered.mode).toBe("random");
    expect(tampered.filters.random).toEqual({
      category: "all",
      difficulty: "all",
    });
    expect(tampered.filters.corporate).toEqual({
      drill: "jargon",
      register: "cringe",
      difficulty: "all",
      audience: "manager",
      structure: "auto",
    });
    expect(tampered.timings).toEqual({
      vocab: { thinkMs: 10_000, speakMs: 30_000 },
    });
  });

  it("returns defaults when storage throws", () => {
    const original = window.localStorage.getItem;
    window.localStorage.getItem = () => {
      throw new Error("blocked");
    };
    try {
      expect(loadPrefs()).toEqual(DEFAULT_PREFS);
    } finally {
      window.localStorage.getItem = original;
    }
  });

  it("restores a stored bag for the same deck, and starts fresh for a changed one", () => {
    const ids = ["a", "b", "c", "d"];
    const { bag } = draw(createBag(ids, 3));
    saveBag("deck", bag);
    expect(loadBag("deck", ids, 99)).toEqual(bag);
    expect(loadBag("deck", [...ids, "e"], 99).cursor).toBe(0);
  });
});
