/**
 * Google Gemini, straight from the browser with the official SDK. The key
 * goes in the request header, never the URL.
 */

import type { CoachProvider, ModelOption } from "./types";
import { CoachError } from "./types";

/** Models that answer generateContent but aren't for writing text. */
const NOT_TEXT =
  /tts|image|embedding|aqa|veo|imagen|live|audio|robotics|computer-use|native|banana|lyria/i;

async function client(key: string) {
  const { GoogleGenAI } = await import("@google/genai");
  return new GoogleGenAI({ apiKey: key });
}

export const gemini: CoachProvider = {
  id: "gemini",

  async listModels(key, signal) {
    const ai = await client(key);
    // One page is plenty, and it keeps the key check to a single request.
    const pager = await ai.models.list({
      config: { pageSize: 200, abortSignal: signal },
    });
    const out: ModelOption[] = [];
    for (const m of pager.page) {
      if (!m.name || !m.supportedActions?.includes("generateContent")) continue;
      const id = m.name.replace(/^models\//, "");
      if (NOT_TEXT.test(id)) continue;
      out.push({ id, label: m.displayName ? `${m.displayName} (${id})` : id });
    }
    return out.sort((a, b) => b.id.localeCompare(a.id));
  },

  async run(key, { model, system, user, schema, signal }) {
    const ai = await client(key);
    const res = await ai.models.generateContent({
      model,
      contents: user,
      config: {
        systemInstruction: system,
        responseMimeType: "application/json",
        responseJsonSchema: schema,
        temperature: 0.4,
        maxOutputTokens: 4_096,
        abortSignal: signal,
      },
    });
    if (res.promptFeedback?.blockReason) throw new CoachError("refused");
    const finish = res.candidates?.[0]?.finishReason;
    if (finish && /SAFETY|PROHIBITED|BLOCKLIST|RECITATION/.test(String(finish)))
      throw new CoachError("refused");
    return res.text ?? "";
  },
};
