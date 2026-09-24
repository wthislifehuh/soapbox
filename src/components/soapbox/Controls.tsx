"use client";

/**
 * Filter pills, timing pills and the rep options. Each pill is a native
 * <select> dressed as a pill: the browser's own picker is the most accessible
 * dropdown there is, on every device, and a pill that is really a select needs
 * no ARIA to explain itself. The options are real toggle buttons.
 */

import type { Relaxed } from "@/lib/soapbox/cards";
import {
  AUDIENCE_LABELS,
  CORPORATE_DRILL_INFO,
  REGISTER_LABELS,
  ROLE_LABELS,
  VOCAB_LEVEL_LABELS,
  categoriesFor,
} from "@/lib/soapbox/categories";
import { FRAMEWORKS } from "@/lib/soapbox/frameworks";
import {
  type Filters,
  PITCH_STRUCTURES,
  PREP_CHOICES,
  SPEAK_CHOICES,
  THINK_CHOICES,
  type Timing,
} from "@/lib/soapbox/session";
import {
  AUDIENCES,
  CORPORATE_DRILLS,
  DIFFICULTIES,
  type Mode,
  REGISTERS,
  ROLES,
  VOCAB_LEVELS,
} from "@/lib/soapbox/types";
import { useId } from "react";
import { IconCaret } from "./ink";
import { local, useS } from "./strings-context";

interface PillProps {
  label: string;
  value: string;
  options: readonly { value: string; label: string }[];
  onChange: (value: string) => void;
  disabled?: boolean;
}

export function Pill({ label, value, options, onChange, disabled }: PillProps) {
  const id = useId();
  return (
    <span className={disabled ? "sb-pill" : "sb-pill cursor-target"}>
      <label htmlFor={id} className="sb-pill-label">
        {label}
      </label>
      <select
        id={id}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        disabled={disabled}
      >
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      <IconCaret className="sb-pill-caret" />
    </span>
  );
}

interface FilterBarProps {
  mode: Mode;
  filters: Filters;
  onChange: (filters: Filters) => void;
  disabled?: boolean;
}

export function FilterBar({
  mode,
  filters,
  onChange,
  disabled,
}: FilterBarProps) {
  const s = useS();
  const L = s.lang;
  const difficultyOptions = [
    { value: "all", label: s.filters.any },
    ...DIFFICULTIES.map((d) => ({ value: d, label: s.filters.difficulty[d] })),
  ];
  const pills: JSX.Element[] = [];

  if (mode === "random" || mode === "interview" || mode === "research") {
    const current = filters[mode];
    pills.push(
      <Pill
        key="category"
        label={mode === "interview" ? s.filters.track : s.filters.topic}
        value={current.category}
        options={[
          { value: "all", label: s.filters.anything },
          ...categoriesFor(mode).map((c) => ({
            value: c.id,
            label: local(c.label, L),
          })),
        ]}
        onChange={(category) =>
          onChange({ ...filters, [mode]: { ...current, category } })
        }
        disabled={disabled}
      />,
      <Pill
        key="difficulty"
        label={s.filters.level}
        value={current.difficulty}
        options={difficultyOptions}
        onChange={(difficulty) =>
          onChange({ ...filters, [mode]: { ...current, difficulty } })
        }
        disabled={disabled}
      />,
    );
    if (mode === "interview") {
      pills.push(
        <Pill
          key="role"
          label={s.filters.role}
          value={filters.interview.role}
          options={ROLES.map((r) => ({
            value: r,
            label: local(ROLE_LABELS[r], L),
          }))}
          onChange={(role) =>
            onChange({
              ...filters,
              interview: {
                ...filters.interview,
                role: role as Filters["interview"]["role"],
              },
            })
          }
          disabled={disabled}
        />,
      );
    }
  }

  if (mode === "vocab") {
    pills.push(
      <Pill
        key="level"
        label={s.filters.words}
        value={filters.vocab.level}
        options={[
          { value: "all", label: s.filters.any },
          ...VOCAB_LEVELS.map((l) => ({
            value: l,
            label: local(VOCAB_LEVEL_LABELS[l], L),
          })),
        ]}
        onChange={(level) =>
          onChange({
            ...filters,
            vocab: { level: level as Filters["vocab"]["level"] },
          })
        }
        disabled={disabled}
      />,
    );
  }

  if (mode === "corporate") {
    const c = filters.corporate;
    const set = (patch: Partial<Filters["corporate"]>) =>
      onChange({ ...filters, corporate: { ...c, ...patch } });
    pills.push(
      <Pill
        key="drill"
        label={s.filters.meeting}
        value={c.drill}
        options={CORPORATE_DRILLS.map((d) => ({
          value: d,
          label: local(CORPORATE_DRILL_INFO[d].label, L),
        }))}
        onChange={(drill) =>
          set({ drill: drill as Filters["corporate"]["drill"] })
        }
        disabled={disabled}
      />,
    );
    if (c.drill === "jargon") {
      pills.push(
        <Pill
          key="register"
          label={s.filters.register}
          value={c.register}
          options={[
            { value: "all", label: s.filters.any },
            ...REGISTERS.map((r) => ({
              value: r,
              label: local(REGISTER_LABELS[r].label, L),
            })),
          ]}
          onChange={(register) =>
            set({ register: register as Filters["corporate"]["register"] })
          }
          disabled={disabled}
        />,
      );
    }
    if (c.drill === "pitch") {
      pills.push(
        <Pill
          key="audience"
          label={s.filters.audience}
          value={c.audience}
          options={AUDIENCES.map((a) => ({
            value: a,
            label: local(AUDIENCE_LABELS[a].label, L),
          }))}
          onChange={(audience) =>
            set({ audience: audience as Filters["corporate"]["audience"] })
          }
          disabled={disabled}
        />,
        <Pill
          key="structure"
          label={s.filters.structure}
          value={c.structure}
          options={PITCH_STRUCTURES.map((p) => ({
            value: p,
            label: p === "auto" ? s.filters.auto : FRAMEWORKS[p].name,
          }))}
          onChange={(structure) =>
            set({ structure: structure as Filters["corporate"]["structure"] })
          }
          disabled={disabled}
        />,
      );
    }
    if (
      c.drill === "pitch" ||
      c.drill === "hotseat" ||
      c.drill === "smalltalk"
    ) {
      pills.push(
        <Pill
          key="difficulty"
          label={s.filters.level}
          value={c.difficulty}
          options={difficultyOptions}
          onChange={(difficulty) =>
            set({
              difficulty: difficulty as Filters["corporate"]["difficulty"],
            })
          }
          disabled={disabled}
        />,
      );
    }
  }

  return (
    <fieldset className="sb-filters">
      <legend className="sb-sr">{s.filters.legend}</legend>
      {pills}
    </fieldset>
  );
}

