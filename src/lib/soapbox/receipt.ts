/**
 * The share card: a rep, printed as an index card (plan §9.6).
 *
 * The approach is typewright's receipt (lines first, then a canvas render),
 * but the object is Soapbox's own: warm paper, the hand-lettered wordmark,
 * the prompt in the serif, and the numbers in mono. It links to the same
 * prompt, so whoever receives it can take the same card.
 *
 * Kept separate from typewright's renderer on purpose, as that file explains:
 * two routes, two designed objects.
 */

import type { Strings } from "./strings";
import type { Finish } from "./timing";

export type Line =
  | { kind: "title"; text: string }
  | { kind: "kicker"; text: string }
  | { kind: "prompt"; text: string }
  | { kind: "row"; left: string; right: string }
  | { kind: "note"; text: string }
  | { kind: "link"; text: string }
  | { kind: "rule" }
  | { kind: "gap" };

export interface ReceiptInput {
  prompt: string;
  /** The formatted day, when this was the Daily Soapbox. */
  day: string | null;
  /** The formatted date and time of the rep. */
  stamp: string;
  spokeMs: number;
  targetMs: number;
  finish: Finish;
  firstSoundMs: number | null;
  wpm: number | null;
  fillers: number | null;
  /** Days in a row, for a Daily Soapbox. */
  streak: number | null;
  url: string;
}

