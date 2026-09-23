"use client";

/**
 * The review after a rep (plan §10): what the audio and the words say, the
 * recording to play back, and the transcript with fillers marked.
 *
 * Numbers and words, never colour alone; heuristics say "looks like"; a
 * metric that does not apply is simply absent. Bahasa Melayu fillers are
 * framed as words you leaned on, not faults.
 */

import { JARGON_WARN_PER_MIN } from "@/lib/soapbox/analysis";
import type { Take } from "@/lib/soapbox/audio/recorder";
import type { Review } from "@/lib/soapbox/review";
import type { ReactNode } from "react";
import { IconClose, InkTick } from "./ink";
import { useS } from "./strings-context";

function seconds(ms: number): string {
  const s = ms / 1000;
  return s < 10 ? `${s.toFixed(1)}s` : `${Math.round(s)}s`;
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** Wrap every counted filler in <mark>, matching whole words only. */
function highlight(text: string, phrases: readonly string[]): ReactNode[] {
  if (phrases.length === 0) return [text];
  const pattern = new RegExp(
    `(?<![\\p{L}\\p{N}])(${phrases
      .map(escapeRegExp)
      .sort((a, b) => b.length - a.length)
      .join("|")})(?![\\p{L}\\p{N}])`,
    "giu",
  );
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(pattern)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    out.push(<mark key={i}>{m[0]}</mark>);
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return out;
}

interface ReviewPanelProps {
  review: Review;
  take: Take | null;
  transcript: string | null;
  typed: string | null;
  /** True when neither recording nor a transcript nor typing was on. */
  empty: boolean;
}

export function ReviewPanel({
  review,
  take,
  transcript,
  typed,
  empty,
}: ReviewPanelProps) {
  const s = useS();
  const r = s.review;
  if (empty) return <p className="sb-note sb-review-empty">{r.nothing}</p>;

  const rows: {
    key: string;
    label: string;
    value: ReactNode;
    note?: string;
    tone?: "good" | "warn";
  }[] = [];

  if (review.firstSoundMs !== null) {
    rows.push({
      key: "first",
      label: r.firstWord,
      value: seconds(review.firstSoundMs),
      note: r.firstWordNote(review.firstSoundMs),
    });
  }
  if (review.pauseCount !== null) {
    rows.push({
      key: "pauses",
      label: r.pauses,
      value: review.pauseCount,
      note:
        review.pauseCount === 0
          ? r.noPauses
          : r.pausesNote(
              review.pauseCount,
              seconds(review.longestPauseMs ?? 0),
            ),
    });
  }
  if (review.wpm !== null && review.pace !== null) {
    rows.push({
      key: "pace",
      label: r.pace,
      value: r.wpm(review.wpm),
      note: r.paceNote[review.pace],
      tone: review.pace === "steady" ? "good" : "warn",
    });
  }
  if (review.fillers) {
    rows.push({
      key: "fillers",
      label: s.lang === "ms" ? r.fillersMs : r.fillers,
      value: review.fillers.total,
      note:
        review.fillers.total === 0
          ? r.fillersNone
          : review.fillers.byPhrase
              .map((f) => `${f.phrase} ×${f.count}`)
              .join(", "),
    });
  }
  if (review.hedges && review.hedges.total > 0) {
    rows.push({
      key: "hedges",
      label: r.hedges,
      value: review.hedges.total,
      note: review.hedges.byPhrase
        .map((f) => `${f.phrase} ×${f.count}`)
        .join(", "),
    });
  }
  if (review.pointFirst !== null) {
    rows.push({
      key: "point",
      label: r.point,
      value: review.pointFirst ? (
        <InkTick className="sb-review-mark" />
      ) : (
        <IconClose className="sb-review-mark" />
      ),
      note: review.pointFirst ? r.pointYes : r.pointNo,
      tone: review.pointFirst ? "good" : "warn",
    });
  }
  if (review.ask !== null) {
    rows.push({
      key: "ask",
      label: r.ask,
      value: review.ask ? (
        <InkTick className="sb-review-mark" />
      ) : (
        <IconClose className="sb-review-mark" />
      ),
      note: review.ask ? r.askYes : r.askNo,
      tone: review.ask ? "good" : "warn",
    });
  }
  if (review.questionBack !== null) {
    rows.push({
      key: "question",
      label: r.questionBack,
      value: review.questionBack ? (
        <InkTick className="sb-review-mark" />
      ) : (
        <IconClose className="sb-review-mark" />
      ),
      note: review.questionBack ? r.questionYes : r.questionNo,
      tone: review.questionBack ? "good" : "warn",
    });
  }
  if (review.term) {
    const pos = review.term.position;
    const where =
      pos === null
        ? null
        : pos < 0.34
          ? r.where.early
          : pos < 0.67
            ? r.where.middle
            : r.where.late;
    rows.push({
      key: "term",
      label: r.term,
      value: review.term.used ? (
        <InkTick className="sb-review-mark" />
      ) : (
        <IconClose className="sb-review-mark" />
      ),
      note:
        review.term.used && where
          ? r.termUsed(review.term.term, where)
          : r.termMissed(review.term.term),
      tone: review.term.used ? "good" : "warn",
    });
  }
  if (review.jargon && review.jargon.count > 0) {
    const warn = review.jargon.perMinute > JARGON_WARN_PER_MIN;
    rows.push({
      key: "jargon",
      label: r.jargon,
      value: review.jargon.count,
      note: `${r.jargonNote(review.jargon.count, review.jargon.perMinute)}${warn ? ` ${r.jargonWarn}` : ""}`,
      tone: warn ? "warn" : undefined,
    });
  }

  const shown = typed?.trim() ? null : transcript?.trim() ? transcript : null;
  const marks =
    s.lang === "en" && review.fillers
      ? review.fillers.byPhrase.map((f) => f.phrase)
      : [];

  return (
    <section className="sb-review" aria-labelledby="sb-review-title">
      <div className="sb-review-head">
        <h2 id="sb-review-title" className="sb-review-title">
          {r.heading}
        </h2>
        <p className="sb-field-hint">{r.heuristic}</p>
      </div>
      {rows.length > 0 && (
        <dl className="sb-review-rows">
          {rows.map((row) => (
            <div key={row.key} data-tone={row.tone}>
              <dt>{row.label}</dt>
              <dd>
                <span className="sb-review-value">{row.value}</span>
                {row.note && <span className="sb-review-note">{row.note}</span>}
              </dd>
            </div>
          ))}
        </dl>
      )}
      {take && (
        <div className="sb-take">
          <p className="sb-field-label">{r.playback}</p>
          {/* A recording of your own voice has no captions to offer; the transcript below is the text version. */}
          {/* biome-ignore lint/a11y/useMediaCaption: user's own recording; the transcript is shown alongside */}
          <audio controls src={take.url} preload="metadata" />
          <a
            className="sb-btn sb-btn-quiet sb-btn-small"
            href={take.url}
            download={`soapbox-take.${take.extension}`}
          >
            {r.download}
          </a>
        </div>
      )}
      {shown && (
        <div className="sb-transcript">
          <p className="sb-field-label">{r.transcript}</p>
          <p className="sb-transcript-text">{highlight(shown, marks)}</p>
        </div>
      )}
    </section>
  );
}

interface LiveMeterProps {
  level: number | null;
  fillers: number | null;
}

/** A thin input-level bar and, when the counter is on, the fillers so far. */
export function LiveMeter({ level, fillers }: LiveMeterProps) {
  const s = useS();
  if (level === null && fillers === null) return null;
  const pct =
    level === null ? 0 : Math.min(100, Math.round(Math.sqrt(level) * 180));
  return (
    <div className="sb-live-meter">
      {level !== null && (
        <span
          className="sb-level"
          role="meter"
          aria-label={s.voice.level}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={pct}
        >
          <span
            className="sb-level-fill"
            style={{ transform: `scaleX(${pct / 100})` }}
          />
        </span>
      )}
      {fillers !== null && (
        <span className="sb-live-fillers">{s.voice.fillersLive(fillers)}</span>
      )}
    </div>
  );
}
