"use client";

/**
 * The drum: previous prompt, current prompt, next prompt.
 *
 * A spin builds one strip — the three rows you can see now, a run of other
 * cards from the same deck, then the three rows you will see — and slides it
 * up with an exponential ease-out and a little motion blur, the way a real
 * drum decelerates. When it lands, the strip is replaced by the three final
 * rows at rest, so the DOM never grows.
 *
 * The rows are the same height throughout; only the typography of the row in
 * the window changes. That is what keeps the landing still: nothing reflows at
 * the moment the drum stops. Under reduced motion there is no slide at all:
 * the new rows cross-fade in.
 *
 * The side rows are decoration for sighted readers (aria-hidden); the current
 * prompt is plain text, and the parent announces each new one.
 */

import { useLayoutEffect, useRef, useState } from "react";

export interface ReelRows {
  prev: string | null;
  current: string | null;
  next: string | null;
}

export interface ReelSpin {
  id: number;
  from: ReelRows;
  fillers: readonly string[];
}

interface PromptReelProps {
  rows: ReelRows;
  spin: ReelSpin | null;
  placeholder: string;
  skin: "stage" | "notebook" | "agenda";
  /** Called when a spin lands, so the parent can enable the controls again. */
  onSettled?: () => void;
}

const SPIN_MS = 1600;
const FADE_MS = 180;
const FRAMES = 32;
const MAX_BLUR_PX = 3;

/**
 * The drum's path, sampled rather than eased. A single easing curve over a
 * few keyframes compounds (each segment eases again), which sent the filler
 * cards past in a tenth of a second and spent the rest crawling the last row.
 * Sampling ease-out-quart at 32 points on a linear timeline gives one honest
 * deceleration, and the blur follows the drum's speed at each point: heavy
 * while the cards fly past, gone by the time the prompt lands.
 */
function spinFrames(distance: number): Keyframe[] {
  return Array.from({ length: FRAMES + 1 }, (_, i) => {
    const t = i / FRAMES;
    const position = 1 - (1 - t) ** 4;
    const speed = (1 - t) ** 3; // derivative of the curve, normalised to 1 at the start
    return {
      offset: t,
      transform: `translateY(${(-distance * position).toFixed(2)}px)`,
      filter: `blur(${(MAX_BLUR_PX * speed).toFixed(2)}px)`,
    };
  });
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

export function PromptReel({
  rows,
  spin,
  placeholder,
  skin,
  onSettled,
}: PromptReelProps) {
  const stripRef = useRef<HTMLDivElement>(null);
  const ghostRef = useRef<HTMLDivElement>(null);
  const [strip, setStrip] = useState<(string | null)[] | null>(null);
  // Reduced motion: the rows being replaced, laid over the new ones while they
  // fade out, so the landing is a true cross-fade rather than a cut and a fade-in.
  const [ghost, setGhost] = useState<(string | null)[] | null>(null);
  const lastSpin = useRef<number | null>(null);
  // Held in a ref: a parent re-render mid-spin must not restart the animation.
  const settled = useRef(onSettled);
  settled.current = onSettled;

  // Build the strip for a new spin before paint, so the first frame already
  // shows the old rows in place and nothing flickers.
  useLayoutEffect(() => {
    if (!spin || spin.id === lastSpin.current) return;
    lastSpin.current = spin.id;
    if (prefersReducedMotion()) {
      // Nothing travels: the old rows fade out as the new ones fade in.
      setStrip(null);
      setGhost([spin.from.prev, spin.from.current, spin.from.next]);
      settled.current?.();
      return;
    }
    setStrip([
      spin.from.prev,
      spin.from.current,
      spin.from.next,
      ...spin.fillers,
      rows.prev,
      rows.current,
      rows.next,
    ]);
  }, [spin, rows]);

  useLayoutEffect(() => {
    const el = stripRef.current;
    if (!strip || !el) return;
    const rowHeight = el.firstElementChild?.getBoundingClientRect().height ?? 0;
    const distance = (strip.length - 3) * rowHeight;
    const animation = el.animate(spinFrames(distance), {
      duration: SPIN_MS,
      easing: "linear",
      fill: "forwards",
    });
    let cancelled = false;
    animation.onfinish = () => {
      if (cancelled) return;
      setStrip(null);
      settled.current?.();
    };
    return () => {
      cancelled = true;
      animation.cancel();
    };
  }, [strip]);

  useLayoutEffect(() => {
    const live = stripRef.current;
    const old = ghostRef.current;
    if (!ghost || !live || !old) return;
    const timing = {
      duration: FADE_MS,
      easing: "ease-in-out",
      fill: "forwards",
    } as const;
    live.animate([{ opacity: 0 }, { opacity: 1 }], timing);
    const out = old.animate([{ opacity: 1 }, { opacity: 0 }], timing);
    out.onfinish = () => setGhost(null);
    return () => out.cancel();
  }, [ghost]);

  const visible = strip ?? [rows.prev, rows.current, rows.next];
  // In the resting strip the window is row 1. In a spin strip the old window
  // row (1) and the landing row (length - 2) both carry the window's type, so
  // the big text scrolls out and the new big text scrolls in.
  const isWindow = (i: number) =>
    strip ? i === 1 || i === strip.length - 2 : i === 1;

  return (
    <div
      className="sb-reel"
      data-skin={skin}
      data-spinning={strip ? "" : undefined}
    >
      <div className="sb-reel-window">
        <div className="sb-reel-strip" ref={stripRef}>
          {visible.map((text, i) => (
            <ReelRow
              // Rows are positional; a key per slot keeps React from reusing
              // a node that the animation is mid-way through moving.
              // biome-ignore lint/suspicious/noArrayIndexKey: positional rows
              key={i}
              text={text}
              windowRow={isWindow(i)}
              placeholder={placeholder}
              hidden={!(isWindow(i) && !strip)}
            />
          ))}
        </div>
        {ghost && (
          <div
            className="sb-reel-strip sb-reel-ghost"
            ref={ghostRef}
            aria-hidden="true"
          >
            {ghost.map((text, i) => (
              <ReelRow
                // biome-ignore lint/suspicious/noArrayIndexKey: positional rows
                key={i}
                text={text}
                windowRow={i === 1}
                placeholder={placeholder}
                hidden
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

interface ReelRowProps {
  text: string | null;
  windowRow: boolean;
  placeholder: string;
  hidden: boolean;
}

function ReelRow({ text, windowRow, placeholder, hidden }: ReelRowProps) {
  const empty = text === null;
  return (
    <div
      className="sb-reel-row"
      data-window={windowRow ? "" : undefined}
      data-empty={empty ? "" : undefined}
      data-short={text !== null && text.length <= 28 ? "" : undefined}
      aria-hidden={hidden ? true : undefined}
    >
      <span className="sb-reel-text">
        {empty ? (windowRow ? placeholder : "") : text}
      </span>
    </div>
  );
}
