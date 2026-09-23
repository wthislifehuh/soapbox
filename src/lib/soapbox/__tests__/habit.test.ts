// @vitest-environment jsdom
import fc from "fast-check";
import { beforeEach, describe, expect, it } from "vitest";
import { cardById } from "../cards";
import {
  dailyCardId,
  dayKey,
  dayNumber,
  formatDay,
  previousDay,
  streak,
} from "../daily";
import {
  HISTORY_MAX,
  type RepRecord,
  clearSoapboxData,
  dailyDays,
  finishes,
  loadHistory,
  median,
  sanitizeRecord,
  saveHistory,
  series,
  toRecord,
  upsertRecord,
} from "../history";
import { buildReceipt } from "../receipt";
import type { Review } from "../review";
import { EN, MS } from "../strings";

const REVIEW: Review = {
  source: "speech",
  wordCount: 150,
  wpm: 150,
  pace: "steady",
  fillers: { total: 3, byPhrase: [{ phrase: "um", count: 3 }] },
  hedges: { total: 0, byPhrase: [] },
  firstSoundMs: 2_100,
  longestPauseMs: 1_400,
  pauseCount: 1,
  pointFirst: true,
  ask: null,
  questionBack: null,
  term: null,
  jargon: null,
};

function rec(at: number, over: Partial<RepRecord> = {}): RepRecord {
  return {
    ...toRecord({
      at,
      lang: "en",
      mode: "random",
      card: "rnd.001",
      spokeMs: 60_000,
      targetMs: 60_000,
      review: REVIEW,
      daily: null,
    }),
    ...over,
  };
}

describe("progress log", () => {
  beforeEach(() => window.localStorage.clear());

  it("turns a review into a line, with rates only when the talk was long enough", () => {
    const r = rec(1);
    expect(r.finish).toBe("on-time");
    expect(r.fillersPerMin).toBe(3);
    expect(r.firstSoundMs).toBe(2_100);
    const short = toRecord({
      at: 2,
      lang: "en",
      mode: "random",
      card: null,
      spokeMs: 5_000,
      targetMs: 60_000,
      review: REVIEW,
      daily: null,
    });
    expect(short.fillersPerMin).toBeNull();
    expect(short.finish).toBe("short");
  });

  it("updates the same rep instead of adding a second line, and caps the log", () => {
    let list = upsertRecord([], rec(10, { wpm: null }));
    list = upsertRecord(list, rec(10, { wpm: 140 }));
    expect(list).toHaveLength(1);
    expect(list[0].wpm).toBe(140);
    for (let i = 0; i < HISTORY_MAX + 20; i++)
      list = upsertRecord(list, rec(100 + i));
    expect(list).toHaveLength(HISTORY_MAX);
    expect(list[0].at).toBe(120);
  });

  it("reads series oldest first and skips reps without the metric", () => {
    const list = [
      rec(1, { wpm: 120 }),
      rec(2, { wpm: null }),
      rec(3, { wpm: 160 }),
    ];
    expect(series(list, "wpm")).toEqual([120, 160]);
    expect(series(list, "wpm", 1)).toEqual([160]);
    expect(finishes(list)).toEqual(["on-time", "on-time", "on-time"]);
    expect(median([3, 1, 2])).toBe(2);
    expect(median([1, 2, 3, 4])).toBe(2.5);
    expect(median([])).toBeNull();
  });

  it("round-trips through storage and drops lines that don't parse", () => {
    saveHistory([rec(1), rec(2, { daily: "2026-09-24" })]);
    const raw = JSON.parse(
      window.localStorage.getItem("soapbox:v1:history") ?? "[]",
    );
    raw.push({ at: "yesterday" }, null, { ...raw[0], at: 3, mode: "karaoke" });
    window.localStorage.setItem("soapbox:v1:history", JSON.stringify(raw));
    const back = loadHistory();
    expect(back.map((r) => r.at)).toEqual([1, 2]);
    expect([...dailyDays(back)]).toEqual(["2026-09-24"]);
    expect(sanitizeRecord({ ...rec(4), daily: "not a day" })?.daily).toBeNull();
  });

  it("never lets a stored value through with the wrong shape", () => {
    fc.assert(
      fc.property(fc.anything(), (x) => {
        const r = sanitizeRecord(x);
        if (r === null) return;
        expect(Number.isFinite(r.at)).toBe(true);
        expect(["short", "on-time", "over"]).toContain(r.finish);
      }),
      { numRuns: 200 },
    );
  });

  it("clears only Soapbox's own keys", () => {
    window.localStorage.setItem("soapbox:v1:prefs", "{}");
    window.localStorage.setItem("soapbox:v1:notes:x", "{}");
    window.localStorage.setItem("typewright:v1:history", "[]");
    expect(clearSoapboxData()).toBe(2);
    expect(window.localStorage.getItem("typewright:v1:history")).toBe("[]");
    expect(window.localStorage.getItem("soapbox:v1:prefs")).toBeNull();
  });
});

