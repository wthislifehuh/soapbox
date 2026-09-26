"use client";

/**
 * A QR code for a share link, drawn as SVG in the page's own ink so it sits on
 * the paper like everything else. The encoder loads only when the panel opens.
 *
 * A QR code holds roughly 2,900 bytes at its lowest error correction; a link
 * longer than that says so instead of drawing something no phone can read.
 */

import { useEffect, useState } from "react";

const MAX_BYTES = 2_900;

export function QrCode({
  text,
  label,
  tooLong,
}: {
  text: string;
  label: string;
  tooLong: string;
}) {
  const [grid, setGrid] = useState<boolean[][] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let alive = true;
    setGrid(null);
    setFailed(false);
    if (new TextEncoder().encode(text).length > MAX_BYTES) {
      setFailed(true);
      return;
    }
    import("qrcode-generator")
      .then(({ default: qrcode }) => {
        const qr = qrcode(0, "L");
        qr.addData(text, "Byte");
        qr.make();
        const n = qr.getModuleCount();
        const rows = Array.from({ length: n }, (_, r) =>
          Array.from({ length: n }, (_, c) => qr.isDark(r, c)),
        );
        if (alive) setGrid(rows);
      })
      .catch(() => {
        if (alive) setFailed(true);
      });
    return () => {
      alive = false;
    };
  }, [text]);

  if (failed) return <p className="sb-note">{tooLong}</p>;
  if (!grid) return <div className="sb-qr sb-qr-loading" aria-hidden="true" />;

  const n = grid.length;
  const quiet = 4;
  const size = n + quiet * 2;
  // One path for every dark module keeps the SVG small.
  let d = "";
  grid.forEach((row, r) =>
    row.forEach((dark, c) => {
      if (dark) d += `M${c + quiet} ${r + quiet}h1v1h-1z`;
    }),
  );
  return (
    <svg
      className="sb-qr"
      viewBox={`0 0 ${size} ${size}`}
      role="img"
      aria-label={label}
      shapeRendering="crispEdges"
    >
      <rect width={size} height={size} className="sb-qr-paper" />
      <path d={d} className="sb-qr-ink" />
    </svg>
  );
}
