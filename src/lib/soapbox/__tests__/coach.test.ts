// @vitest-environment jsdom
import fc from "fast-check";
import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  forgetAllKeys,
  getKey,
  isRemembered,
  loadCoachSettings,
  saveCoachSettings,
  setKey,
} from "../coach/keys";
import {
  type CoachInput,
  TRANSCRIPT_MAX_WORDS,
  capTranscript,
  userMessage,
} from "../coach/prompt";
import { CoachError, classify } from "../coach/providers/types";
import { listModels, runCoach } from "../coach/run";
import {
  COACH_SCHEMA,
  parseCoach,
  toShares,
  validateCoach,
} from "../coach/schema";

// ── mocked SDKs: record what each adapter sends ───────────────────────────
const calls: Record<string, unknown[]> = {
  gemini: [],
  anthropic: [],
  openai: [],
};
let reply = "";

vi.mock("@google/genai", () => ({
  GoogleGenAI: class {
    constructor(opts: unknown) {
      calls.gemini.push({ ctor: opts });
    }
    models = {
      list: async (p: unknown) => {
        calls.gemini.push({ list: p });
        return {
          page: [
            {
              name: "models/gemini-9-flash",
              displayName: "Gemini 9 Flash",
              supportedActions: ["generateContent"],
            },
            {
              name: "models/gemini-9-flash-tts",
              supportedActions: ["generateContent"],
            },
            {
              name: "models/text-embedding-9",
              supportedActions: ["embedContent"],
            },
          ],
        };
      },
      generateContent: async (p: unknown) => {
        calls.gemini.push({ generate: p });
        return { text: reply, candidates: [{ finishReason: "STOP" }] };
      },
    };
  },
}));

vi.mock("@anthropic-ai/sdk", () => ({
  default: class {
    constructor(opts: unknown) {
      calls.anthropic.push({ ctor: opts });
    }
    models = {
      list: async () => ({
        data: [{ id: "claude-haiku-4-5", display_name: "Claude Haiku 4.5" }],
      }),
    };
    messages = {
      create: async (p: unknown) => {
        calls.anthropic.push({ create: p });
        return {
          stop_reason: "end_turn",
          content: [{ type: "text", text: reply }],
        };
      },
    };
  },
}));

vi.mock("openai", () => ({
  default: class {
    constructor(opts: unknown) {
      calls.openai.push({ ctor: opts });
    }
    models = {
      list: async () => ({
        data: [
          { id: "gpt-9" },
          { id: "gpt-9-audio" },
          { id: "text-embedding-3" },
        ],
      }),
    };
    chat = {
      completions: {
        create: async (p: unknown) => {
          calls.openai.push({ create: p });
          return {
            choices: [
              {
                finish_reason: "stop",
                message: { content: reply, refusal: null },
              },
            ],
          };
        },
      },
    };
  },
}));

const GOOD = {
  headline: "Lead with the recommendation.",
  grammar: [
    {
      before: "me and my seatmate was talking",
      after: "my seatmate and I were talking",
      why: "A plural subject takes a plural verb.",
    },
    { before: "It was fine", after: "it was fine", why: "Only case changed." },
  ],
  structure: { open: 30, body: 60, close: 12, note: "The close is rushed." },
  fillerTip: "Pause instead of saying um.",
  confidenceTip: "Cut I guess and end on a full stop.",
  framework: [
    { beat: "Point", present: true, quote: "I think we should switch" },
    { beat: "Example", present: false, quote: "" },
  ],
  pointFirst: { ok: true, note: "Your point landed in the first sentence." },
  ask: { applies: false, ok: false, note: "" },
  termUse: [],
  strengths: ["Clear opener", "Concrete number", "A third one"],
  fixes: ["Add one example."],
  tighterVersion:
    "We should switch suppliers. Costs doubled. Approve it today.",
  curveball: "What happens to the current contract?",
};

const INPUT: CoachInput = {
  lang: "en",
  mode: "random",
  source: "speech",
  drill: null,
  prompt: "Roast subscription services.",
  framework: { name: "PREP", beats: ["Point", "Reason", "Example", "Point"] },
  audience: null,
  term: null,
  transcript: "I think subscriptions are a tax on forgetting.",
  metrics: {
    spokeMs: 42_000,
    targetMs: 60_000,
    wordsPerMinute: 130,
    fillers: 2,
    firstWordMs: 1_800,
  },
};

