import fc from "fast-check";
import { describe, expect, it } from "vitest";
import {
  JARGON_WARN_PER_MIN,
  endedWithQuestion,
  fillers,
  hedges,
  jargonPerMinute,
  madeTheAsk,
  paceNote,
  pointFirst,
  termPosition,
  words,
  wordsPerMinute,
} from "../analysis";
import { type LevelSample, PAUSE_MIN_MS, analyseLevels } from "../audio/levels";
import { ALL_CARDS, cardById } from "../cards";
import { buildReview } from "../review";
import type { Term } from "../types";

/** A synthetic recording: quiet, then speech, gaps where asked, 50 ms frames. */
function recording(spec: {
  quietUntil: number;
  gaps: [number, number][];
  end: number;
  noise?: number;
}): LevelSample[] {
  const out: LevelSample[] = [];
  for (let t = 0; t <= spec.end; t += 50) {
    const inGap = spec.gaps.some(([a, b]) => t >= a && t < b);
    const speaking = t >= spec.quietUntil && !inGap;
    out.push({
      t,
      rms: speaking ? 0.18 + ((t / 50) % 3) * 0.01 : (spec.noise ?? 0.004),
    });
  }
  return out;
}

describe("analyseLevels", () => {
  it("finds the first sound, the long pauses, and ignores breaths", () => {
    const r = analyseLevels(
      recording({
        quietUntil: 2_300,
        gaps: [
          [10_000, 12_500],
          [20_000, 20_600],
        ],
        end: 30_000,
      }),
    );
    expect(r.firstSoundMs).toBe(2_300);
    expect(r.pauses).toHaveLength(1);
    expect(r.longestPauseMs).toBeGreaterThanOrEqual(2_400);
    expect(r.talkRatio).toBeGreaterThan(0.8);
  });

  it("adapts to a noisy room instead of calling it speech", () => {
    const r = analyseLevels(
      recording({
        quietUntil: 1_000,
        gaps: [[5_000, 7_000]],
        end: 12_000,
        noise: 0.06,
      }),
    );
    expect(r.firstSoundMs).toBe(1_000);
    expect(r.pauses).toHaveLength(1);
  });

  it("does not mistake a click for the first word", () => {
    const s = recording({ quietUntil: 3_000, gaps: [], end: 8_000 });
    s[10] = { t: 500, rms: 0.3 };
    expect(analyseLevels(s).firstSoundMs).toBe(3_000);
  });

  it("reports nothing for silence and never a negative or oversized value", () => {
    expect(
      analyseLevels(recording({ quietUntil: 99_999, gaps: [], end: 5_000 }))
        .firstSoundMs,
    ).toBeNull();
    fc.assert(
      fc.property(
        fc.array(fc.float({ min: 0, max: 1, noNaN: true }), {
          minLength: 2,
          maxLength: 300,
        }),
        (rms) => {
          const r = analyseLevels(rms.map((v, i) => ({ t: i * 50, rms: v })));
          expect(r.talkRatio).toBeGreaterThanOrEqual(0);
          expect(r.talkRatio).toBeLessThanOrEqual(1);
          for (const p of r.pauses)
            expect(p.end - p.start).toBeGreaterThanOrEqual(PAUSE_MIN_MS);
        },
      ),
      { numRuns: 150 },
    );
  });
});

describe("fillers and hedges", () => {
  it("counts English fillers, including multi-word ones", () => {
    const t = fillers(
      "Um so basically, you know, it's uh actually fine. Um.",
      "en",
    );
    expect(t.total).toBe(6);
    expect(t.byPhrase[0]).toEqual({ phrase: "um", count: 2 });
  });

  it("counts “like” only when it is not doing a job", () => {
    expect(
      fillers("I like it and it looks like rain and I would like tea", "en")
        .total,
    ).toBe(0);
    expect(fillers("It was, like, huge, like really huge", "en").total).toBe(2);
  });

  it("counts Bahasa Melayu fillers but never discourse particles", () => {
    const t = fillers(
      "Err sebenarnya kita patut lah buat benda ni kan, macam tu lah.",
      "ms",
    );
    expect(t.byPhrase.map((x) => x.phrase)).toEqual(
      expect.arrayContaining(["err", "sebenarnya", "macam"]),
    );
    expect(
      t.byPhrase.some((x) => x.phrase === "lah" || x.phrase === "kan"),
    ).toBe(false);
  });

  it("counts hedges separately", () => {
    expect(
      hedges("I think maybe we could just try it, I guess.", "en").total,
    ).toBe(4);
    expect(hedges("Saya rasa mungkin boleh.", "ms").total).toBe(2);
  });
});

describe("pace", () => {
  it("needs enough talk to be meaningful", () => {
    expect(wordsPerMinute(3, 60_000)).toBeNull();
    expect(wordsPerMinute(150, 60_000)).toBe(150);
    expect(paceNote(100)).toBe("slow");
    expect(paceNote(140)).toBe("steady");
    expect(paceNote(190)).toBe("fast");
  });
});

