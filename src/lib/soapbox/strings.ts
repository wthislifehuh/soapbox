/**
 * Every word the page says that isn't content: labels, buttons, prompts to
 * act, announcements. One typed object per language, so a missing string in
 * a translation is a type error, not a blank button.
 *
 * Plan: §9.12 (Bahasa Melayu). Content (prompts, terms,
 * words) lives in the corpora and carries its own `lang`; this file is only
 * the interface around it. Category, framework and register labels already
 * carry both languages as `LocalText` where they are defined.
 */

import type { CoachErrorKind, ProviderId } from "./coach/providers/types";
import type { Finish, Light } from "./timing";
import type { Lang, Mode } from "./types";

export interface Strings {
  lang: Lang;
  modes: Record<Mode, string>;
  header: {
    home: string;
    modesLabel: string;
    themeTo: (dark: boolean) => string;
    langLabel: string;
    /** The look switch's accessible name: where a press takes you. Optional; English fills in. */
    lookTo?: (toHouse: boolean) => string;
    /** The look switch's visible word, naming the look a press takes you to. */
    lookShort?: (toHouse: boolean) => string;
  };
  duration: {
    /** "15 seconds", "1 minute". */
    spoken: (ms: number) => string;
    /** "15s", "1 min", "none". */
    short: (ms: number) => string;
  };
  filters: {
    legend: string;
    timingLegend: string;
    topic: string;
    track: string;
    level: string;
    role: string;
    words: string;
    meeting: string;
    register: string;
    audience: string;
    structure: string;
    anything: string;
    any: string;
    auto: string;
    difficulty: Record<"easy" | "medium" | "hard", string>;
    research: string;
    think: string;
    speak: string;
    relaxed: Record<"difficulty" | "role" | "register", string>;
    /** Shown when a language has no cards in this mode yet and English stands in. */
    englishCards: string;
  };
  options: {
    followUps: string;
    typeInstead: string;
    voice: string;
    on: string;
    off: string;
  };
  clock: {
    ready: string;
    research: string;
    think: string;
    speak: string;
    followUp: string;
    paused: string;
    spokeFor: string;
    of: (target: string) => string;
    over: (by: string) => string;
    stoppedEarly: string;
    finish: Record<"short" | "on-time" | "over", string>;
  };
  lights: Record<
    Light | "ready" | "prep" | "think" | "followUp" | "done",
    string
  >;
  actions: {
    spin: string;
    start: (thinkMs: number) => string;
    startResearch: (prepMs: number) => string;
    startSpeaking: string;
    spinAgain: string;
    readyToThink: string;
    readyToSpeak: string;
    pause: string;
    resume: string;
    stop: string;
    done: string;
    answered: string;
    sameAgain: string;
    nextRep: (label: string) => string;
    finishWorkout: string;
  };
  reel: {
    loading: string;
    placeholder: string;
    /** Phones and tablets: no Space key, so name the button instead. */
    placeholderTouch: (spin: string) => string;
    lever: string;
  };
  /** Custom modes: a visitor's own deck of topics (custom/deck.ts). */
  custom: {
    plus: string;
    heading: string;
    intro: string;
    empty: string;
    create: string;
    templates: string;
    templateNote: string;
    importFile: string;
    importFailed: string;
    close: string;
    open: string;
    edit: string;
    share: string;
    remove: string;
    removeConfirm: (title: string) => string;
    topicCount: (n: number) => string;
    newTitle: string;
    editTitle: string;
    title: string;
    titlePlaceholder: string;
    topics: string;
    topicsHint: string;
    topicsPlaceholder: string;
    followUps: string;
    followUpsHint: string;
    ask: string;
    framework: string;
    noFramework: string;
    design: string;
    designs: Record<"notebook" | "stage" | "agenda", string>;
    designHints: Record<"notebook" | "stage" | "agenda", string>;
    topicLang: string;
    save: string;
    cancel: string;
    needTopic: string;
    shareHeading: (title: string) => string;
    shareIntro: string;
    copyLink: string;
    copied: string;
    download: string;
    qr: string;
    qrTooLong: string;
    editNote: string;
    sharedBanner: string;
    saveShared: string;
    savedShared: string;
    tab: (title: string) => string;
  };
  /** The focus view while a rep runs. */
  focus: {
    notes: string;
    notesHint: string;
    /** The view's accessible name. */
    region: string;
    /** Thinking with Record on: speaking starts the talk. */
    voiceStart: string;
  };
  /** The fold that holds the filters and the on/off settings. */
  setup: {
    settings: string;
    on: (n: number) => string;
    /** The phone summary's button: open and close. */
    adjust: string;
    done: string;
    during: string;
    capture: string;
  };
  steps: {
    label: string;
    spin: string;
    think: (ms: number) => string;
    noThink: string;
    speak: (ms: number) => string;
  };
  notes: { lever: string; ribbon: string; agenda: string };
  agenda: {
    title: string;
    length: string;
    attending: string;
    you: string;
    topic: string;
    structure: string;
    time: string;
  };
  detail: {
    jargon: string;
    move: string;
    means: string;
    plain: string;
    sayWhen: string;
    dontWhen: string;
    travels: string;
    firm: string;
    neutral: string;
    soft: string;
    mistake: string;
    useWord: (word: string, time: string) => string;
    useTerm: (term: string) => string;
    pitchTask: (time: string) => string;
    hotseatTask: (time: string) => string;
    smalltalkTask: (time: string) => string;
    speakingTo: (who: string, lens: string) => string;
    pronounce: (word: string) => string;
  };
  followUp: {
    heading: string;
    of: (i: number, n: number) => string;
    interruption: string;
    answerIn: (time: string) => string;
    backToPoint: string;
  };
  pitch: {
    ownToggle: string;
    ownLabel: string;
    ownHint: string;
    ownUse: string;
    ownClear: string;
    ownTag: string;
    outline: string;
    outlineHint: string;
  };
  research: {
    heading: string;
    hint: string;
    claim: string;
    support: (n: number) => string;
    counter: string;
    close: string;
    cues: string;
    cuesHint: string;
    cueCard: string;
    cueAdd: string;
    cueRemove: (cue: string) => string;
    noCues: string;
    saved: string;
  };
  silent: { label: string; hint: string; wrote: (words: number) => string };
  workouts: {
    open: string;
    close: string;
    heading: string;
    intro: string;
    start: string;
    reps: (n: number) => string;
    progress: (title: string, step: number, total: number) => string;
    quit: string;
    done: (title: string) => string;
  };
  voice: {
    record: string;
    transcript: string;
    buzzer: string;
    recordHint: string;
    transcriptHint: string;
    transcriptUnsupported: string;
    recordUnsupported: string;
    micDenied: string;
    micUnavailable: string;
    transcriptDenied: string;
    network: string;
    level: string;
    fillersLive: (n: number) => string;
  };
  review: {
    heading: string;
    heuristic: string;
    firstWord: string;
    firstWordNote: (ms: number) => string;
    pauses: string;
    pausesNote: (n: number, longest: string) => string;
    noPauses: string;
    pace: string;
    wpm: (n: number) => string;
    paceNote: Record<"slow" | "steady" | "fast", string>;
    fillers: string;
    fillersNone: string;
    fillersMs: string;
    hedges: string;
    point: string;
    pointYes: string;
    pointNo: string;
    ask: string;
    askYes: string;
    askNo: string;
    questionBack: string;
    questionYes: string;
    questionNo: string;
    term: string;
    termUsed: (term: string, where: string) => string;
    termMissed: (term: string) => string;
    where: Record<"early" | "middle" | "late", string>;
    jargon: string;
    jargonNote: (n: number, perMin: number) => string;
    jargonWarn: string;
    transcript: string;
    typed: string;
    playback: string;
    download: string;
    nothing: string;
  };
  progress: {
    open: string;
    close: string;
    heading: string;
    intro: (reps: number) => string;
    empty: string;
    firstWord: string;
    pace: string;
    fillers: string;
    onTime: string;
    latest: string;
    usual: string;
    lowerBetter: string;
    band: string;
    needsRecord: string;
    needsTranscript: string;
    onTimeNote: (onTime: number, total: number) => string;
    finish: Record<Finish, string>;
    trail: (label: string, values: string) => string;
    clear: string;
    clearWarn: string;
    clearYes: string;
    clearNo: string;
    cleared: string;
    measure: string;
    lastReps: string;
  };
  daily: {
    open: string;
    strip: (day: string) => string;
    streak: (n: number) => string;
    best: (n: number) => string;
    days: (n: number) => string;
    doneToday: string;
    notYet: string;
    leave: string;
  };
  receipt: {
    save: string;
    making: string;
    saved: string;
    shared: string;
    failed: string;
    kicker: (stamp: string) => string;
    dailyKicker: (day: string) => string;
    spoke: string;
    of: (spoke: string, target: string) => string;
    finish: string;
    firstWord: string;
    pace: string;
    fillers: string;
    streak: string;
    yourTurn: string;
    tagline: string;
    fileName: string;
  };
  coach: {
    open: string;
    close: string;
    heading: string;
    lead: string;
    what: string;
    stepsLabel: string;
    steps: readonly string[];
    privacy: string;
    provider: string;
    providers: Record<ProviderId, string>;
    key: string;
    keyPlaceholder: string;
    keyHeld: (remembered: boolean) => string;
    getKey: string;
    safeKey: Record<ProviderId, string>;
    remember: string;
    rememberWarn: string;
    check: string;
    checking: string;
    ready: (n: number) => string;
    forget: string;
    forgotten: string;
    model: string;
    chooseModel: string;
    customModel: string;
    suggested: string;
    cheap: string;
    claudeCost: string;
    pricing: string;
    errors: Record<CoachErrorKind, string>;
    ask: string;
    asking: string;
    retry: string;
    settings: string;
    needsWords: string;
    needsKey: string;
    sends: (provider: string) => string;
    capped: string;
    structure: string;
    present: string;
    missing: string;
    pointFirst: string;
    theAsk: string;
    terms: string;
    natural: string;
    forced: string;
    strengths: string;
    fixes: string;
    tighter: string;
    curveball: string;
    from: (model: string) => string;
    /** One line under Ask the coach: what you get. */
    askHint: string;
    grammar: string;
    grammarNone: string;
    before: string;
    after: string;
    fillerRate: string;
    flagged: (n: number) => string;
    fillersNone: string;
    confidence: string;
    hedgeCount: (n: number) => string;
    hedgesNone: string;
    speechStructure: string;
    parts: Record<"open" | "body" | "close", string>;
  };
  footer: {
    copy: string;
    copied: string;
    keys: string;
    keySpin: string;
    keyEnter: string;
    keyEsc: string;
    keyHelp: string;
    /** Opens the intro film. */
    intro: string;
  };
  say: {
    newPrompt: (text: string) => string;
    research: (time: string) => string;
    think: (time: string) => string;
    speak: (time: string) => string;
    followUp: (q: string) => string;
    time: string;
    done: (time: string) => string;
    copied: string;
    copyFailed: string;
  };
}

