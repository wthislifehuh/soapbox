"use client";

/**
 * HomeExit — the one way out of every tool, worn at the start of the tool's own bar (owner, 2026-12-05:
 * "each inner pages have their own tool bar with a button to go back to either reading page or cat house").
 *
 * One small button, the same on every page: the cat mark and "joeee.dev". It opens two choices, the cat
 * house and the reading page. Styles: homeExit.css, in the house palette and fixed on the button itself, so
 * a tool's own skin (noir, unhinged, …) can't restyle the way home.
 */

import { HOME_URL } from "@/lib/site";
import { useEffect, useId, useRef, useState } from "react";
import "./homeExit.css";

/**
 * The ← reads as "back", so it shows only for a visitor who came from another page of this site (owner,
 * 2026-12-11); someone arriving from a search or a shared link sees just "joeee.dev".
 */
export const LAST_PATH_KEY = "joeee:last-path";

export function cameFromSite(referrer: string, host: string): boolean {
  if (!referrer) return false;
  try {
    const from = new URL(referrer).hostname.replace(/^www\./, "");
    const here = host.replace(/:\d+$/, "").replace(/^www\./, "");
    return from === here || from === "joeee.dev" || from.endsWith(".joeee.dev");
  } catch {
    return false;
  }
}

export function HomeExit({ className }: { className?: string }) {
  const [open, setOpen] = useState(false);
  // Decided after mount: the referrer only exists in the browser, so the server and first render show no arrow.
  const [back, setBack] = useState(false);
  useEffect(() => {
    let earlier: string | null = null;
    try {
      earlier = sessionStorage.getItem(LAST_PATH_KEY);
    } catch {
      // storage blocked
    }
    const movedWithinSite = !!earlier && earlier !== window.location.pathname;
    setBack(movedWithinSite || cameFromSite(document.referrer, window.location.host));
  }, []);
  const root = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onPointer = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={root} className={["hx", className].filter(Boolean).join(" ")}>
      <button
        ref={button}
        type="button"
        className="hx__btn cursor-target"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((o) => !o)}
      >
        <img
          className="hx__cat"
          src="/soapbox/icons/cat-sleeping.webp"
          alt=""
          width={24}
          height={24}
        />
        {back ? (
          <span className="hx__arrow" aria-hidden="true">
            ←
          </span>
        ) : null}
        <span>joeee.dev</span>
      </button>
      {open ? (
        <div id={menuId} className="hx__menu">
          {/* A full load for the house: it is a WebGL scene with its own pre-paint checks. */}
          <a className="hx__item cursor-target" href={`${HOME_URL}/?house`}>
            <b>The cat house</b>
            <small>walk around, poke the cat</small>
          </a>
          <a
            className="hx__item cursor-target"
            href={`${HOME_URL}/read`}
            onClick={() => setOpen(false)}
          >
            <b>The reading page</b>
            <small>everything about Joe Ee, quickly</small>
          </a>
        </div>
      ) : null}
    </div>
  );
}
