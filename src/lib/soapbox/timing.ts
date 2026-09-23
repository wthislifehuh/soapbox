/**
 * The rep clock: [prep →] think → speak → curveball(s) → review, as a pure reducer.
 *
 * `prep` is Deep Research's reading window (plan §6.4): a long, hard-limited
 * phase before thinking time. Every other mode leaves `prepMs` at zero and
 * never sees it.
 *
 * Plan: §5 (the session loop), §7.4 (Hot Seat)
 *
 * The clock stores timestamps, never a countdown. Every action carries `now`,
 * and elapsed time is always derived from it. That is what makes a rep survive
 * a backgrounded tab: browsers throttle timers in hidden tabs, and a countdown
 * decremented by `setInterval` drifts, while "now minus when it started"
 * cannot. For the same reason, `tick` advances through every boundary it has
 * missed and dates each new phase from the boundary, not from the late tick.
 *
 * Speaking time is soft by default. A speaker in overtime is shown the red
 * light, not cut off, which is how a timed club speech works. `speakCapMs`
 * sets a hard stop for modes that want one. Think and curveball windows are
 * hard: when they run out, the rep moves on.
 */

import { randInt, rng } from "@/lib/typewright/rng";

export type Phase =
  | "idle"
  | "prep"
  | "think"
  | "speak"
  | "curveball"
  | "review";

export interface RepPlan {
  /** Research time before thinking time. Absent or 0 skips the phase. */
  prepMs?: number;
  thinkMs: number;
  /** The target length of the talk. */
  speakMs: number;
  /** Hard stop for the talk, or null to let the speaker run over. */
  speakCapMs: number | null;
  curveballs: number;
  curveballMs: number;
}

export interface PhaseRecord {
  phase: Exclude<Phase, "idle" | "review">;
  /** Which curveball, for curveball records. */
  index: number;
  elapsedMs: number;
  /** True when the speaker ended it early. */
  skipped: boolean;
}

export interface RepState {
  plan: RepPlan;
  phase: Phase;
  /** Wall-clock start of the current phase, shifted forward by any pause. */
  phaseStartedAt: number | null;
  pausedAt: number | null;
  curveballIndex: number;
  log: readonly PhaseRecord[];
  endedBy: "complete" | "stopped" | null;
}

export type RepAction =
  | { type: "start"; now: number }
  | { type: "tick"; now: number }
  | { type: "next"; now: number }
  | { type: "pause"; now: number }
  | { type: "resume"; now: number }
  | { type: "stop"; now: number }
  | { type: "reset"; plan?: RepPlan };

export function initialRep(plan: RepPlan): RepState {
  return {
    plan,
    phase: "idle",
    phaseStartedAt: null,
    pausedAt: null,
    curveballIndex: 0,
    log: [],
    endedBy: null,
  };
}

/** The window for the current phase: the hard limit for think and curveball, the target for speak. */
export function phaseTargetMs(state: RepState): number {
  switch (state.phase) {
    case "prep":
      return state.plan.prepMs ?? 0;
    case "think":
      return state.plan.thinkMs;
    case "speak":
      return state.plan.speakMs;
    case "curveball":
      return state.plan.curveballMs;
    default:
      return 0;
  }
}

/** When the current phase ends by itself, measured in elapsed ms; null if it never does. */
function phaseLimitMs(state: RepState): number | null {
  switch (state.phase) {
    case "prep":
      return state.plan.prepMs ?? 0;
    case "think":
      return state.plan.thinkMs;
    case "speak":
      return state.plan.speakCapMs;
    case "curveball":
      return state.plan.curveballMs;
    default:
      return null;
  }
}

export function elapsedMs(state: RepState, now: number): number {
  if (state.phaseStartedAt === null) return 0;
  const end = state.pausedAt ?? now;
  return Math.max(0, end - state.phaseStartedAt);
}

/** Negative during speak means overtime. */
export function remainingMs(state: RepState, now: number): number {
  return phaseTargetMs(state) - elapsedMs(state, now);
}

