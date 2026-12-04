"use client";

/**
 * The progress log (plan §9.7), laid out as a ruled ledger below the sheet:
 * one line per measure, with the trail of the last twenty reps drawn in ink,
 * the latest value and the usual one beside it. Everything is also said in
 * words, so the drawing is never the only way to read it.
 *
 * It says plainly that the log stays on this device, and it is where "Clear
 * my data" lives.
 */

import type { Streak } from "@/lib/soapbox/daily";
import {
  type Metric,
  type RepRecord,
  finishes,
  median,
  series,
} from "@/lib/soapbox/history";
import type { Finish } from "@/lib/soapbox/timing";
import { useState } from "react";
import { HouseDeco } from "./Sheets";
import { IconClose, InkTick } from "./ink";
import { useS } from "./strings-context";

const TRAIL = 20;
const W = 160;
const H = 40;
const PACE_BAND = { low: 110, high: 170 };

interface Row {
  metric: Metric;
  label: string;
  format: (v: number) => string;
  hint: string;
  missing: string;
  band?: { low: number; high: number };
}

function Trail({
  values,
  band,
  label,
}: {
  values: number[];
  band?: { low: number; high: number };
  label: string;
}) {
  const all = band ? [...values, band.low, band.high] : values;
  // Headroom above and below, so a band or a flat run never fills the box.
  const pad = (Math.max(...all) - Math.min(...all)) * 0.35 || 1;
  const lo = Math.min(...all) - pad;
  const hi = Math.max(...all) + pad;
  const span = hi - lo;
  const x = (i: number) =>
    values.length === 1 ? W - 4 : 4 + (i * (W - 8)) / (values.length - 1);
  const y = (v: number) => H - 5 - ((v - lo) / span) * (H - 10);
  const points = values.map((v, i) => `${x(i)},${y(v)}`).join(" ");
  const last = values.length - 1;
  return (
    <svg
      className="sb-trail"
      viewBox={`0 0 ${W} ${H}`}
      role="img"
      aria-label={label}
      preserveAspectRatio="none"
    >
      {band && (
        <rect
          className="sb-trail-band"
          x="0"
          y={y(band.high)}
          width={W}
          height={Math.max(1, y(band.low) - y(band.high))}
        />
      )}
      {values.length > 1 && (
        <polyline className="sb-trail-line" points={points} />
      )}
      {/* A zero-length round-capped stroke stays round when the box stretches. */}
      <path className="sb-trail-dot" d={`M${x(last)} ${y(values[last])}h0`} />
    </svg>
  );
}

function FinishMark({ finish }: { finish: Finish }) {
  if (finish === "on-time") return <InkTick className="sb-finish-mark" />;
  return (
    <svg className="sb-finish-mark" viewBox="0 0 16 16" aria-hidden="true">
      {finish === "short" ? (
        <circle
          cx="8"
          cy="8"
          r="4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
        />
      ) : (
        <circle cx="8" cy="8" r="4.5" fill="currentColor" />
      )}
    </svg>
  );
}

interface ProgressProps {
  history: readonly RepRecord[];
  streak: Streak | null;
  onClear: () => void;
  onClose: () => void;
}

