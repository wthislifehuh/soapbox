/**
 * Recording a talk, on this device only (plan §10.1, §14).
 *
 * `MediaRecorder` keeps the audio as an in-memory Blob for playback and
 * download; nothing is uploaded, and there is no endpoint to upload to. A Web
 * Audio analyser samples loudness every 50 ms alongside it, which is what
 * `analyseLevels` turns into first-word time and pauses in every browser,
 * with or without a transcript.
 *
 * The microphone is requested only when a recorded rep starts, never on load.
 */

import type { LevelSample } from "./levels";

export interface Take {
  blob: Blob;
  url: string;
  mime: string;
  extension: string;
  levels: LevelSample[];
}

const MIMES: readonly [string, string][] = [
  ["audio/webm;codecs=opus", "webm"],
  ["audio/webm", "webm"],
  ["audio/mp4", "m4a"],
  ["audio/ogg;codecs=opus", "ogg"],
];

const SAMPLE_MS = 50;

export function recordingSupported(): boolean {
  return (
    typeof window !== "undefined" &&
    typeof window.MediaRecorder !== "undefined" &&
    !!navigator.mediaDevices?.getUserMedia
  );
}

function pickMime(): [string, string] | null {
  for (const pair of MIMES) {
    if (
      typeof MediaRecorder.isTypeSupported === "function" &&
      MediaRecorder.isTypeSupported(pair[0])
    )
      return pair;
  }
  return null;
}

export type RecorderError = "denied" | "unavailable" | "failed";

export class Recorder {
  private stream: MediaStream | null = null;
  private recorder: MediaRecorder | null = null;
  private chunks: Blob[] = [];
  private context: AudioContext | null = null;
  private analyser: AnalyserNode | null = null;
  private timer: number | null = null;
  private started = 0;
  private samples: LevelSample[] = [];
  private latest = 0;
  private mime: [string, string] = ["audio/webm", "webm"];

  /** Ask for the microphone and start. Resolves with an error kind instead of throwing. */
  async start(): Promise<RecorderError | null> {
    if (!recordingSupported()) return "unavailable";
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
      });
    } catch (err) {
      const name = err instanceof DOMException ? err.name : "";
      return name === "NotAllowedError" || name === "SecurityError"
        ? "denied"
        : "unavailable";
    }
    try {
      const picked = pickMime();
      if (picked) this.mime = picked;
      this.recorder = new MediaRecorder(
        this.stream,
        picked ? { mimeType: picked[0] } : undefined,
      );
      this.chunks = [];
      this.recorder.ondataavailable = (e) => {
        if (e.data.size > 0) this.chunks.push(e.data);
      };
      this.recorder.start(1000);

      const Ctx =
        window.AudioContext ??
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (Ctx) {
        this.context = new Ctx();
        const source = this.context.createMediaStreamSource(this.stream);
        this.analyser = this.context.createAnalyser();
        this.analyser.fftSize = 1024;
        source.connect(this.analyser);
      }
      this.started = performance.now();
      this.samples = [];
      const buffer = new Float32Array(this.analyser?.fftSize ?? 1024);
      this.timer = window.setInterval(() => {
        if (!this.analyser) return;
        this.analyser.getFloatTimeDomainData(buffer);
        let sum = 0;
        for (let i = 0; i < buffer.length; i++) sum += buffer[i] * buffer[i];
        this.latest = Math.sqrt(sum / buffer.length);
        this.samples.push({
          t: Math.round(performance.now() - this.started),
          rms: this.latest,
        });
      }, SAMPLE_MS);
      return null;
    } catch {
      this.release();
      return "failed";
    }
  }

  /** The most recent loudness, 0..1, for a live meter. */
  level(): number {
    return this.latest;
  }

  /** Stop and hand back the take. */
  stop(): Promise<Take | null> {
    const recorder = this.recorder;
    if (!recorder) {
      this.release();
      return Promise.resolve(null);
    }
    return new Promise((resolve) => {
      recorder.onstop = () => {
        const blob = new Blob(this.chunks, {
          type: this.mime[0].split(";")[0],
        });
        const take: Take = {
          blob,
          url: URL.createObjectURL(blob),
          mime: blob.type,
          extension: this.mime[1],
          levels: this.samples,
        };
        this.release();
        resolve(blob.size > 0 ? take : null);
      };
      try {
        recorder.stop();
      } catch {
        this.release();
        resolve(null);
      }
    });
  }

  /** Throw the take away and let go of the microphone. */
  cancel(): void {
    try {
      if (this.recorder && this.recorder.state !== "inactive")
        this.recorder.stop();
    } catch {
      // already stopped
    }
    this.release();
  }

  private release(): void {
    if (this.timer !== null) window.clearInterval(this.timer);
    this.timer = null;
    for (const track of this.stream?.getTracks() ?? []) track.stop();
    this.stream = null;
    this.recorder = null;
    this.analyser = null;
    this.context?.close().catch(() => undefined);
    this.context = null;
  }
}
