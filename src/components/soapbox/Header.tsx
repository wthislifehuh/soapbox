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
import { LANG_INFO } from "@/lib/soapbox/langs";
import { LANGS, type Lang, MODES, type Mode } from "@/lib/soapbox/types";
import Link from "next/link";
import { useId } from "react";
import { IconBack, IconCaret, IconMoon, IconSun, InkSquiggle } from "./ink";
import { useS } from "./strings-context";

interface HeaderProps {
  mode: Mode;
  onMode: (mode: Mode) => void;
  lang: Lang;
  onLang: (lang: Lang) => void;
  /** True while a language pack is on its way. */
  langBusy?: boolean;
}

export function Header({ mode, onMode, lang, onLang, langBusy }: HeaderProps) {
  const s = useS();
  const langId = useId();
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
        {/* Each language named in its own script, the way people look for it. */}
        <span className="sb-lang cursor-target">
          <label className="sb-sr" htmlFor={langId}>
            {s.header.langLabel}
          </label>
          <select
            id={langId}
            className="sb-lang-select"
            value={lang}
            onChange={(e) => onLang(e.target.value as Lang)}
            aria-busy={langBusy || undefined}
          >
            {LANGS.map((l) => (
              <option key={l} value={l} lang={l}>
                {LANG_INFO[l].name}
              </option>
            ))}
          </select>
          <IconCaret className="sb-lang-caret" />
        </span>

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
