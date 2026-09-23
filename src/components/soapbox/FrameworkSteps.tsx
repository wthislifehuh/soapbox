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
  return (
    <section
      className="sb-fw"
      data-orientation={orientation}
      aria-label={`Structure: ${framework.name}`}
    >
      <p className="sb-fw-name">
        <span className="sb-fw-acronym">{framework.name}</span>
        <span className="sb-fw-title">{framework.title.en}</span>
      </p>
      <ol className="sb-fw-beats">
        {framework.beats.map((beat, i) => (
          <li
            key={beat.key}
            className="sb-fw-beat"
            aria-current={active === i ? "step" : undefined}
          >
            <span className="sb-fw-label">
              {beat.label.en}
              {active === i && <InkLoop className="sb-fw-loop" />}
            </span>
            <span className="sb-fw-cue">{beat.cue.en}</span>
          </li>
        ))}
      </ol>
    </section>
  );
}
