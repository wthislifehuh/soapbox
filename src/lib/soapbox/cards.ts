/**
 * The card registry: every corpus in one place, and the decks the reel spins.
 *
 * Plan: §5, §6, §13
 *
 * A deck is the list of cards a filter selects, in a stable order, so that a
 * shuffle bag built on it can be stored and restored. When a filter combination
 * selects nothing ("hard" in a category with no hard prompts, a role with no
 * tagged questions), the deck relaxes that filter and says so, rather than
 * showing an empty reel. The UI turns `relaxed` into a one-line note.
 */

import { randInt, rng } from "@/lib/typewright/rng";
import { CORPORATE_DRILL_INFO, categoryFor } from "./categories";
import { TERMS_EN } from "./corpora/corporate";
import { CURVEBALLS_EN } from "./corpora/curveballs";
import { INTERVIEW_EN } from "./corpora/interview";
import { MOVES_EN } from "./corpora/moves";
import { TERMS_MS } from "./corpora/ms/corporate";
import { CURVEBALLS_MS } from "./corpora/ms/curveballs";
import { INTERVIEW_MS } from "./corpora/ms/interview";
import { MOVES_MS } from "./corpora/ms/moves";
import { RESEARCH_MS } from "./corpora/ms/research";
import { SCENARIOS_MS } from "./corpora/ms/scenarios";
import { TOPICS_MS } from "./corpora/ms/topics";
import { VOCAB_MS } from "./corpora/ms/vocab";
import { RESEARCH_EN } from "./corpora/research";
import { SCENARIOS_EN } from "./corpora/scenarios";
import { TOPICS_EN } from "./corpora/topics";
import { VOCAB_EN } from "./corpora/vocab";
import { LANGS } from "./types";
import type {
  Audience,
  BuiltinPromptMode,
  Card,
  CorporateDrill,
  Curveball,
  CurveballPool,
  Difficulty,
  FrameworkId,
  Lang,
  Register,
  Role,
  VocabLevel,
} from "./types";

/**
 * Every card the page knows. English and Bahasa Melayu are built in; a
 * language pack appends its cards when it loads (`registerCards`), so this is
 * one live list rather than a fixed one.
 */
const REGISTRY: Card[] = [
  ...TOPICS_EN,
  ...INTERVIEW_EN,
  ...RESEARCH_EN,
  ...VOCAB_EN,
  ...TERMS_EN,
  ...MOVES_EN,
  ...SCENARIOS_EN,
  ...TOPICS_MS,
  ...INTERVIEW_MS,
  ...RESEARCH_MS,
  ...VOCAB_MS,
  ...TERMS_MS,
  ...MOVES_MS,
  ...SCENARIOS_MS,
];

const CURVEBALL_REGISTRY: Curveball[] = [...CURVEBALLS_EN, ...CURVEBALLS_MS];

export const ALL_CARDS: readonly Card[] = REGISTRY;
export const ALL_CURVEBALLS: readonly Curveball[] = CURVEBALL_REGISTRY;

const BY_ID = new Map<string, Card>(REGISTRY.map((card) => [card.id, card]));

/** Add a language pack's cards. Ids already known are skipped, so it is safe to call twice. */
export function registerCards(cards: readonly Card[]): void {
  for (const card of cards) {
    if (BY_ID.has(card.id)) continue;
    REGISTRY.push(card);
    BY_ID.set(card.id, card);
  }
}

/**
 * Swap every card under an id prefix for a new set. A custom deck keeps its
 * ids (deck id and position) when edited, so its cards are replaced rather
 * than added.
 */
export function replaceCards(prefix: string, cards: readonly Card[]): void {
  for (let i = REGISTRY.length - 1; i >= 0; i--) {
    if (REGISTRY[i].id.startsWith(prefix)) {
      BY_ID.delete(REGISTRY[i].id);
      REGISTRY.splice(i, 1);
    }
  }
  for (const card of cards) {
    REGISTRY.push(card);
    BY_ID.set(card.id, card);
  }
}

export function registerCurveballs(curveballs: readonly Curveball[]): void {
  const known = new Set(CURVEBALL_REGISTRY.map((cb) => cb.id));
  for (const cb of curveballs)
    if (!known.has(cb.id)) CURVEBALL_REGISTRY.push(cb);
}

/** Look up a card from a share link. Unknown ids return undefined, never throw. */
export function cardById(id: string): Card | undefined {
  return BY_ID.get(id);
}