export function RelaxedNote({ relaxed }: { relaxed: readonly Relaxed[] }) {
  const s = useS();
  if (relaxed.length === 0) return null;
  return (
    <p className="sb-note">
      {relaxed.map((r) => s.filters.relaxed[r]).join(" ")}
    </p>
  );
}

interface TimingPillsProps {
  timing: Timing;
  onChange: (timing: Timing) => void;
  /** Deep Research shows its reading window too. */
  withPrep: boolean;
  disabled?: boolean;
}

export function TimingPills({
  timing,
  onChange,
  withPrep,
  disabled,
}: TimingPillsProps) {
  const s = useS();
  return (
    <fieldset className="sb-timing">
      <legend className="sb-sr">{s.filters.timingLegend}</legend>
      {withPrep && (
        <Pill
          label={s.filters.research}
          value={String(timing.prepMs ?? 0)}
          options={PREP_CHOICES.map((ms) => ({
            value: String(ms),
            label: s.duration.short(ms),
          }))}
          onChange={(v) => onChange({ ...timing, prepMs: Number(v) })}
          disabled={disabled}
        />
      )}
      <Pill
        label={s.filters.think}
        value={String(timing.thinkMs)}
        options={THINK_CHOICES.map((ms) => ({
          value: String(ms),
          label: s.duration.short(ms),
        }))}
        onChange={(v) => onChange({ ...timing, thinkMs: Number(v) })}
        disabled={disabled}
      />
      <Pill
        label={s.filters.speak}
        value={String(timing.speakMs)}
        options={SPEAK_CHOICES.map((ms) => ({
          value: String(ms),
          label: s.duration.short(ms),
        }))}
        onChange={(v) => onChange({ ...timing, speakMs: Number(v) })}
        disabled={disabled}
      />
    </fieldset>
  );
}

interface ToggleProps {
  label: string;
  on: boolean;
  onChange: (on: boolean) => void;
  disabled?: boolean;
}

/** A labelled on/off switch as a real toggle button. */
export function Toggle({ label, on, onChange, disabled }: ToggleProps) {
  const s = useS();
  return (
    <button
      type="button"
      className="sb-toggle"
      aria-pressed={on}
      onClick={() => onChange(!on)}
      disabled={disabled}
    >
      <span className="sb-toggle-label">{label}</span>
      <span className="sb-toggle-state">
        {on ? s.options.on : s.options.off}
      </span>
    </button>
  );
}
