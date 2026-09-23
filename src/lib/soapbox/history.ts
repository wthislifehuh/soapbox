/**
 * The progress log (plan §9.7): one line per finished rep, kept on this
 * device only. Nothing is uploaded, and "Clear my data" forgets all of it.
 *
 * A rep's line is keyed by the moment it started, so the recording and the
 * transcript, which arrive a beat after the review opens, update the same line
 * instead of adding a second one.
 *
 * Like every stored value on this page, what comes back from storage is
 * treated as untrusted: a line that doesn't parse is dropped, not repaired.
 */

import type { Review } from "./review";
import { type Finish, finishFor } from "./timing";
import { LANGS, type Lang, MODES, type Mode } from "./types";

const HISTORY_KEY = "soapbox:v1:history";
const PREFIX = "soapbox:";

/** About a year of daily use; older lines fall off the front. */
export const HISTORY_MAX = 400;

/** Below this, a per-minute rate says more about rounding than about you. */
const RATE_MIN_MS = 10_000;

export interface RepRecord {
  /** When the rep started, and the line's id. */
  at: number;
  lang: Lang;
  mode: Mode;
  card: string | null;
  spokeMs: number;
  targetMs: number;
  finish: Finish;
  firstSoundMs: number | null;
  wpm: number | null;
  fillersPerMin: number | null;
  /** Whether the target term or word came up, when the card had one. */
  termUsed: boolean | null;
  /** The day key, when the rep was that day's Daily Soapbox. */
  daily: string | null;
}

export interface RecordInput {
  at: number;
  lang: Lang;
  mode: Mode;
  card: string | null;
  spokeMs: number;
  targetMs: number;
  review: Review;
  daily: string | null;
}

export function toRecord(input: RecordInput): RepRecord {
  const { review, spokeMs } = input;
  return {
    at: input.at,
    lang: input.lang,
    mode: input.mode,
    card: input.card,
    spokeMs,
    targetMs: input.targetMs,
    finish: finishFor(spokeMs, input.targetMs),
    firstSoundMs: review.firstSoundMs,
    wpm: review.wpm,
    fillersPerMin:
      review.fillers && spokeMs >= RATE_MIN_MS
        ? Math.round((review.fillers.total / (spokeMs / 60_000)) * 10) / 10
        : null,
    termUsed: review.term ? review.term.used : null,
    daily: input.daily,
  };
}

/** Add a line, or replace the one from the same rep; oldest first, capped. */
export function upsertRecord(
  list: readonly RepRecord[],
  record: RepRecord,
): RepRecord[] {
  const rest = list.filter((r) => r.at !== record.at);
  rest.push(record);
  rest.sort((a, b) => a.at - b.at);
  return rest.slice(-HISTORY_MAX);
}

// ── reading it back ─────────────────────────────────────────────────────────

export type Metric = "firstSoundMs" | "wpm" | "fillersPerMin";

/** The last `limit` values of a metric, oldest first, skipping reps without it. */
export function series(
  list: readonly RepRecord[],
  metric: Metric,
  limit = 20,
): number[] {
  const values: number[] = [];
  for (const r of list) {
    const v = r[metric];
    if (typeof v === "number" && Number.isFinite(v)) values.push(v);
  }
  return values.slice(-limit);
}

/** How the last `limit` talks finished, oldest first. */
export function finishes(list: readonly RepRecord[], limit = 20): Finish[] {
  return list.slice(-limit).map((r) => r.finish);
}

export function median(values: readonly number[]): number | null {
  if (values.length === 0) return null;
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

/** The days on which the Daily Soapbox was done. */
export function dailyDays(list: readonly RepRecord[]): Set<string> {
  const days = new Set<string>();
  for (const r of list) if (r.daily) days.add(r.daily);
  return days;
}

// ── storage ─────────────────────────────────────────────────────────────────

const FINISHES: readonly Finish[] = ["short", "on-time", "over"];
const DAY = /^\d{4}-\d{2}-\d{2}$/;

function num(v: unknown): number | null {
  return typeof v === "number" && Number.isFinite(v) && v >= 0 ? v : null;
}

export function sanitizeRecord(raw: unknown): RepRecord | null {
  if (!raw || typeof raw !== "object") return null;
  const r = raw as Record<string, unknown>;
  const at = num(r.at);
  const spokeMs = num(r.spokeMs);
  const targetMs = num(r.targetMs);
  if (at === null || spokeMs === null || targetMs === null) return null;
  if (!LANGS.includes(r.lang as Lang) || !MODES.includes(r.mode as Mode))
    return null;
  return {
    at,
    lang: r.lang as Lang,
    mode: r.mode as Mode,
    card: typeof r.card === "string" ? r.card : null,
    spokeMs,
    targetMs,
    finish: FINISHES.includes(r.finish as Finish)
      ? (r.finish as Finish)
      : finishFor(spokeMs, targetMs),
    firstSoundMs: num(r.firstSoundMs),
    wpm: num(r.wpm),
    fillersPerMin: num(r.fillersPerMin),
    termUsed: typeof r.termUsed === "boolean" ? r.termUsed : null,
    daily: typeof r.daily === "string" && DAY.test(r.daily) ? r.daily : null,
  };
}

export function loadHistory(): RepRecord[] {
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const out: RepRecord[] = [];
    for (const item of parsed) {
      const r = sanitizeRecord(item);
      if (r) out.push(r);
    }
    out.sort((a, b) => a.at - b.at);
    return out.slice(-HISTORY_MAX);
  } catch {
    return [];
  }
}

export function saveHistory(list: readonly RepRecord[]): void {
  try {
    if (list.length === 0) window.localStorage.removeItem(HISTORY_KEY);
    else window.localStorage.setItem(HISTORY_KEY, JSON.stringify(list));
  } catch {
    // Full or blocked: the log simply isn't kept this time.
  }
}

/**
 * Forget everything this page stored: history, streak, research notes,
 * settings and shuffle bags. Returns how many entries went.
 */
export function clearSoapboxData(): number {
  try {
    const store = window.localStorage;
    const keys: string[] = [];
    for (let i = 0; i < store.length; i++) {
      const k = store.key(i);
      if (k?.startsWith(PREFIX)) keys.push(k);
    }
    for (const k of keys) store.removeItem(k);
    return keys.length;
  } catch {
    return 0;
  }
}
