// @vitest-environment jsdom
import fc from "fast-check";
import { beforeEach, describe, expect, it } from "vitest";
import { curveballsFor, frameworkFor } from "../cards";
import {
  deckFromHash,
  deckLink,
  decodeDeck,
  encodeDeck,
} from "../custom/codec";
import {
  LIMITS,
  deckCards,
  deckFingerprint,
  formatTopics,
  parseLines,
  parseTopics,
  sanitizeDeck,
} from "../custom/deck";
import {
  deckFile,
  deckFromFile,
  loadLibrary,
  removeDeck,
  saveLibrary,
  upsertDeck,
} from "../custom/library";
import { TEMPLATE_KEYS, fromTemplate } from "../custom/templates";

const TOPICS = `Describe a place you would like to visit.
- where it is
- why you want to go
Explain recursion to a new programmer.

  What is a hash table?  `;

describe("the topics box", () => {
  it("reads one topic per line, with dash lines as cues for the topic above", () => {
    const t = parseTopics(TOPICS);
    expect(t).toEqual([
      {
        text: "Describe a place you would like to visit.",
        cues: ["where it is", "why you want to go"],
      },
      { text: "Explain recursion to a new programmer.", cues: [] },
      { text: "What is a hash table?", cues: [] },
    ]);
    expect(parseTopics(formatTopics(t))).toEqual(t);
  });

  it("ignores a cue with no topic above it, and caps topics and cues", () => {
    expect(parseTopics("- orphan cue\nReal topic")).toEqual([
      { text: "Real topic", cues: [] },
    ]);
    const many = Array.from({ length: 150 }, (_, i) => `Topic ${i}`).join("\n");
    expect(parseTopics(many)).toHaveLength(LIMITS.topics);
    const cues = `T\n${Array.from({ length: 20 }, (_, i) => `- c${i}`).join("\n")}`;
    expect(parseTopics(cues)[0].cues).toHaveLength(LIMITS.cues);
    expect(parseLines("a\n\n b \nc", 2, 10)).toEqual(["a", "b"]);
  });
});

describe("sanitizing a deck from a link or a file", () => {
  it("keeps what fits, snaps timings to the choices, and refuses an empty deck", () => {
    const d = sanitizeDeck({
      title: "  Form 5   oral test ",
      sheet: "stage",
      lang: "ms",
      timing: { thinkMs: 61_000, speakMs: 125_000, prepMs: 0 },
      framework: "star",
      topics: [{ text: "One", cues: ["a", 5, ""] }, { text: "" }, "Two"],
      followUps: ["Why?", 42],
    });
    expect(d?.title).toBe("Form 5 oral test");
    expect(d?.sheet).toBe("stage");
    expect(d?.lang).toBe("ms");
    expect(d?.timing).toEqual({ thinkMs: 60_000, speakMs: 120_000 });
    expect(d?.framework).toBe("star");
    expect(d?.topics).toEqual([
      { text: "One", cues: ["a"] },
      { text: "Two", cues: [] },
    ]);
    expect(d?.followUps).toEqual(["Why?"]);
    expect(d?.ask).toBe(1);
    expect(sanitizeDeck({ title: "x", topics: [] })).toBeNull();
    expect(sanitizeDeck("nope")).toBeNull();
  });

  it("never lets anything out of shape through", () => {
    fc.assert(
      fc.property(fc.anything(), (x) => {
        const d = sanitizeDeck(x);
        if (!d) return;
        expect(d.topics.length).toBeGreaterThan(0);
        expect(d.topics.length).toBeLessThanOrEqual(LIMITS.topics);
        expect(d.title.length).toBeLessThanOrEqual(LIMITS.title);
        expect(["notebook", "stage", "agenda"]).toContain(d.sheet);
      }),
    );
  });
});

