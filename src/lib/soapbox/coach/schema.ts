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

export interface GrammarFix {
  /** The phrase as they said it. */
  before: string;
  after: string;
  why: string;
}

export interface SpeechShape {
  /** Whole-number shares of the talk, summing to 100. */
  open: number;
  body: number;
  close: number;
  note: string;
}

export interface CoachResult {
  headline: string;
  grammar: GrammarFix[];
  structure: SpeechShape;
  /** Advice on the fillers the page counted. */
  fillerTip: string;
  /** Advice on the hedges the page counted. */
  confidenceTip: string;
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
const int = { type: "integer" } as const;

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
  grammar: {
    type: "array",
    items: object({ before: str, after: str, why: str }),
  },
  structure: object({ open: int, body: int, close: int, note: str }),
  fillerTip: str,
  confidenceTip: str,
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
const MAX_GRAMMAR = 3;

/**
 * Three shares to whole percentages that add up to 100, however the model
 * rounded them. Null when there is nothing to divide.
 */
export function toShares(
  open: unknown,
  body: unknown,
  close: unknown,
): { open: number; body: number; close: number } | null {
  const raw = [open, body, close].map((v) =>
    typeof v === "number" && Number.isFinite(v) && v > 0 ? v : 0,
  );
  const total = raw[0] + raw[1] + raw[2];
  if (total <= 0) return null;
  const pct = raw.map((v) => Math.round((v / total) * 100));
  // Put any rounding remainder on the largest part.
  const drift = 100 - (pct[0] + pct[1] + pct[2]);
  const largest = pct.indexOf(Math.max(...pct));
  pct[largest] += drift;
  return { open: pct[0], body: pct[1], close: pct[2] };
}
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
  const fillerTip = text(raw.fillerTip, 400);
  const confidenceTip = text(raw.confidenceTip, 400);
  if (!headline || !tighterVersion || !curveball) return null;
  if (!fillerTip || !confidenceTip) return null;

  if (!Array.isArray(raw.grammar)) return null;
  const grammar: GrammarFix[] = [];
  for (const g of raw.grammar) {
    if (!isObj(g)) return null;
    const before = text(g.before, 300);
    const after = text(g.after, 300);
    const why = text(g.why, 400);
    if (!before || !after || !why) return null;
    // A "fix" that changes nothing is noise, not a correction.
    if (before.toLowerCase() !== after.toLowerCase())
      grammar.push({ before, after, why });
  }

  const st = raw.structure;
  if (!isObj(st)) return null;
  const shares = toShares(st.open, st.body, st.close);
  const stNote = text(st.note, 400);
  if (!shares || !stNote) return null;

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
    grammar: grammar.slice(0, MAX_GRAMMAR),
    structure: { ...shares, note: stNote },
    fillerTip,
    confidenceTip,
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
