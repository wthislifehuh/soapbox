/**
 * The filter vocabulary: categories per prompt mode, vocab levels, corporate
 * drills, roles and audiences, each with the label the pills show.
 *
 * Plan: §6, §7
 *
 * A category's `framework` is the default card shown beside its prompts; a
 * prompt can override it. Labels ship in both languages now, because the
 * filter row is the first thing a Bahasa Melayu visitor reads.
 */

import type {
  Audience,
  CorporateDrill,
  FrameworkId,
  LocalText,
  PromptMode,
  Register,
  Role,
  VocabLevel,
} from "./types";

export interface Category {
  id: string;
  mode: PromptMode;
  label: LocalText;
  framework: FrameworkId;
}

const cat = (
  mode: PromptMode,
  id: string,
  framework: FrameworkId,
  en: string,
  ms: string,
): Category => ({
  id,
  mode,
  framework,
  label: { en, ms },
});

export const CATEGORIES: readonly Category[] = [
  // Random Topics
  cat("random", "general", "prep", "General", "Umum"),
  cat("random", "hot", "prep", "Hot takes", "Pendapat panas"),
  cat(
    "random",
    "worst",
    "prep",
    "Defend the worst take",
    "Pertahankan pendapat terburuk",
  ),
  cat(
    "random",
    "eli5",
    "wsn",
    "Explain like I'm 5",
    "Terangkan kepada budak 5 tahun",
  ),
  cat(
    "random",
    "roast",
    "prep",
    "Roast a popular thing",
    "Kutuk benda popular",
  ),
  cat("random", "pitch", "scqa", "One-minute pitch", "Pitch satu minit"),
  cat("random", "money", "prep", "Money", "Duit"),
  cat("random", "tech", "prep", "Tech", "Teknologi"),
  cat("random", "wyr", "prep", "Would you rather", "Mana satu pilihan anda"),
  cat("random", "hypo", "prep", "Hypotheticals", "Andaian"),
  cat("random", "makan", "prep", "Makan debates", "Debat makan"),
  cat("random", "story", "star", "Story starters", "Pembuka cerita"),
  // Interview Prep
  cat(
    "interview",
    "about",
    "ppf",
    "Tell me about yourself",
    "Ceritakan tentang diri anda",
  ),
  cat("interview", "behavioural", "star", "Behavioural", "Tingkah laku"),
  cat("interview", "motivation", "prep", "Motivation", "Motivasi"),
  cat("interview", "conflict", "star", "Conflict", "Konflik"),
  cat("interview", "failure", "star", "Failure", "Kegagalan"),
  cat("interview", "leadership", "star", "Leadership", "Kepimpinan"),
  cat("interview", "product", "por", "Product sense", "Kepekaan produk"),
  cat("interview", "case", "mece", "Case and estimation", "Kes dan anggaran"),
  cat(
    "interview",
    "technical",
    "pyramid",
    "Explain your work",
    "Terangkan kerja anda",
  ),
  cat("interview", "closing", "prep", "Closing questions", "Soalan penutup"),
  // Deep Research
  cat("research", "society", "pyramid", "Society", "Masyarakat"),
  cat("research", "tech", "pyramid", "Technology", "Teknologi"),
  cat("research", "economy", "pyramid", "Economy", "Ekonomi"),
  cat("research", "environment", "pyramid", "Environment", "Alam sekitar"),
  cat("research", "health", "pyramid", "Health", "Kesihatan"),
  cat("research", "education", "pyramid", "Education", "Pendidikan"),
];

export function categoriesFor(mode: PromptMode): readonly Category[] {
  return CATEGORIES.filter((c) => c.mode === mode);
}

export function categoryFor(
  mode: PromptMode,
  id: string,
): Category | undefined {
  return CATEGORIES.find((c) => c.mode === mode && c.id === id);
}

export const VOCAB_LEVEL_LABELS: Readonly<Record<VocabLevel, LocalText>> = {
  everyday: { en: "Everyday upgrade", ms: "Harian" },
  professional: { en: "Professional", ms: "Profesional" },
  advanced: { en: "Advanced", ms: "Lanjutan" },
  idiom: { en: "Idioms", ms: "Simpulan bahasa" },
};

export interface DrillInfo {
  label: LocalText;
  framework: FrameworkId | null;
}

export const CORPORATE_DRILL_INFO: Readonly<Record<CorporateDrill, DrillInfo>> =
  {
    jargon: {
      label: { en: "Jargon drill", ms: "Latihan jargon" },
      framework: null,
    },
    moves: {
      label: { en: "Meeting moves", ms: "Gerak mesyuarat" },
      framework: null,
    },
    pitch: {
      label: { en: "Pitch it", ms: "Bentangkan idea" },
      framework: "bluf",
    },
    hotseat: {
      label: { en: "The hot seat", ms: "Kerusi panas" },
      framework: "prep",
    },
    smalltalk: {
      label: { en: "Small talk", ms: "Bual santai" },
      framework: "tennis",
    },
  };

export const REGISTER_LABELS: Readonly<
  Record<Register, { label: LocalText; note: LocalText }>
> = {
  workhorse: {
    label: { en: "Workhorse", ms: "Biasa" },
    note: {
      en: "Neutral and useful. Say it freely.",
      ms: "Neutral dan berguna. Guna dengan bebas.",
    },
  },
  handy: {
    label: { en: "Handy", ms: "Berguna" },
    note: { en: "Fine in moderation.", ms: "Baik jika tidak berlebihan." },
  },
  buzzword: {
    label: { en: "Buzzword", ms: "Kata popular" },
    note: {
      en: "Recognise it. Use it rarely.",
      ms: "Fahami, tetapi jarang guna.",
    },
  },
  cringe: {
    label: { en: "Cringe", ms: "Janggal" },
    note: {
      en: "Know what it means. Never say it.",
      ms: "Fahami maksudnya. Jangan sebut.",
    },
  },
};

export const ROLE_LABELS: Readonly<Record<Role, LocalText>> = {
  general: { en: "Any role", ms: "Semua jawatan" },
  engineering: { en: "Engineering", ms: "Kejuruteraan" },
  data: { en: "Data and AI", ms: "Data dan AI" },
  product: { en: "Product", ms: "Produk" },
  ops: { en: "Ops and logistics", ms: "Operasi dan logistik" },
  sales: { en: "Sales and BD", ms: "Jualan dan BD" },
};

export const AUDIENCE_LABELS: Readonly<
  Record<Audience, { label: LocalText; lens: LocalText }>
> = {
  manager: {
    label: { en: "Your manager", ms: "Pengurus anda" },
    lens: {
      en: "Why now, and what it costs the team",
      ms: "Mengapa sekarang, dan kosnya kepada pasukan",
    },
  },
  cfo: {
    label: { en: "The CFO", ms: "Ketua Pegawai Kewangan" },
    lens: { en: "Cost, payback and risk", ms: "Kos, pulangan dan risiko" },
  },
  engineers: {
    label: { en: "Engineers", ms: "Jurutera" },
    lens: {
      en: "How it works and who maintains it",
      ms: "Bagaimana ia berfungsi dan siapa menyelenggara",
    },
  },
  client: {
    label: { en: "A client", ms: "Pelanggan" },
    lens: { en: "What changes for them", ms: "Apa yang berubah untuk mereka" },
  },
  ceo: {
    label: { en: "The CEO, 30 seconds", ms: "CEO, 30 saat" },
    lens: {
      en: "One sentence: why care?",
      ms: "Satu ayat: mengapa perlu peduli?",
    },
  },
};