describe("Daily Soapbox", () => {
  it("turns the day over at midnight in Malaysia, not UTC", () => {
    // 23:30 UTC on the 23rd is 07:30 on the 24th in Kuala Lumpur.
    expect(dayKey(new Date("2026-09-23T23:30:00Z"))).toBe("2026-09-24");
    expect(dayKey(new Date("2026-09-23T15:59:00Z"))).toBe("2026-09-23");
    expect(dayKey(new Date("2026-09-23T16:00:00Z"))).toBe("2026-09-24");
  });

  it("walks days back across months and years", () => {
    expect(previousDay("2026-03-01")).toBe("2026-02-28");
    expect(previousDay("2027-01-01")).toBe("2026-12-31");
    expect(dayNumber("1970-01-02")).toBe(1);
  });

  it("gives everyone the same prompt for a day and language", () => {
    const a = dailyCardId("2026-09-24", "en");
    expect(a).toBe(dailyCardId("2026-09-24", "en"));
    const card = a ? cardById(a) : undefined;
    expect(card?.kind).toBe("prompt");
    expect(card?.lang).toBe("en");
    const ms = dailyCardId("2026-09-24", "ms");
    expect(ms ? cardById(ms)?.lang : null).toBe("ms");
  });

  it("doesn't repeat a prompt within a run of days shorter than the deck", () => {
    const start = dayNumber("2026-01-01");
    const seen = new Set<string>();
    // 60 days is well under the deck size, but it can straddle a cycle
    // boundary, so allow at most the one overlap a reshuffle can cause.
    let repeats = 0;
    for (let d = 0; d < 60; d++) {
      const key = new Date((start + d) * 86_400_000).toISOString().slice(0, 10);
      const id = dailyCardId(key, "en");
      if (!id) throw new Error("no daily");
      if (seen.has(id)) repeats++;
      seen.add(id);
    }
    expect(repeats).toBeLessThanOrEqual(1);
  });

  it("counts a streak up to today, or up to yesterday while today is open", () => {
    const days = new Set(["2026-09-21", "2026-09-22", "2026-09-23"]);
    expect(streak(days, "2026-09-24")).toEqual({
      current: 3,
      best: 3,
      doneToday: false,
    });
    days.add("2026-09-24");
    expect(streak(days, "2026-09-24").current).toBe(4);
    expect(streak(days, "2026-09-26").current).toBe(0);
    expect(
      streak(new Set(["2026-09-01", "2026-09-02", "2026-09-10"]), "2026-09-10"),
    ).toEqual({
      current: 1,
      best: 2,
      doneToday: true,
    });
  });

  it("formats the day in the page's language", () => {
    expect(formatDay("2026-09-24", "en")).toMatch(/^24 Sep/);
    expect(formatDay("2026-09-24", "ms")).toMatch(/^24 /);
  });
});

describe("share card", () => {
  const input = {
    prompt: "The best advice you ignored",
    day: "24 Sep 2026",
    stamp: "24/09/2026 08:15",
    spokeMs: 72_000,
    targetMs: 120_000,
    finish: "short" as const,
    firstSoundMs: 2_100,
    wpm: null,
    fillers: 3,
    streak: 4,
    url: "https://joeee.dev/soapbox?p=rnd.001",
  };

  it("prints the prompt, the numbers it has, and the link back", () => {
    const lines = buildReceipt(input, EN);
    const text = JSON.stringify(lines);
    expect(text).toContain("The best advice you ignored");
    expect(text).toContain("1:12 of 2:00");
    expect(text).toContain("4 days in a row");
    expect(text).toContain("https://joeee.dev/soapbox?p=rnd.001");
    expect(
      lines.some((l) => l.kind === "row" && l.left === EN.receipt.pace),
    ).toBe(false);
    expect(lines[1]).toEqual({
      kind: "kicker",
      text: "Daily Soapbox · 24 Sep 2026",
    });
  });

  it("falls back to a rep card when it isn't the daily, and speaks Malay in Malay", () => {
    const lines = buildReceipt({ ...input, day: null, streak: null }, MS);
    expect(lines[1]).toEqual({
      kind: "kicker",
      text: "Kad pusingan · 24/09/2026 08:15",
    });
    expect(JSON.stringify(lines)).toContain("daripada");
    expect(JSON.stringify(lines)).not.toContain(MS.receipt.streak);
  });
});
