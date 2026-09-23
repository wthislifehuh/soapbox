/**
 * Corporate scenarios — English: Pitch It situations, Hot Seat positions and
 * Small Talk openers (plan §7.3–7.5).
 *
 * Numbered like the prompts, so ids never shift: `corp.pitch.004`.
 */

import type { Difficulty, FrameworkId, Lang, Scenario } from "../types";
import { langPrefix, pad } from "./define";

type Row =
  | readonly [Difficulty, string]
  | readonly [
      Difficulty,
      string,
      { framework?: FrameworkId; curveballs?: readonly string[] },
    ];

const PREFIX: Readonly<Record<Scenario["drill"], string>> = {
  pitch: "corp.pitch",
  hotseat: "corp.hot",
  smalltalk: "corp.talk",
};

export function scenarios(
  lang: Lang,
  drill: Scenario["drill"],
  rows: Readonly<Record<number, Row>>,
): Scenario[] {
  return Object.entries(rows).map(([n, row]) => {
    const [difficulty, text, extra] = row;
    return {
      kind: "scenario",
      id: `${langPrefix(lang)}${PREFIX[drill]}.${pad(Number(n))}`,
      lang,
      drill,
      difficulty,
      text,
      ...(extra ?? {}),
    };
  });
}

const pitch = scenarios("en", "pitch", {
  1: [
    "easy",
    "You think the team should automate the weekly report. Pitch it.",
  ],
  2: [
    "easy",
    "You want the team to try a no-meeting Wednesday for a month. Pitch it.",
  ],
  3: [
    "medium",
    "Customers keep calling to ask where their parcel is. Pitch a fix.",
  ],
  4: [
    "medium",
    "You want budget for a tool that would save each person two hours a week. Pitch it.",
  ],
  5: [
    "medium",
    "You think the company should offer a cheaper, slower delivery option. Pitch it.",
  ],
  6: [
    "hard",
    "You want to hire a contractor to clear a backlog that is hurting sales. Pitch it.",
  ],
  7: [
    "hard",
    "You believe a popular internal project should be stopped. Make the case.",
    { framework: "por" },
  ],
  8: [
    "easy",
    "You want the team to write down how-to guides for common tasks. Pitch it.",
  ],
  9: [
    "medium",
    "You think new staff should shadow a customer-facing team in their first week. Pitch it.",
  ],
  10: [
    "hard",
    "You want to move a key process from spreadsheets to a proper system. Pitch it.",
    { framework: "scqa" },
  ],
  11: [
    "medium",
    "Returns have doubled since a packaging change. Propose what to do.",
    { framework: "por" },
  ],
  12: [
    "hard",
    "You want to run a three-month trial of a four-day week in your team. Pitch it.",
  ],
  13: [
    "easy",
    "You think the team should keep one shared list of common customer questions. Pitch it.",
  ],
  14: [
    "easy",
    "You've found a coffee supplier for the office that is cheaper and tastes better. Pitch it.",
  ],
  15: [
    "medium",
    "Drivers lose twenty minutes finding parking at your biggest customer's site. Propose a fix.",
    { framework: "por" },
  ],
  16: [
    "medium",
    "You think short training videos would work better than long manuals. Pitch it.",
  ],
  17: [
    "hard",
    "You want to raise prices by 8% for the first time in three years. Make the case.",
    { framework: "scqa" },
  ],
  18: [
    "hard",
    "You believe the company should stop offering cash on delivery. Pitch it.",
  ],
});

const hotseat = scenarios("en", "hotseat", {
  1: [
    "easy",
    "Argue that the weekly team sync should become a written update.",
  ],
  2: ["medium", "Argue that the company should stop printing paper reports."],
  3: [
    "medium",
    "Argue that every project should have one named owner, not a committee.",
  ],
  4: [
    "hard",
    "Argue that your team should delay the launch by a month to fix quality.",
  ],
  5: ["hard", "Argue that the office should move to hot desks."],
  6: ["easy", "Argue that meetings should start five minutes past the hour."],
  7: [
    "medium",
    "Argue that customer support should report to the product team.",
  ],
  8: ["hard", "Argue that bonuses should be team-based, not individual."],
  9: [
    "medium",
    "Argue that every new idea should get a two-week trial before a decision.",
  ],
  10: [
    "hard",
    "Argue that the company should drop its least profitable customer.",
  ],
  11: ["easy", "Argue that every meeting invite should include an agenda."],
  12: [
    "easy",
    "Argue that the team should keep one shared calendar for annual leave.",
  ],
  13: [
    "medium",
    "Argue that staff should be free to choose their own working hours.",
  ],
  14: [
    "medium",
    "Argue that internal emails should be limited to five sentences.",
  ],
  15: [
    "hard",
    "Argue that the company should pay for staff to learn skills unrelated to their jobs.",
  ],
  16: [
    "hard",
    "Argue that your team should stop taking urgent requests that skip the queue.",
  ],
});

const smalltalk = scenarios("en", "smalltalk", {
  1: [
    "easy",
    "How was your weekend?",
    {
      curveballs: ["Oh nice, do you do that often?", "What was the best part?"],
    },
  ],
  2: ["easy", "Busy week so far?"],
  3: ["easy", "How long have you been with the team?"],
  4: [
    "medium",
    "Any plans for the long weekend?",
    {
      curveballs: [
        "Have you been there before?",
        "Balik kampung, or staying in town?",
      ],
    },
  ],
  5: ["medium", "What are you working on at the moment?"],
  6: ["easy", "Did you find the office all right?"],
  7: ["medium", "Have you tried any good places to eat around here?"],
  8: ["medium", "So how do you know the host?"],
  9: ["hard", "What do you do when you're not working?"],
  10: ["hard", "What's been the highlight of your year so far?"],
  11: ["easy", "How was the traffic this morning?"],
  12: [
    "medium",
    "Did you catch the match last night?",
    { curveballs: ["Who do you support?", "Do you play as well?"] },
  ],
  13: [
    "easy",
    "Have you had lunch yet?",
    { curveballs: ["Where did you go?", "Is it any good?"] },
  ],
  14: ["easy", "Is this your first time at one of these events?"],
  15: ["medium", "Are you going anywhere for the school holidays?"],
  16: ["medium", "How did you get into this line of work?"],
  17: ["hard", "What's something you learned recently that surprised you?"],
  18: ["hard", "What would you be doing if you weren't in this job?"],
});

export const SCENARIOS_EN: readonly Scenario[] = [
  ...pitch,
  ...hotseat,
  ...smalltalk,
];
