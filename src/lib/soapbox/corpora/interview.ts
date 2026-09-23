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
  6: ["easy", "Which three words would your friends use to describe you?"],
  7: ["medium", "What is a skill you have that tends to surprise people?"],
  8: ["hard", "Why did you choose this career, and would you choose it again?"],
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
  6: ["easy", "Tell me about something you organised from start to finish."],
  7: [
    "medium",
    "Tell me about a time you had to juggle several urgent priorities at once.",
  ],
  8: [
    "hard",
    "Tell me about a time you won back a customer who was about to leave.",
    { roles: ["sales"] },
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
  6: ["easy", "What first drew you to this industry?"],
  7: ["medium", "What would make you turn this job down?"],
  8: [
    "hard",
    "If you were offered two jobs tomorrow, how would you choose between them?",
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
  6: ["easy", "How do you usually react when someone criticises your work?"],
  7: [
    "medium",
    "Tell me about a time you helped two teammates who were not getting along.",
  ],
  8: [
    "hard",
    "Tell me about a time a customer demanded something your company could not deliver.",
    { roles: ["sales", "ops"] },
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
  6: ["easy", "What is something you used to do badly and now do well?"],
  7: [
    "medium",
    "Tell me about a time you missed a deadline. What happened next?",
  ],
  8: ["hard", "Tell me about a decision of yours that cost the company money."],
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
  6: ["easy", "How do you help a new person settle into your team?"],
  7: [
    "medium",
    "Tell me about a time you handed over work you would rather have done yourself.",
  ],
  8: [
    "hard",
    "Describe an unpopular decision you made, and how you kept the team with you.",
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
  6: [
    "easy",
    "Which app gave you the best first five minutes, and why?",
    { roles: ["product"] },
  ],
  7: [
    "medium",
    "How would you tell whether a new feature was a success?",
    { roles: ["product", "data"] },
  ],
  8: [
    "hard",
    "Your biggest customer wants a feature nobody else needs. Do you build it?",
    { roles: ["product", "sales"] },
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
  6: [
    "medium",
    "Estimate how many delivery riders are on the road in Kuala Lumpur at lunchtime.",
    { roles: ["ops", "data"] },
  ],
  7: [
    "hard",
    "A shopping mall wants shorter car park queues at weekends. How would you approach it?",
    { roles: ["ops"] },
  ],
  8: [
    "hard",
    "Should a bubble tea chain open ten small kiosks or two large shops?",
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
  6: [
    "easy",
    "How do you keep your technical skills up to date?",
    { roles: ["engineering", "data"] },
  ],
  7: [
    "medium",
    "How do you decide when your work is good enough to ship?",
    { roles: ["engineering", "data"] },
  ],
  8: [
    "hard",
    "Walk me through how you would design a system that tracks parcels in real time.",
    { roles: ["engineering"] },
  ],
});

const closing = prompts("en", "interview", "closing", {
  1: ["easy", "Do you have any questions for us?"],
  2: ["medium", "What are your salary expectations?"],
  3: ["medium", "Why should we hire you over the other candidates?"],
  4: ["hard", "Is there anything about your application that worries you?"],
  5: ["easy", "When could you start?"],
  6: ["medium", "What would you want to achieve in your first ninety days?"],
  7: ["easy", "Is there anything else you would like us to know?"],
  8: ["hard", "We think you may be overqualified. How do you respond?"],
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
