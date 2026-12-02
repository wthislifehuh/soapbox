"use client";

/**
 * The look switch: "classic look" in the cat house, "cat house" in Classic.
 * A deliberate pick, so it is remembered (lib/soapbox/look.ts). It sits in
 * the footer row with Workouts, Progress and Keys, where there is room for it
 * at every width; the header has none to spare on a phone.
 */

import {
  LOOK_EVENT,
  type Look,
  currentLook,
  pickLook,
} from "@/lib/soapbox/look";
import { useEffect, useState } from "react";
import { useS } from "./strings-context";

export function LookSwitch() {
  const s = useS();
  // Null until mounted, so the server markup and the first client render agree.
  const [look, setLook] = useState<Look | null>(null);
  useEffect(() => {
    setLook(currentLook());
    const onLook = () => setLook(currentLook());
    window.addEventListener(LOOK_EVENT, onLook);
    return () => window.removeEventListener(LOOK_EVENT, onLook);
  }, []);
  if (look === null) return null;

  const toHouse = look === "classic";
  const lookTo =
    s.header.lookTo ??
    ((h: boolean) =>
      h ? "Switch to the cat house look" : "Switch to the classic look");
  const lookShort =
    s.header.lookShort ?? ((h: boolean) => (h ? "cat house" : "classic look"));

  return (
    <button
      type="button"
      className="sb-btn sb-btn-quiet sb-btn-small sb-look"
      onClick={() => pickLook(toHouse ? "house" : "classic")}
      aria-label={lookTo(toHouse)}
      title={lookTo(toHouse)}
    >
      <IconLook />
      {lookShort(toHouse)}
    </button>
  );
}

/** Two overlapping sheets: "the other page". */
function IconLook() {
  return (
    <svg
      viewBox="0 0 16 16"
      width="16"
      height="16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M3.5 4.5h7v9h-7z" />
      <path d="M6 2.5h7v9" />
    </svg>
  );
}
