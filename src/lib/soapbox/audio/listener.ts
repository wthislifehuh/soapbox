/**
 * Listening for the first word while the speaker thinks.
 *
 * Opened only when Record is on (the visitor has already chosen to use the
 * microphone), closed the moment the talk starts or the rep stops, and it
 * keeps nothing: it reads loudness, never audio. The recorder opens its own
 * stream when the talk begins.
 */

import { type OnsetOptions, createOnsetDetector } from "./onset";

const SAMPLE_MS = 50;

export class VoiceListener {
  private stream: MediaStream | null = null;
  private context: AudioContext | null = null;
  private timer: number | null = null;
  private stopped = false;

  constructor(
    private readonly onSpeech: () => void,
    private readonly options: Partial<OnsetOptions> = {},
  ) {}

  /** Resolves true when listening, false when the microphone isn't available. */
  async start(): Promise<boolean> {
    if (
      typeof navigator === "undefined" ||
      !navigator.mediaDevices?.getUserMedia
    )
      return false;
    try {
      this.stream = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
      });
    } catch {
      return false;
    }
    if (this.stopped) {
      this.release();
      return false;
    }
    const Ctx =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!Ctx) {
      this.release();
      return false;
    }
    this.context = new Ctx();
    const source = this.context.createMediaStreamSource(this.stream);
    const analyser = this.context.createAnalyser();
    analyser.fftSize = 1024;
    source.connect(analyser);
    const buffer = new Float32Array(analyser.fftSize);
    const detect = createOnsetDetector(this.options);
    const began = performance.now();
    this.timer = window.setInterval(() => {
      analyser.getFloatTimeDomainData(buffer);
      let sum = 0;
      for (let i = 0; i < buffer.length; i++) sum += buffer[i] * buffer[i];
      if (detect(performance.now() - began, Math.sqrt(sum / buffer.length))) {
        this.stop();
        this.onSpeech();
      }
    }, SAMPLE_MS);
    return true;
  }

  stop(): void {
    this.stopped = true;
    this.release();
  }

  private release(): void {
    if (this.timer !== null) window.clearInterval(this.timer);
    this.timer = null;
    for (const track of this.stream?.getTracks() ?? []) track.stop();
    this.stream = null;
    this.context?.close().catch(() => undefined);
    this.context = null;
  }
}