export function Progress({ history, streak, onClear, onClose }: ProgressProps) {
  const s = useS();
  const p = s.progress;
  const [confirming, setConfirming] = useState(false);

  const rows: Row[] = [
    {
      metric: "firstSoundMs",
      label: p.firstWord,
      format: (v) => `${(v / 1000).toFixed(1)}s`,
      hint: p.lowerBetter,
      missing: p.needsRecord,
    },
    {
      metric: "wpm",
      label: p.pace,
      format: (v) => String(Math.round(v)),
      hint: p.band,
      missing: p.needsTranscript,
      band: PACE_BAND,
    },
    {
      metric: "fillersPerMin",
      label: p.fillers,
      format: (v) => v.toFixed(1),
      hint: p.lowerBetter,
      missing: p.needsTranscript,
    },
  ];
  const ends = finishes(history, TRAIL);
  const onTime = ends.filter((f) => f === "on-time").length;

  return (
    <section
      className="sb-workouts sb-progress"
      aria-labelledby="sb-progress-title"
    >
      <div className="sb-workouts-head">
        <HouseDeco name="megaphone" width={360} height={317} />
        <h2 id="sb-progress-title" className="sb-workouts-title">
          {p.heading}
        </h2>
        <p className="sb-field-hint">
          {history.length ? p.intro(history.length) : p.empty}
        </p>
        <button
          type="button"
          className="sb-btn sb-btn-quiet sb-btn-small sb-workouts-close"
          onClick={onClose}
        >
          <IconClose />
          {p.close}
        </button>
      </div>

      {streak && (streak.current > 0 || streak.best > 0) && (
        <p className="sb-progress-streak">
          <strong>{s.daily.open}</strong>
          <span>{s.daily.streak(streak.current)}</span>
          {streak.best > streak.current && (
            <span>{s.daily.best(streak.best)}</span>
          )}
          <span>{streak.doneToday ? s.daily.doneToday : s.daily.notYet}</span>
        </p>
      )}

      {history.length > 0 && (
        <table className="sb-ledger">
          <thead>
            <tr>
              <th scope="col">
                <span className="sb-visually-hidden">{p.measure}</span>
              </th>
              <th scope="col" className="sb-ledger-trail-head">
                {p.lastReps}
              </th>
              <th scope="col">{p.latest}</th>
              <th scope="col">{p.usual}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const values = series(history, row.metric, TRAIL);
              const mid = median(values);
              return (
                <tr key={row.metric}>
                  <th scope="row">
                    {row.label}
                    <span className="sb-ledger-note">
                      {values.length ? row.hint : row.missing}
                    </span>
                  </th>
                  <td className="sb-ledger-trail">
                    {values.length > 0 && (
                      <Trail
                        values={values}
                        band={row.band}
                        label={p.trail(
                          row.label,
                          values.map(row.format).join(", "),
                        )}
                      />
                    )}
                  </td>
                  <td className="sb-ledger-num" data-label={p.latest}>
                    {values.length
                      ? row.format(values[values.length - 1])
                      : "–"}
                  </td>
                  <td
                    className="sb-ledger-num sb-ledger-usual"
                    data-label={p.usual}
                  >
                    {mid !== null ? row.format(mid) : "–"}
                  </td>
                </tr>
              );
            })}
            <tr>
              <th scope="row">
                {p.onTime}
                <span className="sb-ledger-note">
                  {p.onTimeNote(onTime, ends.length)}
                </span>
              </th>
              <td className="sb-ledger-trail" colSpan={3}>
                <ol
                  className="sb-finishes"
                  aria-label={p.onTimeNote(onTime, ends.length)}
                >
                  {ends.map((f, i) => (
                    // A fixed trail of past reps; position is the identity.
                    // biome-ignore lint/suspicious/noArrayIndexKey: ordered history
                    <li key={i} data-finish={f} title={p.finish[f]}>
                      <FinishMark finish={f} />
                      <span className="sb-visually-hidden">{p.finish[f]}</span>
                    </li>
                  ))}
                </ol>
                <p className="sb-finish-legend" aria-hidden="true">
                  {(["on-time", "short", "over"] as const).map((f) => (
                    <span key={f}>
                      <FinishMark finish={f} />
                      {p.finish[f]}
                    </span>
                  ))}
                </p>
              </td>
            </tr>
          </tbody>
        </table>
      )}

      <div className="sb-clear">
        {!confirming ? (
          <button
            type="button"
            className="sb-btn sb-btn-quiet sb-btn-small"
            onClick={() => setConfirming(true)}
          >
            {p.clear}
          </button>
        ) : (
          <fieldset className="sb-clear-confirm">
            <legend className="sb-note">{p.clearWarn}</legend>
            <button
              type="button"
              className="sb-btn sb-btn-small sb-btn-danger"
              onClick={() => {
                setConfirming(false);
                onClear();
              }}
            >
              {p.clearYes}
            </button>
            <button
              type="button"
              className="sb-btn sb-btn-quiet sb-btn-small"
              onClick={() => setConfirming(false)}
            >
              {p.clearNo}
            </button>
          </fieldset>
        )}
      </div>
    </section>
  );
}
