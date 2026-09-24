"use client";

/**
 * The page's language, handed to every part without threading it through
 * props. `useS()` returns the whole strings object for the current language.
 */

import { EN, type Strings } from "@/lib/soapbox/strings";
import type { Lang, LocalText } from "@/lib/soapbox/types";
import { createContext, useContext } from "react";

const StringsContext = createContext<Strings>(EN);

export const StringsProvider = StringsContext.Provider;

export function useS(): Strings {
  return useContext(StringsContext);
}

/** A `LocalText` in the page's language, falling back to English. */
export function local(text: LocalText, lang: Lang): string {
  return (lang === "en" ? undefined : text[lang]) ?? text.en;
}
