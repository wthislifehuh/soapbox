/**
 * The page's own state, above the engine: which mode, which filters, how long
 * to think and speak, and which sheet lays it all out.
 *
 * Plan: §5, §6; surface brief "one machine, three sheets".
 *
 * Kept pure and out of the components so the rules that decide what a visitor
 * sees (a share link that opens the right mode, a timing default per drill)
 * are tested once here rather than rediscovered in JSX.
 */

import type { DeckFilter } from "./cards";
import { isPackLang } from "./types";
import type {
  Audience,
  Card,
  CorporateDrill,
  Difficulty,
  FrameworkId,
  Lang,
  Mode,
  Register,
  Role,
  VocabLevel,
} from "./types";

/** The structures Pitch It offers (plan §7.3). "auto" uses the scenario's own. */
export const PITCH_STRUCTURES = [
  "auto",
  "bluf",
  "scqa",
  "por",
  "pyramid",
] as const;
export type PitchStructure = (typeof PITCH_STRUCTURES)[number];

/** The three layouts. Every mode uses one; the parts inside are shared. */
export type Sheet = "stage" | "notebook" | "agenda";

export const SHEET_FOR: Readonly<Record<Mode, Sheet>> = {
  random: "stage",
  interview: "notebook",
  vocab: "notebook",
  research: "notebook",
  corporate: "agenda",
};

export interface Filters {
  random: { category: string; difficulty: Difficulty | "all" };
  interview: { category: string; difficulty: Difficulty | "all"; role: Role };
  research: { category: string; difficulty: Difficulty | "all" };
  vocab: { level: VocabLevel | "all" };
  corporate: {
    drill: CorporateDrill;
    register: Register | "all";
    difficulty: Difficulty | "all";
    /** Pitch It only: who you are pitching to. Changes the follow-ups, not the deck. */
    audience: Audience;
    /** Pitch It only: the structure to pitch in. */
    structure: PitchStructure;
  };
}

export const DEFAULT_FILTERS: Filters = {
  random: { category: "all", difficulty: "all" },
  interview: { category: "all", difficulty: "all", role: "general" },
  research: { category: "all", difficulty: "all" },
  vocab: { level: "all" },
  corporate: {
    drill: "jargon",
    register: "all",
    difficulty: "all",
    audience: "manager",
    structure: "auto",
  },
};

/**
 * The language a mode's cards come in. English and Bahasa Melayu have content
 * in every mode; a language pack brings its own Random topics, and the other
 * modes show English cards (the UI says so) until they are written.
 */
export function contentLang(mode: Mode, lang: Lang): Lang {
  if (!isPackLang(lang)) return lang;
  return mode === "random" ? lang : "en";
}

export function deckFilterFor(
  mode: Mode,
  filters: Filters,
  uiLang: Lang,
): DeckFilter {
  const lang = contentLang(mode, uiLang);
  switch (mode) {
    case "random":
    case "research":
      return { mode, lang, ...filters[mode] };
    case "interview":
      return { mode, lang, ...filters.interview };
    case "vocab":
      return { mode, lang, level: filters.vocab.level };
    case "corporate": {
      const { drill, register, difficulty } = filters.corporate;
      return { mode, lang, drill, register, difficulty };
    }
  }
}

// ── timing ─────────────────────────────────────────────────────────────────

export interface Timing {
  /** Deep Research's reading window. Absent means none. */
  prepMs?: number;
  thinkMs: number;
  speakMs: number;
}

export const PREP_CHOICES = [0, 300_000, 600_000, 900_000] as const;

export const THINK_CHOICES = [
  0, 5_000, 10_000, 15_000, 30_000, 60_000,
] as const;
export const SPEAK_CHOICES = [
  30_000, 45_000, 60_000, 90_000, 120_000, 180_000, 300_000,
] as const;

/**
 * Timings are remembered per drill, not per mode: forty-five seconds is right
 * for a jargon line and far too short for a pitch.
 */
export type TimingKey =
  | Exclude<Mode, "corporate">
  | `corporate.${CorporateDrill}`;

export function timingKey(mode: Mode, filters: Filters): TimingKey {
  return mode === "corporate" ? `corporate.${filters.corporate.drill}` : mode;
}

