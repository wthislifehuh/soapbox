"use client";

/**
 * The fold above the reel: filters, timing and the on/off settings.
 *
 * One set of controls, two arrangements, chosen by CSS (soapbox.css "SETUP"):
 *
 *   Desktop  the filter pills stay in view, because they are what you change
 *            between reps; the on/off settings fold behind "Settings · 2 on"
 *            into a grouped panel below them.
 *   Phone    everything folds behind one summary line ("Anything · Think 15s ·
 *            Speak 1 min"), so the reel is the first thing on screen; "Adjust"
 *            opens the filters and the settings together.
 *
 * Not a modal: nothing here needs to interrupt, and the sheet stays readable
 * while it is open. Warnings (a blocked microphone) sit outside the fold so a
 * closed panel never hides them.
 */

import { type ReactNode, useId, useState } from "react";
import { IconCaret } from "./ink";
import { useS } from "./strings-context";

interface SetupProps {
  /** Filter and timing pills. */
  filters: ReactNode;
  /** The on/off groups. */
  options: ReactNode;
  /** How many settings are on, for the fold's label. */
  onCount: number;
  /** One line describing the current choices, for the phone summary. */
  summary: string;
  /** Always visible: errors and notes about the deck. */
  notes: ReactNode;
}

export function Setup({
  filters,
  options,
  onCount,
  summary,
  notes,
}: SetupProps) {
  const s = useS();
  const id = useId();
  const [open, setOpen] = useState(false);
  const [optionsOpen, setOptionsOpen] = useState(false);

  return (
    <div
      className="sb-filterbar sb-setup"
      data-open={open ? "" : undefined}
      data-options={optionsOpen ? "" : undefined}
    >
      <button
        type="button"
        className="sb-setup-summary"
        aria-expanded={open}
        aria-controls={`${id}-body`}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="sb-setup-summary-text">{summary}</span>
        <span className="sb-setup-summary-cta">
          {open ? s.setup.done : s.setup.adjust}
          <IconCaret className="sb-setup-caret" />
        </span>
      </button>

      <div id={`${id}-body`} className="sb-setup-body">
        <div className="sb-settings">
          {filters}
          <button
            type="button"
            className="sb-setup-toggle"
            aria-expanded={optionsOpen}
            aria-controls={`${id}-options`}
            onClick={() => setOptionsOpen((o) => !o)}
          >
            {s.setup.settings}
            <span className="sb-setup-count">{s.setup.on(onCount)}</span>
            <IconCaret className="sb-setup-caret" />
          </button>
        </div>
        <div id={`${id}-options`} className="sb-setup-options">
          {options}
        </div>
      </div>

      {notes}
    </div>
  );
}

/** A labelled group of on/off settings inside the fold. */
export function OptionGroup({
  label,
  children,
  hints,
}: {
  label: string;
  children: ReactNode;
  hints?: ReactNode;
}) {
  return (
    <fieldset className="sb-option-group">
      <legend className="sb-field-label">{label}</legend>
      <div className="sb-options">{children}</div>
      {hints}
    </fieldset>
  );
}
