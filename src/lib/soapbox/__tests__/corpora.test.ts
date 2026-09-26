/**
 * Content integrity. The corpora are hand-written TypeScript, so these tests
 * are the editor: every mistake they catch is one a visitor would otherwise
 * find on the reel.
 */

import { describe, expect, it } from "vitest";
import { ALL_CARDS, ALL_CURVEBALLS, cardText } from "../cards";
import { CATEGORIES, categoriesFor, categoryFor } from "../categories";
import { FRAMEWORKS } from "../frameworks";
import { mentions, normalizePhrase } from "../match";
import {
  AUDIENCES,
  type Card,
  DIFFICULTIES,
  FRAMEWORK_IDS,
  type Move,
  type Prompt,
  REGISTERS,
  type Scenario,
  type Term,
  VOCAB_LEVELS,
  type Word,
} from "../types";

const prompts = ALL_CARDS.filter((c): c is Prompt => c.kind === "prompt");
const terms = ALL_CARDS.filter((c): c is Term => c.kind === "term");
const words = ALL_CARDS.filter((c): c is Word => c.kind === "word");
const moves = ALL_CARDS.filter((c): c is Move => c.kind === "move");
const scenarios = ALL_CARDS.filter((c): c is Scenario => c.kind === "scenario");

/** Every user-facing string on a card, for the typography checks. */
function strings(card: Card): string[] {
  switch (card.kind) {
    case "prompt":
      return [card.text, ...(card.curveballs ?? [])];
    case "scenario":
      return [card.text, ...(card.curveballs ?? [])];
    case "term":
      return [
        card.term,
        card.meaning,
        card.plainEnglish,
        card.useWhen,
        card.avoidWhen,
        card.example,
        ...card.scenarios,
      ];
    case "word":
      return [card.headword, card.pos, card.definition, card.example];
    case "move":
      return [
        card.name,
        card.phrasings.firm,
        card.phrasings.neutral,
        card.phrasings.soft,
        card.mistake,
        ...card.scenarios,
      ];
  }
}

describe("ids", () => {
  it("are unique across every card and curveball", () => {
    const all = [
      ...ALL_CARDS.map((c) => c.id),
      ...ALL_CURVEBALLS.map((c) => c.id),
    ];
    const dupes = all.filter((id, i) => all.indexOf(id) !== i);
    expect(dupes).toEqual([]);
  });

  it("follow the scheme, with the language first for anything not English", () => {
    for (const card of [...ALL_CARDS, ...ALL_CURVEBALLS]) {
      expect(card.id).toMatch(
        /^([a-z]{2}\.)?(rnd|int|res|voc|corp|cb)\.[a-z0-9-]+(\.[a-z0-9-]+)?$/,
      );
      if (card.lang === "en")
        expect(card.id).not.toMatch(/^[a-z]{2}\.(rnd|int|res|voc|corp|cb)\./);
      else expect(card.id.startsWith(`${card.lang}.`)).toBe(true);
    }
  });

  it("encode the prompt's mode and category", () => {
    const prefix = {
      random: "rnd",
      interview: "int",
      research: "res",
    } as const;
    for (const p of prompts) {
      const lang = p.lang === "en" ? "" : `${p.lang}\\.`;
      expect(p.id).toMatch(
        new RegExp(
          `^${lang}${prefix[p.mode as keyof typeof prefix]}\\.${p.category}\\.\\d{3}$`,
        ),
      );
    }
  });
});

describe("typography", () => {
  it("has no empty, padded or double-spaced text", () => {
    for (const card of ALL_CARDS) {
      for (const text of strings(card)) {
        expect(text.trim().length, card.id).toBeGreaterThan(0);
        expect(text, card.id).toBe(text.trim());
        expect(text, card.id).not.toMatch(/ {2}/);
        expect(text, card.id).not.toMatch(/\s[,.?!;:]/);
      }
    }
  });

  it("ends every prompt, scenario, curveball and example with punctuation", () => {
    const sentences = [
      ...prompts.map((p) => p.text),
      ...scenarios.map((s) => s.text),
      ...ALL_CURVEBALLS.map((c) => c.text),
      ...terms.map((t) => t.example),
      ...words.map((w) => w.example),
    ];
    for (const s of sentences) expect(s, s).toMatch(/[.?!”]$/);
  });

  it("keeps reel text short enough to read at a glance", () => {
    for (const card of ALL_CARDS)
      expect(cardText(card).length, card.id).toBeLessThanOrEqual(110);
  });

  it("does not repeat a prompt in the same language", () => {
    const seen = new Map<string, string>();
    for (const card of ALL_CARDS) {
      const key = `${card.lang}|${card.kind}|${normalizePhrase(cardText(card))}`;
      expect(
        seen.get(key),
        `${card.id} repeats ${seen.get(key)}`,
      ).toBeUndefined();
      seen.set(key, card.id);
    }
  });
});

