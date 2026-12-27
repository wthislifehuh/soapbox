// @vitest-environment jsdom

import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { IntroVideo, type IntroVideoFilm } from "../IntroVideo";

const film: IntroVideoFilm = {
  src: "/portfolio/example-intro.mp4",
  poster: "/portfolio/example-intro-poster.jpg",
  seconds: 30,
  label: "Example",
  description: "A short introduction to the example project.",
};

let previousOverflow: string;

beforeEach(() => {
  previousOverflow = document.body.style.overflow;
  // jsdom has no media playback or matchMedia implementation.
  vi.spyOn(HTMLMediaElement.prototype, "play").mockResolvedValue(undefined);
  vi.spyOn(HTMLMediaElement.prototype, "pause").mockImplementation(() => {});
  vi.stubGlobal("matchMedia", vi.fn((media: string) => ({
    matches: false,
    media,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(() => true),
  })));
});

afterEach(() => {
  cleanup();
  document.body.style.overflow = previousOverflow;
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

function renderTrigger() {
  render(
    <IntroVideo film={film}>
      {(open) => <button onClick={open}>Watch intro</button>}
    </IntroVideo>,
  );
  const trigger = screen.getByRole("button", { name: "Watch intro" });
  // fireEvent.click does not focus its target as a browser click would.
  trigger.focus();
  return trigger;
}

describe("IntroVideo", () => {
  it("moves focus to Close when opened", () => {
    const trigger = renderTrigger();
    expect(document.activeElement).toBe(trigger);
    expect(screen.queryByRole("dialog")).toBeNull();

    fireEvent.click(trigger);

    expect(screen.getByRole("dialog")).toBeTruthy();
    expect(document.activeElement).toBe(
      screen.getByRole("button", { name: "Close intro video" }),
    );
  });

  it.each(["", "auto"])(
    "Escape closes the dialog, returns focus, and restores overflow %j",
    (overflow) => {
      document.body.style.overflow = overflow;
      const trigger = renderTrigger();
      fireEvent.click(trigger);
      expect(screen.getByRole("dialog")).toBeTruthy();
      expect(document.body.style.overflow).toBe("hidden");

      fireEvent.keyDown(
        screen.getByRole("button", { name: "Close intro video" }),
        { key: "Escape" },
      );

      expect(screen.queryByRole("dialog")).toBeNull();
      expect(document.activeElement).toBe(trigger);
      expect(document.body.style.overflow).toBe(overflow);
    },
  );
});
