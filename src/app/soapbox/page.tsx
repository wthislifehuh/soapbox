/**
 * /soapbox
 *
 * The page is the machine. There is no landing copy: the lever and the first
 * prompt are the first thing on screen (plan §5).
 */

import { SoapboxApp } from "@/components/soapbox/SoapboxApp";
import { JsonLd } from "@/components/seo/JsonLd";
import { webAppJsonLd } from "@/lib/seo";
import { SEO } from "@/lib/seoPages";
import { ToolGuide, ToolStage } from "@/components/seo/ToolGuide";
import { TOOL_GUIDES } from "@/lib/toolGuides";

export default function SoapboxPage() {
  return (
    <>
      <JsonLd data={webAppJsonLd(SEO.soapbox)} />
      <ToolStage>
        <SoapboxApp />
      </ToolStage>
      <ToolGuide guide={TOOL_GUIDES.soapbox} accent="var(--sb-amber)" />
    </>
  );
}