function clock(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export function buildReceipt(input: ReceiptInput, s: Strings): Line[] {
  const r = s.receipt;
  const lines: Line[] = [
    { kind: "title", text: "Soapbox" },
    {
      kind: "kicker",
      text: input.day ? r.dailyKicker(input.day) : r.kicker(input.stamp),
    },
    { kind: "rule" },
    { kind: "prompt", text: input.prompt },
    { kind: "rule" },
    {
      kind: "row",
      left: r.spoke,
      right: r.of(clock(input.spokeMs), clock(input.targetMs)),
    },
    { kind: "row", left: r.finish, right: s.progress.finish[input.finish] },
  ];
  if (input.firstSoundMs !== null)
    lines.push({
      kind: "row",
      left: r.firstWord,
      right: `${(input.firstSoundMs / 1000).toFixed(1)}s`,
    });
  if (input.wpm !== null)
    lines.push({ kind: "row", left: r.pace, right: s.review.wpm(input.wpm) });
  if (input.fillers !== null)
    lines.push({ kind: "row", left: r.fillers, right: String(input.fillers) });
  if (input.streak !== null && input.streak > 0)
    lines.push({
      kind: "row",
      left: r.streak,
      right: s.daily.days(input.streak),
    });
  lines.push({ kind: "rule" });
  lines.push({ kind: "note", text: r.yourTurn });
  lines.push({ kind: "link", text: input.url });
  lines.push({ kind: "gap" });
  lines.push({ kind: "kicker", text: r.tagline });
  return lines;
}

// ─── Canvas render ─────────────────────────────────────────────────────────

const W = 480;
const PAD = 36;
const PAPER = "#efe3cf";
const INK = "#17110b";
const BROWN = "#5b3a24";
const FADED = "#6f5a47";
const RULE = "rgba(91, 58, 36, 0.42)";

export interface ReceiptFonts {
  hand: string;
  serif: string;
  sans: string;
  mono: string;
}

const FALLBACK_FONTS: ReceiptFonts = {
  hand: "cursive",
  serif: "Georgia, serif",
  sans: "system-ui, sans-serif",
  mono: "ui-monospace, Consolas, monospace",
};

/** The page's own faces, read from the route's CSS variables. */
export function pageFonts(el: Element | null): ReceiptFonts {
  if (!el || typeof getComputedStyle === "undefined") return FALLBACK_FONTS;
  const style = getComputedStyle(el);
  const read = (name: string, fallback: string) =>
    style.getPropertyValue(name).trim() || fallback;
  return {
    hand: read("--sb-hand", FALLBACK_FONTS.hand),
    serif: read("--sb-serif", FALLBACK_FONTS.serif),
    sans: read("--sb-sans", FALLBACK_FONTS.sans),
    mono: read("--sb-mono", FALLBACK_FONTS.mono),
  };
}

function fontFor(line: Line, f: ReceiptFonts): string {
  switch (line.kind) {
    case "title":
      return `46px ${f.hand}`;
    case "kicker":
      return `600 11px ${f.mono}`;
    case "prompt":
      return `italic 500 25px ${f.serif}`;
    case "row":
      return `13px ${f.mono}`;
    case "note":
      return `14px ${f.sans}`;
    case "link":
      return `12px ${f.mono}`;
    default:
      return `13px ${f.mono}`;
  }
}

function stepFor(line: Line): number {
  switch (line.kind) {
    case "title":
      return 58;
    case "kicker":
      return 18;
    case "prompt":
      return 31;
    case "row":
      return 24;
    case "note":
      return 22;
    case "link":
      return 17;
    case "rule":
      return 26;
    default:
      return 10;
  }
}

function wrap(
  ctx: CanvasRenderingContext2D,
  text: string,
  max: number,
  byChar: boolean,
): string[] {
  const out: string[] = [];
  let cur = "";
  const parts = byChar ? [...text] : text.split(/\s+/);
  for (const part of parts) {
    const test = byChar ? cur + part : cur ? `${cur} ${part}` : part;
    if (ctx.measureText(test).width > max && cur) {
      out.push(cur);
      cur = part;
    } else {
      cur = test;
    }
  }
  if (cur) out.push(cur);
  return out;
}

export async function renderReceiptPng(
  lines: readonly Line[],
  fonts: ReceiptFonts,
  dir: "ltr" | "rtl" = "ltr",
): Promise<Blob | null> {
  if (typeof document === "undefined") return null;
  try {
    await (document as Document & { fonts?: FontFaceSet }).fonts?.ready;
  } catch {
    // Measure in the fallback; it is still self-consistent.
  }
  const probe = document.createElement("canvas").getContext("2d");
  if (!probe) return null;

  const inner = W - PAD * 2;
  const laid = lines.map((line) => {
    probe.font = fontFor(line, fonts);
    const rows =
      line.kind === "prompt" || line.kind === "note"
        ? wrap(probe, line.text, inner, false)
        : line.kind === "link"
          ? wrap(probe, line.text, inner, true)
          : [];
    return { line, rows };
  });
  const height =
    PAD * 2 +
    laid.reduce(
      (h, { line, rows }) => h + stepFor(line) * Math.max(1, rows.length || 1),
      0,
    );

  const dpr = 2;
  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;
  ctx.scale(dpr, dpr);

  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, W, height);
  // A drawn border, slightly inset, like a card with a pen line round it.
  ctx.strokeStyle = BROWN;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(12, 12, W - 24, height - 24);
  ctx.lineWidth = 0.75;
  ctx.strokeRect(17, 17, W - 34, height - 34);

  ctx.textBaseline = "top";
  ctx.direction = dir;
  // In a right-to-left card the row label sits on the right, the value on the left.
  const labelX = dir === "rtl" ? W - PAD : PAD;
  const valueX = dir === "rtl" ? PAD : W - PAD;
  const labelAlign: CanvasTextAlign = dir === "rtl" ? "right" : "left";
  const valueAlign: CanvasTextAlign = dir === "rtl" ? "left" : "right";
  let y = PAD;
  for (const { line, rows } of laid) {
    const step = stepFor(line);
    ctx.font = fontFor(line, fonts);
    switch (line.kind) {
      case "title":
        ctx.fillStyle = BROWN;
        ctx.textAlign = "center";
        ctx.fillText(line.text, W / 2, y);
        break;
      case "kicker":
        ctx.fillStyle = FADED;
        ctx.textAlign = "center";
        ctx.fillText(line.text.toUpperCase(), W / 2, y);
        break;
      case "prompt":
        ctx.fillStyle = INK;
        ctx.textAlign = "center";
        rows.forEach((row, i) => ctx.fillText(row, W / 2, y + i * step));
        break;
      case "note":
        ctx.fillStyle = INK;
        ctx.textAlign = "center";
        rows.forEach((row, i) => ctx.fillText(row, W / 2, y + i * step));
        break;
      case "link":
        // A URL reads left to right in every language.
        ctx.direction = "ltr";
        ctx.fillStyle = BROWN;
        ctx.textAlign = "center";
        rows.forEach((row, i) => ctx.fillText(row, W / 2, y + i * step));
        ctx.direction = dir;
        break;
      case "row":
        ctx.fillStyle = FADED;
        ctx.textAlign = labelAlign;
        ctx.fillText(line.left.toUpperCase(), labelX, y);
        ctx.fillStyle = INK;
        ctx.textAlign = valueAlign;
        ctx.fillText(line.right, valueX, y);
        break;
      case "rule":
        ctx.strokeStyle = RULE;
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 4]);
        ctx.beginPath();
        ctx.moveTo(PAD, y + step / 2 - 4);
        ctx.lineTo(W - PAD, y + step / 2 - 4);
        ctx.stroke();
        ctx.setLineDash([]);
        break;
      default:
        break;
    }
    y += step * Math.max(1, rows.length || 1);
  }

  return new Promise((resolve) =>
    canvas.toBlob((b) => resolve(b), "image/png"),
  );
}
