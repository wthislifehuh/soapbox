/**
 * app/soapbox/layout.tsx
 *
 * Scoped layout for /soapbox, an impromptu-speaking gym.
 *
 * Like /typewright, the route owns its viewport: no site navbar, just its own
 * header with a way home and the theme switch. All styles are scoped under
 * .sb-root in soapbox.css, and the one face only this route uses (Mansalva,
 * the hand-lettered accent) is loaded here rather than in the root layout, so
 * no other page pays for it.
 *
 * `data-cursor-targets` opts the route into the site's TargetCursor, as on
 * /spinlah: every link and enabled button below locks the reticle, and the
 * global rule in globals.css keeps the OS pointer hidden over controls that
 * set their own `cursor`. The filter pills opt in with `.cursor-target`
 * themselves, so the lock frames the whole pill rather than its <select>.
 */

import localFont from "next/font/local";
import { SELECT_PICKER_CSS } from "./select-picker";
import "./soapbox.css";
// The cat-house look (2026-12-03), layered over soapbox.css, so imported after it.
import "./soapbox.house.css";
import { pageMetadata } from "@/lib/seo";
import { SEO } from "@/lib/seoPages";

// next/font/local names the font family after this const, so the full-coverage file gets its own
// name: a plain `hand` would clash with the latin-only Mansalva other components load as `hand`.
const handFull = localFont({
  src: "../../fonts/mansalva/mansalva-full-400.woff",
  weight: "400",
  variable: "--font-sb-hand",
  display: "swap",
  // Full-coverage files are 3-7x the latin woff2: fetch only rendered weights (follow-up: one woff2 built from google/fonts sources).
  preload: false,
});

// The House look's fine pen notes (design system v3: Caveat for margin notes
// and short handwritten phrases).
const noteFull = localFont({
  src: [
    { path: "../../fonts/caveat/caveat-full-400.woff", weight: "400" },
    { path: "../../fonts/caveat/caveat-full-500.woff", weight: "500" },
    { path: "../../fonts/caveat/caveat-full-600.woff", weight: "600" },
    { path: "../../fonts/caveat/caveat-full-700.woff", weight: "700" },
  ],
  variable: "--font-sb-note",
  display: "swap",
  // Full-coverage files are 3-7x the latin woff2: fetch only rendered weights (follow-up: one woff2 built from google/fonts sources).
  preload: false,
});

// /soapbox has no child routes, so the layout can carry the canonical.
export const metadata = pageMetadata(SEO.soapbox);

export default function SoapboxLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      data-cursor-targets
      className={`sb-root ${handFull.variable} ${noteFull.variable}`}
    >
      {/* Themed dropdown lists; inline because the CSS compiler can't parse them yet. */}
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: a constant stylesheet, no user input */}
      <style dangerouslySetInnerHTML={{ __html: SELECT_PICKER_CSS }} />
      {children}
    </div>
  );
}
