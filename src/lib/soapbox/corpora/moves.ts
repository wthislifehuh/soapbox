/**
 * Meeting Moves — English. The situational phrases that decide whether an
 * idea survives a meeting (plan §7.2): jargon is the vocabulary, these are
 * the grammar.
 *
 * Each move has three phrasings, from firm to soft, because the right one
 * depends on who is in the room. Scenarios describe a situation only.
 */

import type { Move } from "../types";
import { slug } from "./define";

function move(
  name: string,
  phrasings: Move["phrasings"],
  mistake: string,
  scenarios: readonly string[],
): Move {
  return {
    kind: "move",
    id: `corp.move.${slug(name)}`,
    lang: "en",
    name,
    phrasings,
    mistake,
    scenarios,
  };
}

export const MOVES_EN: readonly Move[] = [
  move(
    "Open with the point",
    {
      firm: "My recommendation is that we switch suppliers. Here's why.",
      neutral: "The short version: I think we should switch suppliers.",
      soft: "I'd like to suggest we look at switching suppliers, and I'll explain why.",
    },
    "Starting with background, so the point arrives after people stop listening.",
    [
      "You have two minutes in the weekly meeting to propose a change.",
      "Your director asks, “So what do you think we should do?”",
    ],
  ),
  move(
    "Signpost",
    {
      firm: "Two things. First, the cost. Second, the timeline.",
      neutral:
        "I'll cover three points: where we are, the risk, and what I need.",
      soft: "There are a couple of things I'd like to go through, starting with cost.",
    },
    "Saying “a few things” and then delivering five, with no way to tell which one you're on.",
    [
      "You're giving a status update with several parts.",
      "You're answering a question that has two separate answers.",
    ],
  ),
  move(
    "Buy time",
    {
      firm: "Let me think about that for a second.",
      neutral: "Good question. Give me a moment to get this right.",
      soft: "That's a fair question. Can I take a second before I answer?",
    },
    "Filling the silence with “um, so, basically” while you work out what to say.",
    [
      "A senior leader asks you a question you didn't expect.",
      "A client asks for a number you need to work out.",
    ],
  ),
  move(
    "Disagree well",
    {
      firm: "I see it differently, and here's the reason.",
      neutral: "Can I offer another angle on that?",
      soft: "I might be missing something, but I have a concern about that approach.",
    },
    "Opening with “No, but…”, which makes the other person defend instead of listen.",
    [
      "A colleague proposes a plan you think will fail.",
      "Your manager makes a decision you think is wrong.",
    ],
  ),
  move(
    "Build on someone",
    {
      firm: "Building on Aisha's point, we could go further and remove the step entirely.",
      neutral:
        "To add to what Ravi said, the same thing happens in the warehouse.",
      soft: "I really like Mei's idea, and I wonder if we could also try it with suppliers.",
    },
    "Repeating someone's idea as if it were your own.",
    ["A teammate just made a good point you want to extend."],
  ),
  move(
    "Interrupt politely",
    {
      firm: "Sorry to jump in, but that date won't work for us.",
      neutral: "Can I come in on that for a second?",
      soft: "Before we move on, could I add one quick thing?",
    },
    "Waiting politely until the topic has moved on and your point no longer fits.",
    [
      "The meeting is about to agree on something you know is wrong.",
      "Someone has been talking for five minutes and time is running out.",
    ],
  ),
  move(
    "Reclaim the floor",
    {
      firm: "Let me just finish this thought.",
      neutral: "I'll get to that in a moment. Just to finish my point…",
      soft: "Happy to come back to that. Could I quickly finish this first?",
    },
    "Giving up mid-sentence and never returning to your point.",
    ["Someone interrupts you halfway through your proposal."],
  ),
  move(
    "Say “I don't know”",
    {
      firm: "I don't have that number. I'll get it to you by Thursday.",
      neutral:
        "I'm not sure, and I don't want to guess. Let me check and come back to you.",
      soft: "That's a good question and I don't have the answer yet. I'll find out.",
    },
    "Guessing, and having the guess quoted back to you later as a promise.",
    [
      "The CFO asks for a figure you don't have.",
      "A client asks a technical question outside your area.",
    ],
  ),
  move(
    "Push back on scope",
    {
      firm: "We can do that if we drop the reporting feature. Which matters more?",
      neutral: "Happy to add it. It moves the date by two weeks. Shall we?",
      soft: "I want to make this work. Could we look at what we'd move to fit it in?",
    },
    "Saying yes to everything, then missing the deadline for all of it.",
    ["A stakeholder adds a new requirement one week before launch."],
  ),
  move(
    "Deliver bad news",
    {
      firm: "Headline first: we'll miss the 15th. The new date is the 29th, and here's why.",
      neutral:
        "I have some bad news, and a plan. We're going to be two weeks late.",
      soft: "I wanted to tell you early: we've hit a problem that will affect the date.",
    },
    "Burying the bad news at the end of a long, cheerful update.",
    [
      "Your project is going to be late and your manager doesn't know yet.",
      "A delivery to a client will not arrive on time.",
    ],
  ),
  move(
    "Summarise",
    {
      firm: "So we've agreed three things: the date, the budget, and who owns it.",
      neutral: "Let me play that back. What I'm hearing is…",
      soft: "Just to check I've understood, is it fair to say…",
    },
    "Summarising your own opinion as if it were the group's decision.",
    ["A long discussion is ending and nobody has said what was decided."],
  ),
  move(
    "Make the ask",
    {
      firm: "What I need from this group is a decision on the budget today.",
      neutral: "My ask is two more people for six weeks.",
      soft: "Would you be comfortable approving a small trial?",
    },
    "Ending on “Thoughts?”, which invites discussion instead of a decision.",
    ["You've pitched an idea and need approval before you leave the room."],
  ),
  move(
    "Commit",
    {
      firm: "I'll own that, and you'll have an update by end of day Friday.",
      neutral: "Leave it with me. I'll send a summary tomorrow morning.",
      soft: "I'm happy to take that on and come back to you this week.",
    },
    "Saying “I'll look into it”, which sets no date and no owner.",
    ["A problem is raised in the meeting and someone needs to own it."],
  ),
  move(
    "Close the loop",
    {
      firm: "Following up on last week: it's done, and returns are down 12%.",
      neutral:
        "Quick update on the item from last time: we fixed it on Tuesday.",
      soft: "I wanted to come back on the question you asked last week.",
    },
    "Assuming people remember what you promised and noticed that you did it.",
    ["You finished something you promised in last week's meeting."],
  ),
];
