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

import { Mansalva } from "next/font/google";
import { SELECT_PICKER_CSS } from "./select-picker";
import "./soapbox.css";
import { pageMetadata } from "@/lib/seo";
import { SEO } from "@/lib/seoPages";

const hand = Mansalva({
  weight: "400",
  subsets: ["latin", "latin-ext"],
  variable: "--font-sb-hand",
  display: "swap",
});

// /soapbox has no child routes, so the layout can carry the canonical.
export const metadata = pageMetadata(SEO.soapbox);

export default function SoapboxLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <div data-cursor-targets className={`sb-root ${hand.variable}`}>
      {/* Themed dropdown lists; inline because the CSS compiler can't parse them yet. */}
      {/* biome-ignore lint/security/noDangerouslySetInnerHtml: a constant stylesheet, no user input */}
      <style dangerouslySetInnerHTML={{ __html: SELECT_PICKER_CSS }} />
      {children}
    </div>
  );
}