function enter(
  state: RepState,
  phase: Phase,
  at: number,
  curveballIndex = state.curveballIndex,
): RepState {
  const timed = phase !== "review" && phase !== "idle";
  return {
    ...state,
    phase,
    phaseStartedAt: timed ? at : null,
    pausedAt: null,
    curveballIndex,
    endedBy: phase === "review" ? "complete" : state.endedBy,
  };
}

/** Close the current phase into the log and move to whatever follows it, starting at `at`. */
function advance(state: RepState, at: number, skipped: boolean): RepState {
  if (
    state.phase === "idle" ||
    state.phase === "review" ||
    state.phaseStartedAt === null
  )
    return state;
  const record: PhaseRecord = {
    phase: state.phase,
    index: state.phase === "curveball" ? state.curveballIndex : 0,
    elapsedMs: Math.max(0, at - state.phaseStartedAt),
    skipped,
  };
  const logged: RepState = { ...state, log: [...state.log, record] };
  switch (state.phase) {
    case "prep":
      return enter(logged, state.plan.thinkMs > 0 ? "think" : "speak", at);
    case "think":
      return enter(logged, "speak", at);
    case "speak":
      return state.plan.curveballs > 0
        ? enter(logged, "curveball", at, 0)
        : enter(logged, "review", at);
    case "curveball": {
      const next = state.curveballIndex + 1;
      return next < state.plan.curveballs
        ? enter(logged, "curveball", at, next)
        : enter(logged, "review", at);
    }
  }
}

/** Run every automatic boundary up to `now`, each phase dated from its true start. */
function catchUp(state: RepState, now: number): RepState {
  let current = state;
  // Bounded: each pass either returns or moves one phase forward, and a rep
  // has at most 3 + curveballs timed phases.
  for (let guard = 0; guard < 4 + state.plan.curveballs; guard++) {
    if (current.pausedAt !== null || current.phaseStartedAt === null)
      return current;
    const limit = phaseLimitMs(current);
    if (limit === null) return current;
    const boundary = current.phaseStartedAt + limit;
    if (now < boundary) return current;
    current = advance(current, boundary, false);
  }
  return current;
}

export function repReducer(state: RepState, action: RepAction): RepState {
  switch (action.type) {
    case "start": {
      if (state.phase !== "idle") return state;
      const first =
        (state.plan.prepMs ?? 0) > 0
          ? "prep"
          : state.plan.thinkMs > 0
            ? "think"
            : "speak";
      return catchUp(
        enter({ ...state, log: [], endedBy: null }, first, action.now, 0),
        action.now,
      );
    }
    case "tick":
      return catchUp(state, action.now);
    case "next": {
      const settled = catchUp(state, action.now);
      if (settled.pausedAt !== null) return settled;
      return advance(settled, action.now, true);
    }
    case "pause": {
      const settled = catchUp(state, action.now);
      if (settled.pausedAt !== null || settled.phaseStartedAt === null)
        return settled;
      return { ...settled, pausedAt: action.now };
    }
    case "resume": {
      if (state.pausedAt === null || state.phaseStartedAt === null)
        return state;
      const pausedFor = Math.max(0, action.now - state.pausedAt);
      return {
        ...state,
        phaseStartedAt: state.phaseStartedAt + pausedFor,
        pausedAt: null,
      };
    }
    case "stop": {
      if (state.phase === "idle" || state.phase === "review") return state;
      const settled = catchUp(state, action.now);
      if (settled.phase === "review") return settled;
      const at = settled.pausedAt ?? action.now;
      const closed = advanceToReview(settled, at);
      return { ...closed, endedBy: "stopped" };
    }
    case "reset":
      return initialRep(action.plan ?? state.plan);
  }
}

