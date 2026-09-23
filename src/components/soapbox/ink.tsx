/**
 * The brown-ink layer: every stroke on /soapbox that looks drawn by hand.
 *
 * Each mark is a small inline SVG whose stroke is `currentColor`, so it takes
 * the ink colour from CSS and follows the theme. The wobble is in the path
 * data, not a filter, so it costs nothing to render. Every one is decorative
 * and hidden from assistive tech; the meaning always lives in real text or
 * attributes beside it (aria-current, labels), never in the drawing.
 *
 * The icons at the bottom share one 1.75 stroke on a 24 grid, so the set reads
 * as one hand rather than a borrowed library.
 */

import type { SVGProps } from "react";

type Mark = SVGProps<SVGSVGElement>;

const inkProps = {
  "aria-hidden": true,
  focusable: false,
  fill: "none",
  stroke: "currentColor",
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

/** The squiggle under the active tab and the Stage's step numbers. */
export function InkSquiggle(props: Mark) {
  return (
    <svg
      viewBox="0 0 120 12"
      preserveAspectRatio="none"
      {...inkProps}
      {...props}
    >
      <path
        d="M2 8 C 14 3, 26 11, 40 6 S 64 2, 78 7 S 104 10, 118 4"
        strokeWidth={2.4}
        pathLength={1}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/**
 * A loose loop drawn round the current step. `pathLength` is normalised to 1 so
 * CSS can draw it in with a dash offset, whatever size the loop ends up.
 */
export function InkLoop(props: Mark) {
  return (
    <svg
      viewBox="0 0 200 80"
      preserveAspectRatio="none"
      {...inkProps}
      {...props}
    >
      <path
        d="M170 12 C 136 0, 52 2, 22 18 C 2 30, 6 60, 42 70 C 84 81, 162 78, 188 58 C 204 42, 194 16, 146 8"
        strokeWidth={2.2}
        pathLength={1}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

/** The curling arrow from the "pull the lever" note to the lever. */
export function InkArrow(props: Mark) {
  return (
    <svg viewBox="0 0 48 56" {...inkProps} {...props}>
      <path d="M6 4 C 30 6, 40 20, 34 46" strokeWidth={2} />
      <path d="M26 40 L34 50 L41 39" strokeWidth={2} />
    </svg>
  );
}

/** A hand-drawn tick, for finished steps. */
export function InkTick(props: Mark) {
  return (
    <svg viewBox="0 0 24 24" {...inkProps} {...props}>
      <path
        d="M4 13 C 6 14, 8 16, 10 19 C 13 12, 16 8, 21 4"
        strokeWidth={2.4}
      />
    </svg>
  );
}

// ── icons ──────────────────────────────────────────────────────────────────

const iconProps = {
  ...inkProps,
  viewBox: "0 0 24 24",
  width: 18,
  height: 18,
  strokeWidth: 1.75,
} as const;

export function IconBack(props: Mark) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M15 5 L8 12 L15 19" />
    </svg>
  );
}

export function IconSun(props: Mark) {
  return (
    <svg {...iconProps} {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
    </svg>
  );
}

export function IconMoon(props: Mark) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
    </svg>
  );
}

export function IconLink(props: Mark) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1" />
      <path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1" />
    </svg>
  );
}

export function IconCaret(props: Mark) {
  return (
    <svg {...iconProps} width={14} height={14} {...props}>
      <path d="M6 9 L12 15 L18 9" />
    </svg>
  );
}

export function IconPause(props: Mark) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M9 5v14M15 5v14" />
    </svg>
  );
}

export function IconPlay(props: Mark) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M8 5 L19 12 L8 19 Z" />
    </svg>
  );
}

export function IconKeys(props: Mark) {
  return (
    <svg {...iconProps} {...props}>
      <rect x="2.5" y="6" width="19" height="12" rx="2" />
      <path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M7 14h10" />
    </svg>
  );
}

export function IconVoice(props: Mark) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M4 9.5h3.5L12 5.5v13l-4.5-4H4z" />
      <path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a7.5 7.5 0 0 1 0 11" />
    </svg>
  );
}

export function IconClose(props: Mark) {
  return (
    <svg {...iconProps} {...props}>
      <path d="M6 6l12 12M18 6L6 18" />
    </svg>
  );
}
