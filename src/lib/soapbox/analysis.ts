/**
 * What a transcript says about a talk (plan §10.3). Pure functions over text.
 *
 * These are heuristics and the UI says so ("looks like…"). The judgement
 * calls, whether a framework was followed or an example was apt, belong to
 * the Coach in Phase 4. What lives here is countable: pace, fillers, hedges,
 * whether a phrase appeared, where, and how often.
 *
 * Bahasa Melayu fillers are reported as information and never as a fault:
 * discourse particles like "lah" and "kan" are part of the language, not a
 * speaking habit to fix, and we do not count them at all.
 */

import { LANG_INFO } from "./langs";
import { mentions, normalizePhrase } from "./match";
import type { Lang, Register, Term } from "./types";

const segmenters = new Map<Lang, Intl.Segmenter>();

/**
 * The words of a text. Scripts that separate words with spaces are split on
 * them; Chinese, Japanese and Thai go through the browser's word segmenter,
 * since a space-split would treat a whole sentence as one word.
 */
export function words(text: string, lang: Lang = "en"): string[] {
  if (!LANG_INFO[lang].spaced && typeof Intl.Segmenter === "function") {
    let seg = segmenters.get(lang);
    if (!seg) {
      seg = new Intl.Segmenter(LANG_INFO[lang].locale, {
        granularity: "word",
      });
      segmenters.set(lang, seg);
    }
    return [...seg.segment(normalizePhrase(text))]
      .filter((part) => part.isWordLike)
      .map((part) => part.segment);
  }
  return normalizePhrase(text)
    .replace(/[^\p{L}\p{N}'\s-]/gu, " ")
    .split(/\s+/u)
    .filter(Boolean);
}

/** Words per minute over the talk, or null when there is too little to say. */
export function wordsPerMinute(
  wordCount: number,
  spokeMs: number,
): number | null {
  if (wordCount < 5 || spokeMs < 5_000) return null;
  return Math.round(wordCount / (spokeMs / 60_000));
}

/** Conversational pace (plan §10.3). */
export const PACE_BAND = { slow: 110, fast: 170 } as const;

export function paceNote(wpm: number): "slow" | "steady" | "fast" {
  if (wpm < PACE_BAND.slow) return "slow";
  if (wpm > PACE_BAND.fast) return "fast";
  return "steady";
}

/** Text with every space and punctuation mark gone, for unspaced scripts. */
function compact(text: string): string {
  return normalizePhrase(text).replace(/[^\p{L}\p{N}\p{M}]/gu, "");
}

function countIn(haystack: string, needle: string): number {
  if (!needle) return 0;
  let n = 0;
  let i = haystack.indexOf(needle);
  while (i !== -1) {
    n++;
    i = haystack.indexOf(needle, i + needle.length);
  }
  return n;
}

// ── fillers and hedges ─────────────────────────────────────────────────────

const FILLERS: Partial<Record<Lang, readonly string[]>> = {
  en: [
    "um",
    "umm",
    "uh",
    "uhh",
    "erm",
    "er",
    "ah",
    "hmm",
    "you know",
    "i mean",
    "basically",
    "actually",
    "literally",
  ],
  ms: [
    "err",
    "emm",
    "erm",
    "apa tu",
    "apa nama",
    "sebenarnya",
    "maksudnya",
    "macam",
  ],
};

const HEDGES: Partial<Record<Lang, readonly string[]>> = {
  en: [
    "i think",
    "i guess",
    "maybe",
    "perhaps",
    "probably",
    "sort of",
    "kind of",
    "just",
  ],
  ms: ["saya rasa", "rasanya", "mungkin", "agaknya", "barangkali"],
};

/**
 * "Like" is a filler only when it is not doing a job. After these words it
 * almost always is doing one: "I like", "would like", "looks like", "feel
 * like", "something like".
 */
const LIKE_IS_REAL_AFTER = new Set([
  "i",
  "you",
  "we",
  "they",
  "he",
  "she",
  "it",
  "would",
  "i'd",
  "we'd",
  "to",
  "don't",
  "didn't",
  "do",
  "really",
  "look",
  "looks",
  "looked",
  "feel",
  "feels",
  "felt",
  "seem",
  "seems",
  "sound",
  "sounds",
  "something",
  "anything",
  "nothing",
  "more",
  "much",
  "exactly",
  "just",
  "not",
  "people",
  "things",
]);

export interface Tally {
  total: number;
  /** Each phrase and how many times it appeared, most used first. */
  byPhrase: { phrase: string; count: number }[];
}

function countPhrase(tokens: readonly string[], phrase: string): number {
  const parts = phrase.split(" ");
  let n = 0;
  for (let i = 0; i + parts.length <= tokens.length; i++) {
    if (parts.every((p, k) => tokens[i + k] === p)) n++;
  }
  return n;
}

function tally(
  tokens: readonly string[],
  phrases: readonly string[],
  extra: Record<string, number> = {},
): Tally {
  const counts: Record<string, number> = { ...extra };
  for (const phrase of phrases) {
    const n = countPhrase(tokens, phrase);
    if (n > 0) counts[phrase] = (counts[phrase] ?? 0) + n;
  }
  const byPhrase = Object.entries(counts)
    .filter(([, c]) => c > 0)
    .map(([phrase, count]) => ({ phrase, count }))
    .sort((a, b) => b.count - a.count || a.phrase.localeCompare(b.phrase));
  return { total: byPhrase.reduce((s, x) => s + x.count, 0), byPhrase };
}

/**
 * A language pack's lists for the review. The built-in languages keep theirs
 * above; a pack adds its own when it loads.
 */
export interface LanguageData {
  fillers: readonly string[];
  hedges: readonly string[];
  /** Phrases that open with a claim or recommendation. */
  pointCues: readonly string[];
  /** Phrases that close by asking for something. */
  askCues: readonly string[];
  /** Phrases that hand a conversation back. */
  questionBack: readonly string[];
}

export function registerLanguageData(lang: Lang, data: LanguageData): void {
  FILLERS[lang] = data.fillers;
  HEDGES[lang] = data.hedges;
  POINT_CUES[lang] = data.pointCues;
  ASK_CUES[lang] = data.askCues;
  QUESTION_BACK[lang] = data.questionBack;
}

/** Counting for scripts without spaces: every occurrence, not whole words. */
function tallyUnspaced(text: string, phrases: readonly string[]): Tally {
  const haystack = compact(text);
  const counts: Record<string, number> = {};
  for (const phrase of phrases) {
    const n = countIn(haystack, compact(phrase));
    if (n > 0) counts[phrase] = n;
  }
  return tally([], [], counts);
}

export function fillers(text: string, lang: Lang): Tally {
  if (!LANG_INFO[lang].spaced) return tallyUnspaced(text, FILLERS[lang] ?? []);
  const tokens = words(text, lang);
  const extra: Record<string, number> = {};
  if (lang === "en") {
    let likes = 0;
    for (let i = 0; i < tokens.length; i++) {
      if (
        tokens[i] === "like" &&
        !(i > 0 && LIKE_IS_REAL_AFTER.has(tokens[i - 1]))
      )
        likes++;
    }
    if (likes) extra.like = likes;
  }
  return tally(tokens, FILLERS[lang] ?? [], extra);
}

export function hedges(text: string, lang: Lang): Tally {
  if (!LANG_INFO[lang].spaced) return tallyUnspaced(text, HEDGES[lang] ?? []);
  return tally(words(text, lang), HEDGES[lang] ?? []);
}

// ── structure heuristics ───────────────────────────────────────────────────

const POINT_CUES: Partial<Record<Lang, readonly string[]>> = {
  en: [
    "i recommend",
    "my recommendation",
    "i propose",
    "i suggest",
    "we should",
    "i think we should",
    "the answer is",
    "my view is",
    "i believe",
    "the short version",
    "bottom line",
    "in short",
    "my point is",
    "i'd say",
    "yes because",
    "no because",
  ],
  ms: [
    "cadangan saya",
    "saya cadangkan",
    "saya mencadangkan",
    "kita patut",
    "pendapat saya",
    "ringkasnya",
    "saya rasa kita patut",
    "jawapan saya",
  ],
};

const ASK_CUES: Partial<Record<Lang, readonly string[]>> = {
  en: [
    "i need",
    "we need",
    "what i need",
    "my ask",
    "i'm asking",
    "i am asking",
    "approve",
    "approval",
    "a decision",
    "sign off",
    "can we",
    "could we",
    "would you",
    "are you happy to",
    "can i get",
  ],
  ms: [
    "saya perlukan",
    "kita perlukan",
    "permintaan saya",
    "lulus",
    "kelulusan",
    "keputusan",
    "boleh kita",
    "boleh tuan",
    "boleh puan",
  ],
};

const QUESTION_BACK: Partial<Record<Lang, readonly string[]>> = {
  en: [
    "how about you",
    "what about you",
    "and you",
    "have you",
    "do you",
    "did you",
    "are you",
    "were you",
    "how was your",
    "what's yours",
    "what do you think",
  ],
  ms: [
    "awak pula",
    "anda pula",
    "macam mana dengan awak",
    "awak pernah",
    "anda pernah",
    "ada tak",
    "awak suka",
    "apa pendapat awak",
  ],
};

/** Joins words back into text the cue matcher can read. */
function joiner(lang: Lang): string {
  return LANG_INFO[lang].spaced ? " " : "";
}

/** The first fraction of a transcript, by word count. */
function head(tokens: readonly string[], fraction: number, lang: Lang): string {
  return tokens
    .slice(0, Math.max(8, Math.ceil(tokens.length * fraction)))
    .join(joiner(lang));
}

function tail(tokens: readonly string[], fraction: number, lang: Lang): string {
  return tokens
    .slice(-Math.max(8, Math.ceil(tokens.length * fraction)))
    .join(joiner(lang));
}

/** Whole-word matching where words have spaces, substring matching where they don't. */
function hasCue(
  text: string,
  cues: readonly string[] | undefined,
  lang: Lang,
): boolean {
  if (!cues?.length) return false;
  if (LANG_INFO[lang].spaced) return mentions(text, cues);
  const haystack = compact(text);
  return cues.some((cue) => haystack.includes(compact(cue)));
}

/** Did a recommendation or claim cue appear early (roughly the first 15 seconds of a minute)? */
export function pointFirst(text: string, lang: Lang): boolean {
  return hasCue(head(words(text, lang), 0.25, lang), POINT_CUES[lang], lang);
}

/** Did the talk close on something that asks for a decision or resource? */
export function madeTheAsk(text: string, lang: Lang): boolean {
  return hasCue(tail(words(text, lang), 0.2, lang), ASK_CUES[lang], lang);
}

/** Did small talk end by handing the conversation back? */
export function endedWithQuestion(text: string, lang: Lang): boolean {
  const tokens = words(text, lang);
  return hasCue(tokens.slice(-6).join(joiner(lang)), QUESTION_BACK[lang], lang);
}

/** Where a form first appears, as a fraction of the way through the talk; null if it never does. */
export function termPosition(
  text: string,
  forms: readonly string[],
): number | null {
  const tokens = words(text);
  for (let i = 0; i < tokens.length; i++) {
    for (const form of forms) {
      const parts = words(form);
      if (parts.length && parts.every((p, k) => tokens[i + k] === p))
        return tokens.length ? i / tokens.length : 0;
    }
  }
  return null;
}

/** Buzzword and cringe terms per minute, the jargon-density warning (plan §7.1). */
export const JARGON_WARN_PER_MIN = 4;

export function jargonPerMinute(
  text: string,
  terms: readonly Term[],
  spokeMs: number,
): { count: number; perMinute: number; used: string[] } {
  const loud: Register[] = ["buzzword", "cringe"];
  const tokens = words(text);
  let count = 0;
  const used: string[] = [];
  for (const term of terms) {
    if (!loud.includes(term.register)) continue;
    let n = 0;
    for (const form of term.forms)
      n += countPhrase(tokens, words(form).join(" "));
    if (n > 0) {
      count += n;
      used.push(term.term);
    }
  }
  const minutes = Math.max(spokeMs, 1) / 60_000;
  return { count, perMinute: Math.round((count / minutes) * 10) / 10, used };
}
