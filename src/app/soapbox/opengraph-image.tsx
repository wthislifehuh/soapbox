import { OG_SIZE, renderOgCard } from "@/lib/ogCard";
import { SEO } from "@/lib/seoPages";

const page = SEO.soapbox;

export const alt = page.name;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function OgImage() {
  return renderOgCard({
    kicker: "JOEEE.DEV / TOOLS",
    title: page.name,
    subtitle: "Spin a topic. Think for a few seconds. Speak.",
    path: page.path,
  });
}