export const DEFAULT_TIMING: Readonly<Record<TimingKey, Timing>> = {
  random: { thinkMs: 15_000, speakMs: 60_000 },
  interview: { thinkMs: 30_000, speakMs: 120_000 },
  vocab: { thinkMs: 10_000, speakMs: 30_000 },
  research: { prepMs: 600_000, thinkMs: 30_000, speakMs: 180_000 },
  "corporate.jargon": { thinkMs: 15_000, speakMs: 45_000 },
  "corporate.moves": { thinkMs: 10_000, speakMs: 30_000 },
  "corporate.pitch": { thinkMs: 30_000, speakMs: 90_000 },
  "corporate.hotseat": { thinkMs: 15_000, speakMs: 60_000 },
  "corporate.smalltalk": { thinkMs: 5_000, speakMs: 45_000 },
};

/**
 * How many follow-up questions a rep asks by default (plan §5). Corporate
 * and Interview default on, because the question after the answer is where
 * meetings and interviews are won. Hot Seat asks none afterwards: it
 * interrupts during the talk instead.
 */
export const DEFAULT_FOLLOW_UPS: Readonly<Record<TimingKey, number>> = {
  random: 0,
  interview: 1,
  vocab: 0,
  research: 1,
  "corporate.jargon": 0,
  "corporate.moves": 0,
  "corporate.pitch": 2,
  "corporate.hotseat": 0,
  "corporate.smalltalk": 1,
};

/** The follow-up count for a rep, given the visitor's on/off override. */
export function followUpCount(
  key: TimingKey,
  override: boolean | undefined,
): number {
  const base = DEFAULT_FOLLOW_UPS[key];
  if (override === undefined) return base;
  return override ? Math.max(1, base) : 0;
}

/** Hot Seat interrupts twice during the talk; nothing else interrupts at all. */
export function interruptionCount(mode: Mode, filters: Filters): number {
  return mode === "corporate" && filters.corporate.drill === "hotseat" ? 2 : 0;
}

/** The framework a pitch uses: the chosen structure, or the card's own. */
export function pitchFramework(
  structure: PitchStructure,
  fallback: FrameworkId | null,
): FrameworkId | null {
  return structure === "auto" ? fallback : structure;
}

/** "0:45", "1:00", "5:00". */
export function clock(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

/** "15 seconds", "1 minute", "90 seconds", "3 minutes": for sentences, not for clocks. */
export function spokenDuration(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s < 60 || s % 60 !== 0) return `${s} second${s === 1 ? "" : "s"}`;
  const m = s / 60;
  return `${m} minute${m === 1 ? "" : "s"}`;
}

/** "15s", "1 min", "90s". For compact pills. */
export function shortDuration(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s === 0) return "none";
  if (s < 60 || s % 60 !== 0) return `${s}s`;
  return `${s / 60} min`;
}

// ── share links ────────────────────────────────────────────────────────────

/**
 * Where a shared card lives: its mode, and the filters that make sure the
 * card is actually in the deck the page opens. The category is set to the
 * card's own and every narrower filter is widened, so a link to a hard sales
 * question never lands on a deck that excludes it.
 */
export function placeCard(
  card: Card,
  filters: Filters,
): { mode: Mode; filters: Filters } {
  switch (card.kind) {
    case "prompt":
      if (card.mode === "interview") {
        return {
          mode: "interview",
          filters: {
            ...filters,
            interview: {
              category: card.category,
              difficulty: "all",
              role: "general",
            },
          },
        };
      }
      // A custom card is placed by its deck, not by filters (custom/deck.ts).
      if (card.mode === "custom") return { mode: "random", filters };
      return {
        mode: card.mode,
        filters: {
          ...filters,
          [card.mode]: { category: card.category, difficulty: "all" },
        },
      };
    case "word":
      return {
        mode: "vocab",
        filters: { ...filters, vocab: { level: card.level } },
      };
    case "term":
      return {
        mode: "corporate",
        filters: {
          ...filters,
          corporate: {
            ...filters.corporate,
            drill: "jargon",
            register: "all",
            difficulty: "all",
          },
        },
      };
    case "move":
      return {
        mode: "corporate",
        filters: {
          ...filters,
          corporate: {
            ...filters.corporate,
            drill: "moves",
            register: "all",
            difficulty: "all",
          },
        },
      };
    case "scenario":
      return {
        mode: "corporate",
        filters: {
          ...filters,
          corporate: {
            ...filters.corporate,
            drill: card.drill,
            register: "all",
            difficulty: "all",
          },
        },
      };
  }
}

/** The situation a term or move card asks you to handle, chosen by how many times the deck has gone round. */
export function scenarioFor(card: Card, round: number): string | null {
  if (card.kind !== "term" && card.kind !== "move") return null;
  const list = card.scenarios;
  return list.length === 0 ? null : list[Math.abs(round) % list.length];
}
