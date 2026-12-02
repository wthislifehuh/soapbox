"use client";

/**
 * /soapbox — the practice machine.
 *
 * Plan: §5 (the loop), §6–7 (modes), §9 (drills);
 * surface brief "one machine, three sheets".
 *
 * This component owns state and nothing visual: language, mode, the deck and
 * one shuffle bag per deck, the rep clock, follow-ups and interruptions, the
 * panels a rep can grow (research notes, pitch outline, own idea, typed
 * answer), workouts, the keyboard, share links and announcements. It builds
 * the parts once and hands them to whichever sheet the mode uses.
 *
 * Everything that touches the browser (storage, the URL, the clock, speech)
 * happens after mount. The server renders the default Random sheet with an
 * empty drum, which is also exactly what a first visit looks like.
 */

import { projects } from "@/components/sections/portfolio/data";
import { IntroVideo } from "@/components/shared/IntroVideo";
import { fillers as countFillers } from "@/lib/soapbox/analysis";
import { analyseLevels } from "@/lib/soapbox/audio/levels";
import { VoiceListener } from "@/lib/soapbox/audio/listener";
import {
  Recorder,
  type RecorderError,
  type Take,
  recordingSupported,
} from "@/lib/soapbox/audio/recorder";
import {
  type TranscribeError,
  Transcriber,
  transcriptionSupported,
} from "@/lib/soapbox/audio/transcribe";
import {
  ALL_CARDS,
  cardById,
  cardText,
  deckKey,
  frameworkFor,
  inLang,
  pickCurveballs,
  pickInterruptions,
  replaceCards,
  resolveDeck,
} from "@/lib/soapbox/cards";
import {
  CORPORATE_DRILL_INFO,
  VOCAB_LEVEL_LABELS,
  categoryFor,
} from "@/lib/soapbox/categories";
import {
  type CoachSettings,
  DEFAULT_COACH_SETTINGS,
  forgetAllKeys,
  getKey,
  loadCoachSettings,
  saveCoachSettings,
} from "@/lib/soapbox/coach/keys";
import { type CoachInput, capTranscript } from "@/lib/soapbox/coach/prompt";
import type { CoachErrorKind } from "@/lib/soapbox/coach/providers/types";
import { runCoach } from "@/lib/soapbox/coach/run";
import {
  deckFromHash,
  decodeDeck,
  encodeDeck,
} from "@/lib/soapbox/custom/codec";
import {
  type CustomDeck,
  deckCards,
  deckFingerprint,
} from "@/lib/soapbox/custom/deck";
import {
  loadLibrary,
  removeDeck,
  saveLibrary,
  upsertDeck,
} from "@/lib/soapbox/custom/library";
import {
  type Streak,
  dailyCardId,
  dayKey,
  formatDay,
  streak as streakFor,
} from "@/lib/soapbox/daily";
import {
  beatIndexAt,
  framework as frameworkById,
} from "@/lib/soapbox/frameworks";
import {
  type RepRecord,
  clearSoapboxData,
  dailyDays,
  loadHistory,
  saveHistory,
  toRecord,
  upsertRecord,
} from "@/lib/soapbox/history";
import { loadPack } from "@/lib/soapbox/i18n/registry";
import { LANG_INFO } from "@/lib/soapbox/langs";
import {
  EMPTY_NOTES,
  type ResearchNotes,
  loadNotes,
  saveNotes,
} from "@/lib/soapbox/notes";
import {
  buildReceipt,
  pageFonts,
  renderReceiptPng,
} from "@/lib/soapbox/receipt";
import { buildReview } from "@/lib/soapbox/review";
import {
  DEFAULT_TIMING,
  type Filters,
  SHEET_FOR,
  type Timing,
  contentLang,
  deckFilterFor,
  followUpCount,
  interruptionCount,
  pitchFramework,
  placeCard,
  timingKey,
} from "@/lib/soapbox/session";
import { type Bag, draw, peek } from "@/lib/soapbox/shuffleBag";
import { canSpeak, speak, stopSpeaking } from "@/lib/soapbox/speech";
import {
  DEFAULT_PREFS,
  type Prefs,
  loadBag,
  loadPrefs,
  saveBag,
  savePrefs,
} from "@/lib/soapbox/storage";
import { stringsFor } from "@/lib/soapbox/strings";
import {
  type RepPlan,
  activeInterruption,
  elapsedMs,
  finishFor,
  initialRep,
  lightFor,
  repReducer,
  scheduleInterruptions,
} from "@/lib/soapbox/timing";
import {
  type Card,
  LANGS,
  type Lang,
  type Mode,
  type Scenario,
} from "@/lib/soapbox/types";
import type { Term } from "@/lib/soapbox/types";
import type { Workout, WorkoutStep } from "@/lib/soapbox/workouts";
import { freshSeed } from "@/lib/typewright/rng";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useMemo,
  useReducer,
  useRef,
  useState,
} from "react";
import { flushSync } from "react-dom";
import { CardDetail, CardMeta, CueList } from "./CardDetail";
import { CoachPanel, CoachSettingsPanel, type CoachState } from "./Coach";
import { FilterBar, RelaxedNote, TimingPills, Toggle } from "./Controls";
import { CustomModes, type ModesView } from "./CustomModes";
import { FocusNotes, FocusView, OutlineCard } from "./Focus";
import { FrameworkSteps } from "./FrameworkSteps";
import { Header } from "./Header";
import { LookSwitch } from "./LookSwitch";
import { Lever, type LeverSkin } from "./Lever";
import { Progress } from "./Progress";
import { PromptReel, type ReelRows, type ReelSpin } from "./PromptReel";
import { LightsBand, RepClock } from "./RepClock";
import { FollowUpCard, OwnIdea, PitchOutline, TypeInstead } from "./RepPanels";
import { ResearchPad } from "./ResearchPad";
import { LiveMeter, ReviewPanel } from "./ReviewPanel";
import { OptionGroup, Setup } from "./Setup";
import {
  AgendaSheet,
  NotebookSheet,
  type SheetParts,
  StageSheet,
  type StageSteps,
} from "./Sheets";
import { WorkoutList, WorkoutStrip } from "./Workouts";
import { IconKeys, IconLink, IconPause, IconPlay, InkTick } from "./ink";

const INTRO = projects.find((p) => p.slug === "soapbox")?.intro;
import { StringsProvider, local, useS } from "./strings-context";

const TICK_MS = 200;
const FILLERS = 12;
const DECOY_MAX_CHARS = 60;
const CURVEBALL_MS = 20_000;
/** The language a card id belongs to: "es.rnd.hot.003" is Spanish, "rnd.hot.003" English. */
function langOfId(id: string): Lang {
  const prefix = id.split(".")[0];
  return (LANGS as readonly string[]).includes(prefix)
    ? (prefix as Lang)
    : "en";
}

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

