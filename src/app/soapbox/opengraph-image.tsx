import { PAGE } from "@/lib/site";
import { ImageResponse } from "next/og";

export const alt = PAGE.name;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TEXT = "#F4ECDD";
const MUTED = "#7E7464";
const AMBER = "#E8852A";

// No webfonts: a failed font fetch would leave a shared link with no card at all.
export default function OgImage() {
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0B0A09",
        padding: "64px 72px",
        fontFamily: "sans-serif",
        borderTop: `14px solid ${AMBER}`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
        <div style={{ fontSize: 26, fontWeight: 700, letterSpacing: "0.18em", color: TEXT }}>JOEEE.DEV / TOOLS</div>
        <div style={{ flex: 1, height: 2, background: "#2A2520" }} />
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
        <div style={{ display: "flex", fontSize: 104, fontWeight: 700, lineHeight: 1, letterSpacing: "-0.02em", color: TEXT }}>
          {PAGE.name}
          <span style={{ color: AMBER }}>_</span>
        </div>
        <div style={{ display: "flex", fontSize: 34, lineHeight: 1.35, color: MUTED }}>
          Spin a topic. Think for a few seconds. Speak.
        </div>
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <div style={{ fontSize: 20, letterSpacing: "0.12em", color: MUTED }}>FREE · IN YOUR BROWSER</div>
        <div style={{ flex: 1 }} />
        <div style={{ fontSize: 22, letterSpacing: "0.12em", color: AMBER }}>{`joeee.dev${PAGE.path}`}</div>
      </div>
    </div>,
    size,
  );
}
