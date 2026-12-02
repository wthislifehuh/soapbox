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

import { Caveat, Mansalva } from "next/font/google";
import { SELECT_PICKER_CSS } from "./select-picker";
import "./soapbox.css";
// The cat-house look (2026-12-03). Imported after soapbox.css; every rule in it
// is keyed off <html data-sb-look="house">, so the classic look is untouched.
import "./soapbox.house.css";
import { LookKeeper } from "@/components/soapbox/LookKeeper";
import { LOOK_INIT_SCRIPT } from "@/lib/soapbox/look";
import { pageMetadata } from "@/lib/seo";
import { SEO } from "@/lib/seoPages";

const hand = Mansalva({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-sb-hand",
  display: "swap",
});

// The House look's fine pen notes (design system v3: Caveat for margin notes
// and short handwritten phrases).
const note = Caveat({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin", "latin-ext", "cyrillic"],
  variable: "--font-sb-note",
  display: "swap",
});

// /soapbox has no child routes, so the layout can carry the canonical.
export const metadata = pageMetadata(SEO.soapbox);

export default function SoapboxLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div
      data-cursor-targets
      className={`sb-root ${hand.variable} ${note.variable}`}
    >
      {/* Sets <html data-sb-look> before first paint, so neither look flashes. */}
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: a constant script, no user input */}
      <script dangerouslySetInnerHTML={{ __html: LOOK_INIT_SCRIPT }} />
      <LookKeeper />
      {/* Themed dropdown lists; inline because the CSS compiler can't parse them yet. */}
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: a constant stylesheet, no user input */}
      <style dangerouslySetInnerHTML={{ __html: SELECT_PICKER_CSS }} />
      {children}
    </div>
  );
}
