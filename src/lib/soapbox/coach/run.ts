/**
 * Checking a key and asking the coach, with the guards every provider shares:
 * a 30s timeout, one error vocabulary, and the same validator on the reply.
 */

import { type CoachInput, SYSTEM_PROMPT, userMessage } from "./prompt";
import { anthropic } from "./providers/anthropic";
import { gemini } from "./providers/gemini";
import { openai } from "./providers/openai";
import {
  CoachError,
  type CoachProvider,
  type ModelOption,
  type ProviderId,
  classify,
} from "./providers/types";
import { COACH_SCHEMA, type CoachResult, parseCoach } from "./schema";

export const COACH_TIMEOUT_MS = 30_000;
const LIST_TIMEOUT_MS = 15_000;

const ADAPTERS: Record<ProviderId, CoachProvider> = {
  gemini,
  anthropic,
  openai,
};

async function withTimeout<T>(
  ms: number,
  task: (signal: AbortSignal) => Promise<T>,
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);
  try {
    return await task(controller.signal);
  } catch (err) {
    if (controller.signal.aborted) throw new CoachError("timeout");
    throw new CoachError(classify(err));
  } finally {
    clearTimeout(timer);
  }
}

/** Validate a key by listing what it can use; the list call costs nothing. */
export function listModels(
  provider: ProviderId,
  key: string,
): Promise<ModelOption[]> {
  return withTimeout(LIST_TIMEOUT_MS, async (signal) => {
    const models = await ADAPTERS[provider].listModels(key, signal);
    if (models.length === 0) throw new CoachError("no-access");
    return models;
  });
}

export function runCoach(
  provider: ProviderId,
  key: string,
  model: string,
  input: CoachInput,
): Promise<CoachResult> {
  return withTimeout(COACH_TIMEOUT_MS, async (signal) => {
    const text = await ADAPTERS[provider].run(key, {
      model,
      system: SYSTEM_PROMPT,
      user: userMessage(input),
      schema: COACH_SCHEMA as unknown as Record<string, unknown>,
      signal,
    });
    const result = parseCoach(text);
    if (!result) throw new CoachError("shape");
    return result;
  });
}