describe("a deck inside a link", () => {
  it("round-trips through the link, without its local id", async () => {
    const deck = fromTemplate("cue-card");
    if (!deck) throw new Error("template");
    const data = await encodeDeck(deck);
    expect(data).toMatch(/^1\.[A-Za-z0-9_-]+$/);
    const back = await decodeDeck(data);
    expect(back?.topics).toEqual(deck.topics);
    expect(back?.followUps).toEqual(deck.followUps);
    expect(back?.timing).toEqual(deck.timing);
    expect(back?.id).not.toBe(deck.id);
  });

  it("puts the deck after #, so it never reaches the server", async () => {
    const deck = fromTemplate("oral-test");
    if (!deck) throw new Error("template");
    const link = await deckLink(deck, "https://joeee.dev/");
    expect(link.startsWith("https://joeee.dev/soapbox#deck=1.")).toBe(true);
    const data = deckFromHash(new URL(link).hash);
    expect(data && (await decodeDeck(data))?.title).toBe(deck.title);
    expect(deckFromHash("#other")).toBeNull();
  });

  it("returns null for anything that isn't a deck, never throws", async () => {
    for (const bad of ["", "2.abc", "1.", "1.!!!!", "1.aGVsbG8"])
      expect(await decodeDeck(bad)).toBeNull();
  });

  it("keeps a full classroom deck short enough to share", async () => {
    const deck = fromTemplate("concept-check");
    if (!deck) throw new Error("template");
    const link = await deckLink(deck, "https://joeee.dev");
    // A QR code holds about 2,900 bytes; this deck should sit well under it.
    expect(link.length).toBeLessThan(1_200);
  });
});

describe("the library and files", () => {
  beforeEach(() => window.localStorage.clear());

  it("saves newest first, replaces by id, and removes", () => {
    const a = fromTemplate("cue-card");
    const b = fromTemplate("oral-test");
    if (!a || !b) throw new Error("templates");
    let lib = upsertDeck(upsertDeck([], a), b);
    expect(lib.map((d) => d.id)).toEqual([b.id, a.id]);
    lib = upsertDeck(lib, { ...a, title: "Renamed" });
    expect(lib[0]).toMatchObject({ id: a.id, title: "Renamed" });
    saveLibrary(lib);
    expect(loadLibrary().map((d) => d.title)).toEqual(["Renamed", b.title]);
    saveLibrary(removeDeck(lib, a.id));
    expect(loadLibrary()).toHaveLength(1);
  });

  it("exports a file and imports it back, keeping the id so it replaces", async () => {
    const deck = fromTemplate("concept-check");
    if (!deck) throw new Error("template");
    const { name, blob } = deckFile(deck);
    expect(name).toBe("concept-check-computer-science.soapbox.json");
    const back = deckFromFile(await blob.text());
    expect(back).toEqual(deck);
    expect(deckFromFile('{"title":"not a soapbox file"}')).toBeNull();
    expect(deckFromFile("not json")).toBeNull();
  });
});

describe("onto the machine", () => {
  it("gives every template valid, stable cards with its questions and structure", () => {
    for (const key of TEMPLATE_KEYS) {
      const deck = fromTemplate(key);
      if (!deck) throw new Error(key);
      expect(sanitizeDeck(deck)).toEqual(deck);
      const cards = deckCards(deck);
      expect(cards).toHaveLength(deck.topics.length);
      expect(cards[0].id).toBe(`custom.${deck.id}.001`);
      expect(
        cards.every((c) => c.mode === "custom" && c.category === deck.title),
      ).toBe(true);
      expect(frameworkFor(cards[0])).toBe(deck.framework);
      // The deck's own follow-ups come first.
      expect(curveballsFor(cards[0]).slice(0, deck.followUps.length)).toEqual(
        deck.followUps,
      );
    }
    const a = fromTemplate("cue-card");
    if (!a) throw new Error("template");
    expect(deckFingerprint(a)).toBe(deckFingerprint(structuredClone(a)));
    expect(deckFingerprint({ ...a, topics: a.topics.slice(1) })).not.toBe(
      deckFingerprint(a),
    );
  });
});
