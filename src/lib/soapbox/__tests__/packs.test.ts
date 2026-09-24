// @vitest-environment jsdom
/**
 * The contract every language pack meets. TypeScript already guarantees the
 * strings table is complete; this checks what types can't: every label keyed
 * to something real, a deck big enough to spin, ids that never collide, and
 * review lists that actually match text in that language.
 *
 * Run one language: npx vitest run src/lib/soapbox/__tests__/packs.test.ts -t "es"
 */

import { describe, expect, it } from "vitest";
import { endedWithQuestion, fillers, hedges, pointFirst } from "../analysis";
import { ALL_CARDS, cardById, resolveDeck } from "../cards";
import { CATEGORIES, categoriesFor } from "../categories";
import { dailyCardId } from "../daily";
import { FRAMEWORKS } from "../frameworks";
import type { LangPack } from "../i18n/pack";
import { loadPack } from "../i18n/registry";
import { LANG_INFO } from "../langs";
import { normalizePhrase } from "../match";
import { DEFAULT_FILTERS, contentLang, deckFilterFor } from "../session";
import { stringsFor } from "../strings";
import { DIFFICULTIES, LANGS, type PackLang, isPackLang } from "../types";
import { WORKOUTS } from "../workouts";

const PACK_LANGS = LANGS.filter(isPackLang) as PackLang[];
const MIN_PER_CATEGORY = 6;

async function packFor(lang: PackLang): Promise<LangPack> {
  return (await import(`../i18n/packs/${lang}.ts`)).pack as LangPack;
}

describe.each(PACK_LANGS)("language pack: %s", (lang) => {
  it(`${lang}: is the right language, with a complete strings table`, async () => {
    const pack = await packFor(lang);
    expect(pack.lang).toBe(lang);
    expect(pack.strings.lang).toBe(lang);
    // A table copied from English and never translated is the likeliest slip.
    expect(pack.strings.actions.spin).not.toBe(stringsFor("en").actions.spin);
    expect(pack.strings.modes.random).not.toBe(stringsFor("en").modes.random);
  });

  it(`${lang}: labels every category, framework beat and workout step`, async () => {
    const { labels } = await packFor(lang);
    for (const c of CATEGORIES) {
      const key = `${c.mode}.${c.id}`;
      expect(labels.categories[key]?.trim(), `category ${key}`).toBeTruthy();
    }
    for (const fw of Object.values(FRAMEWORKS)) {
      const l = labels.frameworks[fw.id];
      expect(l?.title.trim(), `framework ${fw.id}`).toBeTruthy();
      for (const beat of fw.beats) {
        expect(
          l.beats[beat.key]?.label.trim(),
          `${fw.id}.${beat.key}`,
        ).toBeTruthy();
        expect(
          l.beats[beat.key]?.cue.trim(),
          `${fw.id}.${beat.key} cue`,
        ).toBeTruthy();
      }
    }
    for (const w of WORKOUTS) {
      const l = labels.workouts[w.id];
      expect(l?.title.trim(), `workout ${w.id}`).toBeTruthy();
      expect(l.steps, `workout ${w.id} steps`).toHaveLength(w.steps.length);
    }
  });

  it(`${lang}: has a Random deck with enough in every category`, async () => {
    const { topics } = await packFor(lang);
    const ids = new Set<string>();
    for (const t of topics) {
      expect(t.lang).toBe(lang);
      expect(t.mode).toBe("random");
      expect(t.id).toMatch(new RegExp(`^${lang}\\.rnd\\.[a-z0-9]+\\.\\d{3}$`));
      expect(t.id.split(".")[2]).toBe(t.category);
      expect(DIFFICULTIES).toContain(t.difficulty);
      expect(t.text.trim().length).toBeGreaterThan(3);
      expect(ids.has(t.id), `duplicate id ${t.id}`).toBe(false);
      ids.add(t.id);
    }
    const texts = topics.map((t) => t.text.trim());
    expect(new Set(texts).size, "duplicate prompt text").toBe(texts.length);
    for (const c of categoriesFor("random")) {
      const inCat = topics.filter((t) => t.category === c.id);
      expect(inCat.length, `random.${c.id}`).toBeGreaterThanOrEqual(
        MIN_PER_CATEGORY,
      );
      expect(
        new Set(inCat.map((t) => t.difficulty)).size,
        `random.${c.id} spans two difficulties`,
      ).toBeGreaterThanOrEqual(2);
    }
    for (const t of topics)
      expect(categoriesFor("random").map((c) => c.id)).toContain(t.category);
  });

  it(`${lang}: has follow-ups and review lists that match its own text`, async () => {
    const { analysis, curveballs } = await packFor(lang);
    expect(curveballs.length).toBeGreaterThanOrEqual(10);
    expect(analysis.fillers.length).toBeGreaterThanOrEqual(5);
    expect(analysis.hedges.length).toBeGreaterThanOrEqual(4);
    expect(analysis.pointCues.length).toBeGreaterThanOrEqual(5);
    expect(analysis.askCues.length).toBeGreaterThanOrEqual(3);
    expect(analysis.questionBack.length).toBeGreaterThanOrEqual(3);
    if (LANG_INFO[lang].spaced) {
      // The matcher lowercases the transcript, so every entry must already be
      // in that form or it can never match.
      for (const list of Object.values(analysis))
        for (const phrase of list)
          expect(phrase, `"${phrase}"`).toBe(normalizePhrase(phrase));
    }
    await loadPack(lang);
    const f = analysis.fillers[0];
    expect(
      fillers(`${f} ${analysis.pointCues[0]} ${f}`, lang).total,
    ).toBeGreaterThanOrEqual(2);
    expect(hedges(analysis.hedges[0], lang).total).toBeGreaterThanOrEqual(1);
    expect(pointFirst(`${analysis.pointCues[0]} ${curveballs[0]}`, lang)).toBe(
      true,
    );
    expect(
      endedWithQuestion(`${curveballs[1]} ${analysis.questionBack[0]}`, lang),
    ).toBe(true);
  });

  it(`${lang}: loads into the page — strings, labels, deck, daily, fallback`, async () => {
    await loadPack(lang);
    expect(stringsFor(lang).lang).toBe(lang);
    expect(CATEGORIES[0].label[lang]).toBeTruthy();
    const deck = resolveDeck(deckFilterFor("random", DEFAULT_FILTERS, lang));
    expect(deck.cards.length).toBeGreaterThanOrEqual(MIN_PER_CATEGORY * 12);
    expect(deck.cards.every((c) => c.lang === lang)).toBe(true);
    const daily = dailyCardId("2026-09-24", lang);
    expect(daily && cardById(daily)?.lang).toBe(lang);
    // Other modes stand in with English cards.
    expect(contentLang("interview", lang)).toBe("en");
    expect(
      resolveDeck(deckFilterFor("interview", DEFAULT_FILTERS, lang)).cards
        .length,
    ).toBeGreaterThan(0);
    expect(ALL_CARDS.some((c) => c.lang === lang)).toBe(true);
  });
});
