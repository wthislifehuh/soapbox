/**
 * Workouts: a few reps in a row, run with one button (plan §7.6, §9.1, §9.2).
 *
 * A step names its mode, the filters that shape its deck, its own timing, and
 * optionally a pinned card (a specific meeting move) or `sameCard` (reuse the
 * previous rep's prompt, which is how the Accordion says one idea three times
 * at shrinking lengths). Workout timings never overwrite the visitor's own
 * saved timings; they apply to the workout's reps only.
 */

import type { Filters, Timing } from "./session";
import type { LocalText, Mode } from "./types";

export interface WorkoutStep {
  label: LocalText;
  mode: Mode;
  /** Merged over the visitor's current filters for this mode. */
  filters?: Partial<Filters[keyof Filters]>;
  /** Pin one specific card. */
  card?: string;
  /** Reuse the card from the previous step. */
  sameCard?: boolean;
  timing: Timing;
  /** Follow-up questions for this rep; absent uses the drill's default. */
  followUps?: number;
}

export interface Workout {
  id: string;
  title: LocalText;
  blurb: LocalText;
  steps: readonly WorkoutStep[];
}

const t = (thinkS: number, speakS: number): Timing => ({
  thinkMs: thinkS * 1000,
  speakMs: speakS * 1000,
});

export const WORKOUTS: readonly Workout[] = [
  {
    id: "standup",
    title: {
      en: "Stand-up warm-up",
      ms: "Memanaskan badan sebelum mesyuarat harian",
    },
    blurb: {
      en: "Small talk, a status line with the right jargon, and saying “I don't know” well.",
      ms: "Bual santai, laporan ringkas dengan jargon yang betul, dan cara menyebut “saya tidak tahu” dengan baik.",
    },
    steps: [
      {
        label: { en: "Small talk", ms: "Bual santai" },
        mode: "corporate",
        filters: { drill: "smalltalk" },
        timing: t(5, 45),
      },
      {
        label: { en: "Jargon line", ms: "Ayat jargon" },
        mode: "corporate",
        filters: { drill: "jargon" },
        timing: t(15, 45),
      },
      {
        label: { en: "Say “I don't know”", ms: "Sebut “saya tidak tahu”" },
        mode: "corporate",
        filters: { drill: "moves" },
        card: "corp.move.say-i-don-t-know",
        timing: t(10, 30),
      },
    ],
  },
  {
    id: "pitch-prep",
    title: { en: "Pitch prep", ms: "Persediaan membentang" },
    blurb: {
      en: "Open with the point, pitch to the CFO, then hold your ground in the hot seat.",
      ms: "Mulakan dengan poin, bentang kepada CFO, kemudian pertahankan pendirian di kerusi panas.",
    },
    steps: [
      {
        label: { en: "Open with the point", ms: "Mulakan dengan poin" },
        mode: "corporate",
        filters: { drill: "moves" },
        card: "corp.move.open-with-the-point",
        timing: t(10, 30),
      },
      {
        label: { en: "Pitch to the CFO", ms: "Bentang kepada CFO" },
        mode: "corporate",
        filters: { drill: "pitch", audience: "cfo" },
        timing: t(30, 90),
        followUps: 2,
      },
      {
        label: { en: "The hot seat", ms: "Kerusi panas" },
        mode: "corporate",
        filters: { drill: "hotseat" },
        timing: t(15, 60),
      },
    ],
  },
  {
    id: "tough-room",
    title: { en: "Tough room", ms: "Bilik yang sukar" },
    blurb: {
      en: "Disagree well, push back on scope, and deliver bad news without burying it.",
      ms: "Tidak bersetuju dengan baik, menolak skop tambahan, dan menyampaikan berita buruk dengan jelas.",
    },
    steps: [
      {
        label: { en: "Disagree well", ms: "Tidak bersetuju dengan baik" },
        mode: "corporate",
        filters: { drill: "moves" },
        card: "corp.move.disagree-well",
        timing: t(10, 30),
      },
      {
        label: { en: "Push back on scope", ms: "Tolak skop tambahan" },
        mode: "corporate",
        filters: { drill: "moves" },
        card: "corp.move.push-back-on-scope",
        timing: t(10, 30),
      },
      {
        label: { en: "Deliver bad news", ms: "Sampaikan berita buruk" },
        mode: "corporate",
        filters: { drill: "moves" },
        card: "corp.move.deliver-bad-news",
        timing: t(10, 45),
      },
    ],
  },
  {
    id: "interview-morning",
    title: { en: "Interview morning", ms: "Pagi temu duga" },
    blurb: {
      en: "Tell me about yourself, one behavioural story, and the questions at the end.",
      ms: "Ceritakan tentang diri anda, satu cerita tingkah laku, dan soalan penutup.",
    },
    steps: [
      {
        label: { en: "About you", ms: "Tentang anda" },
        mode: "interview",
        filters: { category: "about" },
        timing: t(30, 90),
      },
      {
        label: { en: "A behavioural story", ms: "Cerita tingkah laku" },
        mode: "interview",
        filters: { category: "behavioural" },
        timing: t(30, 120),
        followUps: 1,
      },
      {
        label: { en: "Closing questions", ms: "Soalan penutup" },
        mode: "interview",
        filters: { category: "closing" },
        timing: t(15, 60),
      },
    ],
  },
  {
    id: "table-topics",
    title: { en: "Table Topics", ms: "Topik spontan" },
    blurb: {
      en: "Three random topics, ninety seconds each, the way a speaking club runs them.",
      ms: "Tiga topik rawak, sembilan puluh saat setiap satu, seperti di kelab pidato.",
    },
    steps: [
      {
        label: { en: "Topic one", ms: "Topik pertama" },
        mode: "random",
        filters: { category: "all" },
        timing: t(15, 90),
      },
      {
        label: { en: "Topic two", ms: "Topik kedua" },
        mode: "random",
        filters: { category: "all" },
        timing: t(15, 90),
      },
      {
        label: { en: "Topic three", ms: "Topik ketiga" },
        mode: "random",
        filters: { category: "all" },
        timing: t(15, 90),
      },
    ],
  },
  {
    id: "accordion",
    title: { en: "The Accordion", ms: "Akordion" },
    blurb: {
      en: "One topic three times: two minutes, then one, then fifteen seconds. It finds your real point.",
      ms: "Satu topik tiga kali: dua minit, kemudian satu, kemudian lima belas saat. Ia mencari poin sebenar anda.",
    },
    steps: [
      {
        label: { en: "Two minutes", ms: "Dua minit" },
        mode: "random",
        filters: { category: "all" },
        timing: t(30, 120),
      },
      {
        label: { en: "One minute", ms: "Satu minit" },
        mode: "random",
        sameCard: true,
        timing: t(0, 60),
      },
      {
        label: { en: "Fifteen seconds", ms: "Lima belas saat" },
        mode: "random",
        sameCard: true,
        timing: t(0, 15),
      },
    ],
  },
];

export function workoutById(id: string): Workout | undefined {
  return WORKOUTS.find((w) => w.id === id);
}
