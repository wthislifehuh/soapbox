/**
 * Reading aloud: follow-up questions, interruptions, and a word's
 * pronunciation, through the browser's own speech synthesis (plan §5, §6.3).
 *
 * Free, local, and optional. A browser without `speechSynthesis` simply shows
 * the text; nothing here throws. Each new line cancels the one before, so an
 * interruption never queues behind a stale question.
 */

import type { Lang } from "./types";

const BCP47: Readonly<Record<Lang, readonly string[]>> = {
  en: ["en-GB", "en-US", "en"],
  ms: ["ms-MY", "ms", "id-ID"],
};

export function canSpeak(): boolean {
  return (
    typeof window !== "undefined" &&
    "speechSynthesis" in window &&
    typeof SpeechSynthesisUtterance !== "undefined"
  );
}

function voiceFor(lang: Lang): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  for (const tag of BCP47[lang]) {
    const exact = voices.find(
      (v) => v.lang.toLowerCase() === tag.toLowerCase(),
    );
    if (exact) return exact;
    const prefix = voices.find((v) =>
      v.lang.toLowerCase().startsWith(tag.toLowerCase()),
    );
    if (prefix) return prefix;
  }
  return undefined;
}

export function speak(text: string, lang: Lang, rate = 1): void {
  if (!canSpeak() || !text.trim()) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = BCP47[lang][0];
    const voice = voiceFor(lang);
    if (voice) u.voice = voice;
    u.rate = rate;
    window.speechSynthesis.speak(u);
  } catch {
    // A missing voice or a blocked audio context is not worth an error.
  }
}

export function stopSpeaking(): void {
  if (!canSpeak()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}
