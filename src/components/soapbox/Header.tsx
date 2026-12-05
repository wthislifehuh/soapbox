"use client";

/**
 * The one part of the page that never moves: the way out, wordmark, mode tabs,
 * and the site controls (language, theme). Every sheet sits below it, so changing
 * mode changes the paper, never the place you reach for the next mode.
 *
 * The tabs are toggle buttons, not an ARIA tablist: they switch the whole
 * sheet rather than a panel, and a tablist would promise arrow-key behaviour
 * the page has no reason to add. The active one carries aria-pressed and the
 * ink squiggle, so it is never marked by colour alone.
 */

import { HomeExit } from "@/components/shared/HomeExit";
import { useTheme } from "@/components/theme/ThemeProvider";
import { LANG_INFO } from "@/lib/soapbox/langs";
import { LANGS, type Lang, MODES, type Mode } from "@/lib/soapbox/types";
import { useEffect, useId, useRef } from "react";
import { IconCaret, IconMoon, IconSun, InkSquiggle } from "./ink";
import { useS } from "./strings-context";

interface HeaderProps {
  mode: Mode;
  onMode: (mode: Mode) => void;
  lang: Lang;
  onLang: (lang: Lang) => void;
  /** True while a language pack is on its way. */
  langBusy?: boolean;
  /** The custom mode on the drum, if one is open. */
  customTitle: string | null;
  onCustom: () => void;
  /** Open "Your modes". */
  onPlus: () => void;
  plusOpen: boolean;
}

export function Header({
  mode,
  onMode,
  lang,
  onLang,
  langBusy,
  customTitle,
  onCustom,
  onPlus,
  plusOpen,
}: HeaderProps) {
  const s = useS();
  const langId = useId();
  const customRef = useRef<HTMLButtonElement>(null);
  // A newly opened custom mode may sit past the end of a scrolled tab rail.
  useEffect(() => {
    if (customTitle)
      customRef.current?.scrollIntoView({
        inline: "nearest",
        block: "nearest",
      });
  }, [customTitle]);
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";

  return (
    <header className="sb-head">
      {/* The way out, the same on every tool (shared/HomeExit). */}
      <HomeExit className="sb-exit" />
      <h1 className="sb-mark">Soapbox</h1>

      {/* The tabs scroll on a narrow screen; the + stays pinned at the end, always in reach. */}
      <div className="sb-tabbar">
        <nav className="sb-tabs" aria-label={s.header.modesLabel}>
          {MODES.map((m) => (
            <button
              key={m}
              type="button"
              className="sb-tab"
              aria-pressed={m === mode && !customTitle}
              onClick={() => onMode(m)}
            >
              {s.modes[m]}
              {m === mode && !customTitle && (
                <InkSquiggle className="sb-tab-ink" />
              )}
            </button>
          ))}
          {customTitle && (
            <button
              ref={customRef}
              type="button"
              className="sb-tab sb-tab-custom"
              aria-pressed="true"
              aria-label={s.custom.tab(customTitle)}
              title={customTitle}
              onClick={onCustom}
            >
              <span className="sb-tab-custom-text">{customTitle}</span>
              <InkSquiggle className="sb-tab-ink" />
            </button>
          )}
        </nav>
        {/* Hand-lettered, like the notes in the margins: make your own mode. */}
        <button
          type="button"
          className="sb-tab sb-tab-plus"
          aria-label={s.custom.plus}
          title={s.custom.plus}
          aria-expanded={plusOpen}
          onClick={onPlus}
        >
          <span aria-hidden="true">+</span>
        </button>
      </div>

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