describe("prompts", () => {
  it("belong to a real category and name real frameworks", () => {
    for (const p of prompts) {
      expect(categoryFor(p.mode, p.category), p.id).toBeDefined();
      if (p.framework) expect(FRAMEWORK_IDS).toContain(p.framework);
    }
  });

  it("give every category enough cards, across more than one difficulty", () => {
    for (const category of CATEGORIES) {
      const inCategory = prompts.filter(
        (p) =>
          p.lang === "en" &&
          p.mode === category.mode &&
          p.category === category.id,
      );
      expect(
        inCategory.length,
        `${category.mode}/${category.id}`,
      ).toBeGreaterThanOrEqual(4);
      expect(
        new Set(inCategory.map((p) => p.difficulty)).size,
        `${category.mode}/${category.id}`,
      ).toBeGreaterThanOrEqual(2);
    }
  });

  it("cover every difficulty in every prompt mode", () => {
    for (const mode of ["random", "interview", "research"] as const) {
      for (const d of DIFFICULTIES) {
        expect(
          prompts.some((p) => p.mode === mode && p.difficulty === d),
          `${mode}/${d}`,
        ).toBe(true);
      }
    }
  });

  it("only tag roles on interview questions", () => {
    for (const p of prompts)
      if (p.roles) expect(p.mode, p.id).toBe("interview");
  });
});

describe("corporate terms", () => {
  it("list their own headword first among their forms", () => {
    for (const t of terms) expect(t.forms[0], t.id).toBe(t.term);
  });

  it("use one of their own forms in the example", () => {
    for (const t of terms)
      expect(mentions(t.example, t.forms), `${t.id}: ${t.example}`).toBe(true);
  });

  it("have one or two scenarios", () => {
    for (const t of terms)
      expect(t.scenarios.length, t.id).toBeGreaterThanOrEqual(1);
    for (const t of terms)
      expect(t.scenarios.length, t.id).toBeLessThanOrEqual(2);
  });

  it("pair only with terms that exist", () => {
    const names = new Set(terms.map((t) => t.term));
    for (const t of terms) {
      for (const other of t.pairsWith ?? []) {
        expect(names.has(other), `${t.id} pairs with missing "${other}"`).toBe(
          true,
        );
        expect(other, t.id).not.toBe(t.term);
      }
    }
  });

  it("cover every register, and mostly the ones worth saying", () => {
    for (const r of REGISTERS)
      expect(
        terms.some((t) => t.register === r),
        r,
      ).toBe(true);
    const sayable = terms.filter(
      (t) => t.register === "workhorse" || t.register === "handy",
    ).length;
    expect(sayable / terms.length).toBeGreaterThan(0.7);
  });

  it("have ids that match their slug", () => {
    for (const t of terms)
      expect(t.id).toBe(
        `${t.lang === "en" ? "" : `${t.lang}.`}corp.term.${t.term
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/^-+|-+$/g, "")}`,
      );
  });
});

describe("vocab", () => {
  it("lists the headword first among its forms", () => {
    for (const w of words) expect(w.forms[0], w.id).toBe(w.headword);
  });

  it("uses one of its own forms in the example", () => {
    for (const w of words)
      expect(mentions(w.example, w.forms), `${w.id}: ${w.example}`).toBe(true);
  });

  it("never defines a word with itself", () => {
    for (const w of words)
      expect(
        mentions(w.definition, [w.headword]),
        `${w.id}: ${w.definition}`,
      ).toBe(false);
  });

  it("gives every level at least twenty words", () => {
    for (const level of VOCAB_LEVELS) {
      expect(
        words.filter((w) => w.lang === "en" && w.level === level).length,
        level,
      ).toBeGreaterThanOrEqual(20);
    }
  });
});

