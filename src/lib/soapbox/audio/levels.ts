/**
 * What the loudness of a recording says about a talk, without a word of
 * transcript: when you started, where you paused, and how much of the time
 * you were actually speaking (plan §10.1).
 *
 * The input is a list of RMS samples, one every ~50 ms, taken from a Web Audio
 * analyser while the talk runs. Everything here is pure, so it is tested
 * against synthetic recordings rather than a microphone.
 *
 * Thresholds adapt to the room. A fixed loudness cut-off would call a quiet
 * speaker silent and a noisy café speech, so the floor is the recording's own
 * quiet (a low percentile) and "speaking" is anything clearly above it.
 */

export interface LevelSample {
  /** ms since the talk started. */
  t: number;
  /** Root-mean-square amplitude, 0..1. */
  rms: number;
}

export interface Pause {
  start: number;
  end: number;
}

export interface LevelReport {
  /** ms from the start of the talk to the first sustained sound, or null if none. */
  firstSoundMs: number | null;
  /** Silences of at least PAUSE_MIN_MS between the first and last sound. */
  pauses: Pause[];
  longestPauseMs: number;
  /** Fraction of the time between first and last sound spent above the speech threshold. */
  talkRatio: number;
  threshold: number;
}

/** A silence shorter than this is breath, not a pause. */
export const PAUSE_MIN_MS = 1_200;
/** Sound must last this long to count as the first word, so a click does not. */
export const ONSET_MIN_MS = 150;

function percentile(values: readonly number[], p: number): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  const i = Math.min(
    sorted.length - 1,
    Math.max(0, Math.floor(p * (sorted.length - 1))),
  );
  return sorted[i];
}

/**
 * Floor is the room's quiet and the threshold sits between it and the loud
 * end, capped at a third of the loud end. The cap matters when a talk has
 * almost no silence: then the "quiet" percentile lands on speech itself, and
 * without the cap half the talk would be called silence.
 */
export function speechThreshold(samples: readonly LevelSample[]): number {
  const rms = samples.map((s) => s.rms);
  const floor = percentile(rms, 0.1);
  const loud = percentile(rms, 0.9);
  return Math.max(0.015, Math.min(loud * 0.35, floor + (loud - floor) * 0.5));
}

export function analyseLevels(samples: readonly LevelSample[]): LevelReport {
  const empty: LevelReport = {
    firstSoundMs: null,
    pauses: [],
    longestPauseMs: 0,
    talkRatio: 0,
    threshold: 0,
  };
  if (samples.length < 2) return empty;
  const threshold = speechThreshold(samples);
  const loud = samples.map((s) => s.rms >= threshold);

  // First sustained sound.
  let firstSoundMs: number | null = null;
  for (let i = 0; i < samples.length; i++) {
    if (!loud[i]) continue;
    let j = i;
    while (j + 1 < samples.length && loud[j + 1]) j++;
    if (
      samples[j].t - samples[i].t >= ONSET_MIN_MS ||
      j === samples.length - 1
    ) {
      firstSoundMs = samples[i].t;
      break;
    }
    i = j;
  }
  if (firstSoundMs === null) return { ...empty, threshold };

  let lastLoud = -1;
  for (let i = samples.length - 1; i >= 0; i--) {
    if (loud[i]) {
      lastLoud = i;
      break;
    }
  }
  const lastSoundMs = samples[lastLoud].t;

  // Pauses: quiet runs strictly between first and last sound.
  const pauses: Pause[] = [];
  let quietStart: number | null = null;
  let loudMs = 0;
  for (let i = 1; i < samples.length; i++) {
    const t = samples[i].t;
    if (t < firstSoundMs || samples[i - 1].t > lastSoundMs) continue;
    const dt = t - samples[i - 1].t;
    if (loud[i]) {
      loudMs += dt;
      if (quietStart !== null && t - quietStart >= PAUSE_MIN_MS)
        pauses.push({ start: quietStart, end: t });
      quietStart = null;
    } else if (quietStart === null) {
      quietStart = samples[i - 1].t;
    }
  }

  const span = Math.max(1, lastSoundMs - firstSoundMs);
  return {
    firstSoundMs,
    pauses,
    longestPauseMs: pauses.reduce((m, p) => Math.max(m, p.end - p.start), 0),
    talkRatio: Math.min(1, loudMs / span),
    threshold,
  };
}
