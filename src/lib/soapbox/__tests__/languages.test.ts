import { describe, expect, it } from "vitest";
import {
  endedWithQuestion,
  fillers,
  pointFirst,
  registerLanguageData,
  words,
} from "../analysis";
import { recognitionLang } from "../audio/transcribe";
import { inLang } from "../cards";
import { LANG_INFO } from "../langs";
import { buildReview } from "../review";
import { contentLang } from "../session";
import { LANGS, isPackLang } from "../types";

describe("language table", () => {
  it("describes every language, and only Arabic and Urdu read right to left", () => {
    for (const lang of LANGS)
      expect(LANG_INFO[lang].name.length).toBeGreaterThan(0);
    expect(LANGS.filter((l) => LANG_INFO[l].dir === "rtl")).toEqual([
      "ar",
      "ur",
    ]);
    expect(LANGS.filter((l) => !LANG_INFO[l].spaced)).toEqual([
      "zh",
      "ja",
      "th",
    ]);
  });

  it("knows which languages come as packs", () => {
    expect(isPackLang("en")).toBe(false);
    expect(isPackLang("ms")).toBe(false);
    expect(LANGS.filter(isPackLang)).toHaveLength(11);
  });

  it("gives speech recognition each language's locale", () => {
    expect(recognitionLang("ms")).toBe("ms-MY");
    expect(recognitionLang("pt")).toBe("pt-BR");
    expect(recognitionLang("zh")).toBe("zh-CN");
    expect(recognitionLang("ur")).toBe("ur-PK");
  });
});

describe("content language", () => {
  it("keeps every mode for English and Malay, and Random only for a pack", () => {
    expect(contentLang("interview", "ms")).toBe("ms");
    expect(contentLang("random", "fr")).toBe("fr");
    expect(contentLang("corporate", "fr")).toBe("en");
    expect(contentLang("vocab", "ja")).toBe("en");
  });

  it("finds a pinned card's counterpart from any language prefix", () => {
    expect(inLang("corp.move.disagree-well", "ms")).toBe(
      "ms.corp.move.disagree-well",
    );
    expect(inLang("ms.corp.move.disagree-well", "en")).toBe(
      "corp.move.disagree-well",
    );
    // No French moves yet: the English card stands in.
    expect(inLang("corp.move.disagree-well", "fr")).toBe(
      "corp.move.disagree-well",
    );
  });
});

describe("scripts without spaces", () => {
  // Stand-in lists, so this runs without loading a pack.
  registerLanguageData("zh", {
    fillers: ["嗯", "那个"],
    hedges: ["我觉得"],
    pointCues: ["我认为"],
    askCues: ["请批准"],
    questionBack: ["你呢"],
  });

  it("segments Chinese into words instead of one long token", () => {
    const w = words("我认为我们应该换供应商", "zh");
    expect(w.length).toBeGreaterThan(3);
  });

  it("counts fillers inside unbroken text", () => {
    const t = fillers("嗯，那个，我认为，嗯……我们应该换。", "zh");
    expect(t.total).toBe(3);
    expect(t.byPhrase[0]).toEqual({ phrase: "嗯", count: 2 });
  });

  it("finds cues by substring, at the start and at the end", () => {
    expect(pointFirst("我认为我们应该换供应商，因为成本翻倍了。", "zh")).toBe(
      true,
    );
    expect(endedWithQuestion("周末我去爬山了，你呢？", "zh")).toBe(true);
  });

  it("leaves pace out where words per minute isn't comparable", () => {
    const r = buildReview({
      lang: "zh",
      mode: "random",
      card: null,
      transcript:
        "我认为我们应该换供应商，因为成本翻倍了，而且质量也下降了很多。",
      typed: null,
      spokeMs: 30_000,
      levels: null,
      terms: [],
    });
    expect(r.wpm).toBeNull();
    expect(r.pace).toBeNull();
    expect(r.wordCount).toBeGreaterThan(5);
  });
});
