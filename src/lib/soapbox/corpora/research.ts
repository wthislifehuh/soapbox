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
  5: ["medium", "Should city centres be closed to private cars?"],
  6: ["hard", "Should public transport be free to use?"],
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
  5: [
    "medium",
    "Will self-driving vehicles make roads safer within the next ten years?",
  ],
  6: [
    "hard",
    "Should people own, and be paid for, the data they create online?",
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
  5: ["medium", "Is buy now, pay later good or bad for young shoppers?"],
  6: [
    "hard",
    "Should governments cap the price of basics like rice and cooking oil?",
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
  5: ["easy", "Is sorting your recycling at home worth the effort?"],
  6: ["hard", "Should flying be taxed more heavily to cut carbon emissions?"],
});

const health = prompts("en", "research", "health", {
  1: ["easy", "Should sugary drinks carry a higher tax?"],
  2: ["medium", "Do fitness trackers actually make people healthier?"],
  3: ["hard", "Should mental health days be separate from sick leave?"],
  4: ["medium", "Is intermittent fasting better than simply eating less?"],
  5: ["medium", "Is working from home better or worse for people's health?"],
  6: ["hard", "Should junk food adverts aimed at children be banned?"],
});

const education = prompts("en", "research", "education", {
  1: ["easy", "Should homework be banned in primary school?"],
  2: ["medium", "Is a university degree still worth the cost?"],
  3: ["hard", "Should students be allowed to use AI tools in exams?"],
  4: [
    "medium",
    "Are coding bootcamps a real alternative to a computer science degree?",
  ],
  5: ["medium", "Should secondary schools start later in the morning?"],
  6: [
    "hard",
    "Should big school exams be replaced by assessment throughout the year?",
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
