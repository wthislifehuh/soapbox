/**
 * Soapbox — the shared vocabulary of the engine.
 *
 * Plan: (§5 the session loop, §13 the content model)
 *
 * Everything the reel can land on is a `Card`. Five shapes, one discriminant
 * (`kind`), and every one carries a stable `id` and a `lang`. The id is a
 * public contract: share links (`?p=corp.term.circle-back`) and stored shuffle
 * bags refer to it, so an id is never renumbered or reused once shipped.
 */

/**
 * Every language the page speaks. English and Bahasa Melayu ship with the page
 * and have content in every mode; the rest arrive as language packs, loaded
 * the first time they are picked, with the interface and a Random-topics deck
 * of their own (other modes fall back to English cards).
 */
export const LANGS = [
  "en",
  "ms",
  "es",
  "fr",
  "de",
  "it",
  "pt",
  "zh",
  "ja",
  "ko",
  "th",
  "ar",
  "ur",
] as const;
export type Lang = (typeof LANGS)[number];

/** Languages that come as a pack rather than with the page. */
export type PackLang = Exclude<Lang, "en" | "ms">;

export function isPackLang(lang: Lang): lang is PackLang {
  return lang !== "en" && lang !== "ms";
}

/**
 * A label the UI shows. English is required; every other language is filled
 * in where it has been written (Bahasa Melayu inline, packs when they load).
 */
export type LocalText = { en: string } & {
  [L in Exclude<Lang, "en">]?: string;
};

export const MODES = [
  "random",
  "interview",
  "vocab",
  "research",
  "corporate",
] as const;
export type Mode = (typeof MODES)[number];

export const DIFFICULTIES = ["easy", "medium", "hard"] as const;
export type Difficulty = (typeof DIFFICULTIES)[number];

export const FRAMEWORK_IDS = [
  "prep",
  "star",
  "ppf",
  "mece",
  "bluf",
  "scqa",
  "por",
  "pyramid",
  "wsn",
  "tennis",
] as const;
export type FrameworkId = (typeof FRAMEWORK_IDS)[number];

export const CORPORATE_DRILLS = [
  "jargon",
  "moves",
  "pitch",
  "hotseat",
  "smalltalk",
] as const;
export type CorporateDrill = (typeof CORPORATE_DRILLS)[number];

export const AUDIENCES = [
  "manager",
  "cfo",
  "engineers",
  "client",
  "ceo",
] as const;
export type Audience = (typeof AUDIENCES)[number];

/**
 * How safe a corporate term is to actually say. The tag is the drill's
 * conscience: without it, a jargon trainer teaches people to talk like a
 * LinkedIn post (plan §7.1).
 */
export const REGISTERS = ["workhorse", "handy", "buzzword", "cringe"] as const;
export type Register = (typeof REGISTERS)[number];

export const VOCAB_LEVELS = [
  "everyday",
  "professional",
  "advanced",
  "idiom",
] as const;
export type VocabLevel = (typeof VOCAB_LEVELS)[number];

export const ROLES = [
  "general",
  "engineering",
  "data",
  "product",
  "ops",
  "sales",
] as const;
export type Role = (typeof ROLES)[number];

/**
 * Modes whose cards are plain prompts. "custom" is a visitor's own deck
 * (custom/deck.ts): its category is the deck's title.
 */
export type PromptMode = "random" | "interview" | "research" | "custom";

/** The prompt modes with built-in decks, categories and filters. */
export type BuiltinPromptMode = Exclude<PromptMode, "custom">;

/** A topic or question to speak on. Random, Interview and Research all use it. */
export interface Prompt {
  kind: "prompt";
  id: string;
  lang: Lang;
  mode: PromptMode;
  category: string;
  difficulty: Difficulty;
  text: string;
  /** Overrides the category's default framework. */
  framework?: FrameworkId;
  /** Prompt-specific follow-ups, served before the category's pool. */
  curveballs?: readonly string[];
  /** Interview only. Absent means the question suits every role. */
  roles?: readonly Role[];
  /** Custom decks: cue-card points shown under the topic. */
  cues?: readonly string[];
}

/** A corporate term for the Jargon Drill. */
export interface Term {
  kind: "term";
  id: string;
  lang: Lang;
  term: string;
  /** Every surface form the matcher accepts. Always includes `term` itself. */
  forms: readonly string[];
  register: Register;
  meaning: string;
  plainEnglish: string;
  useWhen: string;
  avoidWhen: string;
  example: string;
  /** Other `term` values this one travels with. */
  pairsWith?: readonly string[];
  /** One or two situations to use it in. */
  scenarios: readonly string[];
}

/** A word or idiom for Learn Vocab. */
export interface Word {
  kind: "word";
  id: string;
  lang: Lang;
  level: VocabLevel;
  headword: string;
  pos: string;
  definition: string;
  example: string;
  forms: readonly string[];
}

/** A situational phrase pattern for Meeting Moves (plan §7.2). */
export interface Move {
  kind: "move";
  id: string;
  lang: Lang;
  name: string;
  phrasings: { firm: string; neutral: string; soft: string };
  mistake: string;
  scenarios: readonly string[];
}

/** A Pitch It situation, a Hot Seat position, or a Small Talk opener. */
export interface Scenario {
  kind: "scenario";
  id: string;
  lang: Lang;
  drill: "pitch" | "hotseat" | "smalltalk";
  difficulty: Difficulty;
  text: string;
  framework?: FrameworkId;
  curveballs?: readonly string[];
}

export type Card = Prompt | Term | Word | Move | Scenario;
export type CardKind = Card["kind"];

export type CurveballPool =
  | "general"
  | "interview"
  | "research"
  | "hotseat"
  | "smalltalk"
  | `audience:${Audience}`;

/** A follow-up question, asked after the answer or (Hot Seat) during it. */
export interface Curveball {
  id: string;
  lang: Lang;
  pool: CurveballPool;
  text: string;
}
