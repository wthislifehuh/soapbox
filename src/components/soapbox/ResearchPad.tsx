"use client";

/**
 * Deep Research's notes and cue card (plan §6.4).
 *
 * Before and while researching, the pad is a structured page: claim, three
 * supports, the best counterpoint, a close. While you think, you pick up to
 * five keywords for the cue card. While you speak, the notes disappear and
 * only the cue card stays, in large type, because speaking from cues rather
 * than reading a script is the skill this mode trains.
 */

import {
  CUE_MAX,
  NOTE_MAX,
  type ResearchNotes,
  addCue,
} from "@/lib/soapbox/notes";
import type { Phase } from "@/lib/soapbox/timing";
import { useId, useState } from "react";
import { IconClose } from "./ink";
import { useS } from "./strings-context";

interface ResearchPadProps {
  notes: ResearchNotes;
  onChange: (notes: ResearchNotes) => void;
  phase: Phase;
}

export function ResearchPad({ notes, onChange, phase }: ResearchPadProps) {
  const s = useS();
  const id = useId();
  const speaking = phase === "speak" || phase === "curveball";

  if (speaking) {
    return (
      <section className="sb-cuecard" aria-label={s.research.cueCard}>
        <p className="sb-field-label">{s.research.cueCard}</p>
        {notes.cues.length > 0 ? (
          <ol className="sb-cues-big">
            {notes.cues.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ol>
        ) : (
          <p className="sb-field-hint">{s.research.noCues}</p>
        )}
      </section>
    );
  }

  const field = (key: "claim" | "counter" | "close", label: string) => (
    <div className="sb-note-field">
      <label htmlFor={`${id}-${key}`} className="sb-field-label">
        {label}
      </label>
      <textarea
        id={`${id}-${key}`}
        className="sb-input"
        rows={2}
        maxLength={NOTE_MAX}
        value={notes[key]}
        onChange={(e) => onChange({ ...notes, [key]: e.target.value })}
      />
    </div>
  );

  return (
    <section className="sb-research" aria-label={s.research.heading}>
      <div className="sb-research-head">
        <p className="sb-field-label">{s.research.heading}</p>
        <p className="sb-field-hint">{s.research.hint}</p>
      </div>
      {field("claim", s.research.claim)}
      {notes.supports.map((value, i) => (
        // Three fixed slots; the index is the slot.
        // biome-ignore lint/suspicious/noArrayIndexKey: fixed positional slots
        <div key={i} className="sb-note-field">
          <label htmlFor={`${id}-support-${i}`} className="sb-field-label">
            {s.research.support(i + 1)}
          </label>
          <input
            id={`${id}-support-${i}`}
            className="sb-input"
            maxLength={NOTE_MAX}
            value={value}
            onChange={(e) => {
              const supports = [...notes.supports] as ResearchNotes["supports"];
              supports[i] = e.target.value;
              onChange({ ...notes, supports });
            }}
          />
        </div>
      ))}
      {field("counter", s.research.counter)}
      {field("close", s.research.close)}
      <CueEditor
        cues={notes.cues}
        onChange={(cues) => onChange({ ...notes, cues })}
        emphasised={phase === "think"}
      />
    </section>
  );
}

function CueEditor({
  cues,
  onChange,
  emphasised,
}: {
  cues: string[];
  onChange: (cues: string[]) => void;
  emphasised: boolean;
}) {
  const s = useS();
  const id = useId();
  const [draft, setDraft] = useState("");
  const full = cues.length >= CUE_MAX;
  const add = () => {
    const next = addCue(cues, draft);
    if (next.length !== cues.length) setDraft("");
    onChange(next);
  };
  return (
    <div className="sb-cues" data-emphasised={emphasised ? "" : undefined}>
      <label htmlFor={`${id}-cue`} className="sb-field-label">
        {s.research.cues} ({cues.length}/{CUE_MAX})
      </label>
      <p id={`${id}-cue-hint`} className="sb-field-hint">
        {s.research.cuesHint}
      </p>
      {cues.length > 0 && (
        <ul className="sb-cue-chips">
          {cues.map((c) => (
            <li key={c} className="sb-cue-chip">
              <span>{c}</span>
              <button
                type="button"
                className="sb-cue-remove"
                aria-label={s.research.cueRemove(c)}
                onClick={() => onChange(cues.filter((x) => x !== c))}
              >
                <IconClose width={14} height={14} />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="sb-cue-add">
        <input
          id={`${id}-cue`}
          className="sb-input"
          maxLength={28}
          value={draft}
          disabled={full}
          aria-describedby={`${id}-cue-hint`}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              add();
            }
          }}
        />
        <button
          type="button"
          className="sb-btn sb-btn-small"
          onClick={add}
          disabled={full || !draft.trim()}
        >
          {s.research.cueAdd}
        </button>
      </div>
    </div>
  );
}