/** The line the reel shows for a card. */
export function cardText(card: Card): string {
  switch (card.kind) {
    case "prompt":
    case "scenario":
      return card.text;
    case "term":
      return card.term;
    case "word":
      return card.headword;
    case "move":
      return card.name;
  }
}

export type DeckFilter =
  | {
      mode: BuiltinPromptMode;
      lang: Lang;
      category: string | "all";
      difficulty: Difficulty | "all";
      /** Interview only. `general` (or absent) means every question. */
      role?: Role;
    }
  | { mode: "vocab"; lang: Lang; level: VocabLevel | "all" }
  | {
      mode: "corporate";
      lang: Lang;
      drill: CorporateDrill;
      /** Jargon Drill only. */
      register?: Register | "all";
      /** Pitch, Hot Seat and Small Talk only. */
      difficulty?: Difficulty | "all";
    };

export type Relaxed = "difficulty" | "role" | "register";

export interface Deck {
  cards: readonly Card[];
  relaxed: readonly Relaxed[];
}

const CORPORATE_KIND: Readonly<Record<CorporateDrill, Card["kind"]>> = {
  jargon: "term",
  moves: "move",
  pitch: "scenario",
  hotseat: "scenario",
  smalltalk: "scenario",
};

function select(filter: DeckFilter, skip: ReadonlySet<Relaxed>): Card[] {
  return ALL_CARDS.filter((card) => {
    if (card.lang !== filter.lang) return false;
    switch (filter.mode) {
      case "random":
      case "interview":
      case "research": {
        if (card.kind !== "prompt" || card.mode !== filter.mode) return false;
        if (filter.category !== "all" && card.category !== filter.category)
          return false;
        if (
          !skip.has("difficulty") &&
          filter.difficulty !== "all" &&
          card.difficulty !== filter.difficulty
        ) {
          return false;
        }
        const role = filter.role ?? "general";
        if (
          !skip.has("role") &&
          role !== "general" &&
          card.roles &&
          !card.roles.includes(role)
        )
          return false;
        return true;
      }
      case "vocab":
        return (
          card.kind === "word" &&
          (filter.level === "all" || card.level === filter.level)
        );
      case "corporate": {
        if (card.kind !== CORPORATE_KIND[filter.drill]) return false;
        if (card.kind === "scenario") {
          if (card.drill !== filter.drill) return false;
          const difficulty = filter.difficulty ?? "all";
          if (
            !skip.has("difficulty") &&
            difficulty !== "all" &&
            card.difficulty !== difficulty
          )
            return false;
        }
        if (card.kind === "term") {
          const register = filter.register ?? "all";
          if (
            !skip.has("register") &&
            register !== "all" &&
            card.register !== register
          )
            return false;
        }
        return true;
      }
    }
  });
}

/** The order filters give way when a combination is empty: the narrowest first. */
const RELAX_ORDER: readonly Relaxed[] = ["difficulty", "role", "register"];

/** The filters this deck actually narrows by, so only those can be relaxed. */
function activeFilters(filter: DeckFilter): Relaxed[] {
  const active: Relaxed[] = [];
  if (filter.mode !== "vocab" && (filter.difficulty ?? "all") !== "all") {
    active.push("difficulty");
  }
  if (filter.mode === "interview" && (filter.role ?? "general") !== "general")
    active.push("role");
  if (filter.mode === "corporate" && (filter.register ?? "all") !== "all")
    active.push("register");
  return RELAX_ORDER.filter((r) => active.includes(r));
}

export function resolveDeck(filter: DeckFilter): Deck {
  const exact = select(filter, new Set());
  if (exact.length > 0) return { cards: exact, relaxed: [] };

  // Give way one filter at a time until something matches…
  const active = activeFilters(filter);
  const skip = new Set<Relaxed>();
  let cards: Card[] = [];
  for (const next of active) {
    skip.add(next);
    cards = select(filter, skip);
    if (cards.length > 0) break;
  }
  if (cards.length === 0) return { cards: [], relaxed: [] };

  // …then put back any filter that did not need to go. Asking for "hard" and
  // "sales" in a category with no sales questions should keep "hard".
  for (const r of [...skip]) {
    skip.delete(r);
    const narrower = select(filter, skip);
    if (narrower.length > 0) cards = narrower;
    else skip.add(r);
  }
  return { cards, relaxed: RELAX_ORDER.filter((r) => skip.has(r)) };
}