/** Close the current phase as skipped and go straight to review. */
function advanceToReview(state: RepState, at: number): RepState {
  if (
    state.phaseStartedAt === null ||
    state.phase === "idle" ||
    state.phase === "review"
  )
    return state;
  const record: PhaseRecord = {
    phase: state.phase,
    index: state.phase === "curveball" ? state.curveballIndex : 0,
    elapsedMs: Math.max(0, at - state.phaseStartedAt),
    skipped: true,
  };
  return enter({ ...state, log: [...state.log, record] }, "review", at);
}

// ── Timing lights ──────────────────────────────────────────────────────────

export type Light = "none" | "green" | "amber" | "red";

/**
 * Club-speech convention scaled to any target: green once you have said
 * enough to count, amber as the cue to wrap up, red at time.
 */
export const LIGHT_AT = { green: 0.5, amber: 0.8, red: 1 } as const;

export function lightFor(elapsed: number, targetMs: number): Light {
  if (targetMs <= 0) return "none";
  const progress = elapsed / targetMs;
  if (progress >= LIGHT_AT.red) return "red";
  if (progress >= LIGHT_AT.amber) return "amber";
  if (progress >= LIGHT_AT.green) return "green";
  return "none";
}

export type Finish = "short" | "on-time" | "over";

/** Short under 75% of the target, over past 110%, on time in between. */
export const FINISH_BAND = { short: 0.75, over: 1.1 } as const;

export function finishFor(spokeMs: number, targetMs: number): Finish {
  if (targetMs <= 0) return "on-time";
  const ratio = spokeMs / targetMs;
  if (ratio < FINISH_BAND.short) return "short";
  if (ratio > FINISH_BAND.over) return "over";
  return "on-time";
}

/** How long the talk itself ran, from the log. Null until the speak phase closes. */
export function spokeMs(state: RepState): number | null {
  const record = state.log.find((r) => r.phase === "speak");
  return record ? record.elapsedMs : null;
}

// ── Hot Seat interruptions ─────────────────────────────────────────────────

/** Interruptions land between one third and three quarters of the talk. */
export const INTERRUPT_WINDOW = { from: 1 / 3, to: 3 / 4 } as const;
/** Time to answer one interruption before the next can arrive. */
export const INTERRUPT_MIN_GAP_MS = 8_000;

/**
 * When, `ms` into the talk, each interruption arrives. Seeded, sorted, inside
 * the window, and at least `INTERRUPT_MIN_GAP_MS` apart. Asking for more than
 * fit in the window returns as many as fit rather than crowding them.
 */
export function scheduleInterruptions(
  seed: number,
  speakMs: number,
  count: number,
): number[] {
  const from = Math.round(speakMs * INTERRUPT_WINDOW.from);
  const to = Math.round(speakMs * INTERRUPT_WINDOW.to);
  const span = to - from;
  if (count <= 0 || span < 0) return [];
  const fits = Math.min(count, Math.floor(span / INTERRUPT_MIN_GAP_MS) + 1);
  // Place `fits` points with the minimum gap, then spread the slack randomly
  // between them: sorted, spaced, and never outside the window by construction.
  const slack = span - (fits - 1) * INTERRUPT_MIN_GAP_MS;
  const rand = rng(seed);
  const offsets = Array.from({ length: fits }, () =>
    randInt(rand, slack + 1),
  ).sort((a, b) => a - b);
  return offsets.map((offset, i) => from + offset + i * INTERRUPT_MIN_GAP_MS);
}

/** How long an interruption stays on screen once it lands. */
export const INTERRUPT_HOLD_MS = 8_000;

/**
 * Which interruption is on screen `elapsed` ms into the talk: the latest one
 * that has landed and is still inside its hold window, or null. A new
 * interruption replaces the previous one early rather than stacking on it.
 */
export function activeInterruption(
  times: readonly number[],
  elapsed: number,
  holdMs = INTERRUPT_HOLD_MS,
): number | null {
  for (let i = times.length - 1; i >= 0; i--) {
    if (elapsed >= times[i]) return elapsed < times[i] + holdMs ? i : null;
  }
  return null;
}
