/**
 * "Start talking and the talk begins": spotting the moment someone starts
 * speaking, from the same loudness samples the recorder takes.
 *
 * The first moments are the room: they set the noise floor. After that, sound
 * clearly above the floor for long enough counts as speech; anything shorter
 * (a cough, a click, a chair) resets the count. Pure, so it can be tested
 * without a microphone.
 */

export interface OnsetOptions {
  /** How long to listen to the room before judging anything. */
  calibrateMs: number;
  /** How long speech has to last to count. */
  minMs: number;
  /** The quietest level that can ever count as speech. */
  floorMin: number;
  /** How many times louder than the room speech has to be. */
  ratio: number;
}

export const ONSET_DEFAULTS: OnsetOptions = {
  calibrateMs: 500,
  minMs: 300,
  floorMin: 0.015,
  ratio: 3,
};

function median(values: number[]): number {
  if (values.length === 0) return 0;
  const sorted = [...values].sort((a, b) => a - b);
  return sorted[Math.floor(sorted.length / 2)];
}

/** Feed it (time, loudness) samples; it returns true once, when speech starts. */
export function createOnsetDetector(
  options: Partial<OnsetOptions> = {},
): (t: number, rms: number) => boolean {
  const o = { ...ONSET_DEFAULTS, ...options };
  let start: number | null = null;
  const room: number[] = [];
  let threshold: number | null = null;
  let loudSince: number | null = null;
  let fired = false;

  return (t, rms) => {
    if (fired) return false;
    if (start === null) start = t;
    if (t - start < o.calibrateMs) {
      room.push(rms);
      return false;
    }
    if (threshold === null) {
      const floor = median(room);
      threshold = Math.max(o.floorMin, floor * o.ratio, floor + 0.01);
    }
    if (rms >= threshold) {
      if (loudSince === null) loudSince = t;
      if (t - loudSince >= o.minMs) {
        fired = true;
        return true;
      }
    } else {
      loudSince = null;
    }
    return false;
  };
}
