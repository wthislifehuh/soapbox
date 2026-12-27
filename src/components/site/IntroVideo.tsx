"use client";

/**
 * The intro film on a taped paper card, with the cat peeking over the top edge.
 *
 * Portalled to <body>, and a plain fixed overlay with its own controls: the
 * browser's media controls swallow key events once focused, so Escape could not
 * close the window and Tab could not leave the video. The film has no
 * voice-over, so `description` is its text alternative.
 */

import {
  Maximize2,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
  X,
} from "lucide-react";
import {
  type ReactNode,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { createPortal } from "react-dom";
import "./intro-video.css";

export interface IntroVideoFilm {
  src: string;
  poster: string;
  /** Length in whole seconds, shown as m:ss on triggers and in the title bar. */
  seconds: number;
  /** Shown in the title bar: `Intro · <label>`. */
  label: string;
  /** What the film shows, in words. */
  description: string;
}

export const formatRuntime = (s: number) => {
  const whole = Math.max(0, Math.floor(s));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, "0")}`;
};

interface IntroVideoDialogProps {
  film: IntroVideoFilm;
  open: boolean;
  onClose: () => void;
}

export function IntroVideoDialog({
  film,
  open,
  onClose,
}: IntroVideoDialogProps) {
  const titleId = useId();
  const descId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const playerRef = useRef<HTMLDivElement>(null);

  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [time, setTime] = useState(0);
  const [muted, setMuted] = useState(false);
  const duration = film.seconds;

  const toggle = useCallback(() => {
    const v = videoRef.current;
    if (!v) return;
    if (v.paused || v.ended) v.play().catch(() => {});
    else v.pause();
  }, []);

  const toggleMute = useCallback(() => {
    const v = videoRef.current;
    if (v) v.muted = !v.muted;
  }, []);

  const fullscreen = useCallback(() => {
    const el = playerRef.current;
    if (!el) return;
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    else el.requestFullscreen?.().catch(() => {});
  }, []);

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    // The click that opened this is a user gesture, so playing with sound is
    // allowed. Under reduced motion the film waits for its own play button.
    const video = videoRef.current;
    if (
      video &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      video.play().catch(() => {});
    }

    // Captured on window and stopped there, so while the film is open no key
    // reaches the page's own shortcuts behind it (Soapbox spins on Space, Atlas
    // deals a question on Q). Default actions still run: Enter and Space still
    // press the focused button. React's own key handlers sit below window and
    // never see these keys, so the seek bar's arrow keys are handled here too.
    const onKey = (e: KeyboardEvent) => {
      e.stopPropagation();
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      const onControl = !!target && /^(BUTTON|A|INPUT)$/.test(target.tagName);
      if ((e.key === " " && !onControl) || e.key === "k" || e.key === "K") {
        e.preventDefault();
        toggle();
        return;
      }
      if (e.key === "m" || e.key === "M") return toggleMute();
      if (e.key === "f" || e.key === "F") return fullscreen();
      const step = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key];
      if (step && target?.classList.contains("dd-intro-seek") && video) {
        e.preventDefault();
        const to = Math.min(film.seconds, Math.max(0, video.currentTime + step));
        video.currentTime = to;
        setTime(to);
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const focusables = panelRef.current.querySelectorAll<HTMLElement>(
        "button, a[href], input",
      );
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey, true);

    return () => {
      window.removeEventListener("keydown", onKey, true);
      document.body.style.overflow = prevOverflow;
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      if (video) {
        video.pause();
        video.currentTime = 0;
      }
      setPlaying(false);
      setEnded(false);
      setTime(0);
      opener?.focus();
    };
  }, [open, onClose, toggle, toggleMute, fullscreen, film.seconds]);

  if (!open) return null;

  const fresh = !playing && time === 0 && !ended;
  const PlayIcon = ended ? RotateCcw : playing ? Pause : Play;

  return createPortal(
    <div className="dd-intro-layer">
      <div className="dd-intro-backdrop" aria-hidden="true" onClick={onClose} />
      <div
        ref={panelRef}
        // biome-ignore lint/a11y/useSemanticElements: a fixed overlay, so keys and focus stay on the page (see above)
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descId}
        className="dd-intro"
      >
        <img
          className="dd-intro-cat"
          src="/soapbox/notes/cat-peek.webp"
          width={420}
          height={221}
          alt=""
        />
        <span className="dd-intro-tape" aria-hidden="true" />
        <div className="dd-intro-bar">
          <span id={titleId} className="dd-intro-title">
            Intro <span className="dd-intro-sep">·</span>{" "}
            {film.label}
          </span>
          <span className="dd-intro-runtime" aria-hidden="true">
            {formatRuntime(duration)}
          </span>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close intro video"
            title="Close (Esc)"
            className="dd-intro-close cursor-target"
          >
            Close <X size={15} aria-hidden="true" />
          </button>
        </div>

        <div ref={playerRef} className="dd-intro-player">
          <div className="dd-intro-screen">
            {/* biome-ignore lint/a11y/useMediaCaption: no speech; the description below is the text alternative */}
            <video
              ref={videoRef}
              src={film.src}
              poster={film.poster}
              playsInline
              preload="metadata"
              tabIndex={-1}
              aria-label={`${film.label} intro film`}
              onClick={toggle}
              onPlay={() => {
                setPlaying(true);
                setEnded(false);
              }}
              onPause={() => setPlaying(false)}
              onEnded={() => {
                setPlaying(false);
                setEnded(true);
              }}
              onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
              onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
            />
            {fresh && (
              <button
                type="button"
                onClick={toggle}
                className="dd-intro-bigplay cursor-target"
                aria-label="Play intro film"
              >
                <Play size={26} aria-hidden="true" fill="currentColor" />
              </button>
            )}
          </div>

          <div className="dd-intro-controls">
            <button
              type="button"
              onClick={toggle}
              className="dd-intro-ctl cursor-target"
              aria-label={ended ? "Replay" : playing ? "Pause" : "Play"}
              title={ended ? "Replay (K)" : playing ? "Pause (K)" : "Play (K)"}
            >
              <PlayIcon size={18} aria-hidden="true" />
            </button>
            <span className="dd-intro-clock" aria-hidden="true">
              {formatRuntime(time)} <span>/ {formatRuntime(duration)}</span>
            </span>
            <input
              type="range"
              className="dd-intro-seek cursor-target"
              min={0}
              max={duration}
              step={0.1}
              value={Math.min(time, duration)}
              aria-label="Seek"
              aria-valuetext={`${formatRuntime(time)} of ${formatRuntime(duration)}`}
              style={{
                ["--seek" as string]: `${(Math.min(time, duration) / duration) * 100}%`,
              }}
              onChange={(e) => {
                const v = videoRef.current;
                const to = Number(e.currentTarget.value);
                if (v) v.currentTime = to;
                setTime(to);
              }}
            />
            <button
              type="button"
              onClick={toggleMute}
              className="dd-intro-ctl cursor-target"
              aria-label={muted ? "Unmute" : "Mute"}
              title={muted ? "Unmute (M)" : "Mute (M)"}
            >
              {muted ? (
                <VolumeX size={18} aria-hidden="true" />
              ) : (
                <Volume2 size={18} aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={fullscreen}
              className="dd-intro-ctl cursor-target"
              aria-label="Full screen"
              title="Full screen (F)"
            >
              <Maximize2 size={17} aria-hidden="true" />
            </button>
          </div>
        </div>

        <div className="dd-intro-foot">
          <p id={descId} className="dd-intro-desc">
            {film.description}
          </p>
        </div>
      </div>
    </div>,
    document.body,
  );
}

/**
 * Open-state plus the dialog, for callers that want several triggers (a card's
 * image and its button) to share one film. `children(open)` receives the opener.
 */
export function IntroVideo({
  film,
  children,
}: {
  film: IntroVideoFilm;
  children: (open: () => void) => ReactNode;
}) {
  const [isOpen, setOpen] = useState(false);
  const open = useCallback(() => setOpen(true), []);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      {children(open)}
      <IntroVideoDialog film={film} open={isOpen} onClose={close} />
    </>
  );
}
