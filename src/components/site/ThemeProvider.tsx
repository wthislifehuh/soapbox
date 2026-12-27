"use client";

/**
 * ThemeProvider — light and dark.
 *
 * The actual [data-theme] attribute is set on <html> BEFORE paint by the inline
 * script in app/layout.tsx (prevents FOUC). This provider simply mirrors that
 * value into React state after mount and owns the setter that persists changes
 * to localStorage("joeee-theme") and updates the attribute.
 *
 * Default theme follows the visitor's OS preference (prefers-color-scheme),
 * falling back to "light" when there's no stored choice and no OS signal. The
 * resolution lives in the pre-paint script (app/layout.tsx); this constant is
 * only the SSR placeholder until that value is mirrored into state on mount.
 */

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";

export type Theme = "dark" | "light";

const STORAGE_KEY = "joeee-theme";
const DEFAULT_THEME: Theme = "light";

interface ThemeContextValue {
  theme: Theme;
  /** True once the client has read the real theme — guards against hydration mismatch. */
  mounted: boolean;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  // SSR renders with the default; the real value is synced on mount below so it
  // always matches what the inline script already wrote to <html>.
  const [theme, setThemeState] = useState<Theme>(DEFAULT_THEME);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const attr = document.documentElement.dataset.theme;
    setThemeState(attr === "light" ? "light" : "dark");
    setMounted(true);
  }, []);

  const setTheme = useCallback((next: Theme) => {
    setThemeState(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* localStorage unavailable (private mode) — non-fatal. */
    }
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme(theme === "dark" ? "light" : "dark");
  }, [theme, setTheme]);

  return (
    <ThemeContext.Provider value={{ theme, mounted, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return ctx;
}

/** The theme, or null outside a ThemeProvider (for pieces that also render on their own, as in tests). */
export function useThemeOptional(): ThemeContextValue | null {
  return useContext(ThemeContext) ?? null;
}
