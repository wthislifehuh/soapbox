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

import type { Light } from "./timing";
import type { Lang, Mode } from "./types";

export interface Strings {
  lang: Lang;
  modes: Record<Mode, string>;
  header: {
    home: string;
    modesLabel: string;
    themeTo: (dark: boolean) => string;
    langLabel: string;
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
  reel: { loading: string; placeholder: string; lever: string };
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
  footer: {
    copy: string;
    copied: string;
    keys: string;
    keySpin: string;
    keyEnter: string;
    keyEsc: string;
    keyHelp: string;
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
    lever: "Pull the lever for a new prompt",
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
  footer: {
    copy: "Copy link to this prompt",
    copied: "Link copied",
    keys: "Keys",
    keySpin: "Spin",
    keyEnter: "Start, then move on",
    keyEsc: "Stop the rep",
    keyHelp: "Show or hide this list",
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
    lever: "Tarik tuil untuk topik baharu",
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
  footer: {
    copy: "Salin pautan topik ini",
    copied: "Pautan disalin",
    keys: "Kekunci",
    keySpin: "Putar",
    keyEnter: "Mula, kemudian teruskan",
    keyEsc: "Hentikan pusingan",
    keyHelp: "Tunjuk atau sembunyi senarai ini",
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

export const STRINGS: Readonly<Record<Lang, Strings>> = { en: EN, ms: MS };

export function stringsFor(lang: Lang): Strings {
  return STRINGS[lang];
}