describe("moves and scenarios", () => {
  it("give every move three distinct phrasings and a scenario", () => {
    for (const m of moves) {
      const { firm, neutral, soft } = m.phrasings;
      expect(new Set([firm, neutral, soft]).size, m.id).toBe(3);
      expect(m.scenarios.length, m.id).toBeGreaterThan(0);
    }
  });

  it("give every corporate drill enough scenarios", () => {
    for (const drill of ["pitch", "hotseat", "smalltalk"] as const) {
      expect(
        scenarios.filter((s) => s.lang === "en" && s.drill === drill).length,
        drill,
      ).toBeGreaterThanOrEqual(8);
    }
  });

  it("only name real frameworks", () => {
    for (const s of scenarios)
      if (s.framework) expect(FRAMEWORK_IDS).toContain(s.framework);
  });
});

describe("curveballs", () => {
  it("fill every pool, including one per audience", () => {
    const pools = [
      "general",
      "interview",
      "research",
      "hotseat",
      "smalltalk",
      ...AUDIENCES.map((a) => `audience:${a}`),
    ];
    for (const pool of pools) {
      expect(
        ALL_CURVEBALLS.filter((c) => c.lang === "en" && c.pool === pool).length,
        pool,
      ).toBeGreaterThanOrEqual(5);
    }
  });
});

describe("frameworks", () => {
  it("define every framework id, with beats whose shares sum to one", () => {
    for (const id of FRAMEWORK_IDS) {
      const fw = FRAMEWORKS[id];
      expect(fw.id).toBe(id);
      expect(fw.beats.length, id).toBeGreaterThanOrEqual(3);
      expect(fw.beats.reduce((sum, b) => sum + b.share, 0)).toBeCloseTo(1, 9);
      expect(new Set(fw.beats.map((b) => b.key)).size, id).toBe(
        fw.beats.length,
      );
    }
  });

  it("label everything in English and Bahasa Melayu", () => {
    for (const fw of Object.values(FRAMEWORKS)) {
      for (const text of [
        fw.title,
        fw.bestFor,
        ...fw.beats.flatMap((b) => [b.label, b.cue]),
      ]) {
        expect(text.en.length, fw.id).toBeGreaterThan(0);
        expect(text.ms?.length ?? 0, fw.id).toBeGreaterThan(0);
      }
    }
  });

  it("is the default for a category that exists", () => {
    for (const mode of ["random", "interview", "research"] as const) {
      for (const c of categoriesFor(mode)) {
        expect(FRAMEWORK_IDS).toContain(c.framework);
        expect(c.label.ms?.length ?? 0, c.id).toBeGreaterThan(0);
      }
    }
  });
});

describe("Bahasa Melayu", () => {
  const ms = ALL_CARDS.filter((c) => c.lang === "ms");

  it("gives every category at least three prompts across two difficulties", () => {
    for (const category of CATEGORIES) {
      const inCategory = prompts.filter(
        (p) =>
          p.lang === "ms" &&
          p.mode === category.mode &&
          p.category === category.id,
      );
      const label = `ms ${category.mode}/${category.id}`;
      expect(inCategory.length, label).toBeGreaterThanOrEqual(3);
      expect(
        new Set(inCategory.map((p) => p.difficulty)).size,
        label,
      ).toBeGreaterThanOrEqual(2);
    }
  });

  it("gives every vocab level at least ten words", () => {
    for (const level of VOCAB_LEVELS) {
      expect(
        words.filter((w) => w.lang === "ms" && w.level === level).length,
        level,
      ).toBeGreaterThanOrEqual(10);
    }
  });

  it("fills every follow-up pool", () => {
    const pools = [
      "general",
      "interview",
      "research",
      "hotseat",
      "smalltalk",
      ...AUDIENCES.map((a) => `audience:${a}`),
    ];
    for (const pool of pools) {
      expect(
        ALL_CURVEBALLS.filter((c) => c.lang === "ms" && c.pool === pool).length,
        pool,
      ).toBeGreaterThanOrEqual(5);
    }
  });

  it("has a Bahasa Melayu version of every meeting move, under the same slug", () => {
    for (const m of moves.filter((x) => x.lang === "en")) {
      expect(
        ALL_CARDS.some((c) => c.id === `ms.${m.id}`),
        m.id,
      ).toBe(true);
    }
  });

  it("carries a real amount of content", () => {
    expect(ms.length).toBeGreaterThan(150);
  });
});
