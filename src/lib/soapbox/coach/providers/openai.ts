/**
 * OpenAI, straight from the browser with the official SDK and strict
 * structured outputs.
 */

import type { CoachProvider } from "./types";
import { CoachError } from "./types";

/** Chat models only: the list endpoint also returns audio, image and embedding models. */
const CHAT = /^(gpt-|o\d|chatgpt-)/;
const NOT_CHAT =
  /audio|realtime|tts|transcribe|image|search|embedding|instruct|moderation/;

async function client(key: string) {
  const { default: OpenAI } = await import("openai");
  return new OpenAI({
    apiKey: key,
    dangerouslyAllowBrowser: true,
    maxRetries: 1,
  });
}

export const openai: CoachProvider = {
  id: "openai",

  async listModels(key, signal) {
    const c = await client(key);
    const page = await c.models.list({ signal });
    return page.data
      .map((m) => m.id)
      .filter((id) => CHAT.test(id) && !NOT_CHAT.test(id))
      .sort((a, b) => b.localeCompare(a))
      .map((id) => ({ id, label: id }));
  },

  async run(key, { model, system, user, schema, signal }) {
    const c = await client(key);
    const res = await c.chat.completions.create(
      {
        model,
        messages: [
          { role: "system", content: system },
          { role: "user", content: user },
        ],
        response_format: {
          type: "json_schema",
          json_schema: { name: "coach_result", schema, strict: true },
        },
      },
      { signal },
    );
    const message = res.choices[0]?.message;
    if (message?.refusal) throw new CoachError("refused");
    if (res.choices[0]?.finish_reason === "length")
      throw new CoachError("shape");
    return message?.content ?? "";
  },
};
