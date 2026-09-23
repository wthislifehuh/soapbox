/**
 * Interview Prep — English.
 *
 * A question with no `roles` suits every role. Role-tagged questions are
 * added to the general pool when that role is selected, never instead of it:
 * a data analyst still gets asked about conflict.
 */

import type { Prompt } from "../types";
import { prompts } from "./define";

const about = prompts("en", "interview", "about", {
  1: ["easy", "Tell me about yourself."],
  2: ["easy", "Walk me through your CV in two minutes."],
  3: ["medium", "What should I know about you that isn't on your CV?"],
  4: ["medium", "How would your last team describe you?"],
  5: ["hard", "Describe your career so far in three chapters."],
});

const behavioural = prompts("en", "interview", "behavioural", {
  1: ["easy", "Tell me about a time you learned something new quickly."],
  2: [
    "medium",
    "Tell me about a time you had to work to a very tight deadline.",
  ],
  3: ["medium", "Describe a time you went beyond what your role required."],
  4: [
    "hard",
    "Tell me about a time you had to make a decision without enough information.",
    {
      curveballs: [
        "What would have changed your decision?",
        "How did you know it was the right call afterwards?",
      ],
    },
  ],
  5: [
    "hard",
    "Describe a time you changed a process that everyone else was comfortable with.",
  ],
});

const motivation = prompts("en", "interview", "motivation", {
  1: ["easy", "Why do you want this job?"],
  2: ["easy", "What do you know about our company?"],
  3: ["medium", "Why are you leaving your current role?"],
  4: ["medium", "What kind of work gives you energy, and what drains it?"],
  5: [
    "hard",
    "Where do you want to be in five years, and how does this role get you there?",
  ],
});

const conflict = prompts("en", "interview", "conflict", {
  1: ["easy", "Tell me about a time you disagreed with a colleague."],
  2: ["medium", "Describe a time you disagreed with your manager's decision."],
  3: ["medium", "Tell me about a time you had to work with someone difficult."],
  4: [
    "hard",
    "Tell me about a time you had to say no to a senior stakeholder.",
    {
      curveballs: [
        "How did they react?",
        "Would you say no the same way again?",
      ],
    },
  ],
  5: [
    "hard",
    "Describe a conflict you handled badly, and what you would do now.",
  ],
});

const failure = prompts("en", "interview", "failure", {
  1: ["easy", "Tell me about a mistake you made at work."],
  2: ["medium", "Tell me about a project that did not go to plan."],
  3: ["medium", "What is a piece of feedback that was hard to hear?"],
  4: ["hard", "Tell me about a time you let your team down."],
  5: [
    "hard",
    "What is the biggest professional risk you have taken, and did it pay off?",
  ],
});

const leadership = prompts("en", "interview", "leadership", {
  1: ["easy", "Tell me about a time you helped a teammate improve."],
  2: ["medium", "Describe a time you led without having formal authority."],
  3: ["medium", "Tell me about a time you had to motivate a tired team."],
  4: [
    "hard",
    "Tell me about a time you had to give someone difficult feedback.",
  ],
  5: [
    "hard",
    "Describe a time you had to take the blame for something your team did.",
  ],
});

const product = prompts("en", "interview", "product", {
  1: ["easy", "What is a product you love, and why?", { roles: ["product"] }],
  2: [
    "medium",
    "How would you improve the app you use most?",
    { roles: ["product", "engineering"] },
  ],
  3: [
    "medium",
    "A key metric dropped 20% overnight. How do you investigate?",
    { roles: ["product", "data"] },
  ],
  4: [
    "hard",
    "How would you decide what to build next with only one engineer?",
    { roles: ["product"] },
  ],
  5: [
    "hard",
    "How would you design a delivery tracking page for customers who never read?",
    { roles: ["product", "ops"] },
  ],
});

const caseQ = prompts("en", "interview", "case", {
  1: [
    "medium",
    "Estimate how many cups of coffee are sold in Kuala Lumpur in a day.",
  ],
  2: [
    "medium",
    "Estimate how many parcels a city of one million people receives in a week.",
    { roles: ["ops", "data"] },
  ],
  3: [
    "hard",
    "Should a courier company open its own lockers or partner with convenience stores?",
    { roles: ["ops", "sales"] },
  ],
  4: [
    "hard",
    "Profits fell although revenue grew. How would you find out why?",
    { roles: ["data", "sales"] },
  ],
  5: [
    "medium",
    "How would you decide where to open the next branch of a café chain?",
  ],
});

const technical = prompts("en", "interview", "technical", {
  1: [
    "easy",
    "Explain the project you are proudest of to a non-technical person.",
    { roles: ["engineering", "data"] },
  ],
  2: [
    "medium",
    "Walk me through a hard bug you fixed.",
    { roles: ["engineering"] },
  ],
  3: [
    "medium",
    "Explain a model or analysis you built, and how you knew it worked.",
    { roles: ["data"] },
  ],
  4: [
    "hard",
    "Tell me about a technical decision you would reverse today.",
    { roles: ["engineering", "data"] },
  ],
  5: [
    "hard",
    "How would you explain a system outage to the leadership team?",
    { roles: ["engineering", "ops"] },
  ],
});

const closing = prompts("en", "interview", "closing", {
  1: ["easy", "Do you have any questions for us?"],
  2: ["medium", "What are your salary expectations?"],
  3: ["medium", "Why should we hire you over the other candidates?"],
  4: ["hard", "Is there anything about your application that worries you?"],
  5: ["easy", "When could you start?"],
});

export const INTERVIEW_EN: readonly Prompt[] = [
  ...about,
  ...behavioural,
  ...motivation,
  ...conflict,
  ...failure,
  ...leadership,
  ...product,
  ...caseQ,
  ...technical,
  ...closing,
];
