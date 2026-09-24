/**
 * What the coach sends back (plan §11.2), and the one validator every
 * provider's reply goes through before anything is shown.
 *
 * The wire schema has no optional or nullable fields at all: every property is
 * required, and "doesn't apply" is a flag or an empty value. That is the
 * subset Claude, OpenAI strict mode and Gemini all accept the same way, so one
 * schema really does serve three providers. The validator then turns the wire
 * shape into the friendlier `CoachResult`.
 *
 * A reply that doesn't validate is never half-rendered.
 */

export interface CoachResult {
  headline: string;
  framework: { beat: string; present: boolean; quote: string | null }[];
  pointFirst: { ok: boolean; note: string };
  /** Pitches only. */
  ask: { ok: boolean; note: string } | null;
  termUse: { term: string; natural: boolean; note: string }[];
  strengths: string[];
  fixes: string[];
  tighterVersion: string;
  curveball: string;
}

const str = { type: "string" } as const;
const bool = { type: "boolean" } as const;

function object(properties: Record<string, unknown>) {
  return {
    type: "object",
    properties,
    required: Object.keys(properties),
    additionalProperties: false,
  } as const;
}

export const COACH_SCHEMA = object({
  headline: str,
  framework: {
    type: "array",
    items: object({ beat: str, present: bool, quote: str }),
  },
  pointFirst: object({ ok: bool, note: str }),
  ask: object({ applies: bool, ok: bool, note: str }),
  termUse: {
    type: "array",
    items: object({ term: str, natural: bool, note: str }),
  },
  strengths: { type: "array", items: str },
  fixes: { type: "array", items: str },
  tighterVersion: str,
  curveball: str,
});

const MAX_LIST = 2;
const MAX_TEXT = 1_200;

function text(v: unknown, max = MAX_TEXT): string | null {
  if (typeof v !== "string") return null;
  const t = v.trim();
  return t ? t.slice(0, max) : null;
}

function isObj(v: unknown): v is Record<string, unknown> {
  return !!v && typeof v === "object" && !Array.isArray(v);
}

/** The wire reply to a `CoachResult`, or null if it isn't the shape we asked for. */
export function validateCoach(raw: unknown): CoachResult | null {
  if (!isObj(raw)) return null;
  const headline = text(raw.headline, 400);
  const tighterVersion = text(raw.tighterVersion);
  const curveball = text(raw.curveball, 400);
  if (!headline || !tighterVersion || !curveball) return null;

  if (!Array.isArray(raw.framework)) return null;
  const framework: CoachResult["framework"] = [];
  for (const b of raw.framework) {
    if (!isObj(b) || typeof b.present !== "boolean") return null;
    const beat = text(b.beat, 80);
    if (!beat) return null;
    framework.push({ beat, present: b.present, quote: text(b.quote, 300) });
  }

  const pf = raw.pointFirst;
  if (!isObj(pf) || typeof pf.ok !== "boolean") return null;
  const pfNote = text(pf.note, 400);
  if (!pfNote) return null;

  const a = raw.ask;
  if (!isObj(a) || typeof a.applies !== "boolean") return null;
  let ask: CoachResult["ask"] = null;
  if (a.applies) {
    const note = text(a.note, 400);
    if (typeof a.ok !== "boolean" || !note) return null;
    ask = { ok: a.ok, note };
  }

  if (!Array.isArray(raw.termUse)) return null;
  const termUse: CoachResult["termUse"] = [];
  for (const t of raw.termUse) {
    if (!isObj(t) || typeof t.natural !== "boolean") return null;
    const term = text(t.term, 80);
    const note = text(t.note, 400);
    if (!term || !note) return null;
    termUse.push({ term, natural: t.natural, note });
  }

  const list = (v: unknown): string[] | null => {
    if (!Array.isArray(v)) return null;
    const out: string[] = [];
    for (const item of v) {
      const t = text(item, 400);
      if (t) out.push(t);
    }
    return out.slice(0, MAX_LIST);
  };
  const strengths = list(raw.strengths);
  const fixes = list(raw.fixes);
  if (!strengths || !fixes) return null;

  return {
    headline,
    framework,
    pointFirst: { ok: pf.ok, note: pfNote },
    ask,
    termUse,
    strengths,
    fixes,
    tighterVersion,
    curveball,
  };
}

/** Parse a reply's text, tolerating a Markdown code fence around the JSON. */
export function parseCoach(reply: string): CoachResult | null {
  const trimmed = reply
    .trim()
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "");
  try {
    return validateCoach(JSON.parse(trimmed));
  } catch {
    return null;
  }
}
