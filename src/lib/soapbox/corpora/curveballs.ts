/**
 * Curveballs — English. The follow-up question after your answer, or (Hot
 * Seat) the interruption during it. Plan §5, §7.3, §7.4.
 *
 * Audience pools carry each listener's lens: the CFO asks about money, the
 * engineers about who maintains it, the CEO for one sentence. From Phase 4
 * the Coach writes a curveball from what you actually said; these are the
 * static pool it falls back to.
 */

import type { Curveball, CurveballPool } from "../types";
import { pad } from "./define";

function pool(
  name: CurveballPool,
  key: string,
  texts: readonly string[],
): Curveball[] {
  return texts.map((text, i) => ({
    id: `cb.${key}.${pad(i + 1)}`,
    lang: "en",
    pool: name,
    text,
  }));
}

// Append-only: a curveball's id is its position, so new questions go at the end.

export const CURVEBALLS_EN: readonly Curveball[] = [
  ...pool("general", "general", [
    "Can you give me a specific example?",
    "What's the strongest argument against your view?",
    "Would you have said the same thing five years ago?",
    "If you had to sum that up in one sentence, what would it be?",
    "What would change your mind?",
    "Who would disagree with you, and why?",
    "What's the one thing you'd want people to remember?",
    "Is that true everywhere, or just here?",
  ]),
  ...pool("interview", "interview", [
    "What would you do differently next time?",
    "What was your part in that, specifically?",
    "How did you measure the result?",
    "What did your manager think of that?",
    "What did you learn about yourself?",
    "How would your teammates describe what happened?",
    "What was the hardest moment, and how did you handle it?",
    "Why was that the right priority at the time?",
  ]),
  ...pool("research", "research", [
    "Where does your strongest evidence come from?",
    "What's the best evidence on the other side?",
    "What would it take to prove you wrong?",
    "Who pays the cost if you're right?",
    "What should happen next, and who should do it?",
    "Does that apply to Malaysia, or mainly to other countries?",
  ]),
  ...pool("hotseat", "hotseat", [
    "Sorry, but didn't we try that last year?",
    "Hang on, who's going to pay for that?",
    "Can I stop you there? That sounds like more work for my team.",
    "How is that different from what we do now?",
    "Sorry to jump in, but what's the evidence?",
    "What happens if it doesn't work?",
    "Our biggest client won't like that. What do we tell them?",
    "Why now? We have bigger problems.",
    "Who's actually going to own this?",
    "That sounds nice in theory. What about in practice?",
    "Can you do it without extra budget?",
    "What do we stop doing to make room for this?",
  ]),
  ...pool("smalltalk", "smalltalk", [
    "Oh really? How did you get into that?",
    "That sounds fun. Would you recommend it?",
    "And what about you, how's your week been?",
    "Is that near where you live?",
    "What got you interested in that?",
    "Have you always been like that?",
    "So what's next for you?",
    "Any recommendations?",
  ]),
  ...pool("audience:manager", "manager", [
    "Why now, and what drops off your plate to make room?",
    "How much of your time will this take?",
    "What do you need from me?",
    "How will I know it's working?",
    "What happens to the team if this fails?",
  ]),
  ...pool("audience:cfo", "cfo", [
    "What does it cost, and what's the payback?",
    "What's the cheapest version of this?",
    "Is that a one-off cost or every year?",
    "What's the risk if the savings don't show up?",
    "Where does the money come from?",
  ]),
  ...pool("audience:engineers", "engineers", [
    "Who maintains it after launch?",
    "What happens when it breaks at 2 a.m.?",
    "How long will it really take to build?",
    "What does it depend on that we don't control?",
    "Have we checked this with security?",
  ]),
  ...pool("audience:client", "client", [
    "What changes for us on day one?",
    "Will this cost us more?",
    "What do we need to do differently?",
    "What if it doesn't work for us?",
    "When will we see the difference?",
  ]),
  ...pool("audience:ceo", "ceo", [
    "In one sentence, why should I care?",
    "What's the one number that proves it?",
    "What do you need from me today?",
    "What's the biggest risk?",
    "Why hasn't anyone done this already?",
  ]),
];
