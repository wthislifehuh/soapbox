/**
 * The Daily Soapbox (plan §9.6): one prompt a day, the same for everyone who
 * opens the page in that language. There are no accounts, so the streak lives
 * on the device, in the progress log.
 *
 * The day turns over at midnight in Malaysia, where the site lives, so the
 * whole country gets the same prompt on the same calendar day. Prompts come
 * from the Random deck in a seeded order that doesn't repeat until the deck
 * has been used up.
 */

import { rng } from "@/lib/typewright/rng";
import { ALL_CARDS } from "./cards";
import { LANG_INFO } from "./langs";
import { LANGS, type Lang } from "./types";

export const DAILY_TIME_ZONE = "Asia/Kuala_Lumpur";
const SALT = 0x50a9b0c5;
const DAY_MS = 86_400_000;

/** "YYYY-MM-DD" for an instant, on the Malaysian calendar. */
export function dayKey(at: Date): string {
  // en-CA formats as YYYY-MM-DD.
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: DAILY_TIME_ZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(at);
}

/** Days since 1970-01-01 for a day key. */
export function dayNumber(key: string): number {
  const [y, m, d] = key.split("-").map(Number);
  return Math.round(Date.UTC(y, m - 1, d) / DAY_MS);
}

export function previousDay(key: string): string {
  return new Date((dayNumber(key) - 1) * DAY_MS).toISOString().slice(0, 10);
}

function pool(lang: Lang): string[] {
  return ALL_CARDS.filter(
    (c) => c.kind === "prompt" && c.mode === "random" && c.lang === lang,
  )
    .map((c) => c.id)
    .sort();
}

function shuffled(ids: readonly string[], seed: number): string[] {
  const out = [...ids];
  const rand = rng(seed);
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** The card id for a day, or null when the language has no Random prompts. */
export function dailyCardId(key: string, lang: Lang): string | null {
  const ids = pool(lang);
  if (ids.length === 0) return null;
  const day = dayNumber(key);
  const cycle = Math.floor(day / ids.length);
  // English and Bahasa Melayu keep the seeds they shipped with, so adding
  // languages never changed anyone's prompt of the day.
  const salt =
    lang === "en" ? 0 : lang === "ms" ? 1 : 100 + LANGS.indexOf(lang);
  const order = shuffled(ids, (SALT ^ (cycle * 2 + salt)) >>> 0);
  return order[day % ids.length];
}

export interface Streak {
  /** Days in a row up to today, or up to yesterday if today isn't done yet. */
  current: number;
  best: number;
  doneToday: boolean;
}

export function streak(days: ReadonlySet<string>, today: string): Streak {
  const doneToday = days.has(today);
  let current = 0;
  let cursor = doneToday ? today : previousDay(today);
  while (days.has(cursor)) {
    current++;
    cursor = previousDay(cursor);
  }
  let best = 0;
  let run = 0;
  let last: number | null = null;
  for (const n of [...days].map(dayNumber).sort((a, b) => a - b)) {
    run = last !== null && n === last + 1 ? run + 1 : 1;
    best = Math.max(best, run);
    last = n;
  }
  return { current, best, doneToday };
}

/** "24 Sep 2026", in the page's language. */
export function formatDay(key: string, lang: Lang): string {
  return new Date(dayNumber(key) * DAY_MS).toLocaleDateString(
    LANG_INFO[lang].locale,
    { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" },
  );
}