function spokenEn(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s < 60 || s % 60 !== 0) return `${s} second${s === 1 ? "" : "s"}`;
  const m = s / 60;
  return `${m} minute${m === 1 ? "" : "s"}`;
}

function shortEn(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s === 0) return "none";
  if (s < 60 || s % 60 !== 0) return `${s}s`;
  return `${s / 60} min`;
}

export const EN: Strings = {
  lang: "en",
  modes: {
    random: "Random",
    interview: "Interview",
    vocab: "Vocab",
    research: "Research",
    corporate: "Corporate",
  },
  header: {
    home: "joeee.dev",
    modesLabel: "Practice mode",
    themeTo: (dark) => `Switch to ${dark ? "light" : "dark"} theme`,
    langLabel: "Language",
    lookTo: (toHouse) =>
      toHouse ? "Switch to the cat house look" : "Switch to the classic look",
    lookShort: (toHouse) => (toHouse ? "cat house" : "classic look"),
  },
  duration: { spoken: spokenEn, short: shortEn },
  filters: {
    legend: "Filters",
    timingLegend: "Timing",
    topic: "Topic",
    track: "Track",
    level: "Level",
    role: "Role",
    words: "Words",
    meeting: "Meeting",
    register: "Register",
    audience: "Audience",
    structure: "Structure",
    anything: "Anything",
    any: "Any",
    auto: "Suggested",
    difficulty: { easy: "Easy", medium: "Medium", hard: "Hard" },
    research: "Research",
    think: "Think",
    speak: "Speak",
    relaxed: {
      difficulty:
        "Nothing at that level here yet, so every level is in the mix.",
      role: "No questions tagged for that role in this track, so every role is in the mix.",
      register:
        "Nothing in that register yet, so every register is in the mix.",
    },
    englishCards: "These cards are in English for now.",
  },
  options: {
    followUps: "Follow-ups",
    typeInstead: "Type instead",
    voice: "Voice",
    on: "on",
    off: "off",
  },
  clock: {
    ready: "Ready",
    research: "Research",
    think: "Think",
    speak: "Speak",
    followUp: "Answer",
    paused: "Paused",
    spokeFor: "You spoke for",
    of: (t) => `of ${t}`,
    over: (by) => `+${by} over`,
    stoppedEarly: "stopped early",
    finish: {
      short: "a little short",
      "on-time": "on time",
      over: "over time",
    },
  },
  lights: {
    none: "Keep going",
    green: "Green: you've said enough",
    amber: "Amber: start landing it",
    red: "Red: time",
    ready: "Ready",
    prep: "Research time",
    think: "Thinking time",
    followUp: "Follow-up",
    done: "Done",
  },
  actions: {
    spin: "Spin",
    start: (ms) => `Start: think ${spokenEn(ms)}`,
    startResearch: (ms) => `Start: research ${spokenEn(ms)}`,
    startSpeaking: "Start speaking",
    spinAgain: "Spin again",
    readyToThink: "I've read enough",
    readyToSpeak: "I'm ready, speak now",
    pause: "Pause",
    resume: "Resume",
    stop: "Stop",
    done: "Done",
    answered: "Answered",
    sameAgain: "Same prompt again",
    nextRep: (label) => `Next: ${label}`,
    finishWorkout: "Finish workout",
  },
  reel: {
    loading: "Loading the deck…",
    placeholder: "Pull the lever, or press Space.",
    placeholderTouch: (spin) => `Pull the lever, or tap ${spin}.`,
    lever: "Pull the lever for a new prompt",
  },
  custom: {
    plus: "Create your own mode",
    heading: "Your modes",
    intro:
      "Make a deck of your own topics, like an oral test or a concept check, and share it with a link. Saved in this browser; nothing is uploaded.",
    empty: "No modes yet. Start from scratch or from a template.",
    create: "Create a mode",
    templates: "Start from a template",
    templateNote:
      "Practice decks in the style of common tests, not official material.",
    importFile: "Import a file",
    importFailed: "That file isn't a Soapbox mode.",
    close: "Close",
    open: "Open",
    edit: "Edit",
    share: "Share",
    remove: "Delete",
    removeConfirm: (title) => `Delete “${title}” from this browser?`,
    topicCount: (n) => `${n} topic${n === 1 ? "" : "s"}`,
    newTitle: "New mode",
    editTitle: "Edit mode",
    title: "Title",
    titlePlaceholder: "e.g. Form 5 oral test",
    topics: "Topics",
    topicsHint:
      "One topic per line. Start a line with “-” to add a cue point under the topic above.",
    topicsPlaceholder:
      "Describe a place you would like to visit.\n- where it is\n- why you want to go\nExplain recursion to a new programmer.",
    followUps: "Follow-up questions",
    followUpsHint: "Optional. One per line, asked after the talk.",
    ask: "Ask after each talk",
    framework: "Structure to suggest",
    noFramework: "None",
    design: "Design",
    designs: { notebook: "Notebook", stage: "Stage", agenda: "Agenda" },
    designHints: {
      notebook: "A ruled page. Good for oral tests.",
      stage: "Spin and speak, like Random.",
      agenda: "A meeting agenda, for presentations.",
    },
    topicLang: "Topics are written in",
    save: "Save and open",
    cancel: "Cancel",
    needTopic: "Add at least one topic.",
    shareHeading: (title) => `Share “${title}”`,
    shareIntro:
      "Anyone with this link can open the mode. The topics travel inside the link itself, so they never reach our server.",
    copyLink: "Copy link",
    copied: "Link copied.",
    download: "Download file",
    qr: "QR code for the classroom",
    qrTooLong:
      "Too many topics for a QR code. Share the link or the file instead.",
    editNote:
      "Editing the mode makes a new link; old links keep the old topics.",
    sharedBanner:
      "A mode someone shared with you. Its topics were written by them, not by joeee.dev.",
    saveShared: "Save to my modes",
    savedShared: "Saved to your modes.",
    tab: (title) => `Your mode: ${title}`,
  },
  focus: {
    notes: "Notes",
    notesHint: "Optional: jot down the points you want to hit.",
    region: "Rep in progress",
    voiceStart: "Start talking and the clock switches to your talk.",
  },
  setup: {
    settings: "Settings",
    on: (n) => (n === 0 ? "all off" : `${n} on`),
    adjust: "Adjust",
    done: "Done",
    during: "During the rep",
    capture: "Recording and transcript",
  },
  steps: {
    label: "How it works",
    spin: "Spin a topic",
    think: (ms) => `Think ${spokenEn(ms)}`,
    noThink: "Jump straight in",
    speak: (ms) => `Speak for ${spokenEn(ms)}`,
  },
  notes: {
    lever: "pull the lever",
    ribbon: "pull the ribbon",
    agenda: "pull for the next item",
  },
  agenda: {
    title: "Agenda",
    length: "Length",
    attending: "Attending",
    you: "You",
    topic: "Topic",
    structure: "Structure",
    time: "Time",
  },
  detail: {
    jargon: "Jargon",
    move: "Meeting move",
    means: "Means",
    plain: "Plain English",
    sayWhen: "Say it when",
    dontWhen: "Don't when",
    travels: "Travels with",
    firm: "Firm",
    neutral: "Neutral",
    soft: "Soft",
    mistake: "Common mistake",
    useWord: (w, t) =>
      `Use “${w}” naturally within ${t}: a story, an opinion, anything.`,
    useTerm: (t) => `Use “${t}”.`,
    pitchTask: (t) =>
      `Pitch it in ${t}. Say the recommendation first and end on what you need.`,
    hotseatTask: (t) =>
      `Hold this position for ${t}. You will be interrupted: answer, then get back to your point.`,
    smalltalkTask: (t) =>
      `Answer, add one detail they can pick up, and ask one back. About ${t}.`,
    speakingTo: (who, lens) => `Speaking to ${who}: ${lens}.`,
    pronounce: (w) => `Hear “${w}” said aloud`,
  },
  followUp: {
    heading: "Follow-up",
    of: (i, n) => `Follow-up ${i} of ${n}`,
    interruption: "Interruption",
    answerIn: (t) => `Answer in ${t}.`,
    backToPoint: "Answer it, then get back to your point.",
  },
  pitch: {
    ownToggle: "Pitch my own idea instead",
    ownLabel: "Your idea, in a sentence",
    ownHint: "Stays on this page. It is never saved or sent anywhere.",
    ownUse: "Pitch this",
    ownClear: "Back to the deck",
    ownTag: "Your idea",
    outline: "Outline",
    outlineHint: "A few words per box, while you think. Optional.",
  },
  research: {
    heading: "Research notes",
    hint: "Saved on this device as you type.",
    claim: "Claim",
    support: (n) => `Support ${n}`,
    counter: "Best counterpoint",
    close: "Close",
    cues: "Cue card",
    cuesHint: "Up to five keywords. Only these stay on screen while you speak.",
    cueCard: "Your cue card",
    cueAdd: "Add",
    cueRemove: (c) => `Remove “${c}”`,
    noCues: "No cues yet. Add a few keywords before you speak.",
    saved: "Saved",
  },
  silent: {
    label: "Your answer",
    hint: "Type it as if you were saying it.",
    wrote: (n) => `You wrote ${n} word${n === 1 ? "" : "s"}`,
  },
  workouts: {
    open: "Workouts",
    close: "Close workouts",
    heading: "Workouts",
    intro: "A few reps in a row, for the ten minutes before the real thing.",
    start: "Start",
    reps: (n) => `${n} reps`,
    progress: (title, step, total) => `${title}: rep ${step} of ${total}`,
    quit: "Leave workout",
    done: (title) => `${title} done.`,
  },
  voice: {
    record: "Record",
    transcript: "Live transcript",
    buzzer: "Filler counter",
    recordHint: "Audio stays on this device. Nothing is uploaded.",
    transcriptHint:
      "Live transcript uses your browser's speech service. In Chrome, audio is processed by Google.",
    transcriptUnsupported:
      "This browser has no speech recognition, so pace and fillers are off. Pauses still work when recording.",
    recordUnsupported: "This browser can't record audio here.",
    micDenied:
      "The microphone is blocked. Allow it in the address bar to record.",
    micUnavailable: "No microphone was found.",
    transcriptDenied:
      "Speech recognition was blocked, so there is no transcript for this rep.",
    network:
      "The speech service couldn't be reached; the transcript may be incomplete.",
    level: "Input level",
    fillersLive: (n) => `${n} filler${n === 1 ? "" : "s"} so far`,
  },
  review: {
    heading: "How it went",
    heuristic:
      "Counted, not judged. Anything marked “looks like” is a guess from the words.",
    firstWord: "First word",
    firstWordNote: (ms) =>
      ms <= 3_000
        ? "a quick start"
        : ms <= 6_000
          ? "a steady start"
          : "a slow start: say the first sentence before it's perfect",
    pauses: "Pauses",
    pausesNote: (n, longest) => `${n} over a second; the longest ${longest}`,
    noPauses: "none over a second",
    pace: "Pace",
    wpm: (n) => `${n} words a minute`,
    paceNote: {
      slow: "on the slow side",
      steady: "conversational",
      fast: "quick: try pausing after your key point",
    },
    fillers: "Fillers",
    fillersNone: "none heard",
    fillersMs:
      "Words you leaned on (not a fault in Malay: just worth noticing)",
    hedges: "Hedges",
    point: "Point first",
    pointYes: "Looks like you gave your point early.",
    pointNo: "Looks like the point came late. Try opening with it.",
    ask: "The ask",
    askYes: "Looks like you ended on a clear ask.",
    askNo: "Looks like there was no clear ask at the end.",
    questionBack: "Hit it back",
    questionYes: "Looks like you handed the conversation back.",
    questionNo: "Looks like you didn't ask one back.",
    term: "Target",
    termUsed: (term, where) => `You used “${term}” ${where}.`,
    termMissed: (term) => `“${term}” didn't come up.`,
    where: { early: "early on", middle: "midway", late: "near the end" },
    jargon: "Jargon",
    jargonNote: (n, perMin) =>
      `${n} buzzword${n === 1 ? "" : "s"}, ${perMin} a minute`,
    jargonWarn: "That's a lot. Say one of them plainly next time.",
    transcript: "Transcript",
    typed: "What you typed",
    playback: "Your recording",
    download: "Download",
    nothing:
      "Turn on Record or Live transcript to see pace, pauses and fillers here.",
  },
  progress: {
    open: "Progress",
    close: "Close progress",
    heading: "Progress",
    intro: (n) =>
      `${n} rep${n === 1 ? "" : "s"} so far. This log stays on this device.`,
    empty: "Finish a rep and it lands here.",
    firstWord: "First word",
    pace: "Pace",
    fillers: "Fillers a minute",
    onTime: "Finished on time",
    latest: "latest",
    usual: "usual",
    lowerBetter: "Lower is better.",
    band: "The shaded band is a steady pace.",
    needsRecord: "Turn on Record to track this.",
    needsTranscript: "Turn on the live transcript to track this.",
    onTimeNote: (n, total) => `${n} of the last ${total} on time.`,
    finish: { short: "short", "on-time": "on time", over: "over" },
    trail: (label, values) => `${label}, oldest to latest: ${values}`,
    clear: "Clear my data",
    clearWarn:
      "This forgets your progress, streak, research notes and settings on this device. It can't be undone.",
    clearYes: "Yes, clear it",
    clearNo: "Keep it",
    cleared:
      "Cleared. Your progress, streak and notes are gone from this device, and settings are back to their defaults.",
    measure: "Measure",
    lastReps: "Last 20 reps",
  },
  daily: {
    open: "Daily Soapbox",
    strip: (day) =>
      `Daily Soapbox, ${day}. The same prompt for everyone today.`,
    streak: (n) => `${n}-day streak`,
    best: (n) => `best ${n}`,
    days: (n) => `${n} day${n === 1 ? "" : "s"} in a row`,
    doneToday: "Done today",
    notYet: "Not done yet today",
    leave: "Leave daily",
  },
  receipt: {
    save: "Save card",
    making: "Making the card…",
    saved: "Card saved.",
    shared: "Card shared.",
    failed: "Couldn't make the card in this browser.",
    kicker: (stamp) => `Rep card · ${stamp}`,
    dailyKicker: (day) => `Daily Soapbox · ${day}`,
    spoke: "Spoke",
    of: (spoke, target) => `${spoke} of ${target}`,
    finish: "Finish",
    firstWord: "First word",
    pace: "Pace",
    fillers: "Fillers",
    streak: "Streak",
    yourTurn: "Same prompt, your turn:",
    tagline: "think on your feet",
    fileName: "soapbox-card",
  },
  coach: {
    open: "Coach",
    close: "Close coach settings",
    heading: "Coach",
    lead: "Get your own speaking coach.",
    what: "After a rep, the coach reads what you said and hands back grammar fixes, what your fillers and hedges are costing you, how your talk was balanced from open to close, and a tighter version to try next time.",
    stepsLabel: "How it works",
    steps: [
      "Pick a provider and paste an API key from it.",
      "Do a rep with the live transcript on, or type your answer.",
      "Press Ask the coach under the review.",
    ],
    privacy:
      "It runs on your own key, straight from this browser to the provider. joeee.dev never sees the key or your words, and the audio never leaves your device.",
    provider: "Provider",
    providers: {
      gemini: "Gemini",
      anthropic: "Claude",
      openai: "GPT",
    },
    key: "API key",
    keyPlaceholder: "Paste your key",
    keyHeld: (remembered) =>
      remembered
        ? "A key is remembered on this device."
        : "A key is held for this visit only.",
    getKey: "Get a key",
    safeKey: {
      gemini:
        "Best: a key restricted to the Generative Language API and to joeee.dev.",
      anthropic: "Best: a key in a workspace with a spend limit.",
      openai: "Best: a project key with a budget.",
    },
    remember: "Remember on this device",
    rememberWarn:
      "Anyone with access to this browser can read it. Use a key with a spending limit.",
    check: "Check key",
    checking: "Checking…",
    ready: (n) =>
      `The key works. ${n} model${n === 1 ? "" : "s"} to choose from.`,
    forget: "Forget key",
    forgotten: "Key forgotten.",
    model: "Model",
    chooseModel: "Choose a model",
    customModel: "Or type a model id",
    suggested: "suggested",
    cheap: "cheaper",
    claudeCost:
      "Roughly $0.02–0.03 a rep on Opus 5, $0.01 on Sonnet 5, $0.005 on Haiku 4.5, paid by your key.",
    pricing: "Pricing",
    errors: {
      "bad-key": "That key wasn't accepted. Check it and try again.",
      "no-access": "The key works, but it can't use any suitable models.",
      model: "That model isn't available to this key. Pick another.",
      "rate-limit":
        "Your provider is rate-limiting this key. Wait a minute and retry.",
      credit: "The account behind this key is out of credit.",
      network:
        "Couldn't reach the provider from this browser. Check your connection or any blocker.",
      timeout: "The provider took more than 30 seconds. Try again.",
      refused: "The model declined to answer this one.",
      shape: "The coach replied in a shape we couldn't read.",
      unknown: "Something went wrong with the provider. Try again.",
    },
    ask: "Ask the coach",
    asking: "The coach is reading…",
    retry: "Try again",
    settings: "Coach settings",
    needsWords:
      "The coach needs your words: turn on the live transcript, or type instead.",
    needsKey: "Add your key in Coach settings to ask the coach.",
    sends: (provider) => `Sends your words, not the audio, to ${provider}.`,
    capped: "Only the first 1,500 words are sent.",
    structure: "Framework",
    present: "there",
    missing: "missing",
    pointFirst: "Point first",
    theAsk: "The ask",
    terms: "The word",
    natural: "natural",
    forced: "forced",
    strengths: "Worked",
    fixes: "Next rep",
    tighter: "A tighter version",
    curveball: "A follow-up they might ask",
    from: (model) => `From ${model}. AI coaching can be wrong; your call.`,
    askHint:
      "Grammar fixes, filler and confidence tips, how your talk was balanced, and a tighter version.",
    grammar: "Grammar",
    grammarNone: "No grammar slips worth fixing.",
    before: "Before",
    after: "After",
    fillerRate: "Filler rate",
    flagged: (n) => `${n} flagged`,
    fillersNone: "No fillers flagged.",
    confidence: "Confidence",
    hedgeCount: (n) => `${n} hedge${n === 1 ? "" : "s"}`,
    hedgesNone: "No hedges. Your points landed.",
    speechStructure: "Speech structure",
    parts: { open: "Open", body: "Body", close: "Close" },
  },
  footer: {
    copy: "Copy link to this prompt",
    copied: "Link copied",
    keys: "Keys",
    keySpin: "Spin",
    keyEnter: "Start, then move on",
    keyEsc: "Stop the rep",
    keyHelp: "Show or hide this list",
    intro: "Watch the intro",
  },
  say: {
    newPrompt: (t) => `New prompt: ${t}`,
    research: (t) => `Research time: ${t}.`,
    think: (t) => `Think for ${t}.`,
    speak: (t) => `Speak now. You have ${t}.`,
    followUp: (q) => `Follow-up: ${q}`,
    time: "Time.",
    done: (t) => `Done. You spoke for ${t}.`,
    copied: "Link copied.",
    copyFailed: "Couldn't copy. The link is in the address bar.",
  },
};