/** A stable key for a filter, so the UI keeps one shuffle bag per deck. */
export function deckKey(filter: DeckFilter): string {
  switch (filter.mode) {
    case "random":
    case "interview":
    case "research":
      return [
        filter.lang,
        filter.mode,
        filter.category,
        filter.difficulty,
        filter.role ?? "general",
      ].join("|");
    case "vocab":
      return [filter.lang, filter.mode, filter.level].join("|");
    case "corporate":
      return [
        filter.lang,
        filter.mode,
        filter.drill,
        filter.register ?? "all",
        filter.difficulty ?? "all",
      ].join("|");
  }
}

/** The framework card to show beside a card, or null when the card is not a talk. */
export function frameworkFor(card: Card): FrameworkId | null {
  switch (card.kind) {
    case "prompt":
      return (
        card.framework ??
        categoryFor(card.mode, card.category)?.framework ??
        null
      );
    case "scenario":
      return card.framework ?? CORPORATE_DRILL_INFO[card.drill].framework;
    default:
      return null;
  }
}

function poolFor(card: Card, audience: Audience): CurveballPool | null {
  switch (card.kind) {
    case "prompt":
      // A custom deck asks its own questions first, then general ones.
      return card.mode === "random" || card.mode === "custom"
        ? "general"
        : card.mode;
    case "scenario":
      if (card.drill === "pitch") return `audience:${audience}`;
      return card.drill;
    case "term":
    case "move":
      return "general";
    case "word":
      return null;
  }
}

/**
 * Follow-ups for a card: its own first, then its pool, in the card's language.
 * A language with no curveballs yet returns only the card's own, never another
 * language's; a Bahasa Melayu rep interrupted in English would be worse than none.
 */
export function curveballsFor(
  card: Card,
  audience: Audience = "manager",
): readonly string[] {
  const own =
    card.kind === "prompt" || card.kind === "scenario"
      ? (card.curveballs ?? [])
      : [];
  const pool = poolFor(card, audience);
  const pooled = pool
    ? ALL_CURVEBALLS.filter(
        (cb) => cb.lang === card.lang && cb.pool === pool,
      ).map((cb) => cb.text)
    : [];
  return [...own, ...pooled];
}

/**
 * The follow-ups one rep will actually ask: the card's own first, in order,
 * then the rest of its pool in a seeded shuffle, without repeats. Seeded so a
 * rep's questions are fixed when it starts and do not reshuffle on re-render.
 */
export function pickCurveballs(
  card: Card,
  count: number,
  seed: number,
  audience: Audience = "manager",
): string[] {
  if (count <= 0) return [];
  const own =
    card.kind === "prompt" || card.kind === "scenario"
      ? [...(card.curveballs ?? [])]
      : [];
  const rest = curveballsFor(card, audience).filter((t) => !own.includes(t));
  const rand = rng(seed);
  for (let i = rest.length - 1; i > 0; i--) {
    const j = randInt(rand, i + 1);
    [rest[i], rest[j]] = [rest[j], rest[i]];
  }
  return [...new Set([...own, ...rest])].slice(0, count);
}

/** Interruptions for a Hot Seat talk: always drawn from the hot-seat pool. */
export function pickInterruptions(
  card: Card,
  count: number,
  seed: number,
): string[] {
  if (count <= 0) return [];
  const pool = ALL_CURVEBALLS.filter(
    (cb) => cb.lang === card.lang && cb.pool === "hotseat",
  ).map((cb) => cb.text);
  const rand = rng(seed ^ 0x5bd1e995);
  for (let i = pool.length - 1; i > 0; i--) {
    const j = randInt(rand, i + 1);
    [pool[i], pool[j]] = [pool[j], pool[i]];
  }
  return pool.slice(0, count);
}

/**
 * A card id in another language, when that language has a matching card.
 * Meeting moves share their slug across languages (`corp.move.x` and
 * `ms.corp.move.x`), so a workout that pins a move finds it in either.
 */
export function inLang(id: string, lang: Card["lang"]): string {
  const prefix = LANGS.find((l) => l !== "en" && id.startsWith(`${l}.`));
  const bare = prefix ? id.slice(prefix.length + 1) : id;
  const candidate = lang === "en" ? bare : `${lang}.${bare}`;
  return BY_ID.has(candidate) ? candidate : id;
}
