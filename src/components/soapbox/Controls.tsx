"use client";

/**
 * Filter pills and timing pills. Each is a native <select> dressed as a pill:
 * the browser's own picker is the most accessible dropdown there is, on every
 * device, and a pill that is really a select needs no ARIA to explain itself.
 */

import type { Relaxed } from "@/lib/soapbox/cards";
import {
  CORPORATE_DRILL_INFO,
  REGISTER_LABELS,
  ROLE_LABELS,
  VOCAB_LEVEL_LABELS,
  categoriesFor,
} from "@/lib/soapbox/categories";
import {
  type Filters,
  SPEAK_CHOICES,
  THINK_CHOICES,
  type Timing,
  shortDuration,
} from "@/lib/soapbox/session";
import {
  CORPORATE_DRILLS,
  DIFFICULTIES,
  type Mode,
  REGISTERS,
  ROLES,
  VOCAB_LEVELS,
} from "@/lib/soapbox/types";
import { useId } from "react";
import { IconCaret } from "./ink";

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
    <span className="sb-pill">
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

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const difficultyOptions = [
  { value: "all", label: "Any" },
  ...DIFFICULTIES.map((d) => ({ value: d, label: cap(d) })),
];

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
  const pills: JSX.Element[] = [];

  if (mode === "random" || mode === "interview" || mode === "research") {
    const current = filters[mode];
    pills.push(
      <Pill
        key="category"
        label={mode === "interview" ? "Track" : "Topic"}
        value={current.category}
        options={[
          { value: "all", label: "Anything" },
          ...categoriesFor(mode).map((c) => ({
            value: c.id,
            label: c.label.en,
          })),
        ]}
        onChange={(category) =>
          onChange({ ...filters, [mode]: { ...current, category } })
        }
        disabled={disabled}
      />,
      <Pill
        key="difficulty"
        label="Level"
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
          label="Role"
          value={filters.interview.role}
          options={ROLES.map((r) => ({ value: r, label: ROLE_LABELS[r].en }))}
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
        label="Words"
        value={filters.vocab.level}
        options={[
          { value: "all", label: "Any" },
          ...VOCAB_LEVELS.map((l) => ({
            value: l,
            label: VOCAB_LEVEL_LABELS[l].en,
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
    pills.push(
      <Pill
        key="drill"
        label="Meeting"
        value={c.drill}
        options={CORPORATE_DRILLS.map((d) => ({
          value: d,
          label: CORPORATE_DRILL_INFO[d].label.en,
        }))}
        onChange={(drill) =>
          onChange({
            ...filters,
            corporate: { ...c, drill: drill as Filters["corporate"]["drill"] },
          })
        }
        disabled={disabled}
      />,
    );
    if (c.drill === "jargon") {
      pills.push(
        <Pill
          key="register"
          label="Register"
          value={c.register}
          options={[
            { value: "all", label: "Any" },
            ...REGISTERS.map((r) => ({
              value: r,
              label: REGISTER_LABELS[r].label.en,
            })),
          ]}
          onChange={(register) =>
            onChange({
              ...filters,
              corporate: {
                ...c,
                register: register as Filters["corporate"]["register"],
              },
            })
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
          label="Level"
          value={c.difficulty}
          options={difficultyOptions}
          onChange={(difficulty) =>
            onChange({
              ...filters,
              corporate: {
                ...c,
                difficulty: difficulty as Filters["corporate"]["difficulty"],
              },
            })
          }
          disabled={disabled}
        />,
      );
    }
  }

  return (
    <fieldset className="sb-filters">
      <legend className="sb-sr">Filters</legend>
      {pills}
    </fieldset>
  );
}

const RELAXED_WORDS: Readonly<Record<Relaxed, string>> = {
  difficulty: "Nothing at that level here yet, so every level is in the mix.",
  role: "No questions tagged for that role in this track, so every role is in the mix.",
  register: "Nothing in that register yet, so every register is in the mix.",
};

export function RelaxedNote({ relaxed }: { relaxed: readonly Relaxed[] }) {
  if (relaxed.length === 0) return null;
  return (
    <p className="sb-note">{relaxed.map((r) => RELAXED_WORDS[r]).join(" ")}</p>
  );
}

interface TimingPillsProps {
  timing: Timing;
  onChange: (timing: Timing) => void;
  disabled?: boolean;
}

export function TimingPills({ timing, onChange, disabled }: TimingPillsProps) {
  return (
    <fieldset className="sb-timing">
      <legend className="sb-sr">Timing</legend>
      <Pill
        label="Think"
        value={String(timing.thinkMs)}
        options={THINK_CHOICES.map((ms) => ({
          value: String(ms),
          label: shortDuration(ms),
        }))}
        onChange={(v) => onChange({ ...timing, thinkMs: Number(v) })}
        disabled={disabled}
      />
      <Pill
        label="Speak"
        value={String(timing.speakMs)}
        options={SPEAK_CHOICES.map((ms) => ({
          value: String(ms),
          label: shortDuration(ms),
        }))}
        onChange={(v) => onChange({ ...timing, speakMs: Number(v) })}
        disabled={disabled}
      />
    </fieldset>
  );
}
