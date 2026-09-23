"use client";

/**
 * Workouts: the list you pick from, and the strip that shows where you are in
 * one (plan §7.6, §9.1). The list is an inline section below the sheet, not a
 * modal; the strip sits above the sheet while a workout runs.
 */

import { WORKOUTS, type Workout } from "@/lib/soapbox/workouts";
import { IconClose, InkTick } from "./ink";
import { local, useS } from "./strings-context";

interface ListProps {
  onStart: (workout: Workout) => void;
  onClose: () => void;
}

export function WorkoutList({ onStart, onClose }: ListProps) {
  const s = useS();
  const L = s.lang;
  return (
    <section className="sb-workouts" aria-labelledby="sb-workouts-title">
      <div className="sb-workouts-head">
        <h2 id="sb-workouts-title" className="sb-workouts-title">
          {s.workouts.heading}
        </h2>
        <p className="sb-field-hint">{s.workouts.intro}</p>
        <button
          type="button"
          className="sb-btn sb-btn-quiet sb-btn-small sb-workouts-close"
          onClick={onClose}
        >
          <IconClose />
          {s.workouts.close}
        </button>
      </div>
      <ul className="sb-workout-list">
        {WORKOUTS.map((w) => (
          <li key={w.id} className="sb-workout">
            <h3 className="sb-workout-title">{local(w.title, L)}</h3>
            <p className="sb-workout-blurb">{local(w.blurb, L)}</p>
            <ol className="sb-workout-steps">
              {w.steps.map((step, i) => (
                // Steps are fixed per workout; the index is their order.
                // biome-ignore lint/suspicious/noArrayIndexKey: fixed ordered steps
                <li key={i}>{local(step.label, L)}</li>
              ))}
            </ol>
            <button
              type="button"
              className="sb-btn sb-btn-small"
              onClick={() => onStart(w)}
            >
              {s.workouts.start}
            </button>
          </li>
        ))}
      </ul>
    </section>
  );
}

interface StripProps {
  workout: Workout;
  step: number;
  /** True once the last rep has been reviewed. */
  finished: boolean;
  onQuit: () => void;
}

export function WorkoutStrip({ workout, step, finished, onQuit }: StripProps) {
  const s = useS();
  const L = s.lang;
  const title = local(workout.title, L);
  return (
    <div className="sb-workout-strip">
      <p className="sb-workout-strip-title">
        {finished
          ? s.workouts.done(title)
          : s.workouts.progress(title, step + 1, workout.steps.length)}
      </p>
      <ol className="sb-workout-strip-steps">
        {workout.steps.map((st, i) => (
          <li
            // biome-ignore lint/suspicious/noArrayIndexKey: fixed ordered steps
            key={i}
            aria-current={i === step && !finished ? "step" : undefined}
            data-done={i < step || finished ? "" : undefined}
          >
            {(i < step || finished) && <InkTick className="sb-workout-tick" />}
            {local(st.label, L)}
          </li>
        ))}
      </ol>
      <button
        type="button"
        className="sb-btn sb-btn-quiet sb-btn-small"
        onClick={onQuit}
      >
        {s.workouts.quit}
      </button>
    </div>
  );
}
