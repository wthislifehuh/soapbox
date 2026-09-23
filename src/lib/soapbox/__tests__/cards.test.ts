import { describe, expect, it } from "vitest";
import {
  ALL_CARDS,
  type DeckFilter,
  cardById,
  curveballsFor,
  deckKey,
  frameworkFor,
  resolveDeck,
} from "../cards";
import { FRAMEWORKS, beatIndexAt } from "../frameworks";
import { CORPORATE_DRILLS, type Card, MODES } from "../types";

/** A card the test depends on. A missing id fails here, loudly, not as a null deref later. */
function card(id: string): Card {
  const found = cardById(id);
  if (!found) throw new Error(`no card ${id}`);
  return found;
}

describe("resolveDeck", () => {
  it("selects only the requested mode, category and difficulty", () => {
    const deck = resolveDeck({
      mode: "random",
      lang: "en",
      category: "makan",
      difficulty: "easy",
    });
    expect(deck.relaxed).toEqual([]);
    expect(deck.cards.length).toBeGreaterThan(0);
    for (const card of deck.cards) {
      expect(card.kind).toBe("prompt");
      if (card.kind === "prompt") {
        expect(card.category).toBe("makan");
        expect(card.difficulty).toBe("easy");
      }
    }
  });

  it("widens to every category with 'all'", () => {
    const all = resolveDeck({
      mode: "random",
      lang: "en",
      category: "all",
      difficulty: "all",
    });
    const categories = new Set(
      all.cards.map((c) => (c.kind === "prompt" ? c.category : "")),
    );
    expect(categories.size).toBe(12);
  });

  it("keeps untagged questions for a role and adds that role's own", () => {
    const deck = resolveDeck({
      mode: "interview",
      lang: "en",
      category: "all",
      difficulty: "all",
      role: "data",
    });
    const ids = deck.cards.map((c) => c.id);
    expect(ids).toContain("int.about.001");
    expect(ids).toContain("int.technical.003");
    expect(ids).not.toContain("int.technical.002");
  });

  it("relaxes an empty difficulty and says so", () => {
    // Every case question is medium or hard.
    const deck = resolveDeck({
      mode: "interview",
      lang: "en",
      category: "case",
      difficulty: "easy",
    });
    expect(deck.relaxed).toEqual(["difficulty"]);
    expect(deck.cards.length).toBeGreaterThan(0);
  });

  it("puts back a relaxed filter that did not need to go", () => {
    // No sales questions in "technical", but hard ones exist: keep "hard", drop the role.
    const deck = resolveDeck({
      mode: "interview",
      lang: "en",
      category: "technical",
      difficulty: "hard",
      role: "sales",
    });
    expect(deck.relaxed).toEqual(["role"]);
    for (const card of deck.cards)
      if (card.kind === "prompt") expect(card.difficulty).toBe("hard");
  });

  it("serves every Bahasa Melayu deck in Bahasa Melayu only", () => {
    const filters: DeckFilter[] = [
      ...(["random", "interview", "research"] as const).map((mode) => ({
        mode,
        lang: "ms" as const,
        category: "all",
        difficulty: "all" as const,
      })),
      { mode: "vocab", lang: "ms", level: "all" },
      ...CORPORATE_DRILLS.map((drill) => ({
        mode: "corporate" as const,
        lang: "ms" as const,
        drill,
      })),
    ];
    for (const f of filters) {
      const deck = resolveDeck(f);
      expect(deck.cards.length, deckKey(f)).toBeGreaterThan(0);
      for (const card of deck.cards) expect(card.lang).toBe("ms");
    }
  });

  it("selects the right kind of card for each corporate drill", () => {
    const expected = {
      jargon: "term",
      moves: "move",
      pitch: "scenario",
      hotseat: "scenario",
      smalltalk: "scenario",
    };
    for (const drill of CORPORATE_DRILLS) {
      const deck = resolveDeck({ mode: "corporate", lang: "en", drill });
      expect(deck.cards.length, drill).toBeGreaterThan(0);
      for (const card of deck.cards) {
        expect(card.kind).toBe(expected[drill]);
        if (card.kind === "scenario") expect(card.drill).toBe(drill);
      }
    }
  });

  it("filters jargon by register", () => {
    const deck = resolveDeck({
      mode: "corporate",
      lang: "en",
      drill: "jargon",
      register: "cringe",
    });
    expect(deck.cards.length).toBeGreaterThan(0);
    for (const card of deck.cards)
      if (card.kind === "term") expect(card.register).toBe("cringe");
  });

  it("gives every English mode a non-empty deck", () => {
    const filters: DeckFilter[] = [
      ...(["random", "interview", "research"] as const).map((mode) => ({
        mode,
        lang: "en" as const,
        category: "all",
        difficulty: "all" as const,
      })),
      { mode: "vocab", lang: "en", level: "all" },
      ...CORPORATE_DRILLS.map((drill) => ({
        mode: "corporate" as const,
        lang: "en" as const,
        drill,
      })),
    ];
    const modesSeen = new Set(filters.map((f) => f.mode));
    expect([...modesSeen].sort()).toEqual([...MODES].sort());
    for (const f of filters)
      expect(resolveDeck(f).cards.length, deckKey(f)).toBeGreaterThan(0);
  });

  it("keeps a stable order, so stored shuffle bags stay valid", () => {
    const f: DeckFilter = {
      mode: "random",
      lang: "en",
      category: "all",
      difficulty: "all",
    };
    expect(resolveDeck(f).cards.map((c) => c.id)).toEqual(
      resolveDeck(f).cards.map((c) => c.id),
    );
  });
});

