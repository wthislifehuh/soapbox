"use client";

/**
 * The framework's beats, with the one you should be on circled in ink.
 *
 * While you think, the first beat is circled: that is where to start. While
 * you speak, the circle moves on by each beat's share of the time. It is a
 * nudge, not a rule, and the list stays readable either way. The Stage lays
 * it out as a row, the Notebook down its margin, the Agenda as item two.
 */

import type { Framework } from "@/lib/soapbox/frameworks";
import { InkLoop } from "./ink";
import { local, useS } from "./strings-context";

interface FrameworkStepsProps {
  framework: Framework;
  /** null when no rep is running: nothing circled, every cue visible. */
  active: number | null;
  orientation: "row" | "column";
}

export function FrameworkSteps({
  framework,
  active,
  orientation,
}: FrameworkStepsProps) {
  const s = useS();
  return (
    <section
      className="sb-fw"
      data-orientation={orientation}
      aria-label={`Structure: ${framework.name}`}
    >
      <p className="sb-fw-name">
        <span className="sb-fw-acronym">{framework.name}</span>
        <span className="sb-fw-title">{local(framework.title, s.lang)}</span>
      </p>
      <ol className="sb-fw-beats">
        {framework.beats.map((beat, i) => (
          <li
            key={beat.key}
            className="sb-fw-beat"
            aria-current={active === i ? "step" : undefined}
          >
            <span className="sb-fw-label">
              {local(beat.label, s.lang)}
              {active === i && <InkLoop className="sb-fw-loop" />}
            </span>
            <span className="sb-fw-cue">{local(beat.cue, s.lang)}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
