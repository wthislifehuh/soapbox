"use client";

/**
 * /soapbox — the practice machine.
 *
 * Plan: §5 (the loop), §6–7 (modes); surface brief
 * "one machine, three sheets".
 *
 * This component owns state and nothing visual: which mode, which deck, one
 * shuffle bag per deck, the rep clock, the keyboard, share links and
 * announcements. It builds the parts once and hands them to whichever sheet
 * the mode uses.
 *
 * Everything that touches the browser (storage, the URL, the clock) happens
 * after mount. The server renders the default Random sheet with an empty
 * drum, which is also exactly what a first visit looks like.
 */

import {
  cardById,
  cardText,
  deckKey,
  frameworkFor,
  resolveDeck,
} from "@/lib/soapbox/cards";
import {
  beatIndexAt,
  framework as frameworkById,
} from "@/lib/soapbox/frameworks";
import {
  DEFAULT_TIMING,
  SHEET_FOR,
  type Timing,
  clock,
  deckFilterFor,
  placeCard,
  spokenDuration,
  timingKey,
} from "@/lib/soapbox/session";
import { type Bag, draw, peek } from "@/lib/soapbox/shuffleBag";
import {
  DEFAULT_PREFS,
  type Prefs,
  loadBag,
  loadPrefs,
  saveBag,
  savePrefs,
} from "@/lib/soapbox/storage";
import {
  type RepPlan,
  elapsedMs,
  initialRep,
  lightFor,
  repReducer,
} from "@/lib/soapbox/timing";
import type { Card, Lang, Mode } from "@/lib/soapbox/types";
import { freshSeed } from "@/lib/typewright/rng";
import {
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { CardDetail, CardMeta } from "./CardDetail";
import { FilterBar, RelaxedNote, TimingPills } from "./Controls";
import { FrameworkSteps } from "./FrameworkSteps";
import { Header } from "./Header";
import { Lever, type LeverSkin } from "./Lever";
import { PromptReel, type ReelRows, type ReelSpin } from "./PromptReel";
import { LightsBand, RepClock } from "./RepClock";
import {
  AgendaSheet,
  NotebookSheet,
  type SheetParts,
  StageSheet,
  type StageSteps,
} from "./Sheets";
import { IconKeys, IconLink, IconPause, IconPlay } from "./ink";

const LANG: Lang = "en";
const TICK_MS = 200;
const FILLERS = 12;
const DECOY_MAX_CHARS = 60;

interface DeckSlot {
  bag: Bag;
  current: string | null;
  prev: string | null;
  /**
   * The drum's side rows when there is no real neighbour to show. They are
   * cards from the deck but never the next draw: a reel that shows what comes
   * next lets you rehearse the next prompt during this one, and the point of
   * the exercise is that you can't.
   */
  decoyPrev: string | null;
  decoyNext: string | null;
}

/** A card to fill a side row: never the upcoming draw, never one already on show. */
function decoy(
  cards: readonly Card[],
  exclude: readonly (string | null | undefined)[],
): string | null {
  const pool = cards.filter((c) => !exclude.includes(c.id));
  // Side rows clamp at two lines; on a phone that is about sixty characters.
  // A decoy that ends in an ellipsis looks broken, so prefer ones that fit.
  const fits = pool.filter((c) => cardText(c).length <= DECOY_MAX_CHARS);
  const from = fits.length ? fits : pool;
  return from.length ? from[Math.floor(Math.random() * from.length)].id : null;
}

function planFor(timing: Timing): RepPlan {
  return {
    thinkMs: timing.thinkMs,
    speakMs: timing.speakMs,
    speakCapMs: null,
    curveballs: 0,
    curveballMs: 20_000,
  };
}

function reducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/** Keys belong to the page only when nothing that wants them has focus. */
function keyIsFree(e: KeyboardEvent): boolean {
  if (e.metaKey || e.ctrlKey || e.altKey) return false;
  const el = e.target as HTMLElement | null;
  if (!el || el === document.body) return true;
  return !el.closest(
    "button, a, input, select, textarea, summary, [contenteditable='true']",
  );
}

function textOf(id: string | null): string | null {
  if (!id) return null;
  const card = cardById(id);
  return card ? cardText(card) : null;
}

export function SoapboxApp() {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  const [hydrated, setHydrated] = useState(false);
  const pendingCard = useRef<string | null>(null);
  const { mode, filters } = prefs;

  const deckFilter = useMemo(
    () => deckFilterFor(mode, filters, LANG),
    [mode, filters],
  );
  const deck = useMemo(() => resolveDeck(deckFilter), [deckFilter]);
  const key = deckKey(deckFilter);
  const tKey = timingKey(mode, filters);
  const timing = prefs.timings[tKey] ?? DEFAULT_TIMING[tKey];

  const [slots, setSlots] = useState<Record<string, DeckSlot>>({});
  const slot = slots[key];

  const [rep, dispatch] = useReducer(repReducer, planFor(timing), initialRep);
  const [now, setNow] = useState(0);
  const [spin, setSpin] = useState<ReelSpin | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [yank, setYank] = useState(0);
  const [announce, setAnnounce] = useState("");
  const [copied, setCopied] = useState(false);
  const [keysOpen, setKeysOpen] = useState(false);

  // ── mount: stored prefs, then a shared card if the URL names one ──────────
  useEffect(() => {
    let next = loadPrefs();
    const shared = new URLSearchParams(window.location.search).get("p");
    const card = shared ? cardById(shared) : undefined;
    if (card && card.lang === LANG) {
      const placed = placeCard(card, next.filters);
      next = { ...next, mode: placed.mode, filters: placed.filters };
      pendingCard.current = card.id;
    }
    setPrefs(next);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) savePrefs(prefs);
  }, [prefs, hydrated]);

  // ── one bag per deck, created the first time the deck is shown ────────────
  useEffect(() => {
    if (!hydrated || slots[key] || deck.cards.length === 0) return;
    const ids = deck.cards.map((c) => c.id);
    const bag = loadBag(key, ids, freshSeed());
    const shared =
      pendingCard.current && ids.includes(pendingCard.current)
        ? pendingCard.current
        : null;
    pendingCard.current = null;
    const upcoming = peek(bag, 1)[0];
    const decoyPrev = decoy(deck.cards, [upcoming, shared]);
    const decoyNext = decoy(deck.cards, [upcoming, shared, decoyPrev]);
    setSlots((s) => ({
      ...s,
      [key]: { bag, current: shared, prev: null, decoyPrev, decoyNext },
    }));
  }, [hydrated, key, deck, slots]);

  const current: Card | null = slot?.current
    ? (cardById(slot.current) ?? null)
    : null;

  const rows: ReelRows = useMemo(
    () => ({
      prev: textOf(slot?.prev ?? slot?.decoyPrev ?? null),
      current: textOf(slot?.current ?? null),
      next: textOf(slot?.decoyNext ?? null),
    }),
    [slot],
  );

  // ── the rep clock ────────────────────────────────────────────────────────
  const running =
    rep.phase === "think" || rep.phase === "speak" || rep.phase === "curveball";

  // A new deck or new timing resets a rep that is not running; switching mode
  // mid-rep abandons it, because the card it was about has gone.
  const planKey = `${key}|${timing.thinkMs}|${timing.speakMs}`;
  const lastPlanKey = useRef(planKey);
  useEffect(() => {
    if (lastPlanKey.current === planKey) return;
    lastPlanKey.current = planKey;
    dispatch({ type: "reset", plan: planFor(timing) });
  }, [planKey, timing]);

  useEffect(() => {
    if (!running || rep.pausedAt !== null) return;
    const id = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      dispatch({ type: "tick", now: t });
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [running, rep.pausedAt]);

  // Announce phase changes once, and the moment time runs out.
  const lastPhase = useRef(rep.phase);
  const saidTime = useRef(false);
  useEffect(() => {
    if (rep.phase !== lastPhase.current) {
      lastPhase.current = rep.phase;
      saidTime.current = false;
      if (rep.phase === "think")
        setAnnounce(`Think for ${spokenDuration(rep.plan.thinkMs)}.`);
      if (rep.phase === "speak")
        setAnnounce(`Speak now. You have ${spokenDuration(rep.plan.speakMs)}.`);
      if (rep.phase === "review") {
        const spoke = rep.log.find((r) => r.phase === "speak")?.elapsedMs ?? 0;
        setAnnounce(`Done. You spoke for ${clock(spoke)}.`);
      }
    }
    if (
      rep.phase === "speak" &&
      !saidTime.current &&
      lightFor(elapsedMs(rep, now), rep.plan.speakMs) === "red"
    ) {
      saidTime.current = true;
      setAnnounce("Time.");
    }
  }, [rep, now]);

  // ── actions ──────────────────────────────────────────────────────────────
  const writeUrl = useCallback((id: string | null) => {
    const url = new URL(window.location.href);
    if (id) url.searchParams.set("p", id);
    else url.searchParams.delete("p");
    window.history.replaceState(window.history.state, "", url);
  }, []);

  const doSpin = useCallback(() => {
    if (!slot || spinning || running || deck.cards.length === 0) return;
    const { id, bag } = draw(slot.bag);
    saveBag(key, bag);
    const upcoming = peek(bag, 1)[0];
    const pool = deck.cards.filter(
      (c) => c.id !== id && c.id !== slot.current && c.id !== upcoming,
    );
    const fillers = Array.from({ length: FILLERS }, () =>
      pool.length
        ? cardText(pool[Math.floor(Math.random() * pool.length)])
        : cardText(deck.cards[0]),
    );
    setSpin({ id: Date.now(), from: rows, fillers });
    setSlots((s) => ({
      ...s,
      [key]: {
        bag,
        prev: slot.current,
        current: id,
        decoyPrev: slot.decoyPrev,
        decoyNext: decoy(deck.cards, [upcoming, id, slot.current]),
      },
    }));
    setSpinning(!reducedMotion());
    setYank((y) => y + 1);
    setCopied(false);
    dispatch({ type: "reset", plan: planFor(timing) });
    writeUrl(id);
  }, [slot, spinning, running, deck, key, rows, timing, writeUrl]);

  const onSettled = useCallback(() => {
    setSpinning(false);
    const text = textOf(slots[key]?.current ?? null);
    if (text) setAnnounce(`New prompt: ${text}`);
  }, [slots, key]);

  const act = useCallback(
    (type: "start" | "next" | "pause" | "resume" | "stop") => {
      const t = Date.now();
      setNow(t);
      dispatch({ type, now: t });
    },
    [],
  );

  const again = () => dispatch({ type: "reset", plan: planFor(timing) });

  const changeMode = (next: Mode) => {
    if (next === mode) return;
    const apply = () => setPrefs((p) => ({ ...p, mode: next }));
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => unknown;
    };
    if (doc.startViewTransition)
      doc.startViewTransition(() => flushSync(apply));
    else apply();
  };

  // Keep the URL naming the card on screen, including after a mode change.
  useEffect(() => {
    if (hydrated && slot) writeUrl(slot.current);
  }, [hydrated, slot, writeUrl]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setAnnounce("Link copied.");
    } catch {
      setAnnounce("Couldn't copy. The link is in the address bar.");
    }
  };

  // ── keyboard ─────────────────────────────────────────────────────────────
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "?" && !e.ctrlKey && !e.metaKey) {
        setKeysOpen((o) => !o);
        return;
      }
      if (e.key === "Escape") {
        if (keysOpen) setKeysOpen(false);
        else if (running) act("stop");
        return;
      }
      if (!keyIsFree(e)) return;
      if (e.key === " ") {
        e.preventDefault();
        if (!running) doSpin();
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (rep.phase === "idle" && !current) doSpin();
        else if (rep.phase === "idle" && current && !spinning) act("start");
        else if (running && rep.pausedAt === null) act("next");
        else if (rep.phase === "review") doSpin();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    keysOpen,
    running,
    rep.phase,
    rep.pausedAt,
    current,
    spinning,
    act,
    doSpin,
  ]);

  // ── parts ────────────────────────────────────────────────────────────────
  const fwId = current ? frameworkFor(current) : null;
  const fw = fwId ? frameworkById(fwId) : null;
  const activeBeat =
    fw && rep.phase === "think"
      ? 0
      : fw && rep.phase === "speak"
        ? beatIndexAt(fw, elapsedMs(rep, now), rep.plan.speakMs)
        : null;

  const sheet = SHEET_FOR[mode];
  const reelSkin = sheet;
  const placeholder = !hydrated
    ? "Loading the deck…"
    : "Pull the lever, or press Space.";

  const actions = (
    <div className="sb-actions">
      {rep.phase === "idle" && !current && (
        <button
          type="button"
          className="sb-btn sb-btn-primary"
          onClick={doSpin}
          disabled={!slot || spinning}
        >
          Spin
        </button>
      )}
      {rep.phase === "idle" && current && (
        <>
          <button
            type="button"
            className="sb-btn sb-btn-primary"
            onClick={() => act("start")}
            disabled={spinning}
          >
            {rep.plan.thinkMs > 0
              ? `Start: think ${spokenDuration(rep.plan.thinkMs)}`
              : "Start speaking"}
          </button>
          <button
            type="button"
            className="sb-btn"
            onClick={doSpin}
            disabled={spinning}
          >
            Spin again
          </button>
        </>
      )}
      {rep.phase === "think" && (
        <>
          <button
            type="button"
            className="sb-btn sb-btn-primary"
            onClick={() => act("next")}
            disabled={rep.pausedAt !== null}
          >
            I'm ready, speak now
          </button>
          <PauseButton
            paused={rep.pausedAt !== null}
            onToggle={() => act(rep.pausedAt !== null ? "resume" : "pause")}
          />
          <button
            type="button"
            className="sb-btn sb-btn-quiet"
            onClick={() => act("stop")}
          >
            Stop
          </button>
        </>
      )}
      {(rep.phase === "speak" || rep.phase === "curveball") && (
        <>
          <button
            type="button"
            className="sb-btn sb-btn-primary"
            onClick={() => act("next")}
            disabled={rep.pausedAt !== null}
          >
            Done
          </button>
          <PauseButton
            paused={rep.pausedAt !== null}
            onToggle={() => act(rep.pausedAt !== null ? "resume" : "pause")}
          />
          <button
            type="button"
            className="sb-btn sb-btn-quiet"
            onClick={() => act("stop")}
          >
            Stop
          </button>
        </>
      )}
      {rep.phase === "review" && (
        <>
          <button
            type="button"
            className="sb-btn sb-btn-primary"
            onClick={doSpin}
            disabled={spinning}
          >
            Spin again
          </button>
          <button type="button" className="sb-btn" onClick={again}>
            Same prompt again
          </button>
        </>
      )}
    </div>
  );

  const parts: SheetParts = {
    filters: (
      <div className="sb-filterbar">
        <div className="sb-settings">
          <FilterBar
            mode={mode}
            filters={filters}
            onChange={(f) => setPrefs((p) => ({ ...p, filters: f }))}
            disabled={running}
          />
          <TimingPills
            timing={timing}
            onChange={(t) =>
              setPrefs((p) => ({ ...p, timings: { ...p.timings, [tKey]: t } }))
            }
            disabled={running}
          />
        </div>
        <RelaxedNote relaxed={deck.relaxed} />
      </div>
    ),
    reel: (
      <PromptReel
        rows={rows}
        spin={spin}
        placeholder={placeholder}
        skin={reelSkin}
        onSettled={onSettled}
      />
    ),
    lever: (skin: LeverSkin) => (
      <Lever
        skin={skin}
        onPull={doSpin}
        yank={yank}
        disabled={!slot || running || spinning}
      />
    ),
    lights: <LightsBand state={rep} now={now} />,
    meta: current ? <CardMeta card={current} /> : null,
    detail: current ? (
      <CardDetail
        card={current}
        round={slot?.bag.round ?? 0}
        speakMs={rep.plan.speakMs}
      />
    ) : null,
    framework: fw
      ? (orientation) => (
          <FrameworkSteps
            framework={fw}
            active={activeBeat}
            orientation={orientation}
          />
        )
      : null,
    clock: <RepClock state={rep} now={now} />,
    actions,
  };

  const steps: StageSteps = {
    at: !current
      ? 0
      : rep.phase === "idle" || rep.phase === "think"
        ? 1
        : rep.phase === "review"
          ? 3
          : 2,
    think:
      rep.plan.thinkMs > 0
        ? `Think ${spokenDuration(rep.plan.thinkMs)}`
        : "Jump straight in",
    speak: `Speak for ${spokenDuration(rep.plan.speakMs)}`,
  };

  return (
    <div className="sb-app" data-running={running ? "" : undefined}>
      <Header mode={mode} onMode={changeMode} />

      <main className="sb-main">
        {sheet === "stage" && <StageSheet parts={parts} steps={steps} />}
        {sheet === "notebook" && <NotebookSheet parts={parts} />}
        {sheet === "agenda" && (
          <AgendaSheet
            parts={parts}
            length={clock(rep.plan.thinkMs + rep.plan.speakMs)}
          />
        )}
      </main>

      <footer className="sb-foot">
        {current && (
          <button
            type="button"
            className="sb-btn sb-btn-quiet sb-btn-small"
            onClick={copyLink}
          >
            <IconLink />
            {copied ? "Link copied" : "Copy link to this prompt"}
          </button>
        )}
        <div className="sb-keys">
          <button
            type="button"
            className="sb-btn sb-btn-quiet sb-btn-small"
            aria-expanded={keysOpen}
            aria-controls="sb-keys-list"
            onClick={() => setKeysOpen((o) => !o)}
          >
            <IconKeys />
            Keys
          </button>
          {keysOpen && (
            <dl id="sb-keys-list" className="sb-keys-list">
              <div>
                <dt>
                  <kbd>Space</kbd>
                </dt>
                <dd>Spin</dd>
              </div>
              <div>
                <dt>
                  <kbd>Enter</kbd>
                </dt>
                <dd>Start, then move on</dd>
              </div>
              <div>
                <dt>
                  <kbd>Esc</kbd>
                </dt>
                <dd>Stop the rep</dd>
              </div>
              <div>
                <dt>
                  <kbd>?</kbd>
                </dt>
                <dd>Show or hide this list</dd>
              </div>
            </dl>
          )}
        </div>
        <p className="sb-live" aria-live="polite">
          {announce}
        </p>
      </footer>
    </div>
  );
}

function PauseButton({
  paused,
  onToggle,
}: { paused: boolean; onToggle: () => void }) {
  return (
    <button
      type="button"
      className="sb-btn"
      onClick={onToggle}
      aria-pressed={paused}
    >
      {paused ? <IconPlay /> : <IconPause />}
      {paused ? "Resume" : "Pause"}
    </button>
  );
}
