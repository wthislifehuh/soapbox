/**
 * Deep Research notes and the cue card (plan §6.4).
 *
 * Notes are kept per prompt, on this device only, and read back through a
 * sanitiser like everything else in storage: the lengths are capped so a
 * pasted essay cannot turn the margin into a wall, and the cue card holds at
 * most five short keywords, because speaking from cues rather than a script is
 * the skill.
 */

export interface ResearchNotes {
  claim: string;
  supports: [string, string, string];
  counter: string;
  close: string;
  cues: string[];
}

export const NOTE_MAX = 280;
export const CUE_MAX = 5;
export const CUE_LEN = 28;

export const EMPTY_NOTES: ResearchNotes = {
  claim: "",
  supports: ["", "", ""],
  counter: "",
  close: "",
  cues: [],
};

const KEY = (id: string) => `soapbox:v1:notes:${id}`;

const text = (v: unknown): string =>
  typeof v === "string" ? v.slice(0, NOTE_MAX) : "";

export function sanitizeNotes(stored: unknown): ResearchNotes {
  if (typeof stored !== "object" || stored === null) return EMPTY_NOTES;
  const s = stored as Record<string, unknown>;
  const sup = Array.isArray(s.supports) ? s.supports : [];
  const cues = Array.isArray(s.cues) ? s.cues : [];
  return {
    claim: text(s.claim),
    supports: [text(sup[0]), text(sup[1]), text(sup[2])],
    counter: text(s.counter),
    close: text(s.close),
    cues: cues
      .filter((c): c is string => typeof c === "string")
      .map((c) => c.trim().slice(0, CUE_LEN))
      .filter((c) => c.length > 0)
      .slice(0, CUE_MAX),
  };
}

/** Add a cue if there is room and it is new; returns the same list otherwise. */
export function addCue(cues: readonly string[], raw: string): string[] {
  const cue = raw.trim().slice(0, CUE_LEN);
  if (
    !cue ||
    cues.length >= CUE_MAX ||
    cues.some((c) => c.toLowerCase() === cue.toLowerCase())
  )
    return [...cues];
  return [...cues, cue];
}

export function hasNotes(n: ResearchNotes): boolean {
  return (
    [n.claim, ...n.supports, n.counter, n.close].some(
      (v) => v.trim().length > 0,
    ) || n.cues.length > 0
  );
}

export function loadNotes(id: string): ResearchNotes {
  try {
    const raw = window.localStorage.getItem(KEY(id));
    return raw === null ? EMPTY_NOTES : sanitizeNotes(JSON.parse(raw));
  } catch {
    return EMPTY_NOTES;
  }
}

export function saveNotes(id: string, notes: ResearchNotes): void {
  try {
    if (hasNotes(notes))
      window.localStorage.setItem(KEY(id), JSON.stringify(notes));
    else window.localStorage.removeItem(KEY(id));
  } catch {
    // Storage is a convenience; the notes still work for this visit.
  }
}
