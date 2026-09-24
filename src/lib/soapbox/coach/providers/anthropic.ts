/**
 * Anthropic Claude, straight from the browser with the official SDK.
 * `dangerouslyAllowBrowser` sends the header the API requires for browser
 * calls; the warning in its name is about shipping your own key to strangers,
 * and here each visitor sends their own key from their own browser.
 */

import type { CoachProvider } from "./types";
import { CoachError } from "./types";

/** Suggested in the picker: the default, and the cheap option. */
export const CLAUDE_SUGGESTED = "claude-opus-5";
export const CLAUDE_CHEAP = "claude-haiku-4-5";

async function client(key: string) {
  const { default: Anthropic } = await import("@anthropic-ai/sdk");
  return new Anthropic({
    apiKey: key,
    dangerouslyAllowBrowser: true,
    maxRetries: 1,
  });
}

export const anthropic: CoachProvider = {
  id: "anthropic",

  async listModels(key, signal) {
    const c = await client(key);
    const page = await c.models.list({ limit: 100 }, { signal });
    return page.data.map((m) => ({
      id: m.id,
      label: m.display_name ? `${m.display_name} (${m.id})` : m.id,
    }));
  },

  async run(key, { model, system, user, schema, signal }) {
    const c = await client(key);
    const msg = await c.messages.create(
      {
        model,
        max_tokens: 2_048,
        system,
        messages: [{ role: "user", content: user }],
        output_config: { format: { type: "json_schema", schema } },
      },
      { signal },
    );
    // Check why it stopped before reading anything it wrote.
    if (msg.stop_reason === "refusal") throw new CoachError("refused");
    if (msg.stop_reason === "max_tokens") throw new CoachError("shape");
    return msg.content
      .map((block) => (block.type === "text" ? block.text : ""))
      .join("");
  },
};