describe("coach schema", () => {
  it("is the strict subset: every object closes and requires all its properties", () => {
    const walk = (node: unknown) => {
      if (!node || typeof node !== "object") return;
      const n = node as Record<string, unknown>;
      if (n.type === "object") {
        expect(n.additionalProperties).toBe(false);
        expect(Object.keys(n.properties as object).sort()).toEqual(
          [...(n.required as string[])].sort(),
        );
      }
      expect(Array.isArray(n.type)).toBe(false);
      expect(n).not.toHaveProperty("anyOf");
      for (const v of Object.values(n)) walk(v);
    };
    walk(COACH_SCHEMA);
  });

  it("turns the wire shape into the result: empty quote is null, no ask, lists capped at two", () => {
    const r = validateCoach(GOOD);
    expect(r?.framework[1].quote).toBeNull();
    expect(r?.ask).toBeNull();
    expect(r?.strengths).toHaveLength(2);
    const pitch = validateCoach({
      ...GOOD,
      ask: { applies: true, ok: true, note: "You asked for approval." },
    });
    expect(pitch?.ask).toEqual({ ok: true, note: "You asked for approval." });
  });

  it("keeps real grammar fixes, drops ones that change nothing, and evens the shares to 100", () => {
    const r = validateCoach(GOOD);
    expect(r?.grammar).toEqual([GOOD.grammar[0]]);
    const st = r?.structure;
    expect(st ? st.open + st.body + st.close : 0).toBe(100);
    expect(toShares(1, 1, 1)).toEqual({ open: 34, body: 33, close: 33 });
    expect(toShares(0, 0, 0)).toBeNull();
    expect(toShares(-5, "x", 50)).toEqual({ open: 0, body: 0, close: 100 });
    expect(
      validateCoach({
        ...GOOD,
        structure: { open: 0, body: 0, close: 0, note: "x" },
      }),
    ).toBeNull();
    expect(validateCoach({ ...GOOD, fillerTip: "" })).toBeNull();
  });

  it("rejects a reply that is missing a piece or has the wrong types", () => {
    expect(validateCoach({ ...GOOD, headline: "" })).toBeNull();
    expect(
      validateCoach({
        ...GOOD,
        framework: [{ beat: "Point", present: "yes", quote: "" }],
      }),
    ).toBeNull();
    expect(
      validateCoach({ ...GOOD, ask: { applies: true, ok: true, note: "" } }),
    ).toBeNull();
    const { curveball: _, ...noCurveball } = GOOD;
    expect(validateCoach(noCurveball)).toBeNull();
    fc.assert(
      fc.property(fc.anything(), (x) => {
        const r = validateCoach(x);
        if (r) expect(r.strengths.length).toBeLessThanOrEqual(2);
      }),
    );
  });

  it("parses JSON with or without a code fence, and nothing else", () => {
    expect(parseCoach(JSON.stringify(GOOD))?.headline).toBe(GOOD.headline);
    expect(
      parseCoach(`\`\`\`json\n${JSON.stringify(GOOD)}\n\`\`\``)?.headline,
    ).toBe(GOOD.headline);
    expect(parseCoach("Sure! Here is your feedback.")).toBeNull();
  });
});

describe("coach prompt", () => {
  it("caps the transcript and says so", () => {
    const long = "word ".repeat(TRANSCRIPT_MAX_WORDS + 50);
    const c = capTranscript(long);
    expect(c.capped).toBe(true);
    expect(c.text.split(" ")).toHaveLength(TRANSCRIPT_MAX_WORDS);
    expect(capTranscript("short one").capped).toBe(false);
  });

  it("carries the facts and the words, never audio", () => {
    const m = userMessage(INPUT);
    expect(m).toContain('"framework"');
    expect(m).toContain("tax on forgetting");
    expect(m).toContain('"secondsToFirstWord": 1.8');
    expect(m).toContain('"wordsPerMinute": 130');
  });

  it("sends no pace for a typed answer, and says it was typed", () => {
    const m = userMessage({ ...INPUT, source: "typed" });
    expect(m).toContain('"source": "typed"');
    expect(m).toContain('"wordsPerMinute": null');
  });
});

