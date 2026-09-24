/**
 * Loading a language pack and wiring it into the page.
 *
 * Packs are split into their own chunks and fetched only when a visitor picks
 * the language (or arrives with it saved), so the page's first load carries
 * English and Bahasa Melayu only. Registering is idempotent: the strings table
 * joins `stringsFor`, the labels fill in the shared `LocalText` objects, the
 * review lists join analysis.ts, and the topics and follow-ups join the card
 * registry.
 */

import { registerLanguageData } from "../analysis";
import { registerCards, registerCurveballs } from "../cards";
import {
  AUDIENCE_LABELS,
  CATEGORIES,
  CORPORATE_DRILL_INFO,
  REGISTER_LABELS,
  ROLE_LABELS,
  VOCAB_LEVEL_LABELS,
} from "../categories";
import { FRAMEWORKS } from "../frameworks";
import { registerStrings } from "../strings";
import {
  type Curveball,
  type Lang,
  type LocalText,
  type PackLang,
  isPackLang,
} from "../types";
import { WORKOUTS } from "../workouts";
import type { LangPack, PackLabels } from "./pack";

const registered = new Set<Lang>(["en", "ms"]);

function set(text: LocalText, lang: PackLang, value: string | undefined): void {
  if (value) (text as Record<string, string>)[lang] = value;
}

function applyLabels(lang: PackLang, labels: PackLabels): void {
  for (const c of CATEGORIES)
    set(c.label, lang, labels.categories[`${c.mode}.${c.id}`]);
  for (const [k, t] of Object.entries(VOCAB_LEVEL_LABELS))
    set(t, lang, labels.vocabLevels[k as keyof typeof labels.vocabLevels]);
  for (const [k, d] of Object.entries(CORPORATE_DRILL_INFO))
    set(d.label, lang, labels.drills[k as keyof typeof labels.drills]);
  for (const [k, r] of Object.entries(REGISTER_LABELS)) {
    const l = labels.registers[k as keyof typeof labels.registers];
    set(r.label, lang, l?.label);
    set(r.note, lang, l?.note);
  }
  for (const [k, t] of Object.entries(ROLE_LABELS))
    set(t, lang, labels.roles[k as keyof typeof labels.roles]);
  for (const [k, a] of Object.entries(AUDIENCE_LABELS)) {
    const l = labels.audiences[k as keyof typeof labels.audiences];
    set(a.label, lang, l?.label);
    set(a.lens, lang, l?.lens);
  }
  for (const fw of Object.values(FRAMEWORKS)) {
    const l = labels.frameworks[fw.id];
    if (!l) continue;
    set(fw.title, lang, l.title);
    set(fw.bestFor, lang, l.bestFor);
    for (const beat of fw.beats) {
      set(beat.label, lang, l.beats[beat.key]?.label);
      set(beat.cue, lang, l.beats[beat.key]?.cue);
    }
  }
  for (const w of WORKOUTS) {
    const l = labels.workouts[w.id];
    if (!l) continue;
    set(w.title, lang, l.title);
    set(w.blurb, lang, l.blurb);
    w.steps.forEach((step, i) => set(step.label, lang, l.steps[i]));
  }
}

export function registerPack(pack: LangPack): void {
  if (registered.has(pack.lang)) return;
  registerStrings(pack.lang, pack.strings);
  applyLabels(pack.lang, pack.labels);
  registerLanguageData(pack.lang, pack.analysis);
  registerCards(pack.topics);
  registerCurveballs(
    pack.curveballs.map(
      (text, i): Curveball => ({
        id: `${pack.lang}.cb.general.${String(i + 1).padStart(3, "0")}`,
        lang: pack.lang,
        pool: "general",
        text,
      }),
    ),
  );
  registered.add(pack.lang);
}

export function isLoaded(lang: Lang): boolean {
  return registered.has(lang);
}

/** One explicit import per language, so the bundler gives each its own chunk. */
function fetchPack(lang: PackLang): Promise<{ pack: LangPack }> {
  switch (lang) {
    case "es":
      return import("./packs/es");
    case "fr":
      return import("./packs/fr");
    case "de":
      return import("./packs/de");
    case "it":
      return import("./packs/it");
    case "pt":
      return import("./packs/pt");
    case "zh":
      return import("./packs/zh");
    case "ja":
      return import("./packs/ja");
    case "ko":
      return import("./packs/ko");
    case "th":
      return import("./packs/th");
    case "ar":
      return import("./packs/ar");
    case "ur":
      return import("./packs/ur");
  }
}

/** Make a language usable. Resolves at once for English and Bahasa Melayu. */
export async function loadPack(lang: Lang): Promise<void> {
  if (!isPackLang(lang) || registered.has(lang)) return;
  const { pack } = await fetchPack(lang);
  registerPack(pack);
}
