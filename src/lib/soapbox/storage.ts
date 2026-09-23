/**
 * What the page remembers between visits: the mode, the filters, the timings,
 * and one shuffle bag per deck. Browser storage only, and every read is
 * suspicious — a stored value is a string anybody can edit, and a private
 * window can throw on access.
 *
 * Nothing here is essential. If storage is unavailable the page works exactly
 * the same and simply forgets on reload.
 */

import { CATEGORIES } from "./categories";
import {
  DEFAULT_FILTERS,
  DEFAULT_TIMING,
  type Filters,
  PITCH_STRUCTURES,
  PREP_CHOICES,
  SPEAK_CHOICES,
  THINK_CHOICES,
  type Timing,
  type TimingKey,
} from "./session";
import { type Bag, restoreBag } from "./shuffleBag";
import {
  AUDIENCES,
  CORPORATE_DRILLS,
  DIFFICULTIES,
  LANGS,
  type Lang,
  MODES,
  type Mode,
  REGISTERS,
  ROLES,
  VOCAB_LEVELS,
} from "./types";

const PREFS_KEY = "soapbox:v1:prefs";
const BAG_PREFIX = "soapbox:v1:bag:";

export interface Prefs {
  lang: Lang;
  mode: Mode;
  filters: Filters;
  timings: Partial<Record<TimingKey, Timing>>;
  /** Per-drill on/off override for follow-up questions; absent means the default. */
  followUps: Partial<Record<TimingKey, boolean>>;
  /** Type the answer instead of speaking it (plan §9.11). */
  silent: boolean;
  /** Show curveballs and interruptions without reading them aloud. */
  muted: boolean;
  /** Record the talk on this device (plan §10.1). */
  record: boolean;
  /** Opt-in live transcript through the browser speech service (plan §10.2). */
  transcript: boolean;
  /** The live filler counter (plan §9.3). */
  buzzer: boolean;
}

export const DEFAULT_PREFS: Prefs = {
  lang: "en",
  mode: "random",
  filters: DEFAULT_FILTERS,
  timings: {},
  followUps: {},
  silent: false,
  muted: false,
  record: false,
  transcript: false,
  buzzer: false,
};

function read(key: string): unknown {
  try {
    const raw = window.localStorage.getItem(key);
    return raw === null ? null : JSON.parse(raw);
  } catch {
    return null;
  }
}

function write(key: string, value: unknown): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Full, blocked or private: remembering is a convenience, not a feature.
  }
}

const oneOf = <T extends string>(
  allowed: readonly T[],
  value: unknown,
  fallback: T,
): T =>
  typeof value === "string" && (allowed as readonly string[]).includes(value)
    ? (value as T)
    : fallback;

function category(
  mode: "random" | "interview" | "research",
  value: unknown,
): string {
  if (value === "all") return "all";
  return CATEGORIES.some((c) => c.mode === mode && c.id === value)
    ? (value as string)
    : "all";
}

function obj(value: unknown): Record<string, unknown> {
  return typeof value === "object" && value !== null
    ? (value as Record<string, unknown>)
    : {};
}

const DIFF_OR_ALL = ["all", ...DIFFICULTIES] as const;

/** Rebuild prefs field by field, keeping only values the page would have written itself. */
export function sanitizePrefs(stored: unknown): Prefs {
  const s = obj(stored);
  const f = obj(s.filters);
  const random = obj(f.random);
  const interview = obj(f.interview);
  const research = obj(f.research);
  const vocab = obj(f.vocab);
  const corporate = obj(f.corporate);

  const filters: Filters = {
    random: {
      category: category("random", random.category),
      difficulty: oneOf(DIFF_OR_ALL, random.difficulty, "all"),
    },
    interview: {
      category: category("interview", interview.category),
      difficulty: oneOf(DIFF_OR_ALL, interview.difficulty, "all"),
      role: oneOf(ROLES, interview.role, "general"),
    },
    research: {
      category: category("research", research.category),
      difficulty: oneOf(DIFF_OR_ALL, research.difficulty, "all"),
    },
    vocab: {
      level: oneOf(["all", ...VOCAB_LEVELS] as const, vocab.level, "all"),
    },
    corporate: {
      drill: oneOf(CORPORATE_DRILLS, corporate.drill, "jargon"),
      register: oneOf(
        ["all", ...REGISTERS] as const,
        corporate.register,
        "all",
      ),
      difficulty: oneOf(DIFF_OR_ALL, corporate.difficulty, "all"),
      audience: oneOf(AUDIENCES, corporate.audience, "manager"),
      structure: oneOf(PITCH_STRUCTURES, corporate.structure, "auto"),
    },
  };

  const timings: Partial<Record<TimingKey, Timing>> = {};
  const t = obj(s.timings);
  for (const key of Object.keys(DEFAULT_TIMING) as TimingKey[]) {
    const entry = obj(t[key]);
    const think = entry.thinkMs;
    const speak = entry.speakMs;
    if (
      (THINK_CHOICES as readonly unknown[]).includes(think) &&
      (SPEAK_CHOICES as readonly unknown[]).includes(speak)
    ) {
      const timing: Timing = {
        thinkMs: think as number,
        speakMs: speak as number,
      };
      if ((PREP_CHOICES as readonly unknown[]).includes(entry.prepMs))
        timing.prepMs = entry.prepMs as number;
      timings[key] = timing;
    }
  }

  const followUps: Partial<Record<TimingKey, boolean>> = {};
  const fu = obj(s.followUps);
  for (const key of Object.keys(DEFAULT_TIMING) as TimingKey[]) {
    if (typeof fu[key] === "boolean") followUps[key] = fu[key] as boolean;
  }

  return {
    lang: oneOf(LANGS, s.lang, "en"),
    mode: oneOf(MODES, s.mode, "random"),
    filters,
    timings,
    followUps,
    silent: s.silent === true,
    muted: s.muted === true,
    record: s.record === true,
    transcript: s.transcript === true,
    buzzer: s.buzzer === true,
  };
}

export function loadPrefs(): Prefs {
  return sanitizePrefs(read(PREFS_KEY));
}

export function savePrefs(prefs: Prefs): void {
  write(PREFS_KEY, prefs);
}

export function loadBag(
  deckKey: string,
  ids: readonly string[],
  seed: number,
): Bag {
  return restoreBag(read(BAG_PREFIX + deckKey), ids, seed);
}

export function saveBag(deckKey: string, bag: Bag): void {
  write(BAG_PREFIX + deckKey, bag);
}
