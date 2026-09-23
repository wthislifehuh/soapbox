/**
 * Does this text use that phrase? The one matcher behind "did you use the
 * term", "did you use the word", and the content test that every example
 * sentence actually contains its own headword.
 *
 * Three rules, each one a bug it prevents:
 *
 *   - Whole words only. "ping" must not fire on "shipping", and "KPI" must not
 *     fire on "KPIs" unless "KPIs" is a listed form. The boundary is any
 *     Unicode letter or digit, so Bahasa Melayu text behaves the same way.
 *   - Hyphens and spaces are the same thing. A transcript never contains a
 *     hyphen, so "low-hanging fruit" has to match "low hanging fruit".
 *   - Curly and straight apostrophes are the same thing, and case is ignored.
 */

const DASHES_AND_SPACE = /[\s‐-―-]+/g;
const CURLY_QUOTES = /[‘’ʼ]/g;

/** Lowercase, straight apostrophes, and one space wherever a dash or run of spaces was. */
export function normalizePhrase(text: string): string {
  return text
    .toLowerCase()
    .replace(CURLY_QUOTES, "'")
    .replace(DASHES_AND_SPACE, " ")
    .trim();
}

function escapeRegExp(text: string): string {
  return text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function formPattern(form: string): RegExp {
  const body = escapeRegExp(normalizePhrase(form));
  return new RegExp(`(?<![\\p{L}\\p{N}])${body}(?![\\p{L}\\p{N}])`, "u");
}

const patternCache = new Map<string, RegExp>();

function cachedPattern(form: string): RegExp {
  let pattern = patternCache.get(form);
  if (!pattern) {
    pattern = formPattern(form);
    patternCache.set(form, pattern);
  }
  return pattern;
}

/** The first form that appears in the text, or null. */
export function findForm(
  text: string,
  forms: readonly string[],
): string | null {
  const haystack = normalizePhrase(text);
  for (const form of forms) {
    if (normalizePhrase(form).length === 0) continue;
    if (cachedPattern(form).test(haystack)) return form;
  }
  return null;
}

export function mentions(text: string, forms: readonly string[]): boolean {
  return findForm(text, forms) !== null;
}
