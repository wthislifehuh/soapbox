/**
 * What the page needs to know about each language, beyond its words: what to
 * call it, which locale the browser's speech and date APIs should use, which
 * way it reads, and whether the script separates words with spaces.
 *
 * Chinese, Japanese and Thai don't put spaces between words, so counting
 * words, matching fillers and finding cues work differently there (see
 * analysis.ts), and a words-per-minute pace means nothing comparable, so the
 * review leaves pace out for them and for Korean.
 */

import type { Lang } from "./types";

export interface LangInfo {
  /** The language's own name for itself. */
  name: string;
  /** Locale for dates and number formatting. */
  locale: string;
  /** Locale for speech recognition. */
  recognition: string;
  /** Speech-synthesis voices to try, best first. */
  voices: readonly string[];
  dir: "ltr" | "rtl";
  /** Words are separated by spaces. */
  spaced: boolean;
  /** A words-per-minute pace is meaningful against the English band. */
  pace: boolean;
}

export const LANG_INFO: Readonly<Record<Lang, LangInfo>> = {
  en: {
    name: "English",
    locale: "en-GB",
    recognition: "en-GB",
    voices: ["en-GB", "en-US", "en"],
    dir: "ltr",
    spaced: true,
    pace: true,
  },
  ms: {
    name: "Bahasa Melayu",
    locale: "ms-MY",
    recognition: "ms-MY",
    voices: ["ms-MY", "ms", "id-ID"],
    dir: "ltr",
    spaced: true,
    pace: true,
  },
  es: {
    name: "Español",
    locale: "es-ES",
    recognition: "es-ES",
    voices: ["es-ES", "es-MX", "es-US", "es"],
    dir: "ltr",
    spaced: true,
    pace: true,
  },
  fr: {
    name: "Français",
    locale: "fr-FR",
    recognition: "fr-FR",
    voices: ["fr-FR", "fr-CA", "fr"],
    dir: "ltr",
    spaced: true,
    pace: true,
  },
  de: {
    name: "Deutsch",
    locale: "de-DE",
    recognition: "de-DE",
    voices: ["de-DE", "de-AT", "de"],
    dir: "ltr",
    spaced: true,
    pace: true,
  },
  it: {
    name: "Italiano",
    locale: "it-IT",
    recognition: "it-IT",
    voices: ["it-IT", "it"],
    dir: "ltr",
    spaced: true,
    pace: true,
  },
  pt: {
    name: "Português",
    locale: "pt-BR",
    recognition: "pt-BR",
    voices: ["pt-BR", "pt-PT", "pt"],
    dir: "ltr",
    spaced: true,
    pace: true,
  },
  zh: {
    name: "中文",
    locale: "zh-CN",
    recognition: "zh-CN",
    voices: ["zh-CN", "zh-TW", "zh"],
    dir: "ltr",
    spaced: false,
    pace: false,
  },
  ja: {
    name: "日本語",
    locale: "ja-JP",
    recognition: "ja-JP",
    voices: ["ja-JP", "ja"],
    dir: "ltr",
    spaced: false,
    pace: false,
  },
  ko: {
    name: "한국어",
    locale: "ko-KR",
    recognition: "ko-KR",
    voices: ["ko-KR", "ko"],
    dir: "ltr",
    spaced: true,
    pace: false,
  },
  th: {
    name: "ไทย",
    locale: "th-TH",
    recognition: "th-TH",
    voices: ["th-TH", "th"],
    dir: "ltr",
    spaced: false,
    pace: false,
  },
  ar: {
    name: "العربية",
    locale: "ar",
    recognition: "ar-SA",
    voices: ["ar-SA", "ar-EG", "ar"],
    dir: "rtl",
    spaced: true,
    pace: true,
  },
  ur: {
    name: "اردو",
    locale: "ur-PK",
    recognition: "ur-PK",
    voices: ["ur-PK", "ur-IN", "ur"],
    dir: "rtl",
    spaced: true,
    pace: true,
  },
};