describe("deckKey", () => {
  it("differs whenever the filter does", () => {
    const keys = new Set([
      deckKey({
        mode: "random",
        lang: "en",
        category: "all",
        difficulty: "all",
      }),
      deckKey({
        mode: "random",
        lang: "ms",
        category: "all",
        difficulty: "all",
      }),
      deckKey({
        mode: "random",
        lang: "en",
        category: "hot",
        difficulty: "all",
      }),
      deckKey({
        mode: "random",
        lang: "en",
        category: "all",
        difficulty: "hard",
      }),
      deckKey({
        mode: "interview",
        lang: "en",
        category: "all",
        difficulty: "all",
        role: "data",
      }),
      deckKey({ mode: "vocab", lang: "en", level: "idiom" }),
      deckKey({
        mode: "corporate",
        lang: "en",
        drill: "jargon",
        register: "handy",
      }),
      deckKey({
        mode: "corporate",
        lang: "en",
        drill: "pitch",
        difficulty: "hard",
      }),
    ]);
    expect(keys.size).toBe(8);
  });
});

describe("cardById", () => {
  it("finds every card by its id and nothing by a made-up one", () => {
    for (const card of ALL_CARDS) expect(cardById(card.id)).toBe(card);
    expect(cardById("rnd.nope.999")).toBeUndefined();
  });
});

describe("frameworkFor", () => {
  it("uses a prompt's override, then its category's default", () => {
    expect(frameworkFor(card("rnd.story.001"))).toBe("star");
    expect(frameworkFor(card("corp.pitch.007"))).toBe("por");
    expect(frameworkFor(card("corp.pitch.001"))).toBe("bluf");
    expect(frameworkFor(card("corp.talk.001"))).toBe("tennis");
    expect(frameworkFor(card("corp.term.circle-back"))).toBeNull();
  });
});

describe("curveballsFor", () => {
  it("serves a card's own follow-ups first, then its pool", () => {
    const talk = card("corp.talk.001");
    const balls = curveballsFor(talk);
    expect(balls[0]).toBe("Oh nice, do you do that often?");
    expect(balls.length).toBeGreaterThan(2);
  });

  it("asks what each audience would ask", () => {
    const pitch = card("corp.pitch.001");
    expect(curveballsFor(pitch, "cfo")).toContain(
      "What does it cost, and what's the payback?",
    );
    expect(curveballsFor(pitch, "engineers")).toContain(
      "Who maintains it after launch?",
    );
    expect(curveballsFor(pitch, "cfo")).not.toContain(
      "Who maintains it after launch?",
    );
  });

  it("gives vocab words no curveballs", () => {
    expect(curveballsFor(card("voc.everyday.candid"))).toEqual([]);
  });
});

describe("beatIndexAt", () => {
  it("advances through PREP by its time shares and holds the last beat in overtime", () => {
    const prep = FRAMEWORKS.prep;
    expect(beatIndexAt(prep, 0, 60_000)).toBe(0);
    expect(beatIndexAt(prep, 11_000, 60_000)).toBe(0);
    expect(beatIndexAt(prep, 13_000, 60_000)).toBe(1);
    expect(beatIndexAt(prep, 40_000, 60_000)).toBe(2);
    expect(beatIndexAt(prep, 55_000, 60_000)).toBe(3);
    expect(beatIndexAt(prep, 120_000, 60_000)).toBe(3);
    expect(beatIndexAt(prep, 5_000, 0)).toBe(0);
  });
});
