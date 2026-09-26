/**
 * Authoring helpers for the corpora.
 *
 * Prompts are written as numbered rows, `{ 1: ["easy", "…"], 2: … }`, and the
 * number becomes the id: `rnd.hot.007`. Two things follow from that:
 *
 *   - A duplicate number is a TypeScript error (an object literal cannot
 *     repeat a key), so ids are unique before the tests even run.
 *   - Ids are hand-assigned and never shift. Deleting row 7 leaves 7 unused
 *     rather than renumbering 8 onwards, which would break every shared link.
 *     Retire a prompt by deleting it; never reuse its number.
 */

import type {
  BuiltinPromptMode,
  Difficulty,
  FrameworkId,
  Lang,
  Prompt,
  Role,
} from "../types";

export interface PromptExtra {
  framework?: FrameworkId;
  curveballs?: readonly string[];
  roles?: readonly Role[];
}

export type PromptRow =
  | readonly [Difficulty, string]
  | readonly [Difficulty, string, PromptExtra];

const MODE_PREFIX: Readonly<Record<BuiltinPromptMode, string>> = {
  random: "rnd",
  interview: "int",
  research: "res",
};

/** Non-English ids carry the language first, so `ms.rnd.makan.001` never collides with English. */
export function langPrefix(lang: Lang): string {
  return lang === "en" ? "" : `${lang}.`;
}

export function pad(n: number): string {
  return String(n).padStart(3, "0");
}

export function prompts(
  lang: Lang,
  mode: BuiltinPromptMode,
  category: string,
  rows: Readonly<Record<number, PromptRow>>,
): Prompt[] {
  return Object.entries(rows).map(([n, row]) => {
    const [difficulty, text, extra] = row;
    return {
      kind: "prompt",
      id: `${langPrefix(lang)}${MODE_PREFIX[mode]}.${category}.${pad(Number(n))}`,
      lang,
      mode,
      category,
      difficulty,
      text,
      ...(extra ?? {}),
    };
  });
}

/** `circle back` → `circle-back`; `TL;DR` → `tl-dr`. Used for term and move ids. */
export function slug(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}
