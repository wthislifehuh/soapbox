/**
 * Where the visitor's API keys live (plan §11.1).
 *
 * In memory by default, so a key is gone on refresh. "Remember on this device"
 * is opt-in and stores it in localStorage under the page's own prefix, which
 * means "Clear my data" forgets it too. Keys never go into URLs, analytics or
 * error messages; nothing here logs.
 */

import { PROVIDERS, type ProviderId } from "./providers/types";

const SETTINGS_KEY = "soapbox:v1:coach";
const KEY_PREFIX = "soapbox:v1:coach-key:";

export interface CoachSettings {
  provider: ProviderId;
  /** The last model chosen per provider. */
  models: Partial<Record<ProviderId, string>>;
}

export const DEFAULT_COACH_SETTINGS: CoachSettings = {
  provider: "gemini",
  models: {},
};

const memory = new Map<ProviderId, string>();

export function loadCoachSettings(): CoachSettings {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_COACH_SETTINGS;
    const parsed = JSON.parse(raw) as Record<string, unknown>;
    const provider = PROVIDERS.includes(parsed.provider as ProviderId)
      ? (parsed.provider as ProviderId)
      : DEFAULT_COACH_SETTINGS.provider;
    const models: CoachSettings["models"] = {};
    if (parsed.models && typeof parsed.models === "object") {
      for (const p of PROVIDERS) {
        const m = (parsed.models as Record<string, unknown>)[p];
        if (typeof m === "string" && m.length <= 120) models[p] = m;
      }
    }
    return { provider, models };
  } catch {
    return DEFAULT_COACH_SETTINGS;
  }
}

export function saveCoachSettings(settings: CoachSettings): void {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
  } catch {
    // Not kept; the page still works.
  }
}

/** The key for a provider: this session's first, then a remembered one. */
export function getKey(provider: ProviderId): string | null {
  const inMemory = memory.get(provider);
  if (inMemory) return inMemory;
  try {
    const stored = window.localStorage.getItem(KEY_PREFIX + provider);
    if (stored) {
      memory.set(provider, stored);
      return stored;
    }
  } catch {
    // Storage blocked: memory only.
  }
  return null;
}

export function isRemembered(provider: ProviderId): boolean {
  try {
    return !!window.localStorage.getItem(KEY_PREFIX + provider);
  } catch {
    return false;
  }
}

export function setKey(
  provider: ProviderId,
  key: string,
  remember: boolean,
): void {
  memory.set(provider, key);
  try {
    if (remember) window.localStorage.setItem(KEY_PREFIX + provider, key);
    else window.localStorage.removeItem(KEY_PREFIX + provider);
  } catch {
    // Remembering failed; it is still held for this session.
  }
}

export function forgetKey(provider: ProviderId): void {
  memory.delete(provider);
  try {
    window.localStorage.removeItem(KEY_PREFIX + provider);
  } catch {
    // Nothing stored to forget.
  }
}

/** Every key, from memory and storage. Used by "Clear my data". */
export function forgetAllKeys(): void {
  for (const p of PROVIDERS) forgetKey(p);
}
