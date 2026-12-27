/**
 * Renders schema.org structured data. Server component — the script is in the
 * first HTML response, which is where a crawler looks for it.
 *
 * `<` is escaped so a string field can never close the script tag early.
 */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // biome-ignore lint/security/noDangerouslySetInnerHtml: our own data, with < escaped
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
