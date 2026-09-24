/**
 * A language pack: everything one language adds to the page, in one file per
 * language under ./packs, loaded the first time the visitor picks it.
 *
 * - `strings`: the whole interface, the same `Strings` table English and
 *   Bahasa Melayu use, so a missing string is a type error.
 * - `labels`: the names of categories, drills, frameworks and workouts, keyed
 *   by id. They fill in the shared `LocalText` labels when the pack loads.
 * - `analysis`: fillers, hedges and the cue phrases the review looks for.
 * - `topics`: the language's own Random-topics deck. Other modes show English
 *   cards until they are written (see `contentLang` in session.ts).
 * - `curveballs`: general follow-up questions for those topics.
 */

import type { LanguageData } from "../analysis";
import type { Strings } from "../strings";
import type {
  Audience,
  CorporateDrill,
  FrameworkId,
  PackLang,
  Prompt,
  Register,
  Role,
  VocabLevel,
} from "../types";

export interface PackLabels {
  /** Every category, keyed `${mode}.${id}` (e.g. "random.hot", "interview.star"). */
  categories: Readonly<Record<string, string>>;
  vocabLevels: Readonly<Record<VocabLevel, string>>;
  drills: Readonly<Record<CorporateDrill, string>>;
  registers: Readonly<Record<Register, { label: string; note: string }>>;
  roles: Readonly<Record<Role, string>>;
  audiences: Readonly<Record<Audience, { label: string; lens: string }>>;
  frameworks: Readonly<
    Record<
      FrameworkId,
      {
        title: string;
        bestFor: string;
        /** Keyed by beat key, e.g. "point", "reason". */
        beats: Readonly<Record<string, { label: string; cue: string }>>;
      }
    >
  >;
  /** Keyed by workout id; `steps` in the same order as the workout's steps. */
  workouts: Readonly<
    Record<string, { title: string; blurb: string; steps: readonly string[] }>
  >;
}

export interface LangPack {
  lang: PackLang;
  strings: Strings;
  labels: PackLabels;
  analysis: LanguageData;
  /** Random-mode prompts, ids `${lang}.rnd.${category}.${nnn}`. */
  topics: readonly Prompt[];
  /** General follow-up questions for Random topics. */
  curveballs: readonly string[];
}
