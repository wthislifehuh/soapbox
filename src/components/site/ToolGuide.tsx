/**
 * The "how it works" and questions block under the tool, drawn as the cat's
 * field notebook. Server component: the tool itself is a client app whose first
 * HTML is mostly controls, so this is the part a crawler can read. Each answer
 * folds under its question in a native <details>, which still carries the
 * answer in the HTML. The FAQPage JSON-LD is built from the same copy.
 */

import localFont from "next/font/local";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/site/JsonLd";
import type { GuideCopy } from "@/lib/site";
import "./tool-guide.css";

// The notebook's handwriting. Not preloaded: the notes are always below the fold.
const hand = localFont({
  src: "../../fonts/mansalva/mansalva-latin-400.woff2",
  weight: "400",
  variable: "--font-tg-hand",
  display: "swap",
  preload: false,
});
const pen = localFont({
  src: [
    { path: "../../fonts/caveat/caveat-latin-var.woff2", weight: "500" },
    { path: "../../fonts/caveat/caveat-latin-var.woff2", weight: "700" },
  ],
  variable: "--font-tg-pen",
  display: "swap",
  preload: false,
});

/** Decorative art: hidden from assistive tech, lazy, never dragged. */
function Deco({ name, w, h, className }: { name: string; w: number; h: number; className: string }) {
  return (
    <img
      className={className}
      src={`/soapbox/notes/${name}.webp`}
      alt=""
      aria-hidden="true"
      width={w}
      height={h}
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
}

/** A hand-drawn ink ring around a step number; never quite closes. */
function InkRing() {
  return (
    <svg className="tg__ring" viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path d="M30.5 6.2C40.8 8.3 45.6 17.9 43.4 27.6 41.1 37.8 31.4 43.9 21.6 42.1 11.2 40.2 4.6 30.9 6.3 20.6 7.9 11.1 15.8 4.9 25.8 5.4 31.9 5.7 36.4 8.6 38.9 11.4" />
    </svg>
  );
}

interface ToolGuideProps {
  guide: GuideCopy;
}

export function ToolGuide({ guide }: ToolGuideProps) {
  const headingId = `tg-${guide.id}`;
  const half = Math.ceil(guide.faqs.length / 2);
  const columns = [guide.faqs.slice(0, half), guide.faqs.slice(half)];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: guide.faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <section
      className={`tg ${hand.variable} ${pen.variable}`}
      aria-labelledby={headingId}
    >
      <JsonLd data={faqJsonLd} />
      <div className="tg__inner">
        <div className="tg__page">
        <Deco name="washi-sage" w={360} h={92} className="tg__washi tg__washi--l" />
        <Deco name="washi-rose" w={360} h={95} className="tg__washi tg__washi--r" />
        <p className="tg__kicker">
          <Deco name="paw-stamp" w={160} h={147} className="tg__paw" />
          Field notes
        </p>
        <h2 id={headingId} className="tg__title">
          {guide.heading}
        </h2>
        <p className="tg__lede">{guide.lede}</p>

        <ol className="tg__steps">
          {guide.steps.map((step, i) => (
            <li key={step} className="tg__step">
              <span className="tg__num" aria-hidden="true">
                <InkRing />
                {i + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>

        <div className="tg__qhead">
          <h2 className="tg__subtitle">Questions people ask</h2>
          <Deco name="cat-peek" w={420} h={221} className="tg__peek" />
        </div>
        {/* Two independent columns rather than one grid: an answer opening in
            a grid stretches its whole row and leaves a gap beside it, while a
            column only grows itself. Reading order stays left, then right. */}
        <div className="tg__faq">
          {columns.map((col) => (
            <div key={col[0]?.q ?? "empty"} className="tg__faq-col">
              {col.map((f) => (
            <details key={f.q} className="tg__qa">
              {/* A heading inside <summary> is valid HTML, and keeps each
                  question in the page outline while its answer is folded. */}
              <summary className="tg__summary cursor-target">
                <h3 className="tg__q">{f.q}</h3>
                <span className="tg__toggle" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="tg__a">{f.a}</p>
            </details>
              ))}
            </div>
          ))}
        </div>

        {guide.related.length > 0 && (
          <nav className="tg__related" aria-label="Related tools">
            <Deco name="postage-cat" w={197} h={220} className="tg__stamp" />
            <span className="tg__related-label">Also on joeee.dev</span>
            <ul>
              {guide.related.map((tool) => (
                <li key={tool.href}>
                  <a href={tool.href} className="tg__link cursor-target">
                    {tool.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <Deco name="ink-blot" w={160} h={135} className="tg__blot" />
        <Deco name="cat-scribe" w={424} h={520} className="tg__scribe" />
        </div>
      </div>
    </section>
  );
}

/** The tool's first screen: at least one viewport tall, so the notes always start below the fold. */
export function ToolStage({ children }: { children: ReactNode }) {
  return <div className="tg-stage">{children}</div>;
}
