"use client";

/**
 * Keeps <html data-sb-look> right for /soapbox's whole stay.
 *
 * The inline script in the layout sets it before first paint on a full page
 * load. A client-side move into /soapbox doesn't run inline scripts, so this
 * applies the look on mount too, and takes it off again on the way out. It
 * lives in the layout (not the Header) because the Header unmounts during a
 * rep, and the look must not.
 */

import { applyLook, clearLook, readLook } from "@/lib/soapbox/look";
import { useEffect } from "react";

export function LookKeeper() {
  useEffect(() => {
    applyLook(readLook());
    return clearLook;
  }, []);
  return null;
}