describe("structure heuristics", () => {
  it("spots the point up front, and not when it is buried", () => {
    expect(
      pointFirst(
        "My recommendation is that we switch suppliers because costs doubled this year.",
        "en",
      ),
    ).toBe(true);
    const buried = `${"So there is a lot of background to this situation and it goes back years ".repeat(3)}and in the end I recommend we switch.`;
    expect(pointFirst(buried, "en")).toBe(false);
    expect(
      pointFirst(
        "Cadangan saya ialah kita tukar pembekal bulan depan kerana kos naik.",
        "ms",
      ),
    ).toBe(true);
  });

  it("spots the ask at the end", () => {
    expect(
      madeTheAsk(
        "Costs are up, the fix is cheap, and what I need is approval today.",
        "en",
      ),
    ).toBe(true);
    expect(
      madeTheAsk(
        "Costs are up and the fix is cheap and that is the situation overall really.",
        "en",
      ),
    ).toBe(false);
  });

  it("spots small talk that hands the conversation back, and not a thank-you", () => {
    expect(
      endedWithQuestion("It was good, we went hiking. How about you?", "en"),
    ).toBe(true);
    expect(
      endedWithQuestion("It was good, we went hiking, thank you", "en"),
    ).toBe(false);
    expect(
      endedWithQuestion("Okey saja, balik kampung. Awak pula?", "ms"),
    ).toBe(true);
  });

  it("finds where a term first appears, as a fraction of the talk", () => {
    const pos = termPosition(
      "Let me get back to you and circle back on Friday with the numbers.",
      ["circle back", "circled back"],
    );
    expect(pos).not.toBeNull();
    expect(pos ?? 1).toBeLessThan(0.6);
    expect(termPosition("No jargon here at all.", ["circle back"])).toBeNull();
  });

  it("counts buzzwords per minute and warns past four", () => {
    const terms = ALL_CARDS.filter(
      (c): c is Term => c.kind === "term" && c.lang === "en",
    );
    const j = jargonPerMinute(
      "Synergy, synergy, leverage the synergy and ideate a game changer.",
      terms,
      60_000,
    );
    expect(j.count).toBeGreaterThan(JARGON_WARN_PER_MIN);
    expect(j.used).toEqual(
      expect.arrayContaining(["synergy", "leverage", "ideate"]),
    );
  });

  it("tokenises across hyphens and curly quotes", () => {
    expect(words("Low-hanging fruit isn’t “free”")).toEqual([
      "low",
      "hanging",
      "fruit",
      "isn't",
      "free",
    ]);
  });
});

describe("buildReview", () => {
  const terms = ALL_CARDS.filter(
    (c): c is Term => c.kind === "term" && c.lang === "en",
  );
  const levels = analyseLevels(
    recording({ quietUntil: 1_500, gaps: [], end: 20_000 }),
  );

  it("applies only the checks that mean something for the card", () => {
    const pitch = cardById("corp.pitch.001");
    const r = buildReview({
      lang: "en",
      mode: "corporate",
      card: pitch ?? null,
      transcript:
        "I recommend we automate the report. It saves two hours. What I need is approval today.",
      typed: null,
      spokeMs: 30_000,
      levels,
      terms,
    });
    expect(r.source).toBe("speech");
    expect(r.pointFirst).toBe(true);
    expect(r.ask).toBe(true);
    expect(r.questionBack).toBeNull();
    expect(r.term).toBeNull();
    expect(r.firstSoundMs).toBe(1_500);
  });

  it("checks the target word on a vocab card, and nothing about asks", () => {
    const word = cardById("voc.everyday.candid");
    const r = buildReview({
      lang: "en",
      mode: "vocab",
      card: word ?? null,
      transcript: "To be candid I had doubts.",
      typed: null,
      spokeMs: 20_000,
      levels: null,
      terms,
    });
    expect(r.term).toEqual({
      term: "candid",
      used: true,
      position: expect.any(Number),
    });
    expect(r.ask).toBeNull();
    expect(r.pointFirst).toBeNull();
    expect(r.firstSoundMs).toBeNull();
  });

  it("prefers the typed answer and reports no transcript as unknown, not zero", () => {
    const r = buildReview({
      lang: "en",
      mode: "random",
      card: null,
      transcript: null,
      typed: "Short typed answer here, um.",
      spokeMs: 30_000,
      levels: null,
      terms,
    });
    expect(r.source).toBe("typed");
    expect(r.fillers?.total).toBe(1);
    // Typing speed is not a speaking pace.
    expect(r.wpm).toBeNull();
    expect(r.pace).toBeNull();
    const none = buildReview({
      lang: "en",
      mode: "random",
      card: null,
      transcript: null,
      typed: null,
      spokeMs: 30_000,
      levels: null,
      terms,
    });
    expect(none.source).toBeNull();
    expect(none.fillers).toBeNull();
  });
});
