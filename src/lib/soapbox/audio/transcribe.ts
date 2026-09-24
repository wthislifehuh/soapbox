/**
 * The live transcript, through the browser's own speech recognition
 * (plan §10.2). Opt-in and off by default, because in Chrome the audio is
 * processed by Google's service; the UI says so where the switch is.
 *
 * Recognition sessions end by themselves after a pause, so while a talk runs
 * the wrapper restarts them, and it keeps every final result it has heard.
 * Unsupported browsers (Firefox) simply report `transcriptionSupported()`
 * false, and the page falls back to the audio-only analysis.
 */

import { LANG_INFO } from "../langs";
import type { Lang } from "../types";

interface RecognitionResult {
  isFinal: boolean;
  0: { transcript: string };
}

interface RecognitionEvent {
  resultIndex: number;
  results: ArrayLike<RecognitionResult>;
}

interface Recognition {
  lang: string;
  continuous: boolean;
  interimResults: boolean;
  onresult: ((e: RecognitionEvent) => void) | null;
  onend: (() => void) | null;
  onerror: ((e: { error: string }) => void) | null;
  start(): void;
  stop(): void;
  abort(): void;
}

type RecognitionCtor = new () => Recognition;

function ctor(): RecognitionCtor | null {
  if (typeof window === "undefined") return null;
  const w = window as unknown as {
    SpeechRecognition?: RecognitionCtor;
    webkitSpeechRecognition?: RecognitionCtor;
  };
  return w.SpeechRecognition ?? w.webkitSpeechRecognition ?? null;
}

export function transcriptionSupported(): boolean {
  return ctor() !== null;
}

/**
 * The recogniser's language. English follows the visitor's own variety when
 * the browser says it is English (en-MY, en-US…); every other language uses
 * its locale from langs.ts.
 */
export function recognitionLang(lang: Lang): string {
  if (lang !== "en") return LANG_INFO[lang].recognition;
  const nav = typeof navigator !== "undefined" ? navigator.language : "";
  return nav.toLowerCase().startsWith("en") ? nav : "en-GB";
}

export type TranscribeError = "denied" | "unavailable" | "network";

export class Transcriber {
  private rec: Recognition | null = null;
  private active = false;
  private finals: string[] = [];
  private interim = "";

  constructor(
    private readonly lang: Lang,
    private readonly onUpdate: (finalText: string, interimText: string) => void,
    private readonly onError: (error: TranscribeError) => void,
  ) {}

  start(): void {
    const Ctor = ctor();
    if (!Ctor) {
      this.onError("unavailable");
      return;
    }
    this.active = true;
    this.finals = [];
    this.interim = "";
    this.open(Ctor);
  }

  private open(Ctor: RecognitionCtor): void {
    const rec = new Ctor();
    rec.lang = recognitionLang(this.lang);
    rec.continuous = true;
    rec.interimResults = true;
    rec.onresult = (e) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        const r = e.results[i];
        if (r.isFinal) this.finals.push(r[0].transcript.trim());
        else interim += r[0].transcript;
      }
      this.interim = interim.trim();
      this.onUpdate(this.text(), this.interim);
    };
    rec.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        this.active = false;
        this.onError("denied");
      } else if (e.error === "network") {
        this.onError("network");
      }
    };
    rec.onend = () => {
      // Sessions end on their own after silence; keep listening while the talk runs.
      if (this.active) {
        try {
          this.open(Ctor);
        } catch {
          this.active = false;
        }
      }
    };
    this.rec = rec;
    try {
      rec.start();
    } catch {
      this.active = false;
      this.onError("unavailable");
    }
  }

  /** Everything heard so far, final results only. */
  text(): string {
    return this.finals.filter(Boolean).join(" ");
  }

  stop(): string {
    this.active = false;
    try {
      this.rec?.stop();
    } catch {
      // already stopped
    }
    this.rec = null;
    // An interim phrase at the moment of stopping is better kept than lost.
    const text = [this.text(), this.interim].filter(Boolean).join(" ");
    return text;
  }
}
