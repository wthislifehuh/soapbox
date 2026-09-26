/**
 * Custom modes: a deck of someone's own topics, like an oral test or a concept
 * check, played on the same machine as the built-in modes.
 *
 * There are no accounts, so a deck lives in three places, none of them ours:
 * inside the share link (see codec.ts), in the visitor's browser (library.ts),
 * and in a file they can download. Everything that arrives from a link or a
 * file is untrusted, so `sanitizeDeck` rebuilds a deck from scratch, keeping
 * only what fits the shape and the limits below.
 */

import {
  PREP_CHOICES,
  SPEAK_CHOICES,
  THINK_CHOICES,
  type Timing,
} from "../session";
import {
  FRAMEWORK_IDS,
  type FrameworkId,
  LANGS,
  type Lang,
  type Prompt,
} from "../types";

export const SHEETS = ["notebook", "stage", "agenda"] as const;
export type CustomSheet = (typeof SHEETS)[number];

export interface CustomTopic {
  text: string;
  /** Cue-card points shown under the topic ("where it is", "why you'd go"). */
  cues: string[];
}

export interface CustomDeck {
  v: 1;
  /** Local id; a copy saved from a link gets a fresh one. */
  id: string;
  title: string;
  sheet: CustomSheet;
  /** The language the topics are written in, for speech and the review. */
  lang: Lang;
  timing: Timing;
  framework: FrameworkId | null;
  topics: CustomTopic[];
  /** The teacher's own follow-up questions, asked after the talk. */
  followUps: string[];
  /** How many follow-ups each rep asks (0–3). */
  ask: number;
}

export const LIMITS = {
  title: 80,
  topics: 100,
  topic: 240,
  cues: 8,
  cue: 140,
  followUps: 40,
  followUp: 200,
  ask: 3,
} as const;

export function newDeckId(): string {
  const bytes = new Uint8Array(8);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
}

function clean(v: unknown, max: number): string {
  return typeof v === "string"
    ? v.replace(/\s+/g, " ").trim().slice(0, max)
    : "";
}

function nearest(
  v: unknown,
  choices: readonly number[],
  fallback: number,
): number {
  if (typeof v !== "number" || !Number.isFinite(v)) return fallback;
  return choices.reduce((best, c) =>
    Math.abs(c - v) < Math.abs(best - v) ? c : best,
  );
}

/** Rebuild a deck from anything, or null when there is nothing to play. */
export function sanitizeDeck(
  raw: unknown,
  fallbackLang: Lang = "en",
): CustomDeck | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const topics: CustomTopic[] = [];
  if (Array.isArray(r.topics)) {
    for (const t of r.topics) {
      if (topics.length >= LIMITS.topics) break;
      const o = (t && typeof t === "object" ? t : { text: t }) as Record<
        string,
        unknown
      >;
      const text = clean(o.text, LIMITS.topic);
      if (!text) continue;
      const cues = Array.isArray(o.cues)
        ? o.cues
            .map((c) => clean(c, LIMITS.cue))
            .filter(Boolean)
            .slice(0, LIMITS.cues)
        : [];
      topics.push({ text, cues });
    }
  }
  if (topics.length === 0) return null;
  const t = (
    r.timing && typeof r.timing === "object" ? r.timing : {}
  ) as Record<string, unknown>;
  const prep = nearest(t.prepMs, PREP_CHOICES, 0);
  const followUps = Array.isArray(r.followUps)
    ? r.followUps
        .map((q) => clean(q, LIMITS.followUp))
        .filter(Boolean)
        .slice(0, LIMITS.followUps)
    : [];
  const ask =
    typeof r.ask === "number" && Number.isFinite(r.ask)
      ? Math.max(0, Math.min(LIMITS.ask, Math.round(r.ask)))
      : followUps.length > 0
        ? 1
        : 0;
  return {
    v: 1,
    id:
      typeof r.id === "string" && /^[a-f0-9]{16}$/.test(r.id)
        ? r.id
        : newDeckId(),
    title: clean(r.title, LIMITS.title) || "Untitled",
    sheet: SHEETS.includes(r.sheet as CustomSheet)
      ? (r.sheet as CustomSheet)
      : "notebook",
    lang: LANGS.includes(r.lang as Lang) ? (r.lang as Lang) : fallbackLang,
    timing: {
      ...(prep > 0 ? { prepMs: prep } : {}),
      thinkMs: nearest(t.thinkMs, THINK_CHOICES, 30_000),
      speakMs: nearest(t.speakMs, SPEAK_CHOICES, 60_000),
    },
    framework: FRAMEWORK_IDS.includes(r.framework as FrameworkId)
      ? (r.framework as FrameworkId)
      : null,
    topics,
    followUps,
    ask,
  };
}

// ── the topics box: one topic per line, "-" lines are cues ─────────────────

const CUE = /^\s*[-–—•*]\s*/;

export function parseTopics(text: string): CustomTopic[] {
  const out: CustomTopic[] = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line.trim()) continue;
    if (CUE.test(line)) {
      const cue = clean(line.replace(CUE, ""), LIMITS.cue);
      const last = out[out.length - 1];
      if (cue && last && last.cues.length < LIMITS.cues) last.cues.push(cue);
      continue;
    }
    if (out.length >= LIMITS.topics) break;
    const topic = clean(line, LIMITS.topic);
    if (topic) out.push({ text: topic, cues: [] });
  }
  return out;
}

export function formatTopics(topics: readonly CustomTopic[]): string {
  return topics
    .map((t) => [t.text, ...t.cues.map((c) => `- ${c}`)].join("\n"))
    .join("\n");
}

export function parseLines(text: string, max: number, each: number): string[] {
  return text
    .split(/\r?\n/)
    .map((l) => clean(l, each))
    .filter(Boolean)
    .slice(0, max);
}

// ── onto the machine ────────────────────────────────────────────────────────

/** A deck's topics as cards the reel can spin. Ids are stable per deck and position. */
export function deckCards(deck: CustomDeck): Prompt[] {
  return deck.topics.map((t, i) => ({
    kind: "prompt",
    id: `custom.${deck.id}.${String(i + 1).padStart(3, "0")}`,
    lang: deck.lang,
    mode: "custom",
    category: deck.title,
    difficulty: "medium",
    text: t.text,
    ...(t.cues.length ? { cues: t.cues } : {}),
    ...(deck.framework ? { framework: deck.framework } : {}),
    ...(deck.followUps.length ? { curveballs: deck.followUps } : {}),
  }));
}

/** A short fingerprint of what a deck plays, so an edited deck gets a fresh shuffle bag. */
export function deckFingerprint(deck: CustomDeck): string {
  const src = JSON.stringify(deck.topics);
  let h = 2166136261;
  for (let i = 0; i < src.length; i++) {
    h ^= src.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0).toString(36);
}
