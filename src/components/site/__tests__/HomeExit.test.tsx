// @vitest-environment jsdom
import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vitest";
import { HomeExit, LAST_PATH_KEY, cameFromSite } from "../HomeExit";

describe("cameFromSite", () => {
  it.each([
    ["https://joeee.dev/read", "joeee.dev", true],
    ["https://www.joeee.dev/", "joeee.dev", true],
    ["https://archive.joeee.dev/x", "joeee.dev", true],
    ["http://localhost:3005/read", "localhost:3005", true],
    ["https://www.google.com/search?q=qr", "joeee.dev", false],
    ["https://notjoeee.dev/", "joeee.dev", false],
    ["https://joeee.dev.evil.com/", "joeee.dev", false],
    ["", "joeee.dev", false],
    ["not a url", "joeee.dev", false],
  ])("%s on %s → %s", (referrer, host, expected) => {
    expect(cameFromSite(referrer, host)).toBe(expected);
  });
});

describe("HomeExit arrow", () => {
  const arrow = () => screen.getByRole("button", { name: /joeee\.dev/ }).querySelector(".hx__arrow");
  const setReferrer = (value: string) =>
    Object.defineProperty(document, "referrer", { value, configurable: true });

  afterEach(() => {
    cleanup();
    sessionStorage.clear();
    setReferrer("");
  });

  it("shows no arrow for a visitor from outside the site", () => {
    setReferrer("https://www.google.com/");
    render(<HomeExit />);
    expect(arrow()).toBeNull();
  });

  it("shows the arrow when the visitor came from a joeee.dev page", () => {
    setReferrer("https://joeee.dev/read");
    render(<HomeExit />);
    expect(arrow()).not.toBeNull();
  });

  it("shows the arrow after moving between pages in this tab", () => {
    sessionStorage.setItem(LAST_PATH_KEY, "/read");
    render(<HomeExit />);
    expect(arrow()).not.toBeNull();
  });

  it("a reload of the same page is not counted as coming from the site", () => {
    sessionStorage.setItem(LAST_PATH_KEY, window.location.pathname);
    render(<HomeExit />);
    expect(arrow()).toBeNull();
  });
});
