/**
 * Speaking frameworks as data.
 *
 * Plan: §8
 *
 * Each framework is a short run of beats with a one-line cue and a share of
 * the speaking time. The share drives the gentle stepper under the timer (the
 * active beat advances as time passes) and, from Phase 4, tells the Coach what
 * shape to look for. Labels ship in English and Bahasa Melayu from the start,
 * because they are the one piece of UI text every mode shows.
 */

import type { FrameworkId, LocalText } from "./types";

export interface Beat {
  key: string;
  label: LocalText;
  cue: LocalText;
  /** Fraction of the speaking time. A framework's shares sum to 1. */
  share: number;
}

export interface Framework {
  id: FrameworkId;
  /** Short name shown on the card. Acronyms stay as they are in both languages. */
  name: string;
  title: LocalText;
  bestFor: LocalText;
  beats: readonly Beat[];
}

export const FRAMEWORKS: Readonly<Record<FrameworkId, Framework>> = {
  prep: {
    id: "prep",
    name: "PREP",
    title: {
      en: "Point, Reason, Example, Point",
      ms: "Poin, Sebab, Contoh, Poin",
    },
    bestFor: {
      en: "Opinions and quick answers",
      ms: "Pendapat dan jawapan pantas",
    },
    beats: [
      {
        key: "point",
        label: { en: "Point", ms: "Poin" },
        cue: {
          en: "Say your answer in one sentence.",
          ms: "Nyatakan jawapan dalam satu ayat.",
        },
        share: 0.2,
      },
      {
        key: "reason",
        label: { en: "Reason", ms: "Sebab" },
        cue: { en: "Give the main reason.", ms: "Beri sebab utama." },
        share: 0.3,
      },
      {
        key: "example",
        label: { en: "Example", ms: "Contoh" },
        cue: {
          en: "Make it concrete with one example.",
          ms: "Beri satu contoh yang jelas.",
        },
        share: 0.35,
      },
      {
        key: "point-again",
        label: { en: "Point", ms: "Poin" },
        cue: {
          en: "Land it: repeat the point.",
          ms: "Tutup dengan mengulang poin.",
        },
        share: 0.15,
      },
    ],
  },
  star: {
    id: "star",
    name: "STAR",
    title: {
      en: "Situation, Task, Action, Result",
      ms: "Situasi, Tugas, Tindakan, Hasil",
    },
    bestFor: {
      en: "Behavioural interview questions and stories",
      ms: "Soalan temu duga tingkah laku dan cerita",
    },
    beats: [
      {
        key: "situation",
        label: { en: "Situation", ms: "Situasi" },
        cue: {
          en: "Set the scene briefly.",
          ms: "Terangkan latar secara ringkas.",
        },
        share: 0.15,
      },
      {
        key: "task",
        label: { en: "Task", ms: "Tugas" },
        cue: {
          en: "What was yours to solve?",
          ms: "Apakah tanggungjawab anda?",
        },
        share: 0.15,
      },
      {
        key: "action",
        label: { en: "Action", ms: "Tindakan" },
        cue: {
          en: "What you did. Say “I”, not “we”.",
          ms: "Apa yang anda lakukan. Sebut “saya”, bukan “kami”.",
        },
        share: 0.45,
      },
      {
        key: "result",
        label: { en: "Result", ms: "Hasil" },
        cue: {
          en: "The outcome, with a number if you have one.",
          ms: "Hasilnya, dengan angka jika ada.",
        },
        share: 0.25,
      },
    ],
  },
  ppf: {
    id: "ppf",
    name: "PPF",
    title: { en: "Past, Present, Future", ms: "Dulu, Kini, Akan Datang" },
    bestFor: {
      en: "“Tell me about yourself” and change over time",
      ms: "“Ceritakan tentang diri anda” dan perubahan dari masa ke masa",
    },
    beats: [
      {
        key: "past",
        label: { en: "Past", ms: "Dulu" },
        cue: {
          en: "Where you started and what shaped you.",
          ms: "Dari mana anda bermula.",
        },
        share: 0.3,
      },
      {
        key: "present",
        label: { en: "Present", ms: "Kini" },
        cue: {
          en: "What you do now, and what you're good at.",
          ms: "Apa yang anda buat sekarang dan kekuatan anda.",
        },
        share: 0.4,
      },
      {
        key: "future",
        label: { en: "Future", ms: "Akan datang" },
        cue: {
          en: "Where you're heading, and why here.",
          ms: "Hala tuju anda, dan mengapa di sini.",
        },
        share: 0.3,
      },
    ],
  },
  mece: {
    id: "mece",
    name: "MECE",
    title: {
      en: "Mutually exclusive, collectively exhaustive",
      ms: "Tidak bertindih, merangkumi semua",
    },
    bestFor: {
      en: "Case questions, estimates and messy problems",
      ms: "Soalan kes, anggaran dan masalah yang rumit",
    },
    beats: [
      {
        key: "frame",
        label: { en: "Frame", ms: "Rangka" },
        cue: {
          en: "Restate the question and your approach.",
          ms: "Ulang soalan dan pendekatan anda.",
        },
        share: 0.15,
      },
      {
        key: "buckets",
        label: { en: "Buckets", ms: "Kategori" },
        cue: {
          en: "Split it into 2–4 parts that don't overlap.",
          ms: "Pecahkan kepada 2–4 bahagian yang tidak bertindih.",
        },
        share: 0.2,
      },
      {
        key: "walk",
        label: { en: "Walk through", ms: "Huraikan" },
        cue: {
          en: "Take each part in turn.",
          ms: "Bincangkan setiap bahagian satu per satu.",
        },
        share: 0.45,
      },
      {
        key: "answer",
        label: { en: "Answer", ms: "Jawapan" },
        cue: {
          en: "Pull it together into one answer.",
          ms: "Satukan menjadi satu jawapan.",
        },
        share: 0.2,
      },
    ],
  },
  bluf: {
    id: "bluf",
    name: "BLUF",
    title: { en: "Bottom line up front", ms: "Kesimpulan dahulu" },
    bestFor: {
      en: "Updates to senior people and busy rooms",
      ms: "Laporan kepada pihak atasan dan mesyuarat yang padat",
    },
    beats: [
      {
        key: "bottom-line",
        label: { en: "Bottom line", ms: "Kesimpulan" },
        cue: {
          en: "The decision or headline, first.",
          ms: "Keputusan atau intipati, dahulu.",
        },
        share: 0.25,
      },
      {
        key: "why",
        label: { en: "Why", ms: "Sebab" },
        cue: {
          en: "Two or three reasons, no more.",
          ms: "Dua atau tiga sebab sahaja.",
        },
        share: 0.5,
      },
      {
        key: "ask",
        label: { en: "The ask", ms: "Permintaan" },
        cue: {
          en: "What you need from them, and by when.",
          ms: "Apa yang anda perlukan, dan bila.",
        },
        share: 0.25,
      },
    ],
  },
  scqa: {
    id: "scqa",
    name: "SCQA",
    title: {
      en: "Situation, Complication, Question, Answer",
      ms: "Situasi, Komplikasi, Soalan, Jawapan",
    },
    bestFor: {
      en: "Pitching an idea that needs context",
      ms: "Mencadangkan idea yang perlukan konteks",
    },
    beats: [
      {
        key: "situation",
        label: { en: "Situation", ms: "Situasi" },
        cue: {
          en: "What everyone already agrees on.",
          ms: "Perkara yang semua sudah setuju.",
        },
        share: 0.2,
      },
      {
        key: "complication",
        label: { en: "Complication", ms: "Komplikasi" },
        cue: {
          en: "What changed, or what's going wrong.",
          ms: "Apa yang berubah atau bermasalah.",
        },
        share: 0.25,
      },
      {
        key: "question",
        label: { en: "Question", ms: "Soalan" },
        cue: { en: "The question that raises.", ms: "Soalan yang timbul." },
        share: 0.1,
      },
      {
        key: "answer",
        label: { en: "Answer", ms: "Jawapan" },
        cue: {
          en: "Your idea, and why it answers it.",
          ms: "Idea anda, dan mengapa ia menjawabnya.",
        },
        share: 0.45,
      },
    ],
  },
  por: {
    id: "por",
    name: "P-O-R",
    title: {
      en: "Problem, Options, Recommendation",
      ms: "Masalah, Pilihan, Cadangan",
    },
    bestFor: {
      en: "Proposals and asking for a decision",
      ms: "Cadangan dan meminta keputusan",
    },
    beats: [
      {
        key: "problem",
        label: { en: "Problem", ms: "Masalah" },
        cue: {
          en: "The problem and what it costs.",
          ms: "Masalahnya dan kosnya.",
        },
        share: 0.25,
      },
      {
        key: "options",
        label: { en: "Options", ms: "Pilihan" },
        cue: {
          en: "Two or three options, honestly weighed.",
          ms: "Dua atau tiga pilihan, ditimbang dengan jujur.",
        },
        share: 0.35,
      },
      {
        key: "recommendation",
        label: { en: "Recommendation", ms: "Cadangan" },
        cue: {
          en: "Which one, why, and what you need.",
          ms: "Pilihan mana, mengapa, dan apa yang diperlukan.",
        },
        share: 0.4,
      },
    ],
  },
  pyramid: {
    id: "pyramid",
    name: "Pyramid",
    title: {
      en: "Answer first, then grouped support",
      ms: "Jawapan dahulu, kemudian hujah berkumpulan",
    },
    bestFor: {
      en: "Arguments with evidence",
      ms: "Hujah yang bersandarkan bukti",
    },
    beats: [
      {
        key: "answer",
        label: { en: "Answer", ms: "Jawapan" },
        cue: {
          en: "Your conclusion in one sentence.",
          ms: "Kesimpulan anda dalam satu ayat.",
        },
        share: 0.2,
      },
      {
        key: "supports",
        label: { en: "Three supports", ms: "Tiga hujah" },
        cue: {
          en: "Name the three reasons up front.",
          ms: "Sebut tiga sebab di awal.",
        },
        share: 0.2,
      },
      {
        key: "evidence",
        label: { en: "Evidence", ms: "Bukti" },
        cue: {
          en: "Back each one with a fact or example.",
          ms: "Sokong setiap satu dengan fakta atau contoh.",
        },
        share: 0.6,
      },
    ],
  },
  wsn: {
    id: "wsn",
    name: "What / So what / Now what",
    title: { en: "What, So what, Now what", ms: "Apa, Jadi apa, Seterusnya" },
    bestFor: {
      en: "News, data and retrospectives",
      ms: "Berita, data dan imbasan semula",
    },
    beats: [
      {
        key: "what",
        label: { en: "What", ms: "Apa" },
        cue: { en: "The fact, plainly.", ms: "Faktanya, dengan jelas." },
        share: 0.3,
      },
      {
        key: "so-what",
        label: { en: "So what", ms: "Jadi apa" },
        cue: {
          en: "Why it matters to this audience.",
          ms: "Mengapa ia penting kepada pendengar.",
        },
        share: 0.4,
      },
      {
        key: "now-what",
        label: { en: "Now what", ms: "Seterusnya" },
        cue: { en: "The next step.", ms: "Langkah seterusnya." },
        share: 0.3,
      },
    ],
  },
  tennis: {
    id: "tennis",
    name: "Tennis rule",
    title: {
      en: "Answer, add a detail, hit it back",
      ms: "Jawab, tambah butiran, tanya semula",
    },
    bestFor: { en: "Small talk", ms: "Bual santai" },
    beats: [
      {
        key: "answer",
        label: { en: "Answer", ms: "Jawab" },
        cue: { en: "Answer the question.", ms: "Jawab soalan itu." },
        share: 0.35,
      },
      {
        key: "detail",
        label: { en: "Detail", ms: "Butiran" },
        cue: {
          en: "Add one detail they can pick up.",
          ms: "Tambah satu butiran yang boleh disambung.",
        },
        share: 0.4,
      },
      {
        key: "question",
        label: { en: "Hit it back", ms: "Tanya semula" },
        cue: {
          en: "End with a question for them.",
          ms: "Akhiri dengan soalan untuk mereka.",
        },
        share: 0.25,
      },
    ],
  },
};

export function framework(id: FrameworkId): Framework {
  return FRAMEWORKS[id];
}

/**
 * Which beat the stepper should highlight, `elapsedMs` into a `totalMs` talk.
 * Past the end it stays on the last beat; a speaker in overtime is still
 * landing their point, not starting a new one.
 */
export function beatIndexAt(
  fw: Framework,
  elapsedMs: number,
  totalMs: number,
): number {
  if (totalMs <= 0 || elapsedMs <= 0) return 0;
  const progress = elapsedMs / totalMs;
  let boundary = 0;
  for (let i = 0; i < fw.beats.length; i++) {
    boundary += fw.beats[i].share;
    if (progress < boundary) return i;
  }
  return fw.beats.length - 1;
}
