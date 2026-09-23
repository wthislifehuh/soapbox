"use client";

/**
 * The one part of the page that never moves: wordmark, mode tabs, and the site
 * controls (language, home, theme). Every sheet sits below it, so changing
 * mode changes the paper, never the place you reach for the next mode.
 *
 * The tabs are toggle buttons, not an ARIA tablist: they switch the whole
 * sheet rather than a panel, and a tablist would promise arrow-key behaviour
 * the page has no reason to add. The active one carries aria-pressed and the
 * ink squiggle, so it is never marked by colour alone.
 */

import { useTheme } from "@/components/theme/ThemeProvider";
import { LANGS, type Lang, MODES, type Mode } from "@/lib/soapbox/types";
import Link from "next/link";
import { IconBack, IconMoon, IconSun, InkSquiggle } from "./ink";
import { useS } from "./strings-context";

const LANG_LABEL: Readonly<Record<Lang, string>> = { en: "EN", ms: "BM" };
const LANG_NAME: Readonly<Record<Lang, string>> = {
  en: "English",
  ms: "Bahasa Melayu",
};

interface HeaderProps {
  mode: Mode;
  onMode: (mode: Mode) => void;
  lang: Lang;
  onLang: (lang: Lang) => void;
  /** Hidden until a second language has content. */
  showLang: boolean;
}

export function Header({ mode, onMode, lang, onLang, showLang }: HeaderProps) {
  const s = useS();
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";

  return (
    <header className="sb-head">
      <h1 className="sb-mark">Soapbox</h1>

      <nav className="sb-tabs" aria-label={s.header.modesLabel}>
        {MODES.map((m) => (
          <button
            key={m}
            type="button"
            className="sb-tab"
            aria-pressed={m === mode}
            onClick={() => onMode(m)}
          >
            {s.modes[m]}
            {m === mode && <InkSquiggle className="sb-tab-ink" />}
          </button>
        ))}
      </nav>

      <div className="sb-head-tools">
        {showLang && (
          <fieldset className="sb-lang">
            <legend className="sb-sr">{s.header.langLabel}</legend>
            {LANGS.map((l) => (
              <button
                key={l}
                type="button"
                className="sb-lang-btn"
                aria-pressed={l === lang}
                aria-label={LANG_NAME[l]}
                lang={l}
                onClick={() => onLang(l)}
              >
                {LANG_LABEL[l]}
              </button>
            ))}
          </fieldset>
        )}

        <Link className="sb-home" href="/">
          <IconBack />
          <span>{s.header.home}</span>
        </Link>

        <button
          type="button"
          className="sb-theme"
          onClick={toggleTheme}
          aria-label={
            mounted ? s.header.themeTo(isDark) : s.header.themeTo(false)
          }
        >
          {isDark ? <IconMoon /> : <IconSun />}
        </button>
      </div>
    </header>
  );
}
