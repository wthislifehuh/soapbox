/**
 * The visitor's own modes, kept in this browser under the page's prefix, so
 * "Clear my data" forgets them with everything else. A downloaded file is the
 * backup; a link is the way to hand one to someone else.
 */

import type { Lang } from "../types";
import { type CustomDeck, sanitizeDeck } from "./deck";

const KEY = "soapbox:v1:decks";
export const LIBRARY_MAX = 50;

export function loadLibrary(fallbackLang: Lang = "en"): CustomDeck[] {
  try {
    const raw = window.localStorage.getItem(KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    const out: CustomDeck[] = [];
    for (const item of parsed) {
      const deck = sanitizeDeck(item, fallbackLang);
      if (deck) out.push(deck);
    }
    return out.slice(0, LIBRARY_MAX);
  } catch {
    return [];
  }
}

export function saveLibrary(decks: readonly CustomDeck[]): void {
  try {
    if (decks.length === 0) window.localStorage.removeItem(KEY);
    else
      window.localStorage.setItem(
        KEY,
        JSON.stringify(decks.slice(0, LIBRARY_MAX)),
      );
  } catch {
    // Full or blocked: the deck still plays this visit, and the file is the backup.
  }
}

/** Add or replace by id, newest first. */
export function upsertDeck(
  decks: readonly CustomDeck[],
  deck: CustomDeck,
): CustomDeck[] {
  return [deck, ...decks.filter((d) => d.id !== deck.id)].slice(0, LIBRARY_MAX);
}

export function removeDeck(
  decks: readonly CustomDeck[],
  id: string,
): CustomDeck[] {
  return decks.filter((d) => d.id !== id);
}

/** A deck as a downloadable file. */
export function deckFile(deck: CustomDeck): { name: string; blob: Blob } {
  const slug =
    deck.title
      .toLowerCase()
      .replace(/[^\p{L}\p{N}]+/gu, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 40) || "mode";
  const body = JSON.stringify({ soapbox: "deck", ...deck }, null, 2);
  return {
    name: `${slug}.soapbox.json`,
    blob: new Blob([body], { type: "application/json" }),
  };
}

/** A file's text to a deck, or null. The file's own id is kept, so re-importing replaces. */
export function deckFromFile(
  text: string,
  fallbackLang: Lang = "en",
): CustomDeck | null {
  try {
    const parsed = JSON.parse(text) as Record<string, unknown>;
    if (!parsed || parsed.soapbox !== "deck") return null;
    return sanitizeDeck(parsed, fallbackLang);
  } catch {
    return null;
  }
}