function planFor(timing: Timing, curveballs: number): RepPlan {
  return {
    prepMs: timing.prepMs ?? 0,
    thinkMs: timing.thinkMs,
    speakMs: timing.speakMs,
    speakCapMs: null,
    curveballs,
    curveballMs: CURVEBALL_MS,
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

function clock(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

/** Merge a workout step's filter patch into the visitor's filters for that mode. */
function applyStepFilters(filters: Filters, step: WorkoutStep): Filters {
  if (!step.filters) return filters;
  return {
    ...filters,
    [step.mode]: { ...filters[step.mode], ...step.filters },
  } as Filters;
}

interface WorkoutRun {
  workout: Workout;
  step: number;
  finished: boolean;
}

export function SoapboxApp() {
  const [prefs, setPrefs] = useState<Prefs>(DEFAULT_PREFS);
  const [hydrated, setHydrated] = useState(false);
  /** A language pack is being fetched. */
  const [langBusy, setLangBusy] = useState(false);
  /** No hover and a coarse pointer: a phone or tablet, with no Space key to press. */
  const [touch, setTouch] = useState(false);
  const { mode, filters, lang } = prefs;
  const s = stringsFor(lang);

  const [run, setRun] = useState<WorkoutRun | null>(null);
  const [workoutsOpen, setWorkoutsOpen] = useState(false);
  const step = run && !run.finished ? run.workout.steps[run.step] : null;

  // A custom mode: the visitor's own deck, from their library or a link.
  const [custom, setCustom] = useState<{
    deck: CustomDeck;
    /** Opened from someone else's link and not saved yet. */
    shared: boolean;
  } | null>(null);
  const [library, setLibrary] = useState<CustomDeck[]>([]);
  const [modesView, setModesView] = useState<ModesView | null>(null);
  const customDeck = custom?.deck ?? null;
  const customCards = useMemo(() => {
    if (!customDeck) return [];
    const cards = deckCards(customDeck);
    // Edited decks keep their ids, so their cards replace the old ones.
    replaceCards(`custom.${customDeck.id}.`, cards);
    return cards;
  }, [customDeck]);

  const deckFilter = useMemo(
    () => deckFilterFor(mode, filters, lang),
    [mode, filters, lang],
  );
  const builtinDeck = useMemo(() => resolveDeck(deckFilter), [deckFilter]);
  const deck = useMemo(
    () => (customDeck ? { cards: customCards, relaxed: [] } : builtinDeck),
    [customDeck, customCards, builtinDeck],
  );
  const key = customDeck
    ? `custom|${customDeck.id}|${deckFingerprint(customDeck)}`
    : deckKey(deckFilter);
  const tKey = timingKey(mode, filters);
  const timing: Timing =
    step?.timing ??
    customDeck?.timing ??
    prefs.timings[tKey] ??
    DEFAULT_TIMING[tKey];
  const followUps =
    step?.followUps ??
    (customDeck ? customDeck.ask : followUpCount(tKey, prefs.followUps[tKey]));
  const interruptions = customDeck ? 0 : interruptionCount(mode, filters);
  const isPitch =
    !customDeck && mode === "corporate" && filters.corporate.drill === "pitch";
  /** The language the talk is in: a custom deck's own, else the page's. */
  const talkLang: Lang = customDeck ? customDeck.lang : lang;

  const [slots, setSlots] = useState<Record<string, DeckSlot>>({});
  const slot = slots[key];
  /**
   * A card to put on the drum, or a spin to run, once a particular deck is on
   * screen. It names its deck because mode switches run inside a view
   * transition, so the old deck is still live for a frame or two after the
   * request is made, and must not consume it.
   */
  const pending = useRef<{ key: string; card?: string; spin?: boolean } | null>(
    null,
  );
  // Bumped with every new pending request, so the effect below runs even when
  // the deck itself does not change (the second rep of Table Topics).
  const [pendingTick, setPendingTick] = useState(0);

  const [rep, dispatch] = useReducer(
    repReducer,
    planFor(timing, followUps),
    initialRep,
  );
  const [repSeed, setRepSeed] = useState(1);
  const [now, setNow] = useState(0);
  const [spin, setSpin] = useState<ReelSpin | null>(null);
  const [spinning, setSpinning] = useState(false);
  const [yank, setYank] = useState(0);
  const [announce, setAnnounce] = useState("");
  const [copied, setCopied] = useState(false);
  const [keysOpen, setKeysOpen] = useState(false);
  const [voiceAble, setVoiceAble] = useState(false);

  // Per-rep panels.
  const [own, setOwn] = useState<string | null>(null);
  const [outline, setOutline] = useState<string[]>([]);
  const [typed, setTyped] = useState("");
  /** Notes jotted while thinking, read back while speaking (focus view). */
  const [repNotes, setRepNotes] = useState("");
  const [notes, setNotes] = useState<ResearchNotes>(EMPTY_NOTES);

  // Voice: recording, transcript and the filler counter (plan §10).
  const [recordAble, setRecordAble] = useState(false);
  const [transcriptAble, setTranscriptAble] = useState(false);
  const recorderRef = useRef<Recorder | null>(null);
  const transcriberRef = useRef<Transcriber | null>(null);
  const [take, setTake] = useState<Take | null>(null);
  const [talkText, setTalkText] = useState<string | null>(null);
  const [liveFillers, setLiveFillers] = useState(0);
  const lastFillers = useRef(0);
  const [voiceError, setVoiceError] = useState<
    RecorderError | TranscribeError | null
  >(null);
  const [transcriptError, setTranscriptError] =
    useState<TranscribeError | null>(null);

  // Habit: the progress log, the Daily Soapbox and the share card (plan §9.6–9.7).
  const [history, setHistory] = useState<RepRecord[]>([]);
  const [progressOpen, setProgressOpen] = useState(false);
  const [today, setToday] = useState<string | null>(null);
  /** The day whose Daily Soapbox is on the drum, when it is. */
  const [daily, setDaily] = useState<string | null>(null);
  const repStartedAt = useRef<number | null>(null);
  const [cardBusy, setCardBusy] = useState(false);

  // The AI Coach, on the visitor's own key (plan §11).
  const [coachSettings, setCoachSettings] = useState<CoachSettings>(
    DEFAULT_COACH_SETTINGS,
  );
  const [coachOpen, setCoachOpen] = useState(false);
  const [keyVersion, setKeyVersion] = useState(0);
  const [coachState, setCoachState] = useState<CoachState>({ status: "idle" });

  // ── mount: stored prefs, then a shared card if the URL names one ──────────
  // Runs once. `mount` is declared below and only touches setters and refs.
  useEffect(() => {
    let cancelled = false;
    const start = async () => {
      let next = loadPrefs();
      const params = new URLSearchParams(window.location.search);
      // A shared card brings its own language; otherwise the saved one. Its
      // pack has to be here before the card can be found or the page drawn.
      const sharedId = params.get("p");
      const want = sharedId ? langOfId(sharedId) : next.lang;
      try {
        await loadPack(want);
      } catch {
        // Offline or blocked: fall back to English rather than a blank page.
        if (want === next.lang) next = { ...next, lang: "en" };
      }
      if (cancelled) return;
      mount(next, params);
    };
    start();
    return () => {
      cancelled = true;
    };
  }, []);

  function mount(loaded: Prefs, params: URLSearchParams) {
    let next = loaded;
    const todayKey = dayKey(new Date());
    // ?daily opens today's Daily Soapbox; a card link wins if both are given.
    const dailyId = params.has("daily")
      ? dailyCardId(todayKey, next.lang)
      : null;
    const shared = params.get("p") ?? dailyId;
    const card = shared ? cardById(shared) : undefined;
    if (card && card.id === dailyId) setDaily(todayKey);
    setToday(todayKey);
    setHistory(loadHistory());
    const saved = loadLibrary(next.lang);
    setLibrary(saved);
    const hashDeck = deckFromHash(window.location.hash);
    if (hashDeck) {
      decodeDeck(hashDeck, next.lang).then((shared) => {
        if (!shared) return;
        // Already in this browser? Open the saved copy instead of a duplicate.
        const mine = saved.find(
          (d) =>
            d.title === shared.title &&
            deckFingerprint(d) === deckFingerprint(shared),
        );
        loadPack(shared.lang).catch(() => undefined);
        setCustom({ deck: mine ?? shared, shared: !mine });
      });
    }
    setCoachSettings(loadCoachSettings());
    if (card) {
      const placed = placeCard(card, next.filters);
      next = {
        ...next,
        lang: card.lang,
        mode: placed.mode,
        filters: placed.filters,
      };
      pending.current = {
        key: deckKey(deckFilterFor(placed.mode, placed.filters, card.lang)),
        card: card.id,
      };
      setPendingTick((t) => t + 1);
    }
    setPrefs(next);
    setTouch(window.matchMedia("(hover: none) and (pointer: coarse)").matches);
    setVoiceAble(canSpeak());
    setRecordAble(recordingSupported());
    setTranscriptAble(transcriptionSupported());
    setHydrated(true);
  }

  useEffect(() => {
    if (hydrated) savePrefs(prefs);
  }, [prefs, hydrated]);

  useEffect(() => {
    if (hydrated) saveHistory(history);
  }, [history, hydrated]);

  useEffect(() => {
    if (hydrated) saveCoachSettings(coachSettings);
  }, [coachSettings, hydrated]);

  // ── one bag per deck, created the first time the deck is shown ────────────
  useEffect(() => {
    if (!hydrated || slots[key] || deck.cards.length === 0) return;
    const ids = deck.cards.map((c) => c.id);
    const bag = loadBag(key, ids, freshSeed());
    const upcoming = peek(bag, 1)[0];
    const decoyPrev = decoy(deck.cards, [upcoming]);
    const decoyNext = decoy(deck.cards, [upcoming, decoyPrev]);
    setSlots((all) => ({
      ...all,
      [key]: { bag, current: null, prev: null, decoyPrev, decoyNext },
    }));
  }, [hydrated, key, deck, slots]);

  const deckCard: Card | null = slot?.current
    ? (cardById(slot.current) ?? null)
    : null;
  // "Pitch my own idea" replaces the drawn scenario with the visitor's own.
  const ownCard: Scenario | null =
    isPitch && own
      ? {
          kind: "scenario",
          id: "own",
          lang,
          drill: "pitch",
          difficulty: "medium",
          text: own,
        }
      : null;
  const current: Card | null = ownCard ?? deckCard;

  const rows: ReelRows = useMemo(
    () => ({
      prev: textOf(slot?.prev ?? slot?.decoyPrev ?? null),
      current: ownCard ? ownCard.text : textOf(slot?.current ?? null),
      next: textOf(slot?.decoyNext ?? null),
    }),
    [slot, ownCard],
  );

  // ── the rep clock ────────────────────────────────────────────────────────
  const running =
    rep.phase === "prep" ||
    rep.phase === "think" ||
    rep.phase === "speak" ||
    rep.phase === "curveball";

  // A new deck, card or plan resets a rep that is not running; switching mode
  // mid-rep abandons it, because the card it was about has gone.
  const planKey = `${key}|${timing.prepMs ?? 0}|${timing.thinkMs}|${timing.speakMs}|${followUps}`;
  const lastPlanKey = useRef(planKey);
  useEffect(() => {
    if (lastPlanKey.current === planKey) return;
    lastPlanKey.current = planKey;
    stopSpeaking();
    dispatch({ type: "reset", plan: planFor(timing, followUps) });
  }, [planKey, timing, followUps]);

  useEffect(() => {
    if (!running || rep.pausedAt !== null) return;
    const id = window.setInterval(() => {
      const t = Date.now();
      setNow(t);
      dispatch({ type: "tick", now: t });
    }, TICK_MS);
    return () => window.clearInterval(id);
  }, [running, rep.pausedAt]);

  // The follow-ups and interruptions a rep will use, fixed when it starts.
  const audience = filters.corporate.audience;
  const curveballs = useMemo(
    () =>
      current ? pickCurveballs(current, followUps, repSeed, audience) : [],
    [current, followUps, repSeed, audience],
  );
  const interruptTexts = useMemo(
    () => (current ? pickInterruptions(current, interruptions, repSeed) : []),
    [current, interruptions, repSeed],
  );
  const interruptTimes = useMemo(
    () =>
      scheduleInterruptions(repSeed, rep.plan.speakMs, interruptTexts.length),
    [repSeed, rep.plan.speakMs, interruptTexts.length],
  );
  const speakElapsed = rep.phase === "speak" ? elapsedMs(rep, now) : 0;
  const interruptIndex =
    rep.phase === "speak"
      ? activeInterruption(interruptTimes, speakElapsed)
      : null;

  const say = useCallback((text: string) => {
    setAnnounce(text);
  }, []);
  const sayAloud = useCallback(
    (text: string) => {
      if (!prefs.muted) speak(text, talkLang);
    },
    [prefs.muted, talkLang],
  );

  // Announce phase changes once, read follow-ups aloud, and call time.
  const lastPhase = useRef(rep.phase);
  const lastCurveball = useRef(-1);
  const lastInterrupt = useRef<number | null>(null);
  const saidTime = useRef(false);
  useEffect(() => {
    if (rep.phase !== lastPhase.current) {
      lastPhase.current = rep.phase;
      saidTime.current = false;
      if (rep.phase === "prep")
        say(s.say.research(s.duration.spoken(rep.plan.prepMs ?? 0)));
      if (rep.phase === "think")
        say(s.say.think(s.duration.spoken(rep.plan.thinkMs)));
      if (rep.phase === "speak")
        say(s.say.speak(s.duration.spoken(rep.plan.speakMs)));
      if (rep.phase === "review") {
        stopSpeaking();
        const spoke = rep.log.find((r) => r.phase === "speak")?.elapsedMs ?? 0;
        say(s.say.done(clock(spoke)));
      }
      if (rep.phase !== "curveball") lastCurveball.current = -1;
    }
    if (
      rep.phase === "curveball" &&
      rep.curveballIndex !== lastCurveball.current
    ) {
      lastCurveball.current = rep.curveballIndex;
      const q = curveballs[rep.curveballIndex];
      if (q) {
        say(s.say.followUp(q));
        sayAloud(q);
      }
    }
    if (interruptIndex !== lastInterrupt.current) {
      lastInterrupt.current = interruptIndex;
      const q = interruptIndex !== null ? interruptTexts[interruptIndex] : null;
      if (q) {
        say(q);
        sayAloud(q);
      }
    }
    if (
      rep.phase === "speak" &&
      !saidTime.current &&
      lightFor(speakElapsed, rep.plan.speakMs) === "red"
    ) {
      saidTime.current = true;
      say(s.say.time);
    }
  }, [
    rep,
    speakElapsed,
    curveballs,
    interruptIndex,
    interruptTexts,
    s,
    say,
    sayAloud,
  ]);

  // ── voice: start with the talk, stop at the review ───────────────────────
  const discardTake = useCallback(() => {
    setTake((old) => {
      if (old) URL.revokeObjectURL(old.url);
      return null;
    });
  }, []);

  /** A soft tick when the filler counter goes up; nothing if audio is unavailable. */
  const tick = useCallback(() => {
    try {
      const Ctx = window.AudioContext;
      if (!Ctx) return;
      const ctx = new Ctx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 880;
      gain.gain.setValueAtTime(0.06, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.08);
      osc.connect(gain).connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + 0.09);
      osc.onended = () => ctx.close();
    } catch {
      // no audio output; the counter still shows
    }
  }, []);

  const startVoice = useCallback(() => {
    discardTake();
    setTalkText(null);
    setLiveFillers(0);
    lastFillers.current = 0;
    setVoiceError(null);
    setTranscriptError(null);
    if (prefs.record && recordAble) {
      const rec = new Recorder();
      recorderRef.current = rec;
      rec.start().then((err) => {
        if (err) {
          setVoiceError(err);
          recorderRef.current = null;
        }
      });
    }
    if (prefs.transcript && transcriptAble) {
      const tr = new Transcriber(
        talkLang,
        (finalText, interim) => {
          if (!prefs.buzzer) return;
          const n = countFillers(`${finalText} ${interim}`, talkLang).total;
          if (n > lastFillers.current) tick();
          lastFillers.current = n;
          setLiveFillers(n);
        },
        (err) => setTranscriptError(err),
      );
      transcriberRef.current = tr;
      tr.start();
    }
  }, [
    prefs.record,
    prefs.transcript,
    prefs.buzzer,
    recordAble,
    transcriptAble,
    talkLang,
    discardTake,
    tick,
  ]);

  /** Snapshot what was said during the talk, before any follow-up answers. */
  const snapshotTalk = useCallback(() => {
    const tr = transcriberRef.current;
    if (tr) setTalkText(tr.text());
  }, []);

  const stopVoice = useCallback((keep: boolean) => {
    const tr = transcriberRef.current;
    transcriberRef.current = null;
    if (tr) {
      const all = tr.stop();
      setTalkText((prev) => prev ?? all);
    }
    const rec = recorderRef.current;
    recorderRef.current = null;
    if (!rec) return;
    if (!keep) {
      rec.cancel();
      return;
    }
    rec.stop().then((t) => setTake(t));
  }, []);

  const voicePhase = useRef(rep.phase);
  useEffect(() => {
    const prev = voicePhase.current;
    if (prev === rep.phase) return;
    voicePhase.current = rep.phase;
    if (rep.phase === "speak") startVoice();
    if (prev === "speak" && rep.phase !== "speak") snapshotTalk();
    if (rep.phase === "review") stopVoice(true);
    if (rep.phase === "idle") {
      stopVoice(false);
      discardTake();
      setTalkText(null);
    }
  }, [rep.phase, startVoice, snapshotTalk, stopVoice, discardTake]);

  // Let go of the microphone if the page goes away mid-rep.
  useEffect(
    () => () => {
      recorderRef.current?.cancel();
      transcriberRef.current?.stop();
    },
    [],
  );

  const langTerms = useMemo(
    () =>
      ALL_CARDS.filter((c): c is Term => c.kind === "term" && c.lang === lang),
    [lang],
  );

  // ── research notes follow the card ───────────────────────────────────────
  const notesFor = mode === "research" && deckCard ? deckCard.id : null;
  useEffect(() => {
    setNotes(notesFor ? loadNotes(notesFor) : EMPTY_NOTES);
  }, [notesFor]);
  const updateNotes = (next: ResearchNotes) => {
    setNotes(next);
    if (notesFor) saveNotes(notesFor, next);
  };

  // ── actions ──────────────────────────────────────────────────────────────
  const writeUrl = useCallback((cardId: string | null) => {
    const url = new URL(window.location.href);
    // A custom card can't be found from an id alone; its deck travels in the hash.
    const id = cardId?.startsWith("custom.") ? null : cardId;
    if (id) url.searchParams.set("p", id);
    else url.searchParams.delete("p");
    url.searchParams.delete("daily");
    window.history.replaceState(window.history.state, "", url);
  }, []);

  // Setters are stable, so this never changes identity.
  const resetRepPanels = useCallback(() => {
    setOutline([]);
    setTyped("");
    setRepNotes("");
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
    setSlots((all) => ({
      ...all,
      [key]: {
        bag,
        prev: slot.current,
        current: id,
        decoyPrev: slot.decoyPrev,
        // Never the same card as the row above it.
        decoyNext: decoy(deck.cards, [
          upcoming,
          id,
          slot.current,
          slot.decoyPrev,
        ]),
      },
    }));
    setOwn(null);
    resetRepPanels();
    setSpinning(!reducedMotion());
    setYank((y) => y + 1);
    setCopied(false);
    stopSpeaking();
    dispatch({ type: "reset", plan: planFor(timing, followUps) });
    writeUrl(id);
  }, [
    slot,
    spinning,
    running,
    deck,
    key,
    rows,
    timing,
    followUps,
    writeUrl,
    resetRepPanels,
  ]);

  const spinRef = useRef(doSpin);
  spinRef.current = doSpin;

  // Put a pending card on the drum, or run a pending spin, once the deck is ready.
  // biome-ignore lint/correctness/useExhaustiveDependencies: pendingTick is the trigger; the request itself lives in a ref
  useEffect(() => {
    const p = pending.current;
    if (!p || p.key !== key || !slot || deck.cards.length === 0) return;
    pending.current = null;
    if (p.card && deck.cards.some((c) => c.id === p.card)) {
      const id = p.card;
      setSlots((all) => ({
        ...all,
        [key]: {
          ...slot,
          prev: slot.current === id ? slot.prev : slot.current,
          current: id,
        },
      }));
      resetRepPanels();
      dispatch({ type: "reset", plan: planFor(timing, followUps) });
      writeUrl(id);
    } else if (p.spin || p.card) {
      spinRef.current();
    }
    // pendingTick is the trigger; the ref holds the request itself.
  }, [
    pendingTick,
    slot,
    deck,
    key,
    timing,
    followUps,
    writeUrl,
    resetRepPanels,
  ]);

  const onSettled = useCallback(() => {
    setSpinning(false);
    const text = textOf(slots[key]?.current ?? null);
    if (text) setAnnounce(s.say.newPrompt(text));
  }, [slots, key, s]);

  const act = useCallback(
    (type: "start" | "next" | "pause" | "resume" | "stop") => {
      const t = Date.now();
      setNow(t);
      if (type === "start") {
        setRepSeed(freshSeed());
        setTyped("");
        repStartedAt.current = t;
      }
      if (type === "stop") stopSpeaking();
      dispatch({ type, now: t });
    },
    [],
  );

  const again = () => {
    stopSpeaking();
    setTyped("");
    repStartedAt.current = null;
    dispatch({ type: "reset", plan: planFor(timing, followUps) });
  };

  const withTransition = (apply: () => void) => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => unknown;
    };
    if (doc.startViewTransition)
      doc.startViewTransition(() => flushSync(apply));
    else apply();
  };

  const changeMode = (next: Mode) => {
    setModesView(null);
    if (next === mode && !custom) return;
    setRun(null);
    setCustom(null);
    withTransition(() => setPrefs((p) => ({ ...p, mode: next })));
  };

  // ── custom modes ─────────────────────────────────────────────────────────
  const openCustom = (next: CustomDeck, shared: boolean) => {
    stopSpeaking();
    setRun(null);
    setOwn(null);
    setDaily(null);
    setModesView(null);
    setWorkoutsOpen(false);
    setProgressOpen(false);
    setCoachOpen(false);
    // Its language's review lists (fillers, cues), if it isn't the page's.
    loadPack(next.lang).catch(() => undefined);
    withTransition(() => setCustom({ deck: next, shared }));
  };

  const saveCustom = (next: CustomDeck) => {
    setLibrary((lib) => {
      const updated = upsertDeck(lib, next);
      saveLibrary(updated);
      return updated;
    });
  };

  const deleteCustom = (id: string) => {
    setLibrary((lib) => {
      const updated = removeDeck(lib, id);
      saveLibrary(updated);
      return updated;
    });
  };

  /** Change the open deck (a timing, the follow-ups) and keep a saved copy in step. */
  const updateCustom = (change: (d: CustomDeck) => CustomDeck) => {
    if (!custom) return;
    const next = change(custom.deck);
    setCustom({ ...custom, deck: next });
    if (!custom.shared) saveCustom(next);
  };

  // The open deck lives in the address bar\'s hash, so a reload or a copied
  // link opens the same mode; leaving the mode clears it.
  useEffect(() => {
    if (!hydrated) return;
    let alive = true;
    const url = new URL(window.location.href);
    if (!customDeck) {
      if (url.hash.startsWith("#deck=")) {
        url.hash = "";
        window.history.replaceState(window.history.state, "", url);
      }
      return;
    }
    encodeDeck(customDeck).then((data) => {
      if (!alive) return;
      const now = new URL(window.location.href);
      now.hash = `deck=${data}`;
      window.history.replaceState(window.history.state, "", now);
    });
    return () => {
      alive = false;
    };
  }, [customDeck, hydrated]);

  const changeLang = async (next: Lang) => {
    if (next === lang || langBusy) return;
    setLangBusy(true);
    try {
      await loadPack(next);
    } catch {
      setAnnounce(s.say.copyFailed);
      setLangBusy(false);
      return;
    }
    setLangBusy(false);
    setRun(null);
    setOwn(null);
    setPrefs((p) => ({ ...p, lang: next }));
  };

  // ── workouts ─────────────────────────────────────────────────────────────
  const applyStep = (st: WorkoutStep, previousCard: string | null) => {
    setOwn(null);
    const target = deckKey(
      deckFilterFor(st.mode, applyStepFilters(filters, st), lang),
    );
    pending.current = st.card
      ? { key: target, card: inLang(st.card, lang) }
      : st.sameCard && previousCard
        ? { key: target, card: previousCard }
        : { key: target, spin: true };
    setPendingTick((t) => t + 1);
    withTransition(() =>
      setPrefs((p) => ({
        ...p,
        mode: st.mode,
        filters: applyStepFilters(p.filters, st),
      })),
    );
  };

  const startWorkout = (w: Workout) => {
    setWorkoutsOpen(false);
    setDaily(null);
    setCustom(null);
    stopSpeaking();
    setRun({ workout: w, step: 0, finished: false });
    applyStep(w.steps[0], null);
  };

  const nextInWorkout = () => {
    if (!run) return;
    const nextStep = run.step + 1;
    if (nextStep >= run.workout.steps.length) {
      setRun({ ...run, finished: true });
      return;
    }
    setRun({ ...run, step: nextStep });
    applyStep(run.workout.steps[nextStep], slot?.current ?? null);
  };

  // Keep the URL naming the card on screen, including after a mode change.
  useEffect(() => {
    if (hydrated && slot) writeUrl(own ? null : slot.current);
  }, [hydrated, slot, own, writeUrl]);

  const copyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setAnnounce(s.say.copied);
    } catch {
      setAnnounce(s.say.copyFailed);
    }
  };

  const inWorkoutReview = !!run && !run.finished && rep.phase === "review";

  // ── start talking and the talk begins ────────────────────────────────────
  // Only while thinking, unpaused, with Record on (the visitor already chose
  // to use the microphone) and not typing. Reads loudness only; stops the
  // moment the talk starts, the rep pauses or stops.
  const [listening, setListening] = useState(false);
  const voiceStart =
    rep.phase === "think" &&
    rep.pausedAt === null &&
    prefs.record &&
    recordAble &&
    !prefs.silent;
  useEffect(() => {
    if (!voiceStart) {
      setListening(false);
      return;
    }
    let alive = true;
    const listener = new VoiceListener(() => {
      if (alive) act("next");
    });
    listener.start().then((ok) => {
      if (alive) setListening(ok);
    });
    return () => {
      alive = false;
      listener.stop();
      setListening(false);
    };
  }, [voiceStart, act]);

  // ── the focus view: the page clears while a rep runs ─────────────────────
  const focusRef = useRef<HTMLElement>(null);
  const wasRunning = useRef(false);
  useEffect(() => {
    const before = wasRunning.current;
    wasRunning.current = running;
    if (running && !before) {
      window.scrollTo({ top: 0 });
      // Focus the view itself, not a button, so Space can never end a talk
      // by accident and Enter still means "next".
      focusRef.current?.focus({ preventScroll: true });
    }
    if (!running && before && rep.phase === "review") {
      window.requestAnimationFrame(() =>
        document.querySelector(".sb-main .sb-controls")?.scrollIntoView({
          block: "start",
          behavior: reducedMotion() ? "auto" : "smooth",
        }),
      );
    }
  }, [running, rep.phase]);

  // ── the review, and the line it leaves in the progress log ───────────────
  const spoke = rep.log.find((r) => r.phase === "speak")?.elapsedMs ?? 0;
  const review = useMemo(
    () =>
      rep.phase === "review"
        ? buildReview({
            lang: talkLang,
            mode,
            card: current,
            transcript: talkText,
            typed: prefs.silent ? typed : null,
            spokeMs: spoke,
            levels: take
              ? analyseLevels(take.levels.filter((l) => l.t <= spoke))
              : null,
            terms: langTerms,
          })
        : null,
    [
      rep.phase,
      talkLang,
      mode,
      current,
      talkText,
      prefs.silent,
      typed,
      spoke,
      take,
      langTerms,
    ],
  );

  const dailyId = daily ? dailyCardId(daily, lang) : null;
  const dailyActive = !!dailyId && !own && current?.id === dailyId;
  const dailyStreak: Streak | null = useMemo(
    () => (today ? streakFor(dailyDays(history), today) : null),
    [history, today],
  );

  // The recording and transcript land a moment after the review opens, so
  // the same rep's line is written again as they arrive.
  useEffect(() => {
    const at = repStartedAt.current;
    if (!review || at === null || spoke <= 0) return;
    const record = toRecord({
      at,
      lang,
      mode,
      card: own ? null : (current?.id ?? null),
      spokeMs: spoke,
      targetMs: rep.plan.speakMs,
      review,
      daily: dailyActive ? daily : null,
    });
    setHistory((h) => upsertRecord(h, record));
  }, [
    review,
    spoke,
    lang,
    mode,
    own,
    current,
    rep.plan.speakMs,
    dailyActive,
    daily,
  ]);

  const startDaily = () => {
    const key = dayKey(new Date());
    const id = dailyCardId(key, lang);
    const card = id ? cardById(id) : undefined;
    if (!card || running) return;
    setCustom(null);
    setModesView(null);
    setToday(key);
    setRun(null);
    setOwn(null);
    setWorkoutsOpen(false);
    setProgressOpen(false);
    stopSpeaking();
    const placed = placeCard(card, filters);
    pending.current = {
      key: deckKey(deckFilterFor(placed.mode, placed.filters, lang)),
      card: card.id,
    };
    setPendingTick((t) => t + 1);
    setDaily(key);
    withTransition(() =>
      setPrefs((p) => ({ ...p, mode: placed.mode, filters: placed.filters })),
    );
  };

  const saveCard = async () => {
    if (!review || !current || cardBusy) return;
    setCardBusy(true);
    setAnnounce(s.receipt.making);
    try {
      const origin = window.location.origin;
      const lines = buildReceipt(
        {
          prompt: cardText(current),
          day: dailyActive && daily ? formatDay(daily, lang) : null,
          stamp: new Date().toLocaleString(LANG_INFO[lang].locale, {
            day: "numeric",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
          spokeMs: spoke,
          targetMs: rep.plan.speakMs,
          finish: finishFor(spoke, rep.plan.speakMs),
          firstSoundMs: review.firstSoundMs,
          wpm: review.wpm,
          fillers: review.fillers?.total ?? null,
          streak: dailyActive ? (dailyStreak?.current ?? null) : null,
          url: own
            ? `${origin}/soapbox`
            : `${origin}/soapbox?p=${encodeURIComponent(current.id)}`,
        },
        s,
      );
      const blob = await renderReceiptPng(
        lines,
        pageFonts(document.querySelector(".sb-app")),
        LANG_INFO[lang].dir,
      );
      if (!blob) {
        setAnnounce(s.receipt.failed);
        return;
      }
      const name = `${s.receipt.fileName}-${daily && dailyActive ? daily : Date.now()}.png`;
      const file = new File([blob], name, { type: "image/png" });
      // Phones get the share sheet; everywhere else the card simply downloads.
      const nav = navigator as Navigator & {
        canShare?: (data: ShareData) => boolean;
      };
      const phone = window.matchMedia("(pointer: coarse)").matches;
      if (phone && nav.canShare?.({ files: [file] })) {
        try {
          await nav.share({ files: [file] });
          setAnnounce(s.receipt.shared);
        } catch {
          // Dismissed: nothing to say.
        }
        return;
      }
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.append(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
      setAnnounce(s.receipt.saved);
    } catch {
      setAnnounce(s.receipt.failed);
    } finally {
      setCardBusy(false);
    }
  };

  const clearData = () => {
    // The open review must not write its rep straight back.
    repStartedAt.current = null;
    clearSoapboxData();
    setHistory([]);
    setNotes(EMPTY_NOTES);
    setDaily(null);
    // Back to the defaults, staying on the sheet you're looking at.
    setPrefs((p) => ({ ...DEFAULT_PREFS, lang: p.lang, mode: p.mode }));
    forgetAllKeys();
    setCoachSettings(DEFAULT_COACH_SETTINGS);
    setKeyVersion((v) => v + 1);
    setLibrary([]);
    setAnnounce(s.progress.cleared);
  };

  // ── the coach ────────────────────────────────────────────────────────────
  // A coach reply belongs to one rep; a new rep starts with a fresh ask.
  useEffect(() => {
    if (rep.phase !== "review") setCoachState({ status: "idle" });
  }, [rep.phase]);

  const coachText =
    review?.source === "typed"
      ? typed
      : review?.source === "speech"
        ? (talkText ?? "")
        : "";
  const coachProvider = coachSettings.provider;
  const coachModel = coachSettings.models[coachProvider] ?? "";
  // keyVersion is read so a new or forgotten key re-renders this.
  const coachKey = keyVersion >= 0 ? getKey(coachProvider) : null;
  const coachReadiness: "ready" | "no-words" | "no-key" = !coachText.trim()
    ? "no-words"
    : !hydrated || !coachKey || !coachModel
      ? "no-key"
      : "ready";

  const askCoach = async () => {
    if (!review || !current || !coachKey || !coachModel) return;
    if (coachState.status === "running") return;
    setCoachState({ status: "running" });
    setAnnounce(s.coach.asking);
    const term =
      current.kind === "term"
        ? current.term
        : current.kind === "word"
          ? current.headword
          : null;
    const input: CoachInput = {
      lang: talkLang,
      mode,
      source: review.source === "typed" ? "typed" : "speech",
      drill: current.kind === "scenario" ? current.drill : null,
      prompt:
        current.kind === "prompt" && current.cues?.length
          ? `${cardText(current)} (${current.cues.join("; ")})`
          : cardText(current),
      framework: fw
        ? { name: fw.name, beats: fw.beats.map((b) => local(b.label, lang)) }
        : null,
      audience: isPitch ? audience : null,
      term,
      transcript: coachText,
      metrics: {
        spokeMs: spoke,
        targetMs: rep.plan.speakMs,
        wordsPerMinute: review.wpm,
        fillers: review.fillers?.total ?? null,
        firstWordMs: review.firstSoundMs,
        fillerWords: review.fillers?.byPhrase ?? [],
        hedgeWords: review.hedges?.byPhrase ?? [],
      },
    };
    try {
      const result = await runCoach(coachProvider, coachKey, coachModel, input);
      setCoachState({ status: "done", result, model: coachModel });
      setAnnounce(result.headline);
    } catch (err) {
      const error = (err as { kind?: CoachErrorKind }).kind ?? "unknown";
      setCoachState({ status: "error", error });
      setAnnounce(s.coach.errors[error]);
    }
  };

  const openCoachSettings = () => {
    setWorkoutsOpen(false);
    setProgressOpen(false);
    setCoachOpen(true);
    window.requestAnimationFrame(() =>
      document
        .querySelector(".sb-coach-settings")
        ?.scrollIntoView({ behavior: reducedMotion() ? "auto" : "smooth" }),
    );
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
      if (!keyIsFree(e) || modesView) return;
      if ((e.key === "r" || e.key === "R") && !running && recordAble) {
        e.preventDefault();
        setPrefs((p) => ({ ...p, record: !p.record }));
        return;
      }
      if (e.key === " ") {
        e.preventDefault();
        if (!running) doSpin();
      } else if (e.key === "Enter") {
        e.preventDefault();
        if (rep.phase === "idle" && !current) doSpin();
        else if (rep.phase === "idle" && current && !spinning) act("start");
        else if (running && rep.pausedAt === null) act("next");
        else if (inWorkoutReview) nextInWorkout();
        else if (rep.phase === "review") doSpin();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  // ── parts ────────────────────────────────────────────────────────────────
  const baseFw = current ? frameworkFor(current) : null;
  const fwId = isPitch
    ? pitchFramework(filters.corporate.structure, baseFw)
    : baseFw;
  const fw = fwId ? frameworkById(fwId) : null;
  const activeBeat =
    fw && rep.phase === "think"
      ? 0
      : fw && rep.phase === "speak"
        ? beatIndexAt(fw, speakElapsed, rep.plan.speakMs)
        : null;

  const sheet = customDeck ? customDeck.sheet : SHEET_FOR[mode];
  const placeholder = !hydrated
    ? s.reel.loading
    : touch
      ? s.reel.placeholderTouch(s.actions.spin)
      : s.reel.placeholder;
  const paused = rep.pausedAt !== null;
  const prepMs = rep.plan.prepMs ?? 0;

  const cardButton =
    review && current && spoke > 0 ? (
      <button
        type="button"
        className="sb-btn sb-btn-quiet"
        onClick={saveCard}
        disabled={cardBusy}
      >
        {cardBusy ? s.receipt.making : s.receipt.save}
      </button>
    ) : null;

  const actions = (
    <div className="sb-actions">
      {rep.phase === "idle" && !current && (
        <button
          type="button"
          className="sb-btn sb-btn-primary"
          onClick={doSpin}
          disabled={!slot || spinning}
        >
          {s.actions.spin}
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
            {prepMs > 0
              ? s.actions.startResearch(prepMs)
              : rep.plan.thinkMs > 0
                ? s.actions.start(rep.plan.thinkMs)
                : s.actions.startSpeaking}
          </button>
          <button
            type="button"
            className="sb-btn"
            onClick={doSpin}
            disabled={spinning}
          >
            {s.actions.spinAgain}
          </button>
        </>
      )}
      {(rep.phase === "prep" || rep.phase === "think") && (
        <>
          <button
            type="button"
            className="sb-btn sb-btn-primary"
            onClick={() => act("next")}
            disabled={paused}
          >
            {rep.phase === "prep" && rep.plan.thinkMs > 0
              ? s.actions.readyToThink
              : s.actions.readyToSpeak}
          </button>
          <PauseButton
            paused={paused}
            onToggle={() => act(paused ? "resume" : "pause")}
          />
          <button
            type="button"
            className="sb-btn sb-btn-quiet"
            onClick={() => act("stop")}
          >
            {s.actions.stop}
          </button>
        </>
      )}
      {(rep.phase === "speak" || rep.phase === "curveball") && (
        <>
          <button
            type="button"
            className="sb-btn sb-btn-primary"
            onClick={() => act("next")}
            disabled={paused}
          >
            {rep.phase === "curveball" ? s.actions.answered : s.actions.done}
          </button>
          <PauseButton
            paused={paused}
            onToggle={() => act(paused ? "resume" : "pause")}
          />
          <button
            type="button"
            className="sb-btn sb-btn-quiet"
            onClick={() => act("stop")}
          >
            {s.actions.stop}
          </button>
        </>
      )}
      {rep.phase === "review" && inWorkoutReview && run && (
        <>
          <button
            type="button"
            className="sb-btn sb-btn-primary"
            onClick={nextInWorkout}
          >
            {run.step + 1 < run.workout.steps.length
              ? s.actions.nextRep(
                  local(run.workout.steps[run.step + 1].label, lang),
                )
              : s.actions.finishWorkout}
          </button>
          <button type="button" className="sb-btn" onClick={again}>
            {s.actions.sameAgain}
          </button>
          {cardButton}
        </>
      )}
      {rep.phase === "review" && !inWorkoutReview && (
        <>
          <button
            type="button"
            className="sb-btn sb-btn-primary"
            onClick={doSpin}
            disabled={spinning}
          >
            {s.actions.spinAgain}
          </button>
          <button type="button" className="sb-btn" onClick={again}>
            {s.actions.sameAgain}
          </button>
          {cardButton}
        </>
      )}
    </div>
  );

  const setTiming = (t: Timing) =>
    customDeck
      ? updateCustom((d) => ({ ...d, timing: t }))
      : setPrefs((p) => ({ ...p, timings: { ...p.timings, [tKey]: t } }));

  const followUpCard =
    rep.phase === "curveball" && curveballs[rep.curveballIndex] ? (
      <FollowUpCard
        kind="curveball"
        text={curveballs[rep.curveballIndex]}
        index={rep.curveballIndex}
        total={curveballs.length}
        answerMs={rep.plan.curveballMs}
      />
    ) : interruptIndex !== null && interruptTexts[interruptIndex] ? (
      <FollowUpCard
        kind="interruption"
        text={interruptTexts[interruptIndex]}
        index={interruptIndex}
        total={interruptTexts.length}
        answerMs={0}
      />
    ) : null;

  // ── the setup fold's one-line summary (phones) and settings count ─────────
  const primaryFilter = (() => {
    if (customDeck) return customDeck.title;
    switch (mode) {
      case "random":
      case "interview":
      case "research": {
        const id = filters[mode].category;
        const cat = id === "all" ? undefined : categoryFor(mode, id);
        return cat ? local(cat.label, lang) : s.filters.anything;
      }
      case "vocab": {
        const level = filters.vocab.level;
        return level === "all"
          ? s.filters.anything
          : local(VOCAB_LEVEL_LABELS[level], lang);
      }
      case "corporate":
        return local(CORPORATE_DRILL_INFO[filters.corporate.drill].label, lang);
    }
  })();
  const setupSummary = [
    primaryFilter,
    prepMs > 0 ? `${s.filters.research} ${s.duration.short(prepMs)}` : null,
    `${s.filters.think} ${s.duration.short(rep.plan.thinkMs)}`,
    `${s.filters.speak} ${s.duration.short(rep.plan.speakMs)}`,
  ]
    .filter(Boolean)
    .join(" · ");
  const settingsOn = [
    followUps > 0,
    prefs.silent,
    voiceAble && !prefs.muted,
    recordAble && prefs.record,
    transcriptAble && prefs.transcript,
    transcriptAble && prefs.transcript && prefs.buzzer,
  ].filter(Boolean).length;

  const parts: SheetParts = {
    filters: (
      <Setup
        summary={setupSummary}
        onCount={settingsOn}
        filters={
          <>
            {!customDeck && (
              <FilterBar
                mode={mode}
                filters={filters}
                onChange={(f) => setPrefs((p) => ({ ...p, filters: f }))}
                disabled={running || !!step}
              />
            )}
            <TimingPills
              timing={timing}
              onChange={setTiming}
              withPrep={mode === "research" || !!customDeck}
              disabled={running || !!step}
            />
          </>
        }
        options={
          <>
            <OptionGroup label={s.setup.during}>
              <Toggle
                label={s.options.followUps}
                on={followUps > 0}
                onChange={(on) =>
                  customDeck
                    ? updateCustom((d) => ({
                        ...d,
                        ask: on ? Math.max(1, d.ask) : 0,
                      }))
                    : setPrefs((p) => ({
                        ...p,
                        followUps: { ...p.followUps, [tKey]: on },
                      }))
                }
                disabled={running || !!step || interruptions > 0}
              />
              <Toggle
                label={s.options.typeInstead}
                on={prefs.silent}
                onChange={(on) => setPrefs((p) => ({ ...p, silent: on }))}
                disabled={running}
              />
              {voiceAble && (
                <Toggle
                  label={s.options.voice}
                  on={!prefs.muted}
                  onChange={(on) => {
                    if (!on) stopSpeaking();
                    setPrefs((p) => ({ ...p, muted: !on }));
                  }}
                />
              )}
            </OptionGroup>
            <OptionGroup
              label={s.setup.capture}
              hints={
                <>
                  {prefs.record && recordAble && (
                    <p className="sb-note sb-voice-note">
                      {s.voice.recordHint}
                    </p>
                  )}
                  {prefs.transcript && transcriptAble && (
                    <p className="sb-note sb-voice-note">
                      {s.voice.transcriptHint}
                    </p>
                  )}
                  {hydrated && !transcriptAble && (
                    <p className="sb-note sb-voice-note">
                      {s.voice.transcriptUnsupported}
                    </p>
                  )}
                </>
              }
            >
              {recordAble && (
                <Toggle
                  label={s.voice.record}
                  on={prefs.record}
                  onChange={(on) => setPrefs((p) => ({ ...p, record: on }))}
                  disabled={running}
                />
              )}
              <Toggle
                label={s.voice.transcript}
                on={prefs.transcript && transcriptAble}
                onChange={(on) => setPrefs((p) => ({ ...p, transcript: on }))}
                disabled={running || !transcriptAble}
              />
              {prefs.transcript && transcriptAble && (
                <Toggle
                  label={s.voice.buzzer}
                  on={prefs.buzzer}
                  onChange={(on) => setPrefs((p) => ({ ...p, buzzer: on }))}
                  disabled={running}
                />
              )}
            </OptionGroup>
          </>
        }
        notes={
          <>
            {voiceError && (
              <output className="sb-note sb-voice-error">
                {voiceError === "denied"
                  ? s.voice.micDenied
                  : voiceError === "unavailable"
                    ? s.voice.micUnavailable
                    : s.voice.recordUnsupported}
              </output>
            )}
            {transcriptError && (
              <output className="sb-note sb-voice-error">
                {transcriptError === "denied"
                  ? s.voice.transcriptDenied
                  : transcriptError === "network"
                    ? s.voice.network
                    : s.voice.transcriptUnsupported}
              </output>
            )}
            <RelaxedNote relaxed={deck.relaxed} />
            {!customDeck && contentLang(mode, lang) !== lang && (
              <p className="sb-note" lang={lang}>
                {s.filters.englishCards}
              </p>
            )}
          </>
        }
      />
    ),
    reel: (
      <PromptReel
        rows={rows}
        spin={spin}
        placeholder={placeholder}
        skin={sheet}
        onSettled={onSettled}
      />
    ),
    lever: (skin: LeverSkin) => (
      <Lever
        skin={skin}
        onPull={doSpin}
        yank={yank}
        label={s.reel.lever}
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
        audience={audience}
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
    followUp: followUpCard,
    live:
      rep.phase === "speak" &&
      (recorderRef.current ||
        (prefs.transcript && prefs.buzzer && transcriberRef.current)) ? (
        <LiveMeter
          level={recorderRef.current ? recorderRef.current.level() : null}
          fillers={
            prefs.transcript && prefs.buzzer && transcriberRef.current
              ? liveFillers
              : null
          }
        />
      ) : null,
    review: review ? (
      <ReviewPanel
        review={review}
        take={take}
        transcript={talkText}
        typed={prefs.silent ? typed : null}
        empty={
          !take &&
          !talkText?.trim() &&
          !(prefs.silent && typed.trim()) &&
          !prefs.record &&
          !prefs.transcript
        }
      />
    ) : null,
    coach:
      review && current && spoke > 0 ? (
        <CoachPanel
          state={coachState}
          readiness={coachReadiness}
          providerLabel={s.coach.providers[coachProvider]}
          capped={capTranscript(coachText).capped}
          review={review}
          onAsk={askCoach}
          onSettings={openCoachSettings}
        />
      ) : null,
    ownIdea: isPitch ? (
      <OwnIdea
        active={own}
        onUse={(idea) => {
          setOwn(idea);
          resetRepPanels();
          dispatch({ type: "reset", plan: planFor(timing, followUps) });
        }}
        onClear={() => setOwn(null)}
        disabled={running}
      />
    ) : null,
    outline:
      isPitch &&
      fw &&
      current &&
      (rep.phase === "idle" ||
        rep.phase === "think" ||
        rep.phase === "review") ? (
        <PitchOutline
          framework={fw}
          values={outline}
          onChange={setOutline}
          disabled={rep.phase === "review"}
        />
      ) : null,
    pad:
      mode === "research" && deckCard ? (
        <ResearchPad notes={notes} onChange={updateNotes} phase={rep.phase} />
      ) : null,
    typed:
      prefs.silent &&
      (rep.phase === "speak" ||
        rep.phase === "curveball" ||
        rep.phase === "review") ? (
        <TypeInstead
          value={typed}
          onChange={setTyped}
          live={rep.phase !== "review"}
        />
      ) : null,
  };

  const preparing = rep.phase === "prep" || rep.phase === "think";
  const focusNotes: ReactNode = !running ? null : mode === "research" &&
    deckCard ? (
    <ResearchPad notes={notes} onChange={updateNotes} phase={rep.phase} />
  ) : isPitch && fw ? (
    preparing ? (
      <PitchOutline
        framework={fw}
        values={outline}
        onChange={setOutline}
        disabled={false}
      />
    ) : outline.some((v) => v?.trim()) ? (
      <OutlineCard framework={fw} values={outline} />
    ) : null
  ) : preparing || repNotes.trim() ? (
    <FocusNotes
      value={repNotes}
      onChange={setRepNotes}
      editable={preparing}
      placeholder={
        fw ? fw.beats.map((b) => local(b.label, lang)).join(" → ") : undefined
      }
    />
  ) : null;

  const steps: StageSteps = {
    at: !current
      ? 0
      : rep.phase === "idle" || rep.phase === "think"
        ? 1
        : rep.phase === "review"
          ? 3
          : 2,
    spin: s.steps.spin,
    think:
      rep.plan.thinkMs > 0 ? s.steps.think(rep.plan.thinkMs) : s.steps.noThink,
    speak: s.steps.speak(rep.plan.speakMs),
  };

  return (
    <StringsProvider value={s}>
      <div
        className="sb-app"
        dir={LANG_INFO[lang].dir}
        data-running={running ? "" : undefined}
        lang={lang}
      >
        {running && current && (
          <FocusView
            ref={focusRef}
            state={rep}
            now={now}
            listening={listening}
            prompt={cardText(current)}
            meta={
              <>
                {parts.meta}
                {current.kind === "prompt" && current.cues?.length ? (
                  <CueList cues={current.cues} />
                ) : null}
              </>
            }
            framework={parts.framework?.("column") ?? null}
            notes={focusNotes}
            followUp={parts.followUp}
            live={parts.live}
            typed={parts.typed}
            actions={parts.actions}
          />
        )}

        {!running && (
          <>
            <Header
              mode={mode}
              onMode={changeMode}
              lang={lang}
              onLang={changeLang}
              langBusy={langBusy}
              customTitle={customDeck?.title ?? null}
              onCustom={() => setModesView(null)}
              onPlus={() => {
                setWorkoutsOpen(false);
                setProgressOpen(false);
                setCoachOpen(false);
                setModesView((v) => (v ? null : { kind: "list" }));
              }}
              plusOpen={!!modesView}
            />

            {custom?.shared && !modesView && (
              <div className="sb-strip-wrap">
                <div className="sb-workout-strip sb-shared-strip">
                  <p className="sb-workout-strip-title">
                    {s.custom.sharedBanner}
                  </p>
                  <button
                    type="button"
                    className="sb-btn sb-btn-small"
                    onClick={() => {
                      saveCustom(custom.deck);
                      setCustom({ ...custom, shared: false });
                      setAnnounce(s.custom.savedShared);
                    }}
                  >
                    {s.custom.saveShared}
                  </button>
                </div>
              </div>
            )}

            {run && (
              <div className="sb-strip-wrap">
                <WorkoutStrip
                  workout={run.workout}
                  step={run.step}
                  finished={run.finished}
                  onQuit={() => setRun(null)}
                />
              </div>
            )}

            {dailyActive && daily && !run && (
              <div className="sb-strip-wrap">
                <div className="sb-workout-strip sb-daily-strip">
                  <p className="sb-workout-strip-title">
                    {s.daily.strip(formatDay(daily, lang))}
                  </p>
                  {dailyStreak && dailyStreak.current > 0 && (
                    <p className="sb-daily-streak">
                      {dailyStreak.doneToday && (
                        <InkTick className="sb-workout-tick" />
                      )}
                      {s.daily.streak(dailyStreak.current)}
                    </p>
                  )}
                  <button
                    type="button"
                    className="sb-btn sb-btn-quiet sb-btn-small"
                    onClick={() => setDaily(null)}
                  >
                    {s.daily.leave}
                  </button>
                </div>
              </div>
            )}

            <main className="sb-main">
              {modesView && (
                <CustomModes
                  view={modesView}
                  library={library}
                  uiLang={lang}
                  onView={setModesView}
                  onOpen={(d) => openCustom(d, false)}
                  onSave={(d) => {
                    saveCustom(d);
                    openCustom(d, false);
                  }}
                  onDelete={deleteCustom}
                  onAnnounce={setAnnounce}
                />
              )}
              {!modesView && sheet === "stage" && (
                <StageSheet parts={parts} steps={steps} />
              )}
              {!modesView && sheet === "notebook" && (
                <NotebookSheet parts={parts} />
              )}
              {!modesView && sheet === "agenda" && (
                <AgendaSheet
                  parts={parts}
                  length={clock(prepMs + rep.plan.thinkMs + rep.plan.speakMs)}
                />
              )}
            </main>

            {workoutsOpen && (
              <div className="sb-main">
                <WorkoutList
                  onStart={startWorkout}
                  onClose={() => setWorkoutsOpen(false)}
                />
              </div>
            )}

            {progressOpen && (
              <div className="sb-main">
                <Progress
                  history={history}
                  streak={dailyStreak}
                  onClear={clearData}
                  onClose={() => setProgressOpen(false)}
                />
              </div>
            )}

            {coachOpen && (
              <div className="sb-main">
                <CoachSettingsPanel
                  settings={coachSettings}
                  onSettings={setCoachSettings}
                  keyVersion={keyVersion}
                  onKeyChange={() => setKeyVersion((v) => v + 1)}
                  onClose={() => setCoachOpen(false)}
                />
              </div>
            )}

            <footer className="sb-foot">
              <button
                type="button"
                className="sb-btn sb-btn-quiet sb-btn-small"
                onClick={startDaily}
                disabled={running || !hydrated}
              >
                {dailyStreak?.doneToday && (
                  <InkTick className="sb-workout-tick" />
                )}
                {s.daily.open}
                {dailyStreak && dailyStreak.current > 0 && (
                  <span className="sb-foot-count">
                    {s.daily.streak(dailyStreak.current)}
                  </span>
                )}
              </button>
              <button
                type="button"
                className="sb-btn sb-btn-quiet sb-btn-small"
                aria-expanded={workoutsOpen}
                onClick={() => {
                  setProgressOpen(false);
                  setCoachOpen(false);
                  setWorkoutsOpen((o) => !o);
                }}
                disabled={running}
              >
                {s.workouts.open}
              </button>
              <button
                type="button"
                className="sb-btn sb-btn-quiet sb-btn-small"
                aria-expanded={progressOpen}
                onClick={() => {
                  setWorkoutsOpen(false);
                  setCoachOpen(false);
                  setProgressOpen((o) => !o);
                }}
                disabled={running}
              >
                {s.progress.open}
              </button>
              <button
                type="button"
                className="sb-btn sb-btn-quiet sb-btn-small"
                aria-expanded={coachOpen}
                onClick={() => {
                  setWorkoutsOpen(false);
                  setProgressOpen(false);
                  setCoachOpen((o) => !o);
                }}
              >
                {s.coach.open}
              </button>
              {customDeck ? (
                <button
                  type="button"
                  className="sb-btn sb-btn-quiet sb-btn-small"
                  onClick={() =>
                    setModesView({ kind: "share", deck: customDeck })
                  }
                >
                  <IconLink />
                  {s.custom.share}
                </button>
              ) : (
                current &&
                !own && (
                  <button
                    type="button"
                    className="sb-btn sb-btn-quiet sb-btn-small"
                    onClick={copyLink}
                  >
                    <IconLink />
                    {copied ? s.footer.copied : s.footer.copy}
                  </button>
                )
              )}
              {INTRO && (
                <IntroVideo film={INTRO} trackId="intro-soapbox-page">
                  {(openIntro) => (
                    <button
                      type="button"
                      className="sb-btn sb-btn-quiet sb-btn-small"
                      onClick={openIntro}
                      disabled={running}
                    >
                      <IconPlay />
                      {s.footer.intro}
                    </button>
                  )}
                </IntroVideo>
              )}
              <LookSwitch />
              <div className="sb-keys">
                <button
                  type="button"
                  className="sb-btn sb-btn-quiet sb-btn-small"
                  aria-expanded={keysOpen}
                  aria-controls="sb-keys-list"
                  onClick={() => setKeysOpen((o) => !o)}
                >
                  <IconKeys />
                  {s.footer.keys}
                </button>
                {keysOpen && (
                  <dl id="sb-keys-list" className="sb-keys-list">
                    <div>
                      <dt>
                        <kbd>Space</kbd>
                      </dt>
                      <dd>{s.footer.keySpin}</dd>
                    </div>
                    <div>
                      <dt>
                        <kbd>Enter</kbd>
                      </dt>
                      <dd>{s.footer.keyEnter}</dd>
                    </div>
                    <div>
                      <dt>
                        <kbd>Esc</kbd>
                      </dt>
                      <dd>{s.footer.keyEsc}</dd>
                    </div>
                    <div>
                      <dt>
                        <kbd>?</kbd>
                      </dt>
                      <dd>{s.footer.keyHelp}</dd>
                    </div>
                  </dl>
                )}
              </div>
            </footer>
          </>
        )}

        {/* Outside both views, so announcements survive the swap. */}
        <p className="sb-live" aria-live="polite">
          {announce}
        </p>
      </div>
    </StringsProvider>
  );
}

function PauseButton({
  paused,
  onToggle,
}: { paused: boolean; onToggle: () => void }) {
  const s = useS();
  return (
    <button
      type="button"
      className="sb-btn"
      onClick={onToggle}
      aria-pressed={paused}
    >
      {paused ? <IconPlay /> : <IconPause />}
      {paused ? s.actions.resume : s.actions.pause}
    </button>
  );
}
