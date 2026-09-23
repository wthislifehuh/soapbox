import fc from "fast-check";
import { describe, expect, it } from "vitest";
import { findForm, mentions, normalizePhrase } from "../match";

describe("mentions", () => {
  it("matches whole words only", () => {
    expect(mentions("I'll ping you later", ["ping"])).toBe(true);
    expect(mentions("Shipping is late", ["ping"])).toBe(false);
    expect(mentions("Pinging the team", ["ping"])).toBe(false);
    expect(mentions("Our KPIs are up", ["KPI"])).toBe(false);
    expect(mentions("Our KPIs are up", ["KPI", "KPIs"])).toBe(true);
  });

  it("treats hyphens and spaces as the same thing", () => {
    expect(mentions("the low hanging fruit first", ["low-hanging fruit"])).toBe(
      true,
    );
    expect(mentions("a follow-up call", ["follow up"])).toBe(true);
    expect(mentions("we need a level   set", ["level-set"])).toBe(true);
  });

  it("ignores case and curly apostrophes", () => {
    expect(mentions("Let’s CIRCLE BACK", ["circle back"])).toBe(true);
    expect(mentions("the ball's in your court", ["ball’s in your court"])).toBe(
      true,
    );
  });

  it("handles punctuation inside a form", () => {
    expect(mentions("TL;DR: we're on track", ["TL;DR"])).toBe(true);
    expect(mentions("the (draft) plan", ["(draft)"])).toBe(true);
  });

  it("treats letters outside ASCII as word characters", () => {
    expect(mentions("kita guna macam biasa", ["macam"])).toBe(true);
    expect(mentions("café culture", ["caf"])).toBe(false);
  });

  it("never matches an empty form", () => {
    expect(mentions("anything", ["", "   "])).toBe(false);
  });

  it("reports which form matched", () => {
    expect(
      findForm("We circled back on Friday", ["circle back", "circled back"]),
    ).toBe("circled back");
    expect(findForm("Nothing here", ["circle back"])).toBeNull();
  });

  it("never matches a form glued inside a longer word, always matches it standing alone", () => {
    const word = fc.stringMatching(/^[a-z]{1,8}$/);
    fc.assert(
      fc.property(word, word, word, (before, form, after) => {
        // No spaces: the whole string is one word, and it is longer than the form.
        expect(mentions(`${before}${form}${after}`, [form])).toBe(false);
        expect(mentions(`${before} ${form} ${after}`, [form])).toBe(true);
        expect(mentions(`${before}, ${form}.`, [form])).toBe(true);
      }),
      { numRuns: 200 },
    );
  });
});

describe("normalizePhrase", () => {
  it("is idempotent", () => {
    fc.assert(
      fc.property(fc.string(), (text) => {
        expect(normalizePhrase(normalizePhrase(text))).toBe(
          normalizePhrase(text),
        );
      }),
      { numRuns: 200 },
    );
  });
});
