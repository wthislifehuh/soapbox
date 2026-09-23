"use client";

/**
 * The one part of the page that never moves: wordmark, mode tabs, and the two
 * site controls (home, theme). Every sheet sits below it, so changing mode
 * changes the paper, never the place you reach for the next mode.
 *
 * The tabs are toggle buttons, not an ARIA tablist: they switch the whole
 * sheet rather than a panel, and a tablist would promise arrow-key behaviour
 * the page has no reason to add. The active one carries aria-pressed and the
 * ink squiggle, so it is never marked by colour alone.
 */

import { useTheme } from "@/components/theme/ThemeProvider";
import type { Mode } from "@/lib/soapbox/types";
import Link from "next/link";
import { IconBack, IconMoon, IconSun, InkSquiggle } from "./ink";

const TABS: readonly { mode: Mode; label: string }[] = [
  { mode: "random", label: "Random" },
  { mode: "interview", label: "Interview" },
  { mode: "vocab", label: "Vocab" },
  { mode: "research", label: "Research" },
  { mode: "corporate", label: "Corporate" },
];

interface HeaderProps {
  mode: Mode;
  onMode: (mode: Mode) => void;
}

export function Header({ mode, onMode }: HeaderProps) {
  const { theme, mounted, toggleTheme } = useTheme();
  const isDark = mounted && theme === "dark";

  return (
    <header className="sb-head">
      <h1 className="sb-mark">Soapbox</h1>

      <nav className="sb-tabs" aria-label="Practice mode">
        {TABS.map((tab) => (
          <button
            key={tab.mode}
            type="button"
            className="sb-tab"
            aria-pressed={tab.mode === mode}
            onClick={() => onMode(tab.mode)}
          >
            {tab.label}
            {tab.mode === mode && <InkSquiggle className="sb-tab-ink" />}
          </button>
        ))}
      </nav>

      <Link className="sb-home" href="/">
        <IconBack />
        <span>joeee.dev</span>
      </Link>

      <button
        type="button"
        className="sb-theme"
        onClick={toggleTheme}
        aria-label={
          mounted
            ? `Switch to ${isDark ? "light" : "dark"} theme`
            : "Switch theme"
        }
      >
        {isDark ? <IconMoon /> : <IconSun />}
      </button>
    </header>
  );
}