describe("errors", () => {
  it("maps every provider's failures to one set", () => {
    expect(classify({ status: 401 })).toBe("bad-key");
    expect(
      classify({
        status: 400,
        message: "API key not valid. Please pass a valid API key.",
      }),
    ).toBe("bad-key");
    expect(classify({ status: 403 })).toBe("no-access");
    expect(classify({ status: 404 })).toBe("model");
    expect(
      classify({ status: 429, message: "RESOURCE_EXHAUSTED: quota exceeded" }),
    ).toBe("rate-limit");
    expect(
      classify({
        status: 429,
        message: "You exceeded your current quota: insufficient_quota",
      }),
    ).toBe("credit");
    expect(
      classify({ status: 400, message: "Your credit balance is too low" }),
    ).toBe("credit");
    expect(classify(new TypeError("Failed to fetch"))).toBe("network");
    expect(classify(new CoachError("refused"))).toBe("refused");
  });
});

describe("adapters (mocked SDKs)", () => {
  beforeEach(() => {
    for (const k of Object.keys(calls)) calls[k] = [];
    reply = JSON.stringify(GOOD);
  });

  it("Gemini: lists text models only, sends the schema as JSON, key in the client", async () => {
    const models = await listModels("gemini", "k-test");
    expect(models.map((m) => m.id)).toEqual(["gemini-9-flash"]);
    const r = await runCoach("gemini", "k-test", "gemini-9-flash", INPUT);
    expect(r.headline).toBe(GOOD.headline);
    const gen = calls.gemini.find(
      (c) => (c as { generate?: unknown }).generate,
    ) as {
      generate: { model: string; config: Record<string, unknown> };
    };
    expect(gen.generate.model).toBe("gemini-9-flash");
    expect(gen.generate.config.responseMimeType).toBe("application/json");
    expect(gen.generate.config.responseJsonSchema).toBe(COACH_SCHEMA);
    expect(calls.gemini[0]).toEqual({ ctor: { apiKey: "k-test" } });
  });

  it("Claude: browser flag on, json_schema output format", async () => {
    await runCoach("anthropic", "k", "claude-haiku-4-5", INPUT);
    expect(
      (calls.anthropic[0] as { ctor: { dangerouslyAllowBrowser: boolean } })
        .ctor.dangerouslyAllowBrowser,
    ).toBe(true);
    const create = (
      calls.anthropic[1] as { create: { output_config: unknown } }
    ).create;
    expect(create.output_config).toEqual({
      format: { type: "json_schema", schema: COACH_SCHEMA },
    });
  });

  it("OpenAI: chat models only, strict json_schema", async () => {
    expect((await listModels("openai", "k")).map((m) => m.id)).toEqual([
      "gpt-9",
    ]);
    await runCoach("openai", "k", "gpt-9", INPUT);
    const create = (
      calls.openai.at(-1) as {
        create: { response_format: { json_schema: { strict: boolean } } };
      }
    ).create;
    expect(create.response_format.json_schema.strict).toBe(true);
  });

  it("a reply in the wrong shape is an error, not a half result", async () => {
    reply = '{"headline": "Only this"}';
    await expect(runCoach("gemini", "k", "m", INPUT)).rejects.toMatchObject({
      kind: "shape",
    });
  });
});

describe("key store", () => {
  beforeEach(() => {
    forgetAllKeys();
    window.localStorage.clear();
  });

  it("holds keys in memory unless asked to remember", () => {
    setKey("gemini", "k1", false);
    expect(getKey("gemini")).toBe("k1");
    expect(isRemembered("gemini")).toBe(false);
    expect(window.localStorage.length).toBe(0);
    setKey("gemini", "k1", true);
    expect(window.localStorage.getItem("soapbox:v1:coach-key:gemini")).toBe(
      "k1",
    );
    forgetAllKeys();
    expect(getKey("gemini")).toBeNull();
    expect(window.localStorage.length).toBe(0);
  });

  it("remembers the provider and model per provider, and ignores junk", () => {
    saveCoachSettings({
      provider: "anthropic",
      models: { anthropic: "claude-haiku-4-5" },
    });
    expect(loadCoachSettings()).toEqual({
      provider: "anthropic",
      models: { anthropic: "claude-haiku-4-5" },
    });
    window.localStorage.setItem(
      "soapbox:v1:coach",
      '{"provider":"skynet","models":{"gemini":42}}',
    );
    expect(loadCoachSettings()).toEqual({ provider: "gemini", models: {} });
  });
});
