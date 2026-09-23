/**
 * The clock and the timing lights.
 *
 * The lights are a band with words on it, never colour alone: "keep going",
 * "you've said enough", "start landing it", "time". The clock counts down
 * while you think (the window is hard) and counts up while you speak (the
 * target is soft), showing overtime as its own figure rather than a negative.
 */

import { clock } from "@/lib/soapbox/session";
import {
  type Light,
  type RepState,
  elapsedMs,
  finishFor,
  lightFor,
  spokeMs,
} from "@/lib/soapbox/timing";

const LIGHT_WORDS: Readonly<Record<Light, string>> = {
  none: "Keep going",
  green: "Green: you've said enough",
  amber: "Amber: start landing it",
  red: "Red: time",
};

const FINISH_WORDS = {
  short: "a little short",
  "on-time": "on time",
  over: "over time",
} as const;

export function lightNow(state: RepState, now: number): Light | null {
  if (state.phase !== "speak") return null;
  return lightFor(elapsedMs(state, now), state.plan.speakMs);
}

export function LightsBand({ state, now }: { state: RepState; now: number }) {
  const light = lightNow(state, now);
  let label = "Ready";
  if (state.phase === "think") label = "Thinking time";
  else if (light) label = LIGHT_WORDS[light];
  else if (state.phase === "review") label = "Done";
  return (
    <div
      className="sb-lights"
      data-light={light ?? state.phase}
      aria-hidden="true"
    >
      <span className="sb-lights-label">{label}</span>
    </div>
  );
}

export function RepClock({ state, now }: { state: RepState; now: number }) {
  const { phase, plan } = state;
  if (phase === "idle") {
    return (
      <p className="sb-clock" data-phase="idle">
        <span className="sb-clock-phase">Ready</span>
        <span className="sb-clock-time">{clock(plan.speakMs)}</span>
      </p>
    );
  }
  if (phase === "review") {
    const spoke = spokeMs(state) ?? 0;
    const finish = finishFor(spoke, plan.speakMs);
    return (
      <p className="sb-clock" data-phase="review">
        <span className="sb-clock-phase">You spoke for</span>
        <span className="sb-clock-time">{clock(spoke)}</span>
        <span className="sb-clock-note" data-finish={finish}>
          {state.endedBy === "stopped" ? "stopped early" : FINISH_WORDS[finish]}
        </span>
      </p>
    );
  }

  const elapsed = elapsedMs(state, now);
  const paused = state.pausedAt !== null;
  if (phase === "think") {
    return (
      <p
        className="sb-clock"
        data-phase="think"
        data-paused={paused ? "" : undefined}
      >
        <span className="sb-clock-phase">{paused ? "Paused" : "Think"}</span>
        <span className="sb-clock-time">{clock(plan.thinkMs - elapsed)}</span>
      </p>
    );
  }

  const over = elapsed - plan.speakMs;
  return (
    <p
      className="sb-clock"
      data-phase={phase}
      data-paused={paused ? "" : undefined}
    >
      <span className="sb-clock-phase">{paused ? "Paused" : "Speak"}</span>
      <span className="sb-clock-time">{clock(elapsed)}</span>
      <span className="sb-clock-note">
        {over > 0 ? `+${clock(over)} over` : `of ${clock(plan.speakMs)}`}
      </span>
    </p>
  );
}
