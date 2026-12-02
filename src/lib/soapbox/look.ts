/**
 * Which look /soapbox wears: the cat house ("house", the default since
 * 2026-12-03) or the original warm-paper page ("classic").
 *
 * The look lives on <html data-sb-look>, set before first paint by the inline
 * script in app/soapbox/layout.tsx (LOOK_INIT_SCRIPT, which mirrors
 * resolveLook). The House stylesheet keys every rule off that attribute, so
 * Classic is simply "the House rules don't match" and renders exactly as it
 * did before the revamp.
 *
 * Rules:
 *   - A deliberate pick in the header is remembered (LOOK_STORAGE_KEY).
 *   - `?look=classic` / `?look=house` applies for that visit only, never saved.
 *   - Nothing stored, or storage unavailable, means DEFAULT_LOOK.
 *
 * Rolling the revamp back for everyone who hasn't picked: set DEFAULT_LOOK to
 * "classic" (and the same word in LOOK_INIT_SCRIPT, which is built from it).
 */

export type Look = "house" | "classic";

export const LOOKS: readonly Look[] = ["house", "classic"];

export const DEFAULT_LOOK: Look = "house";

export const LOOK_STORAGE_KEY = "soapbox:v1:look";

/** Fired on window when the look changes, so every control can follow. */
export const LOOK_EVENT = "soapbox:look";

export function isLook(value: unknown): value is Look {
  return value === "house" || value === "classic";
}

/** The look for this visit: a link's choice, else the stored pick, else the default. */
export function resolveLook(input: {
  stored: string | null;
  linkLook: string | null;
}): Look {
  if (isLook(input.linkLook)) return input.linkLook;
  if (isLook(input.stored)) return input.stored;
  return DEFAULT_LOOK;
}

/**
 * The pre-paint script. Same rules as `resolveLook`, written against the
 * free `localStorage`, `location` and `document` so a test can run it on fakes.
 */
export const LOOK_INIT_SCRIPT = `(function(){var l="${DEFAULT_LOOK}",ok=["house","classic"],q=null,st=null;try{q=new URLSearchParams(location.search).get("look");}catch(e){}try{st=localStorage.getItem("${LOOK_STORAGE_KEY}");}catch(e){}if(ok.indexOf(st)>-1)l=st;if(ok.indexOf(q)>-1)l=q;document.documentElement.dataset.sbLook=l;})();`;

/** The look for this visit, read the same way as the pre-paint script. */
export function readLook(): Look {
  if (typeof window === "undefined") return DEFAULT_LOOK;
  let linkLook: string | null = null;
  let stored: string | null = null;
  try {
    linkLook = new URLSearchParams(window.location.search).get("look");
  } catch {
    /* no URL to read */
  }
  try {
    stored = window.localStorage.getItem(LOOK_STORAGE_KEY);
  } catch {
    /* private mode: the default applies */
  }
  return resolveLook({ stored, linkLook });
}

/** The look currently on <html>, or the default before anything set it. */
export function currentLook(): Look {
  if (typeof document === "undefined") return DEFAULT_LOOK;
  const v = document.documentElement.dataset.sbLook;
  return isLook(v) ? v : DEFAULT_LOOK;
}

export function applyLook(look: Look) {
  if (typeof document === "undefined") return;
  document.documentElement.dataset.sbLook = look;
  window.dispatchEvent(new CustomEvent(LOOK_EVENT, { detail: look }));
}

/** A deliberate pick: apply it and remember it. */
export function pickLook(look: Look) {
  applyLook(look);
  try {
    window.localStorage.setItem(LOOK_STORAGE_KEY, look);
  } catch {
    /* private mode: the look still applies, it just won't be remembered */
  }
}

/**
 * Takes the look off <html> when /soapbox unmounts. A client-side move keeps
 * the same <html>, and the House rules are scoped under .sb-root anyway, but a
 * stale attribute would still confuse the next visit's first render.
 */
export function clearLook() {
  if (typeof document === "undefined") return;
  delete document.documentElement.dataset.sbLook;
}
