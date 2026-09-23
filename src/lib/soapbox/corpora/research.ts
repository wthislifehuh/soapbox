/**
 * Deep Research — English.
 *
 * Topics that reward ten minutes of reading: there is evidence on more than
 * one side, and a sharp answer takes a position. Each is phrased as the
 * question the three-minute talk answers.
 */

import type { Prompt } from "../types";
import { prompts } from "./define";

const society = prompts("en", "research", "society", {
  1: [
    "medium",
    "Does a four-day work week improve productivity, or only well-being?",
  ],
  2: ["medium", "Has remote work made cities less important?"],
  3: ["hard", "Should social media platforms verify the age of every user?"],
  4: ["hard", "Is loneliness a bigger public health problem than smoking?"],
});

const tech = prompts("en", "research", "tech", {
  1: ["medium", "Should companies use AI to screen job applications?"],
  2: [
    "medium",
    "Are electric motorcycles ready to replace petrol ones in Southeast Asia?",
  ],
  3: [
    "hard",
    "Should governments regulate AI models before or after harms appear?",
  ],
  4: [
    "hard",
    "Is open-source software a security risk or a security strength?",
  ],
});

const economy = prompts("en", "research", "economy", {
  1: ["medium", "Is the gig economy good for workers?"],
  2: ["medium", "Should minimum wage be the same across every state?"],
  3: [
    "hard",
    "Would a universal basic income work in a middle-income country?",
  ],
  4: [
    "easy",
    "Why do some cafés survive for decades while most close within five years?",
  ],
});

const environment = prompts("en", "research", "environment", {
  1: ["medium", "Is nuclear power a sensible choice for Southeast Asia?"],
  2: ["easy", "Do plastic bag charges actually reduce plastic waste?"],
  3: [
    "hard",
    "Should rich countries pay poorer countries to protect their forests?",
  ],
  4: ["medium", "Is carbon offsetting a real solution or a distraction?"],
});

const health = prompts("en", "research", "health", {
  1: ["easy", "Should sugary drinks carry a higher tax?"],
  2: ["medium", "Do fitness trackers actually make people healthier?"],
  3: ["hard", "Should mental health days be separate from sick leave?"],
  4: ["medium", "Is intermittent fasting better than simply eating less?"],
});

const education = prompts("en", "research", "education", {
  1: ["easy", "Should homework be banned in primary school?"],
  2: ["medium", "Is a university degree still worth the cost?"],
  3: ["hard", "Should students be allowed to use AI tools in exams?"],
  4: [
    "medium",
    "Are coding bootcamps a real alternative to a computer science degree?",
  ],
});

export const RESEARCH_EN: readonly Prompt[] = [
  ...society,
  ...tech,
  ...economy,
  ...environment,
  ...health,
  ...education,
];
