"use client";

/**
 * The small panels a rep can grow: the follow-up or interruption card, the
 * "pitch my own idea" field, the pitch outline, and the type-instead box.
 * Each one is plain, labelled form UI in the sheet's own ink; none of them
 * opens a modal, because none of them needs to interrupt anything except,
 * deliberately, the interruption.
 */

import type { Framework } from "@/lib/soapbox/frameworks";
import { useId, useState } from "react";
import { local, useS } from "./strings-context";

// ── follow-ups and interruptions ───────────────────────────────────────────

interface FollowUpProps {
  kind: "curveball" | "interruption";
  text: string;
  index: number;
  total: number;
  answerMs: number;
}

export function FollowUpCard({
  kind,
  text,
  index,
  total,
  answerMs,
}: FollowUpProps) {
  const s = useS();
  return (
    <section
      className="sb-followup"
      data-kind={kind}
      aria-label={
        kind === "curveball" ? s.followUp.heading : s.followUp.interruption
      }
    >
      <p className="sb-followup-head">
        {kind === "curveball"
          ? s.followUp.of(index + 1, total)
          : s.followUp.interruption}
      </p>
      <p className="sb-followup-text">{text}</p>
      <p className="sb-followup-hint">
        {kind === "curveball"
          ? s.followUp.answerIn(s.duration.spoken(answerMs))
          : s.followUp.backToPoint}
      </p>
    </section>
  );
}

// ── pitch my own idea ──────────────────────────────────────────────────────

export const OWN_IDEA_MAX = 180;

interface OwnIdeaProps {
  active: string | null;
  onUse: (idea: string) => void;
  onClear: () => void;
  disabled?: boolean;
}

export function OwnIdea({ active, onUse, onClear, disabled }: OwnIdeaProps) {
  const s = useS();
  const id = useId();
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState("");

  if (active) {
    return (
      <div className="sb-own sb-own-active">
        <span className="sb-own-tag">{s.pitch.ownTag}</span>
        <button
          type="button"
          className="sb-btn sb-btn-quiet sb-btn-small"
          onClick={onClear}
          disabled={disabled}
        >
          {s.pitch.ownClear}
        </button>
      </div>
    );
  }

  return (
    <div className="sb-own">
      <button
        type="button"
        className="sb-btn sb-btn-quiet sb-btn-small"
        aria-expanded={open}
        aria-controls={`${id}-form`}
        onClick={() => setOpen((o) => !o)}
        disabled={disabled}
      >
        {s.pitch.ownToggle}
      </button>
      {open && (
        <form
          id={`${id}-form`}
          className="sb-own-form"
          onSubmit={(e) => {
            e.preventDefault();
            const idea = draft.trim();
            if (idea) {
              onUse(idea);
              setOpen(false);
            }
          }}
        >
          <label htmlFor={`${id}-idea`} className="sb-field-label">
            {s.pitch.ownLabel}
          </label>
          <textarea
            id={`${id}-idea`}
            className="sb-input"
            rows={2}
            maxLength={OWN_IDEA_MAX}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            aria-describedby={`${id}-hint`}
          />
          <p id={`${id}-hint`} className="sb-field-hint">
            {s.pitch.ownHint}
          </p>
          <button
            type="submit"
            className="sb-btn sb-btn-small"
            disabled={!draft.trim()}
          >
            {s.pitch.ownUse}
          </button>
        </form>
      )}
    </div>
  );
}

// ── the pitch outline ──────────────────────────────────────────────────────

interface OutlineProps {
  framework: Framework;
  values: readonly string[];
  onChange: (values: string[]) => void;
  disabled?: boolean;
}

export function PitchOutline({
  framework,
  values,
  onChange,
  disabled,
}: OutlineProps) {
  const s = useS();
  const id = useId();
  return (
    <fieldset className="sb-outline" disabled={disabled}>
      <legend className="sb-field-label">
        {s.pitch.outline}: {framework.name}
      </legend>
      <p className="sb-field-hint">{s.pitch.outlineHint}</p>
      <div className="sb-outline-boxes">
        {framework.beats.map((beat, i) => (
          <div key={beat.key} className="sb-outline-box">
            <label htmlFor={`${id}-${beat.key}`} className="sb-outline-label">
              {local(beat.label, s.lang)}
            </label>
            <input
              id={`${id}-${beat.key}`}
              className="sb-input"
              maxLength={80}
              placeholder={local(beat.cue, s.lang)}
              value={values[i] ?? ""}
              onChange={(e) => {
                const next = [...values];
                next[i] = e.target.value;
                onChange(next);
              }}
            />
          </div>
        ))}
      </div>
    </fieldset>
  );
}

// ── type instead ───────────────────────────────────────────────────────────

export function wordCount(text: string): number {
  const t = text.trim();
  return t ? t.split(/\s+/u).length : 0;
}

interface TypeInsteadProps {
  value: string;
  onChange: (value: string) => void;
  /** Only editable while the talk runs; afterwards it shows what was written. */
  live: boolean;
}

export function TypeInstead({ value, onChange, live }: TypeInsteadProps) {
  const s = useS();
  const id = useId();
  if (!live) {
    return value.trim() ? (
      <div className="sb-typed">
        <p className="sb-field-label">{s.silent.wrote(wordCount(value))}</p>
        <p className="sb-typed-text">{value}</p>
      </div>
    ) : null;
  }
  return (
    <div className="sb-typed">
      <label htmlFor={id} className="sb-field-label">
        {s.silent.label}
      </label>
      <textarea
        id={id}
        className="sb-input sb-typed-input"
        rows={5}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        aria-describedby={`${id}-hint`}
        // The talk has started; the box is the one thing to do now.
        autoFocus
      />
      <p id={`${id}-hint`} className="sb-field-hint">
        {s.silent.hint}
      </p>
    </div>
  );
}