function spokenMs(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s < 60 || s % 60 !== 0) return `${s} saat`;
  return `${s / 60} minit`;
}

function shortMs(ms: number): string {
  const s = Math.round(ms / 1000);
  if (s === 0) return "tiada";
  if (s < 60 || s % 60 !== 0) return `${s}s`;
  return `${s / 60} min`;
}

/**
 * Bahasa Melayu. Written the way a Malaysian office speaks and reads: plain,
 * polite, and not a word-for-word rendering of the English.
 */
export const MS: Strings = {
  lang: "ms",
  modes: {
    random: "Rawak",
    interview: "Temu duga",
    vocab: "Kosa kata",
    research: "Kajian",
    corporate: "Korporat",
  },
  header: {
    home: "joeee.dev",
    modesLabel: "Mod latihan",
    themeTo: (dark) => `Tukar ke tema ${dark ? "cerah" : "gelap"}`,
    langLabel: "Bahasa",
    lookTo: (toHouse) =>
      toHouse ? "Tukar ke rupa rumah kucing" : "Tukar ke rupa klasik",
    lookShort: (toHouse) => (toHouse ? "rumah kucing" : "rupa klasik"),
  },
  duration: { spoken: spokenMs, short: shortMs },
  filters: {
    legend: "Penapis",
    timingLegend: "Masa",
    topic: "Topik",
    track: "Kategori",
    level: "Tahap",
    role: "Jawatan",
    words: "Perkataan",
    meeting: "Mesyuarat",
    register: "Laras",
    audience: "Pendengar",
    structure: "Struktur",
    anything: "Apa sahaja",
    any: "Semua",
    auto: "Dicadangkan",
    difficulty: { easy: "Mudah", medium: "Sederhana", hard: "Sukar" },
    research: "Kajian",
    think: "Fikir",
    speak: "Cakap",
    relaxed: {
      difficulty:
        "Belum ada apa-apa pada tahap itu di sini, jadi semua tahap dimasukkan.",
      role: "Tiada soalan untuk jawatan itu dalam kategori ini, jadi semua jawatan dimasukkan.",
      register:
        "Belum ada istilah dalam laras itu, jadi semua laras dimasukkan.",
    },
    englishCards: "Kad ini dalam bahasa Inggeris buat masa ini.",
  },
  options: {
    followUps: "Soalan susulan",
    typeInstead: "Taip sahaja",
    voice: "Suara",
    on: "hidup",
    off: "mati",
  },
  clock: {
    ready: "Sedia",
    research: "Kajian",
    think: "Fikir",
    speak: "Cakap",
    followUp: "Jawab",
    paused: "Dijeda",
    spokeFor: "Anda bercakap selama",
    of: (t) => `daripada ${t}`,
    over: (by) => `lebih ${by}`,
    stoppedEarly: "dihentikan awal",
    finish: {
      short: "agak pendek",
      "on-time": "tepat masa",
      over: "melebihi masa",
    },
  },
  lights: {
    none: "Teruskan",
    green: "Hijau: sudah cukup",
    amber: "Kuning: mula rumuskan",
    red: "Merah: masa tamat",
    ready: "Sedia",
    prep: "Masa kajian",
    think: "Masa berfikir",
    followUp: "Soalan susulan",
    done: "Selesai",
  },
  actions: {
    spin: "Putar",
    start: (ms) => `Mula: fikir ${spokenMs(ms)}`,
    startResearch: (ms) => `Mula: kaji ${spokenMs(ms)}`,
    startSpeaking: "Mula bercakap",
    spinAgain: "Putar lagi",
    readyToThink: "Sudah cukup membaca",
    readyToSpeak: "Saya sedia, mula bercakap",
    pause: "Jeda",
    resume: "Sambung",
    stop: "Henti",
    done: "Selesai",
    answered: "Sudah jawab",
    sameAgain: "Topik yang sama lagi",
    nextRep: (label) => `Seterusnya: ${label}`,
    finishWorkout: "Tamatkan latihan",
  },
  reel: {
    loading: "Memuatkan dek…",
    placeholder: "Tarik tuil, atau tekan Space.",
    placeholderTouch: (spin) => `Tarik tuil, atau ketik ${spin}.`,
    lever: "Tarik tuil untuk topik baharu",
  },
  custom: {
    plus: "Cipta mod anda sendiri",
    heading: "Mod anda",
    intro:
      "Buat dek topik anda sendiri, seperti ujian lisan atau semakan konsep, dan kongsikannya dengan pautan. Disimpan dalam pelayar ini; tiada apa-apa dimuat naik.",
    empty: "Belum ada mod. Mula dari kosong atau daripada templat.",
    create: "Cipta mod",
    templates: "Mula daripada templat",
    templateNote: "Dek latihan dalam gaya ujian biasa, bukan bahan rasmi.",
    importFile: "Import fail",
    importFailed: "Fail itu bukan mod Soapbox.",
    close: "Tutup",
    open: "Buka",
    edit: "Sunting",
    share: "Kongsi",
    remove: "Padam",
    removeConfirm: (title) => `Padam “${title}” daripada pelayar ini?`,
    topicCount: (n) => `${n} topik`,
    newTitle: "Mod baharu",
    editTitle: "Sunting mod",
    title: "Tajuk",
    titlePlaceholder: "cth. Ujian lisan Tingkatan 5",
    topics: "Topik",
    topicsHint:
      "Satu topik setiap baris. Mulakan baris dengan “-” untuk menambah poin di bawah topik di atasnya.",
    topicsPlaceholder:
      "Ceritakan tempat yang anda ingin lawati.\n- di mana tempatnya\n- mengapa anda mahu ke sana\nTerangkan rekursi kepada pengaturcara baharu.",
    followUps: "Soalan susulan",
    followUpsHint: "Pilihan. Satu setiap baris, ditanya selepas ucapan.",
    ask: "Tanya selepas setiap ucapan",
    framework: "Struktur yang dicadangkan",
    noFramework: "Tiada",
    design: "Reka bentuk",
    designs: { notebook: "Buku nota", stage: "Pentas", agenda: "Agenda" },
    designHints: {
      notebook: "Halaman bergaris. Sesuai untuk ujian lisan.",
      stage: "Putar dan bercakap, seperti Rawak.",
      agenda: "Agenda mesyuarat, untuk pembentangan.",
    },
    topicLang: "Topik ditulis dalam",
    save: "Simpan dan buka",
    cancel: "Batal",
    needTopic: "Tambah sekurang-kurangnya satu topik.",
    shareHeading: (title) => `Kongsi “${title}”`,
    shareIntro:
      "Sesiapa yang ada pautan ini boleh membuka mod ini. Topik dibawa di dalam pautan itu sendiri, jadi ia tidak pernah sampai ke pelayan kami.",
    copyLink: "Salin pautan",
    copied: "Pautan disalin.",
    download: "Muat turun fail",
    qr: "Kod QR untuk bilik darjah",
    qrTooLong:
      "Terlalu banyak topik untuk kod QR. Kongsi pautan atau fail sahaja.",
    editNote:
      "Menyunting mod akan menghasilkan pautan baharu; pautan lama kekal dengan topik lama.",
    sharedBanner:
      "Mod yang dikongsi oleh seseorang. Topiknya ditulis oleh mereka, bukan oleh joeee.dev.",
    saveShared: "Simpan ke mod saya",
    savedShared: "Disimpan ke mod anda.",
    tab: (title) => `Mod anda: ${title}`,
  },
  focus: {
    notes: "Nota",
    notesHint: "Pilihan: catat poin yang anda mahu sampaikan.",
    region: "Pusingan sedang berjalan",
    voiceStart: "Mula bercakap dan jam akan bertukar kepada ucapan anda.",
  },
  setup: {
    settings: "Tetapan",
    on: (n) => (n === 0 ? "semua mati" : `${n} hidup`),
    adjust: "Ubah",
    done: "Siap",
    during: "Semasa pusingan",
    capture: "Rakaman dan transkrip",
  },
  steps: {
    label: "Cara bermain",
    spin: "Putar topik",
    think: (ms) => `Fikir ${spokenMs(ms)}`,
    noThink: "Terus bercakap",
    speak: (ms) => `Cakap ${spokenMs(ms)}`,
  },
  notes: {
    lever: "tarik tuil ini",
    ribbon: "tarik reben ini",
    agenda: "tarik untuk perkara seterusnya",
  },
  agenda: {
    title: "Agenda",
    length: "Tempoh",
    attending: "Kehadiran",
    you: "Anda",
    topic: "Topik",
    structure: "Struktur",
    time: "Masa",
  },
  detail: {
    jargon: "Jargon",
    move: "Gerak mesyuarat",
    means: "Maksud",
    plain: "Bahasa mudah",
    sayWhen: "Guna apabila",
    dontWhen: "Elakkan apabila",
    travels: "Selalu bersama",
    firm: "Tegas",
    neutral: "Neutral",
    soft: "Lembut",
    mistake: "Kesilapan biasa",
    useWord: (w, t) =>
      `Gunakan “${w}” secara semula jadi dalam ${t}: cerita, pendapat, apa sahaja.`,
    useTerm: (t) => `Gunakan “${t}”.`,
    pitchTask: (t) =>
      `Bentangkan dalam ${t}. Sebut cadangan dahulu dan akhiri dengan apa yang anda perlukan.`,
    hotseatTask: (t) =>
      `Pertahankan pendirian ini selama ${t}. Anda akan dicelah: jawab, kemudian kembali kepada poin anda.`,
    smalltalkTask: (t) =>
      `Jawab, tambah satu butiran yang boleh disambung, dan tanya semula. Lebih kurang ${t}.`,
    speakingTo: (who, lens) => `Bercakap kepada ${who}: ${lens}.`,
    pronounce: (w) => `Dengar sebutan “${w}”`,
  },
  followUp: {
    heading: "Soalan susulan",
    of: (i, n) => `Soalan susulan ${i} daripada ${n}`,
    interruption: "Dicelah",
    answerIn: (t) => `Jawab dalam ${t}.`,
    backToPoint: "Jawab, kemudian kembali kepada poin anda.",
  },
  pitch: {
    ownToggle: "Bentangkan idea saya sendiri",
    ownLabel: "Idea anda, dalam satu ayat",
    ownHint: "Kekal di halaman ini. Tidak disimpan atau dihantar ke mana-mana.",
    ownUse: "Bentangkan ini",
    ownClear: "Kembali ke dek",
    ownTag: "Idea anda",
    outline: "Rangka",
    outlineHint:
      "Beberapa patah perkataan setiap kotak, semasa berfikir. Tidak wajib.",
  },
  research: {
    heading: "Nota kajian",
    hint: "Disimpan pada peranti ini semasa anda menaip.",
    claim: "Dakwaan",
    support: (n) => `Hujah ${n}`,
    counter: "Hujah balas terbaik",
    close: "Penutup",
    cues: "Kad isyarat",
    cuesHint:
      "Sehingga lima kata kunci. Hanya ini yang kekal di skrin semasa anda bercakap.",
    cueCard: "Kad isyarat anda",
    cueAdd: "Tambah",
    cueRemove: (c) => `Buang “${c}”`,
    noCues: "Belum ada kata kunci. Tambah beberapa sebelum bercakap.",
    saved: "Disimpan",
  },
  silent: {
    label: "Jawapan anda",
    hint: "Taip seolah-olah anda sedang bercakap.",
    wrote: (n) => `Anda menulis ${n} perkataan`,
  },
  workouts: {
    open: "Latihan",
    close: "Tutup latihan",
    heading: "Latihan",
    intro:
      "Beberapa pusingan berturut-turut, untuk sepuluh minit sebelum yang sebenar.",
    start: "Mula",
    reps: (n) => `${n} pusingan`,
    progress: (title, step, total) =>
      `${title}: pusingan ${step} daripada ${total}`,
    quit: "Keluar latihan",
    done: (title) => `${title} selesai.`,
  },
  voice: {
    record: "Rakam",
    transcript: "Transkrip langsung",
    buzzer: "Kiraan pengisi",
    recordHint: "Audio kekal pada peranti ini. Tiada apa-apa dimuat naik.",
    transcriptHint:
      "Transkrip langsung menggunakan perkhidmatan pertuturan pelayar anda. Dalam Chrome, audio diproses oleh Google.",
    transcriptUnsupported:
      "Pelayar ini tiada pengecaman pertuturan, jadi kadar dan pengisi tidak tersedia. Jeda masih boleh diukur semasa merakam.",
    recordUnsupported: "Pelayar ini tidak dapat merakam audio di sini.",
    micDenied: "Mikrofon disekat. Benarkan di bar alamat untuk merakam.",
    micUnavailable: "Tiada mikrofon ditemui.",
    transcriptDenied:
      "Pengecaman pertuturan disekat, jadi tiada transkrip untuk pusingan ini.",
    network:
      "Perkhidmatan pertuturan tidak dapat dihubungi; transkrip mungkin tidak lengkap.",
    level: "Tahap input",
    fillersLive: (n) => `${n} kata pengisi setakat ini`,
  },
  review: {
    heading: "Bagaimana tadi",
    heuristic:
      "Dikira, bukan dinilai. Apa-apa yang bertanda “nampaknya” ialah tekaan daripada perkataan.",
    firstWord: "Perkataan pertama",
    firstWordNote: (ms) =>
      ms <= 3_000
        ? "mula dengan cepat"
        : ms <= 6_000
          ? "mula dengan tenang"
          : "mula agak lambat: sebut ayat pertama walaupun belum sempurna",
    pauses: "Jeda",
    pausesNote: (n, longest) => `${n} lebih sesaat; paling lama ${longest}`,
    noPauses: "tiada yang lebih sesaat",
    pace: "Kadar",
    wpm: (n) => `${n} perkataan seminit`,
    paceNote: {
      slow: "agak perlahan",
      steady: "seperti berbual",
      fast: "laju: cuba berhenti sejenak selepas poin utama",
    },
    fillers: "Pengisi",
    fillersNone: "tiada yang didengar",
    fillersMs:
      "Perkataan yang sering diulang (bukan kesalahan dalam bahasa Melayu, sekadar untuk disedari)",
    hedges: "Pelembut",
    point: "Poin dahulu",
    pointYes: "Nampaknya anda menyebut poin awal-awal.",
    pointNo: "Nampaknya poin datang lambat. Cuba mulakan dengannya.",
    ask: "Permintaan",
    askYes: "Nampaknya anda menutup dengan permintaan yang jelas.",
    askNo: "Nampaknya tiada permintaan yang jelas di hujung.",
    questionBack: "Tanya semula",
    questionYes: "Nampaknya anda menyerahkan giliran semula.",
    questionNo: "Nampaknya anda tidak bertanya semula.",
    term: "Sasaran",
    termUsed: (term, where) => `Anda menggunakan “${term}” ${where}.`,
    termMissed: (term) => `“${term}” tidak disebut.`,
    where: { early: "di awal", middle: "di tengah", late: "di hujung" },
    jargon: "Jargon",
    jargonNote: (n, perMin) => `${n} kata popular, ${perMin} seminit`,
    jargonWarn:
      "Itu banyak. Sebut salah satunya dengan bahasa biasa lain kali.",
    transcript: "Transkrip",
    typed: "Apa yang anda taip",
    playback: "Rakaman anda",
    download: "Muat turun",
    nothing:
      "Hidupkan Rakam atau Transkrip langsung untuk melihat kadar, jeda dan pengisi di sini.",
  },
  progress: {
    open: "Kemajuan",
    close: "Tutup kemajuan",
    heading: "Kemajuan",
    intro: (n) =>
      `${n} pusingan setakat ini. Log ini kekal pada peranti ini sahaja.`,
    empty: "Habiskan satu pusingan dan ia akan tercatat di sini.",
    firstWord: "Perkataan pertama",
    pace: "Kelajuan",
    fillers: "Kata pengisi seminit",
    onTime: "Habis tepat masa",
    latest: "terkini",
    usual: "biasa",
    lowerBetter: "Lebih rendah lebih baik.",
    band: "Jalur berlorek ialah kelajuan yang stabil.",
    needsRecord: "Hidupkan Rakam untuk menjejak ini.",
    needsTranscript: "Hidupkan transkrip langsung untuk menjejak ini.",
    onTimeNote: (n, total) =>
      `${n} daripada ${total} yang terakhir tepat masa.`,
    finish: { short: "pendek", "on-time": "tepat masa", over: "terlebih" },
    trail: (label, values) => `${label}, dari terawal ke terkini: ${values}`,
    clear: "Padam data saya",
    clearWarn:
      "Ini akan memadam kemajuan, rentetan harian, nota kajian dan tetapan anda pada peranti ini. Ia tidak boleh dibatalkan.",
    clearYes: "Ya, padam",
    clearNo: "Simpan",
    cleared:
      "Sudah dipadam. Kemajuan, rentetan dan nota anda telah dibuang daripada peranti ini, dan tetapan kembali ke asal.",
    measure: "Ukuran",
    lastReps: "20 pusingan terakhir",
  },
  daily: {
    open: "Soapbox Harian",
    strip: (day) =>
      `Soapbox Harian, ${day}. Topik yang sama untuk semua orang hari ini.`,
    streak: (n) => `${n} hari berturut-turut`,
    best: (n) => `terbaik ${n}`,
    days: (n) => `${n} hari berturut-turut`,
    doneToday: "Selesai hari ini",
    notYet: "Belum selesai hari ini",
    leave: "Keluar harian",
  },
  receipt: {
    save: "Simpan kad",
    making: "Sedang membuat kad…",
    saved: "Kad disimpan.",
    shared: "Kad dikongsi.",
    failed: "Kad tidak dapat dibuat dalam pelayar ini.",
    kicker: (stamp) => `Kad pusingan · ${stamp}`,
    dailyKicker: (day) => `Soapbox Harian · ${day}`,
    spoke: "Bercakap",
    of: (spoke, target) => `${spoke} daripada ${target}`,
    finish: "Tamat",
    firstWord: "Perkataan pertama",
    pace: "Kelajuan",
    fillers: "Kata pengisi",
    streak: "Rentetan",
    yourTurn: "Topik yang sama, giliran anda:",
    tagline: "fikir pantas, cakap yakin",
    fileName: "kad-soapbox",
  },
  coach: {
    open: "Jurulatih",
    close: "Tutup tetapan jurulatih",
    heading: "Jurulatih",
    lead: "Dapatkan jurulatih bercakap anda sendiri.",
    what: "Selepas satu pusingan, jurulatih membaca apa yang anda katakan dan memberi pembetulan tatabahasa, kesan kata pengisi dan kata berlapik anda, keseimbangan ucapan dari pembuka hingga penutup, dan versi yang lebih padat untuk dicuba seterusnya.",
    stepsLabel: "Cara ia berfungsi",
    steps: [
      "Pilih penyedia dan tampal kunci API daripadanya.",
      "Buat satu pusingan dengan transkrip langsung dihidupkan, atau taip jawapan anda.",
      "Tekan Tanya jurulatih di bawah ulasan.",
    ],
    privacy:
      "Ia menggunakan kunci anda sendiri, terus dari pelayar ini kepada penyedia. joeee.dev tidak pernah melihat kunci atau kata-kata anda, dan audio tidak pernah meninggalkan peranti anda.",
    provider: "Penyedia",
    providers: {
      gemini: "Gemini",
      anthropic: "Claude",
      openai: "GPT",
    },
    key: "Kunci API",
    keyPlaceholder: "Tampal kunci anda",
    keyHeld: (remembered) =>
      remembered
        ? "Kunci diingat pada peranti ini."
        : "Kunci disimpan untuk lawatan ini sahaja.",
    getKey: "Dapatkan kunci",
    safeKey: {
      gemini:
        "Terbaik: kunci yang dihadkan kepada Generative Language API dan joeee.dev.",
      anthropic: "Terbaik: kunci dalam ruang kerja yang ada had perbelanjaan.",
      openai: "Terbaik: kunci projek yang ada bajet.",
    },
    remember: "Ingat pada peranti ini",
    rememberWarn:
      "Sesiapa yang boleh guna pelayar ini boleh membacanya. Gunakan kunci yang ada had perbelanjaan.",
    check: "Semak kunci",
    checking: "Menyemak…",
    ready: (n) => `Kunci berfungsi. ${n} model untuk dipilih.`,
    forget: "Lupakan kunci",
    forgotten: "Kunci dilupakan.",
    model: "Model",
    chooseModel: "Pilih model",
    customModel: "Atau taip ID model",
    suggested: "dicadangkan",
    cheap: "lebih murah",
    claudeCost:
      "Lebih kurang $0.02–0.03 satu pusingan dengan Opus 5, $0.01 dengan Sonnet 5, $0.005 dengan Haiku 4.5, dibayar oleh kunci anda.",
    pricing: "Harga",
    errors: {
      "bad-key": "Kunci itu tidak diterima. Semak dan cuba lagi.",
      "no-access": "Kunci berfungsi, tetapi tiada model yang sesuai untuknya.",
      model: "Model itu tidak tersedia untuk kunci ini. Pilih yang lain.",
      "rate-limit":
        "Penyedia anda sedang mengehadkan kunci ini. Tunggu seminit dan cuba lagi.",
      credit: "Akaun bagi kunci ini sudah kehabisan kredit.",
      network:
        "Penyedia tidak dapat dihubungi dari pelayar ini. Semak sambungan atau penyekat anda.",
      timeout: "Penyedia mengambil masa lebih 30 saat. Cuba lagi.",
      refused: "Model enggan menjawab yang ini.",
      shape: "Jurulatih membalas dalam bentuk yang tidak dapat kami baca.",
      unknown: "Ada masalah dengan penyedia. Cuba lagi.",
    },
    ask: "Tanya jurulatih",
    asking: "Jurulatih sedang membaca…",
    retry: "Cuba lagi",
    settings: "Tetapan jurulatih",
    needsWords:
      "Jurulatih perlukan kata-kata anda: hidupkan transkrip langsung, atau taip sahaja.",
    needsKey: "Masukkan kunci anda dalam Tetapan jurulatih untuk bertanya.",
    sends: (provider) =>
      `Menghantar kata-kata anda, bukan audio, kepada ${provider}.`,
    capped: "Hanya 1,500 perkataan pertama dihantar.",
    structure: "Rangka",
    present: "ada",
    missing: "tiada",
    pointFirst: "Poin dahulu",
    theAsk: "Permintaan",
    terms: "Perkataan",
    natural: "semula jadi",
    forced: "dipaksa",
    strengths: "Berkesan",
    fixes: "Pusingan seterusnya",
    tighter: "Versi yang lebih padat",
    curveball: "Soalan susulan yang mungkin ditanya",
    from: (model) =>
      `Daripada ${model}. Bimbingan AI boleh salah; anda yang putuskan.`,
    askHint:
      "Pembetulan tatabahasa, tip kata pengisi dan keyakinan, keseimbangan ucapan, dan versi yang lebih padat.",
    grammar: "Tatabahasa",
    grammarNone: "Tiada kesilapan tatabahasa yang perlu dibetulkan.",
    before: "Sebelum",
    after: "Selepas",
    fillerRate: "Kadar kata pengisi",
    flagged: (n) => `${n} dikesan`,
    fillersNone: "Tiada kata pengisi dikesan.",
    confidence: "Keyakinan",
    hedgeCount: (n) => `${n} kata berlapik`,
    hedgesNone: "Tiada kata berlapik. Poin anda sampai.",
    speechStructure: "Struktur ucapan",
    parts: { open: "Pembuka", body: "Isi", close: "Penutup" },
  },
  footer: {
    copy: "Salin pautan topik ini",
    copied: "Pautan disalin",
    keys: "Kekunci",
    keySpin: "Putar",
    keyEnter: "Mula, kemudian teruskan",
    keyEsc: "Hentikan pusingan",
    keyHelp: "Tunjuk atau sembunyi senarai ini",
    intro: "Tonton pengenalan",
  },
  say: {
    newPrompt: (t) => `Topik baharu: ${t}`,
    research: (t) => `Masa kajian: ${t}.`,
    think: (t) => `Fikir selama ${t}.`,
    speak: (t) => `Mula bercakap. Anda ada ${t}.`,
    followUp: (q) => `Soalan susulan: ${q}`,
    time: "Masa tamat.",
    done: (t) => `Selesai. Anda bercakap selama ${t}.`,
    copied: "Pautan disalin.",
    copyFailed: "Tidak dapat menyalin. Pautan ada di bar alamat.",
  },
};

const STRINGS = new Map<Lang, Strings>([
  ["en", EN],
  ["ms", MS],
]);

/** A language pack adds its table when it loads (see i18n/registry.ts). */
export function registerStrings(lang: Lang, strings: Strings): void {
  STRINGS.set(lang, strings);
}

/** The table for a language, or English until its pack has loaded. */
export function stringsFor(lang: Lang): Strings {
  return STRINGS.get(lang) ?? EN;
}
