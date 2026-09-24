"use client";

/**
 * The focus view: the whole page while a rep runs.
 *
 *   Prep / think   the prompt, large, with a notes pad (or the research pad,
 *                  or the pitch outline) and a small countdown ring.
 *   Speak          a big centred countdown ring, the prompt small above it and
 *                  the notes read-only beside it; nothing else to look at.
 *   Follow-up      the question takes the prompt's place and the ring counts
 *                  down the answer window.
 *
 * When the talk ends the page comes back with the review and the coach.
 *
 * The ring counts down the phase's window. Past the talk's target it fills
 * red and the figure becomes overtime ("+0:05 over"), never a negative.
 */

import type { Framework } from "@/lib/soapbox/frameworks";
import {
  type RepState,
  elapsedMs,
  lightFor,
  phaseTargetMs,
} from "@/lib/soapbox/timing";
import { type ReactNode, forwardRef } from "react";
import { local, useS } from "./strings-context";

function clock(ms: number): string {
  const total = Math.max(0, Math.round(ms / 1000));
  return `${Math.floor(total / 60)}:${String(total % 60).padStart(2, "0")}`;
}

function FocusRing({ state, now }: { state: RepState; now: number }) {
  const s = useS();
  const { phase } = state;
  const target = phaseTargetMs(state);
  const elapsed = elapsedMs(state, now);
  const over = phase === "speak" ? elapsed - target : 0;
  const fraction = target > 0 ? Math.min(1, elapsed / target) : 1;
  const tone =
    phase === "speak"
      ? lightFor(elapsed, target)
      : phase === "curveball"
        ? "followup"
        : "think";
  const paused = state.pausedAt !== null;
  const label = paused
    ? s.clock.paused
    : phase === "prep"
      ? s.clock.research
      : phase === "think"
        ? s.clock.think
        : phase === "curveball"
          ? s.clock.followUp
          : s.clock.speak;

  return (
    <div
      className="sb-ring"
      data-tone={over > 0 ? "over" : tone}
      data-paused={paused ? "" : undefined}
    >
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle className="sb-ring-track" cx="100" cy="100" r="90" />
        <circle
          className="sb-ring-fill"
          cx="100"
          cy="100"
          r="90"
          pathLength={100}
          strokeDasharray="100 100"
          strokeDashoffset={100 - fraction * 100}
        />
      </svg>
      <div className="sb-ring-face" role="timer">
        <span className="sb-ring-label">{label}</span>
        <span className="sb-ring-time">
          {over > 0 ? `+${clock(over)}` : clock(target - elapsed)}
        </span>
        {phase === "speak" && (
          <span className="sb-ring-note">
            {over > 0 ? s.clock.over(clock(over)) : s.clock.of(clock(target))}
          </span>
        )}
      </div>
    </div>
  );
}

/** The optional notes: a pad while preparing, a read-only card while speaking. */
export function FocusNotes({
  value,
  onChange,
  editable,
  placeholder,
}: {
  value: string;
  onChange: (v: string) => void;
  editable: boolean;
  placeholder?: string;
}) {
  const s = useS();
  if (!editable && !value.trim()) return null;
  return (
    <div className="sb-focus-notes-card">
      <label className="sb-field-label" htmlFor="sb-focus-notes">
        {s.focus.notes}
      </label>
      {editable ? (
        <>
          <textarea
            id="sb-focus-notes"
            className="sb-input sb-focus-textarea"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={placeholder}
            rows={6}
            spellCheck
          />
          <p className="sb-field-hint">{s.focus.notesHint}</p>
        </>
      ) : (
        <p id="sb-focus-notes" className="sb-focus-notes-text">
          {value}
        </p>
      )}
    </div>
  );
}

/** The pitch outline, read back while speaking. */
export function OutlineCard({
  framework,
  values,
}: {
  framework: Framework;
  values: readonly string[];
}) {
  const s = useS();
  if (!values.some((v) => v?.trim())) return null;
  return (
    <div className="sb-focus-notes-card">
      <p className="sb-field-label">{framework.name}</p>
      <ol className="sb-focus-outline">
        {framework.beats.map((beat, i) =>
          values[i]?.trim() ? (
            <li key={beat.key}>
              <span className="sb-focus-outline-beat">
                {local(beat.label, s.lang)}
              </span>
              {values[i]}
            </li>
          ) : null,
        )}
      </ol>
    </div>
  );
}

interface FocusProps {
  state: RepState;
  now: number;
  /** Listening for the first word: speaking will start the talk. */
  listening: boolean;
  /** The prompt, or the follow-up question while one is being answered. */
  prompt: string;
  /** The card's small print (category, difficulty). */
  meta: ReactNode;
  /** The framework's beats, as a guide while preparing. */
  framework: ReactNode;
  notes: ReactNode;
  followUp: ReactNode;
  live: ReactNode;
  typed: ReactNode;
  actions: ReactNode;
}

export const FocusView = forwardRef<HTMLElement, FocusProps>(function FocusView(
  {
    state,
    now,
    listening,
    prompt,
    meta,
    framework,
    notes,
    followUp,
    live,
    typed,
    actions,
  },
  ref,
) {
  const s = useS();
  const preparing = state.phase === "prep" || state.phase === "think";
  return (
    <section
      ref={ref}
      className="sb-focus"
      data-phase={state.phase}
      aria-label={s.focus.region}
      tabIndex={-1}
    >
      <header className="sb-focus-top">
        <span className="sb-focus-mark" aria-hidden="true">
          Soapbox
        </span>
      </header>

      <div className="sb-focus-stage">
        <div className="sb-focus-head">
          <h2 className="sb-focus-prompt">{prompt}</h2>
          {meta}
        </div>

        <div className="sb-focus-body" data-with-notes={notes ? "" : undefined}>
          <div className="sb-focus-main">
            {followUp}
            <FocusRing state={state} now={now} />
            {listening && state.phase === "think" && (
              <p className="sb-focus-listen">
                <span className="sb-focus-listen-dot" aria-hidden="true" />
                {s.focus.voiceStart}
              </p>
            )}
            {live}
            <div className="sb-focus-actions">{actions}</div>
            {typed}
          </div>
          {(notes || (preparing && framework)) && (
            <div className="sb-focus-notes">
              {preparing && framework}
              {notes}
            </div>
          )}
        </div>
      </div>
    </section>
  );
});
