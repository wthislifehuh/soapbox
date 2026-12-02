"use client";

/**
 * The lever: the page's signature control, in three skins.
 *
 *   stage   — a plunger beside the drum (the Split Stage)
 *   ribbon  — a bookmark ribbon hanging from the notebook's top edge
 *   doodle  — a slot-machine arm doodled in the agenda's margin
 *
 * One mechanism behind all three. It is a real <button>, so a click, Enter or
 * Space spins, and it needs no pointer precision at all. Dragging it down is
 * the extra: past the threshold it spins on release, short of it it springs
 * back. The pull is one CSS custom property (`--sb-pull`, 0 to 1, registered
 * with @property so it can transition) that each skin reads to move its own art.
 *
 * `yank` is a counter from the parent. Whenever the reel spins by some other
 * route (the Spin button, the Space key), the lever plays its pull anyway, so
 * the machine always looks like the thing that did it.
 */

import { type PointerEvent, useEffect, useRef, useState } from "react";

export type LeverSkin = "stage" | "ribbon" | "doodle";

const DRAG_PX = 90;
const FIRE_AT = 0.6;

interface LeverProps {
  skin: LeverSkin;
  onPull: () => void;
  yank: number;
  label: string;
  disabled?: boolean;
}

export function Lever({
  skin,
  onPull,
  yank,
  label,
  disabled = false,
}: LeverProps) {
  const [pull, setPull] = useState<number | null>(null);
  const start = useRef<number | null>(null);
  const swallowClick = useRef(false);
  const [yanking, setYanking] = useState(false);
  const firstYank = useRef(yank);

  useEffect(() => {
    if (yank === firstYank.current) return;
    setYanking(true);
    const t = window.setTimeout(() => setYanking(false), 620);
    return () => window.clearTimeout(t);
  }, [yank]);

  const onPointerDown = (e: PointerEvent<HTMLButtonElement>) => {
    if (disabled || e.button !== 0) return;
    start.current = e.clientY;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: PointerEvent<HTMLButtonElement>) => {
    if (start.current === null) return;
    const p = Math.min(1, Math.max(0, (e.clientY - start.current) / DRAG_PX));
    if (p > 0.04) setPull(p);
  };

  const onPointerUp = () => {
    if (start.current === null) return;
    start.current = null;
    const p = pull ?? 0;
    setPull(null);
    // A real drag decides for itself; a tap falls through to the click.
    if (p > 0.04) {
      swallowClick.current = true;
      if (p >= FIRE_AT) onPull();
    }
  };

  const onClick = () => {
    if (swallowClick.current) {
      swallowClick.current = false;
      return;
    }
    onPull();
  };

  return (
    <button
      type="button"
      className="sb-lever"
      data-skin={skin}
      data-dragging={pull !== null ? "" : undefined}
      data-yank={yanking ? "" : undefined}
      style={
        pull !== null
          ? ({ "--sb-pull": pull } as React.CSSProperties)
          : undefined
      }
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => {
        start.current = null;
        setPull(null);
      }}
      onClick={onClick}
      disabled={disabled}
      aria-label={label}
    >
      {skin === "stage" && <PlungerArt />}
      {skin === "stage" && <HouseLeverArt />}
      {skin === "ribbon" && <RibbonArt />}
      {skin === "doodle" && <DoodleArt />}
    </button>
  );
}

/**
 * The House look's lever (2026-12-03): an illustrated brass slot plate and a
 * knobbed handle, two registered layers on one canvas. The handle slides down
 * the slot by `--sb-pull`, the same property the SVG plunger reads, so drags,
 * yanks and reduced motion behave identically. Shown only by
 * soapbox.house.css; the SVG plunger is hidden there instead.
 */
function HouseLeverArt() {
  return (
    <span className="sb-house-only sb-lever-house" aria-hidden="true">
      <img
        className="sb-lever-house-base"
        src="/soapbox/house/lever-base.webp"
        alt=""
        width={240}
        height={520}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
      <img
        className="sb-lever-house-handle"
        src="/soapbox/house/lever-handle.webp"
        alt=""
        width={240}
        height={520}
        loading="lazy"
        decoding="async"
        draggable={false}
      />
    </span>
  );
}

function PlungerArt() {
  return (
    <svg
      className="sb-lever-art"
      viewBox="0 0 64 200"
      aria-hidden="true"
      focusable="false"
    >
      {/* The slot the plunger rides in, drawn as an outline that never quite closes true. */}
      <path
        className="sb-lever-slot"
        d="M25.5 44 C 24.6 90, 26.4 132, 25.2 170 C 27.8 175.5, 36.6 175.8, 38.9 170.4 C 39.8 131, 37.6 90, 38.6 43.6 C 36.2 39.4, 27.9 39.2, 25.5 44 Z"
      />
      {/* The stem shortens from the bottom as the knob comes down to meet it. */}
      <path
        className="sb-lever-stem"
        d="M32 30 C 30.6 72, 33.4 118, 31.6 170"
      />
      <path
        className="sb-lever-stem sb-lever-stem-echo"
        d="M33.2 34 C 32.4 80, 34 124, 32.8 168"
      />
      <g className="sb-lever-knob">
        <path
          className="sb-lever-ball"
          d="M32.6 8.6 C 45.4 8, 54.2 17.8, 53.4 30.8 C 52.6 43.4, 43 51.8, 30.8 51.2 C 18.6 50.6, 10.2 41.6, 10.8 29 C 11.4 16.8, 20.2 9.2, 32.6 8.6 Z"
        />
        <path
          className="sb-lever-ball-echo"
          d="M30 11.4 C 42 9.6, 51.8 18, 51.6 31 C 51.4 42.2, 42.6 50.6, 31.4 49.4"
        />
        <path
          className="sb-lever-shine"
          d="M20 25 C 22 18.4, 27.6 14.6, 33 14"
        />
      </g>
      <path
        className="sb-lever-base"
        d="M16.5 176.4 C 23 169.6, 41.6 169.2, 47.6 176 C 45.8 186.8, 19.4 187.4, 16.5 176.4 Z"
      />
    </svg>
  );
}

function RibbonArt() {
  return (
    <svg
      className="sb-lever-art"
      viewBox="0 0 40 220"
      aria-hidden="true"
      focusable="false"
    >
      <g className="sb-lever-knob">
        <path
          className="sb-lever-ribbon"
          d="M8 -60 L32 -60 L32 150 L20 138 L8 150 Z"
        />
        <path
          className="sb-lever-ribbon-fold"
          d="M8 -60 L8 150 M32 -60 L32 150"
        />
      </g>
    </svg>
  );
}

function DoodleArt() {
  return (
    <svg
      className="sb-lever-art"
      viewBox="0 0 110 170"
      aria-hidden="true"
      focusable="false"
    >
      <path
        className="sb-lever-box"
        d="M8 108 C 30 104, 58 106, 74 108 L 76 162 C 52 164, 28 163, 7 161 Z"
      />
      <path
        className="sb-lever-box-line"
        d="M16 124 C 36 122, 54 123, 66 124 M16 140 C 34 139, 52 140, 66 141"
      />
      <g className="sb-lever-arm">
        <path
          className="sb-lever-stem"
          d="M74 132 C 88 130, 92 118, 92 100 L 92 40"
        />
        <circle className="sb-lever-ball" cx="92" cy="28" r="15" />
        <path className="sb-lever-shine" d="M84 24 C 86 19, 90 17, 94 16" />
      </g>
    </svg>
  );
}
