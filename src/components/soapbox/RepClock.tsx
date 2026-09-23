/**
 * The clock and the timing lights.
 *
 * The lights are a band with words on it, never colour alone. The clock counts
 * down through the hard windows (research, think, a follow-up's answer) and up
 * through the talk, whose target is soft, showing overtime as its own figure
 * rather than a negative.
 */

import {
  type Light,
  type RepState,
  elapsedMs,
  finishFor,
  lightFor,
  spokeMs,
} from "@/lib/soapbox/timing";
import { useS } from "./strings-context";

function clock(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

export function lightNow(state: RepState, now: number): Light | null {
  if (state.phase !== "speak") return null;
  return lightFor(elapsedMs(state, now), state.plan.speakMs);
}

export function LightsBand({ state, now }: { state: RepState; now: number }) {
  const s = useS();
  const light = lightNow(state, now);
  let label = s.lights.ready;
  let key: string = state.phase;
  if (state.phase === "prep") label = s.lights.prep;
  else if (state.phase === "think") label = s.lights.think;
  else if (state.phase === "curveball") label = s.lights.followUp;
  else if (light) {
    label = s.lights[light];
    key = light;
  } else if (state.phase === "review") label = s.lights.done;
  return (
    <div className="sb-lights" data-light={key} aria-hidden="true">
      <span className="sb-lights-label">{label}</span>
    </div>
  );
}

export function RepClock({ state, now }: { state: RepState; now: number }) {
  const s = useS();
  const { phase, plan } = state;
  if (phase === "idle") {
    return (
      <p className="sb-clock" data-phase="idle">
        <span className="sb-clock-phase">{s.clock.ready}</span>
        <span className="sb-clock-time">{clock(plan.speakMs)}</span>
      </p>
    );
  }
  if (phase === "review") {
    const spoke = spokeMs(state) ?? 0;
    const finish = finishFor(spoke, plan.speakMs);
    return (
      <p className="sb-clock" data-phase="review">
        <span className="sb-clock-phase">{s.clock.spokeFor}</span>
        <span className="sb-clock-time">{clock(spoke)}</span>
        <span className="sb-clock-note" data-finish={finish}>
          {state.endedBy === "stopped"
            ? s.clock.stoppedEarly
            : s.clock.finish[finish]}
        </span>
      </p>
    );
  }

  const elapsed = elapsedMs(state, now);
  const paused = state.pausedAt !== null;
  const countdown = (label: string, windowMs: number) => (
    <p
      className="sb-clock"
      data-phase={phase}
      data-paused={paused ? "" : undefined}
    >
      <span className="sb-clock-phase">{paused ? s.clock.paused : label}</span>
      <span className="sb-clock-time">{clock(windowMs - elapsed)}</span>
    </p>
  );
  if (phase === "prep") return countdown(s.clock.research, plan.prepMs ?? 0);
  if (phase === "think") return countdown(s.clock.think, plan.thinkMs);
  if (phase === "curveball")
    return countdown(s.clock.followUp, plan.curveballMs);

  const over = elapsed - plan.speakMs;
  return (
    <p
      className="sb-clock"
      data-phase={phase}
      data-paused={paused ? "" : undefined}
    >
      <span className="sb-clock-phase">
        {paused ? s.clock.paused : s.clock.speak}
      </span>
      <span className="sb-clock-time">{clock(elapsed)}</span>
      <span className="sb-clock-note">
        {over > 0 ? s.clock.over(clock(over)) : s.clock.of(clock(plan.speakMs))}
      </span>
    </p>
  );
}
