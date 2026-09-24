/**
 * One rep's review: everything the audio and the words say, assembled for the
 * Review panel (plan §10). Pure; the panel only formats it.
 *
 * A metric that does not apply is null, not zero: "you made the ask" means
 * nothing on a vocab word, and "no transcript" is not "no fillers".
 */

import {
  type Tally,
  endedWithQuestion,
  fillers,
  hedges,
  jargonPerMinute,
  madeTheAsk,
  paceNote,
  pointFirst,
  termPosition,
  words,
  wordsPerMinute,
} from "./analysis";
import type { LevelReport } from "./audio/levels";
import { LANG_INFO } from "./langs";
import type { Card, Lang, Mode, Term } from "./types";

export interface ReviewInput {
  lang: Lang;
  mode: Mode;
  card: Card | null;
  /** Speech transcript, null when the live transcript was off or unsupported. */
  transcript: string | null;
  /** The typed answer, when the visitor typed instead. */
  typed: string | null;
  spokeMs: number;
  levels: LevelReport | null;
  /** Terms in the current language, for the jargon count. */
  terms: readonly Term[];
}

export interface TermUse {
  term: string;
  used: boolean;
  /** 0..1 through the talk, when used. */
  position: number | null;
}

export interface Review {
  source: "speech" | "typed" | null;
  wordCount: number;
  wpm: number | null;
  pace: "slow" | "steady" | "fast" | null;
  fillers: Tally | null;
  hedges: Tally | null;
  firstSoundMs: number | null;
  longestPauseMs: number | null;
  pauseCount: number | null;
  pointFirst: boolean | null;
  ask: boolean | null;
  questionBack: boolean | null;
  term: TermUse | null;
  jargon: { count: number; perMinute: number; used: string[] } | null;
}

function targetOf(
  card: Card | null,
): { name: string; forms: readonly string[] } | null {
  if (!card) return null;
  if (card.kind === "term") return { name: card.term, forms: card.forms };
  if (card.kind === "word") return { name: card.headword, forms: card.forms };
  return null;
}

export function buildReview(input: ReviewInput): Review {
  const { lang, mode, card, spokeMs, levels } = input;
  const text = input.typed?.trim()
    ? input.typed
    : input.transcript?.trim()
      ? input.transcript
      : null;
  const source: Review["source"] = input.typed?.trim()
    ? "typed"
    : text
      ? "speech"
      : null;
  const wordCount = text ? words(text, lang).length : 0;
  // A typed answer has a word count but no speaking pace, and neither do
  // languages where words per minute isn't comparable (see langs.ts).
  const wpm =
    source === "speech" && LANG_INFO[lang].pace
      ? wordsPerMinute(wordCount, spokeMs)
      : null;
  const drill = card?.kind === "scenario" ? card.drill : null;
  const talkCard =
    card?.kind === "prompt" ||
    card?.kind === "scenario" ||
    card?.kind === "move";
  const target = targetOf(card);

  return {
    source,
    wordCount,
    wpm,
    pace: wpm === null ? null : paceNote(wpm),
    fillers: text ? fillers(text, lang) : null,
    hedges: text ? hedges(text, lang) : null,
    firstSoundMs: levels?.firstSoundMs ?? null,
    longestPauseMs: levels ? levels.longestPauseMs : null,
    pauseCount: levels ? levels.pauses.length : null,
    // A point-first check means something on a talk, not on a vocab sentence or small talk.
    pointFirst:
      text && talkCard && drill !== "smalltalk" ? pointFirst(text, lang) : null,
    ask: text && drill === "pitch" ? madeTheAsk(text, lang) : null,
    questionBack:
      text && drill === "smalltalk" ? endedWithQuestion(text, lang) : null,
    term:
      text && target
        ? {
            term: target.name,
            used: termPosition(text, target.forms) !== null,
            position: termPosition(text, target.forms),
          }
        : null,
    jargon:
      text && mode === "corporate"
        ? jargonPerMinute(text, input.terms, spokeMs)
        : null,
  };
}
