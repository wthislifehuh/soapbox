/**
 * /soapbox
 *
 * The page is the machine. There is no landing copy: the lever and the first
 * prompt are the first thing on screen.
 */

import { JsonLd } from "@/components/site/JsonLd";
import { ToolGuide, ToolStage } from "@/components/site/ToolGuide";
import { SoapboxApp } from "@/components/soapbox/SoapboxApp";
import { GUIDE, WEB_APP_JSON_LD } from "@/lib/site";

export default function SoapboxPage() {
  return (
    <>
      <JsonLd data={WEB_APP_JSON_LD} />
      <ToolStage>
        <SoapboxApp />
      </ToolStage>
      <ToolGuide guide={GUIDE} />
    </>
  );
}
