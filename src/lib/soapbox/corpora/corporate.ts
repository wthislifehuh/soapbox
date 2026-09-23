/**
 * Corporate terms for the Jargon Drill — English.
 *
 * Plan: §7.1
 *
 * The register tag is the point of this file. The drill exists to make people
 * sound clear in meetings, not to make them sound like a LinkedIn post, so
 * every term says when to use it, when not to, and what to say instead.
 *
 * `scenarios` describe a situation only. The UI adds "use <term>".
 */

import type { Register, Term } from "../types";
import { slug } from "./define";

interface TermInput {
  register: Register;
  meaning: string;
  plain: string;
  use: string;
  avoid: string;
  example: string;
  scenarios: readonly string[];
  forms?: readonly string[];
  pairs?: readonly string[];
}

function term(name: string, t: TermInput): Term {
  return {
    kind: "term",
    id: `corp.term.${slug(name)}`,
    lang: "en",
    term: name,
    forms: [name, ...(t.forms ?? [])],
    register: t.register,
    meaning: t.meaning,
    plainEnglish: t.plain,
    useWhen: t.use,
    avoidWhen: t.avoid,
    example: t.example,
    scenarios: t.scenarios,
    ...(t.pairs ? { pairsWith: t.pairs } : {}),
  };
}

const workhorse: Term[] = [
  term("action item", {
    register: "workhorse",
    meaning: "A specific task someone owns after the meeting.",
    plain: "a task with an owner",
    use: "Closing a discussion: name the task, the owner and the date.",
    avoid: "Nobody is named. An action item without an owner is a wish.",
    example:
      "So the action item is mine: I'll send the revised quote by Thursday.",
    forms: ["action items"],
    scenarios: ["The meeting is ending and nobody has said who does what."],
    pairs: ["next steps", "ownership"],
  }),
  term("blocker", {
    register: "workhorse",
    meaning: "The thing stopping progress.",
    plain: "what's stopping us",
    use: "Stand-ups and status updates, followed by what would unblock it.",
    avoid: "It's really just a delay you could solve yourself.",
    example: "The only blocker is legal sign-off on the contract.",
    forms: ["blockers"],
    scenarios: [
      "In the daily stand-up, your work is stuck waiting on another team.",
    ],
    pairs: ["dependency", "sign-off"],
  }),
  term("bandwidth", {
    register: "workhorse",
    meaning: "Time or capacity to take something on.",
    plain: "time",
    use: "Saying honestly whether you can take on more work.",
    avoid: "You mean you don't want to. Say so, kindly.",
    example: "I don't have the bandwidth this week, but I can start on Monday.",
    scenarios: [
      "Your manager asks if you can take on an extra report this week, and you're full.",
    ],
    pairs: ["trade-off"],
  }),
  term("stakeholder", {
    register: "workhorse",
    meaning: "Someone affected by, or deciding on, the work.",
    plain: "the people who care about this",
    use: "Naming whose agreement or input the work needs.",
    avoid: "You could just say who. “Finance” beats “stakeholders”.",
    example: "Before we commit, which stakeholders need to see this?",
    forms: ["stakeholders"],
    scenarios: [
      "A new project is about to start and nobody has asked who else needs to agree.",
    ],
    pairs: ["alignment", "in the loop"],
  }),
  term("deliverable", {
    register: "workhorse",
    meaning: "The concrete thing that will be handed over.",
    plain: "what we hand over",
    use: "Agreeing exactly what “done” looks like.",
    avoid: "There's a simpler noun: report, deck, feature.",
    example: "The deliverable is a two-page summary, not a full report.",
    forms: ["deliverables"],
    scenarios: [
      "A client's request is fuzzy and you need to pin down what they will receive.",
    ],
  }),
  term("follow up", {
    register: "workhorse",
    meaning: "To check on or continue something later.",
    plain: "check back",
    use: "Committing to come back with an answer, with a date.",
    avoid: "It's a polite way to never reply.",
    example: "I'll follow up with the numbers by Friday.",
    forms: [
      "follow-up",
      "follow-ups",
      "followed up",
      "following up",
      "follows up",
    ],
    scenarios: ["You're asked a question you can't answer in the meeting."],
    pairs: ["circle back"],
  }),
  term("heads-up", {
    register: "workhorse",
    meaning: "An early warning.",
    plain: "a warning",
    use: "Flagging a risk before it becomes a problem.",
    avoid: "The thing has already happened. That's news, not a heads-up.",
    example: "Quick heads-up: the supplier may be a week late.",
    forms: ["heads up"],
    scenarios: [
      "You've just heard a delivery might slip and your manager doesn't know yet.",
    ],
  }),
  term("in the loop", {
    register: "workhorse",
    meaning: "Kept informed.",
    plain: "kept updated",
    use: "Promising to share updates with someone.",
    avoid: "It's a way to add ten people to an email thread.",
    example: "I'll keep you in the loop as the vendor replies.",
    scenarios: [
      "A colleague from another team asks how your project is going and wants updates.",
    ],
    pairs: ["visibility"],
  }),
  term("KPI", {
    register: "workhorse",
    meaning: "Key performance indicator: a number the work is judged by.",
    plain: "the number that matters",
    use: "Saying which number an idea will move.",
    avoid: "You haven't said which KPI. Name the number.",
    example: "The KPI we're trying to move is repeat orders.",
    forms: ["KPIs", "key performance indicator"],
    scenarios: ["Your manager asks how you'll know if your idea worked."],
  }),
  term("going forward", {
    register: "workhorse",
    meaning: "From now on.",
    plain: "from now on",
    use: "Introducing a change to how things will work.",
    avoid: "It's used to skip over what went wrong.",
    example: "Going forward, every release gets a second reviewer.",
    scenarios: [
      "A mistake happened last week and you're announcing how it won't happen again.",
    ],
  }),
  term("on my radar", {
    register: "workhorse",
    meaning: "Something you're aware of and watching.",
    plain: "I know about it",
    use: "Reassuring someone that an issue is being watched.",
    avoid: "It means “I'll do nothing”. Say when you'll act.",
    example: "It's on my radar, and I'll look at it after the launch.",
    forms: ["on our radar", "on your radar"],
    scenarios: [
      "Someone raises a small issue you already know about but can't fix today.",
    ],
  }),
  term("on the same page", {
    register: "workhorse",
    meaning: "In agreement, with the same understanding.",
    plain: "agreeing",
    use: "Checking understanding before moving on.",
    avoid: "It's used to push past real disagreement.",
    example: "Before we move on, are we on the same page about the date?",
    scenarios: ["Two people just described the deadline differently."],
    pairs: ["alignment", "level-set"],
  }),
  term("ownership", {
    register: "workhorse",
    meaning: "Being the person responsible for an outcome.",
    plain: "being responsible",
    use: "Stating clearly who is accountable.",
    avoid: "It's handed out without the authority to act.",
    example: "I'll take ownership of the migration and report weekly.",
    scenarios: [
      "A task has been passed around three people and nobody is sure who is responsible.",
    ],
    pairs: ["action item"],
  }),
  term("ping", {
    register: "workhorse",
    meaning: "A short message.",
    plain: "a quick message",
    use: "Low-stakes follow-ups.",
    avoid: "It's urgent. Then call.",
    example: "I'll ping you when the draft is ready.",
    forms: ["pinged", "pinging", "pings"],
    scenarios: ["A teammate wants to know when your draft is ready."],
  }),
  term("pushback", {
    register: "workhorse",
    meaning: "Disagreement or resistance.",
    plain: "disagreement",
    use: "Naming resistance honestly, and what it's about.",
    avoid: "You're using it to make a reasonable objection sound hostile.",
    example: "We got some pushback from sales on the new pricing.",
    forms: ["push back", "pushed back", "pushing back", "pushes back"],
    scenarios: [
      "You need to tell your manager that another team didn't like the plan.",
    ],
  }),
  term("quick win", {
    register: "workhorse",
    meaning: "A small, fast, visible improvement.",
    plain: "an easy improvement",
    use: "Proposing something cheap that builds momentum.",
    avoid: "It's used to avoid the real, hard problem.",
    example: "A quick win would be removing the second approval step.",
    forms: ["quick wins"],
    scenarios: ["A new team needs to show progress in its first two weeks."],
    pairs: ["low-hanging fruit"],
  }),
  term("scope creep", {
    register: "workhorse",
    meaning: "A project slowly growing beyond what was agreed.",
    plain: "the project quietly getting bigger",
    use: "Flagging new requests that weren't in the plan.",
    avoid: "The change is small and genuinely helps. Not everything is creep.",
    example: "This is scope creep; can we add it to phase two instead?",
    scenarios: [
      "A client keeps adding “just one more small thing” to a fixed-price project.",
    ],
    pairs: ["trade-off"],
  }),
  term("TL;DR", {
    register: "workhorse",
    meaning: "The short version.",
    plain: "in short",
    use: "Opening a long update with the headline.",
    avoid: "Speaking to someone senior who may not know it. Say “in short”.",
    example: "TL;DR: we're on track, with one risk.",
    forms: ["TLDR", "TL DR"],
    scenarios: [
      "You have to summarise a long email thread for someone who just joined.",
    ],
    pairs: ["bottom line"],
  }),
  term("trade-off", {
    register: "workhorse",
    meaning: "What you give up to get something else.",
    plain: "what we give up",
    use: "Making a choice visible instead of pretending it's free.",
    avoid: "There isn't one. Don't invent drama.",
    example: "The trade-off is speed: we launch later but with fewer bugs.",
    forms: ["trade-offs", "tradeoff", "tradeoffs"],
    scenarios: [
      "Your manager wants the feature faster, and faster means fewer tests.",
    ],
    pairs: ["bandwidth", "scope creep"],
  }),
  term("visibility", {
    register: "workhorse",
    meaning: "Being able to see what's happening.",
    plain: "knowing what's going on",
    use: "Asking for or offering status information.",
    avoid: "It means “credit for my work”. Say that instead.",
    example:
      "We need better visibility of stock levels before we promise dates.",
    scenarios: [
      "Customers keep getting wrong delivery dates because nobody can see the stock.",
    ],
    pairs: ["in the loop"],
  }),
  term("EOD", {
    register: "workhorse",
    meaning: "End of the working day.",
    plain: "by the end of today",
    use: "Setting a clear same-day deadline.",
    avoid: "Time zones differ. Give the time.",
    example: "I'll have the draft to you by EOD.",
    forms: ["end of day", "end of the day"],
    scenarios: ["A client asks when they'll get the revised proposal."],
  }),
  term("sync", {
    register: "workhorse",
    meaning: "A short meeting to share updates.",
    plain: "a quick meeting",
    use: "Proposing a short, focused catch-up.",
    avoid: "An email would do.",
    example: "Can we do a ten-minute sync before the client call?",
    forms: ["synced", "syncing", "syncs"],
    scenarios: [
      "You need five minutes with a colleague before a big client call.",
    ],
    pairs: ["touch base"],
  }),
  term("dependency", {
    register: "workhorse",
    meaning: "Something your work needs from someone else first.",
    plain: "something we're waiting on",
    use: "Planning: naming what must happen first.",
    avoid: "You're using it to blame another team vaguely.",
    example: "Our main dependency is the payment team's new API.",
    forms: ["dependencies"],
    scenarios: ["A leader asks why your timeline depends on another team."],
    pairs: ["blocker"],
  }),
  term("sign-off", {
    register: "workhorse",
    meaning: "Formal approval.",
    plain: "approval",
    use: "Saying whose approval is needed and when.",
    avoid: "Nobody actually has to approve it.",
    example: "We need sign-off from finance before we order.",
    forms: ["sign off", "signed off", "signing off", "signs off"],
    scenarios: [
      "You're ready to buy new equipment but haven't been approved yet.",
    ],
  }),
  term("next steps", {
    register: "workhorse",
    meaning: "What happens after the meeting.",
    plain: "what happens now",
    use: "Ending every meeting.",
    avoid: "The list has no names or dates.",
    example: "Let's agree next steps: Aisha drafts, I review, we send Friday.",
    forms: ["next step"],
    scenarios: [
      "A good discussion is ending and nobody has summarised what happens now.",
    ],
    pairs: ["action item"],
  }),
  term("roadmap", {
    register: "workhorse",
    meaning: "A plan of what will be done, roughly when.",
    plain: "the plan",
    use: "Showing order and timing of work.",
    avoid: "It's treated as a promise when it's a guess.",
    example: "It's on the roadmap for the third quarter.",
    forms: ["roadmaps"],
    scenarios: ["A customer asks when a feature they want will arrive."],
  }),
  term("hard stop", {
    register: "workhorse",
    meaning: "A fixed time you must leave, whatever happens.",
    plain: "I have to leave at",
    use: "At the start of a meeting, so people know how long they have you.",
    avoid: "You say it at the end, already halfway out of the door.",
    example: "I have a hard stop at three, so let's take the decision first.",
    forms: ["hard stops"],
    scenarios: [
      "A client call looks likely to overrun and you must leave at five.",
    ],
    pairs: ["next steps"],
  }),
  term("out of scope", {
    register: "workhorse",
    meaning: "Not part of what was agreed for this piece of work.",
    plain: "not part of this job",
    use: "Declining a request that wasn't in the plan, and saying where it could go instead.",
    avoid: "It's used to refuse something small that would clearly help.",
    example:
      "Mobile support is out of scope for this phase, but we can quote for it.",
    forms: ["out-of-scope"],
    scenarios: [
      "A client asks for an extra monthly report that isn't in the contract.",
    ],
    pairs: ["scope creep", "trade-off"],
  }),
  term("escalate", {
    register: "workhorse",
    meaning: "To pass a problem to someone with the authority to solve it.",
    plain: "take it higher",
    use: "You've tried to fix it at your level and need a decision from above.",
    avoid:
      "It's your first move. Talk to the person before going over their head.",
    example:
      "If the vendor hasn't replied by noon, I'll escalate it to their account manager.",
    forms: ["escalates", "escalated", "escalating", "escalation"],
    scenarios: [
      "A supplier has ignored three emails and your launch depends on them.",
    ],
    pairs: ["blocker"],
  }),
  term("retro", {
    register: "workhorse",
    meaning:
      "A meeting after a project or sprint about what went well and what to change.",
    plain: "a look back",
    use: "Proposing an honest review once a piece of work is finished.",
    avoid: "Nothing changes afterwards. Then it's only a complaints session.",
    example: "Let's hold a retro on Friday while the launch is still fresh.",
    forms: ["retros", "retrospective", "retrospectives"],
    scenarios: [
      "A project has just finished late and the team wants to avoid the same mistakes.",
    ],
    pairs: ["action item"],
  }),
  term("stand-up", {
    register: "workhorse",
    meaning:
      "A short daily meeting where each person shares progress and problems.",
    plain: "the daily check-in",
    use: "Keeping daily updates short: done, doing, stuck.",
    avoid: "It turns into a thirty-minute problem-solving session.",
    example: "I'll raise the login issue at stand-up tomorrow.",
    forms: ["standup", "stand-ups", "standups"],
    scenarios: [
      "You have under a minute to give your update in the daily team meeting.",
    ],
    pairs: ["blocker", "sync"],
  }),
  term("ETA", {
    register: "workhorse",
    meaning:
      "Estimated time of arrival: when something is expected to be ready.",
    plain: "when it'll be ready",
    use: "Asking for, or giving, a realistic delivery time.",
    avoid: "You don't know yet. Say when you'll know instead.",
    example: "What's the ETA on the revised design?",
    forms: ["ETAs"],
    scenarios: ["A customer asks when their replacement part will arrive."],
    pairs: ["EOD"],
  }),
  term("sanity check", {
    register: "workhorse",
    meaning:
      "A quick look to confirm something makes sense before it goes further.",
    plain: "a quick check",
    use: "Asking a colleague to glance at your work for obvious errors.",
    avoid:
      "You really need a full review. Don't dress a big ask up as a small one.",
    example: "Could you give these numbers a sanity check before I send them?",
    forms: [
      "sanity-check",
      "sanity checks",
      "sanity checked",
      "sanity checking",
    ],
    scenarios: [
      "You're about to send a price list to a client and want a second pair of eyes.",
    ],
  }),
  term("bottleneck", {
    register: "workhorse",
    meaning: "The one step that slows down everything after it.",
    plain: "the slowest step",
    use: "Pointing to where a process gets stuck, with evidence.",
    avoid: "You're using it to blame a person. Talk about the step.",
    example:
      "Approval is the bottleneck: orders wait two days for one signature.",
    forms: ["bottlenecks"],
    scenarios: [
      "Orders pile up every Monday and you think you know which step causes it.",
    ],
    pairs: ["blocker", "workaround"],
  }),
  term("headcount", {
    register: "workhorse",
    meaning: "The number of people in a team, or the budget to hire one more.",
    plain: "people",
    use: "Talking plainly about how many people the work needs.",
    avoid: "You're talking about real colleagues. People aren't a number.",
    example:
      "We can hit the target, but only with one more headcount in support.",
    scenarios: [
      "Your director asks why the team can't take on a new client without hiring.",
    ],
    pairs: ["bandwidth"],
  }),
  term("on track", {
    register: "workhorse",
    meaning: "Progressing as planned.",
    plain: "going to plan",
    use: "Status updates, ideally with the date you're on track for.",
    avoid: "You're hoping it's on track. Say what you've checked.",
    example: "We're on track for the 15th, with one small risk.",
    forms: ["on-track"],
    scenarios: [
      "Your director stops you in the corridor and asks how the project is going.",
    ],
    pairs: ["at risk"],
  }),
  term("at risk", {
    register: "workhorse",
    meaning: "Likely to miss a date or a goal unless something changes.",
    plain: "might slip",
    use: "Flagging early that a date is in danger, and what would save it.",
    avoid: "It's already late. Then say so.",
    example: "The launch date is at risk unless we get the designs by Monday.",
    forms: ["at-risk"],
    scenarios: [
      "A key supplier is behind and your delivery date now looks shaky.",
    ],
    pairs: ["on track", "heads-up"],
  }),
  term("workaround", {
    register: "workhorse",
    meaning: "A temporary way around a problem until it's properly fixed.",
    plain: "a temporary fix",
    use: "Keeping work moving while the real fix is on its way.",
    avoid: "It quietly becomes permanent. Say when the real fix arrives.",
    example:
      "The workaround is to export the file by hand until the bug is fixed.",
    forms: ["workarounds", "work-around"],
    scenarios: [
      "The billing system is down and customers still need their invoices today.",
    ],
    pairs: ["blocker"],
  }),
  term("caveat", {
    register: "workhorse",
    meaning: "A warning or condition attached to what you've just said.",
    plain: "one condition",
    use: "Being honest about the limits of a number or a promise.",
    avoid: "Your caveats outnumber your points. Lead with the answer.",
    example:
      "It should save money, with one caveat: the first month costs more.",
    forms: ["caveats"],
    scenarios: [
      "You're sharing a promising result from a test with only twenty customers.",
    ],
  }),
  term("handover", {
    register: "workhorse",
    meaning: "Passing your work, and what you know about it, to someone else.",
    plain: "passing it on",
    use: "Before leave or a move, with notes on what's still open.",
    avoid: "It's a single email sent on your last afternoon.",
    example: "I'll write a handover note before my leave starts on Friday.",
    forms: [
      "handovers",
      "hand-over",
      "hand over",
      "handed over",
      "handing over",
    ],
    scenarios: [
      "You're going on two weeks' leave in the middle of a client project.",
    ],
    pairs: ["in the loop"],
  }),
  term("FYI", {
    register: "workhorse",
    meaning: "For your information: no action needed.",
    plain: "just so you know",
    use: "Sharing something useful that needs no reply.",
    avoid: "You actually need them to act. Then ask them directly.",
    example: "FYI, the client moved Thursday's call to 10 a.m.",
    scenarios: [
      "You've heard news that changes a colleague's week, but they don't need to do anything.",
    ],
    pairs: ["heads-up"],
  }),
];

const handy: Term[] = [
  term("circle back", {
    register: "handy",
    meaning: "To return to a topic later, once there's more information.",
    plain: "come back to this",
    use: "You genuinely will follow up. Say when.",
    avoid: "It's a polite way to never answer.",
    example: "Let me circle back on that by Friday.",
    forms: ["circled back", "circling back", "circles back"],
    scenarios: ["Your manager asks for a number you don't have yet."],
    pairs: ["follow up", "take it offline"],
  }),
  term("deep dive", {
    register: "handy",
    meaning: "A detailed look at one topic.",
    plain: "a detailed look",
    use: "Proposing focused time on one problem.",
    avoid: "It's used to make reading a report sound impressive.",
    example: "Can we do a deep dive on why returns went up?",
    forms: ["deep-dive", "deep dives", "deep diving"],
    scenarios: [
      "A worrying number came up in the monthly review and nobody knows why.",
    ],
  }),
  term("low-hanging fruit", {
    register: "handy",
    meaning: "The easiest wins, done first.",
    plain: "the easy stuff",
    use: "Prioritising cheap, obvious improvements.",
    avoid: "It implies the hard problem can be ignored.",
    example:
      "The low-hanging fruit is fixing the broken links on the order page.",
    scenarios: [
      "You're asked where to start on a messy process with many problems.",
    ],
    pairs: ["quick win"],
  }),
  term("move the needle", {
    register: "handy",
    meaning: "To make a noticeable, measurable difference.",
    plain: "make a real difference",
    use: "Arguing an idea is worth doing because of its impact.",
    avoid: "You can't say which number moves.",
    example:
      "Changing the button colour won't move the needle; free delivery will.",
    forms: ["moves the needle", "moved the needle", "moving the needle"],
    scenarios: [
      "The team is debating two ideas and one is much more impactful.",
    ],
    pairs: ["KPI"],
  }),
  term("alignment", {
    register: "handy",
    meaning: "Everyone agreeing on the goal and the plan.",
    plain: "agreement",
    use: "Naming that people need to agree before work starts.",
    avoid: "It's a meeting about having a meeting.",
    example:
      "We need alignment with marketing before the launch date is public.",
    forms: ["aligned", "align"],
    scenarios: [
      "Two departments are planning different launch dates for the same product.",
    ],
    pairs: ["stakeholder", "on the same page"],
  }),
  term("level-set", {
    register: "handy",
    meaning: "Bring everyone to the same starting understanding.",
    plain: "recap the basics",
    use: "Opening a meeting where people have different context.",
    avoid: "Everyone already knows. It wastes the first five minutes.",
    example: "Let me quickly level-set on where the project is.",
    forms: ["level set", "level-setting", "level setting"],
    scenarios: [
      "Half the room is new to the project and half has been on it for months.",
    ],
    pairs: ["on the same page"],
  }),
  term("north star", {
    register: "handy",
    meaning: "The one goal everything else serves.",
    plain: "the main goal",
    use: "Settling a debate by pointing at the shared goal.",
    avoid: "Every project has three of them.",
    example:
      "Our north star is on-time delivery; let's judge both options on that.",
    scenarios: [
      "The team is arguing over features and has lost sight of the goal.",
    ],
  }),
  term("parking lot", {
    register: "handy",
    meaning: "A list of topics to handle later, so the meeting stays on track.",
    plain: "a later list",
    use: "Politely stopping a tangent without dismissing it.",
    avoid: "Nothing in the parking lot ever comes back.",
    example:
      "Good point; let's put it in the parking lot and cover it Thursday.",
    scenarios: [
      "A colleague starts a long tangent in a meeting with ten minutes left.",
    ],
  }),
  term("pivot", {
    register: "handy",
    meaning: "To change direction.",
    plain: "change course",
    use: "Explaining a deliberate change of plan.",
    avoid: "It's used to make a failure sound strategic.",
    example: "We're going to pivot from walk-in customers to corporate orders.",
    forms: ["pivoted", "pivoting", "pivots"],
    scenarios: [
      "Your plan isn't working and you're proposing a different approach.",
    ],
  }),
  term("runway", {
    register: "handy",
    meaning: "Time or money left before you must act.",
    plain: "time left",
    use: "Explaining how urgent a decision is.",
    avoid: "The audience isn't familiar with startup language.",
    example: "We have about three months of runway before the contract ends.",
    scenarios: [
      "You need to explain why a decision can't wait until next quarter.",
    ],
  }),
  term("table stakes", {
    register: "handy",
    meaning: "The minimum needed just to compete.",
    plain: "the bare minimum",
    use: "Separating must-haves from differentiators.",
    avoid: "You're dismissing work the team is proud of.",
    example:
      "Live tracking is table stakes now; it won't win us customers by itself.",
    scenarios: [
      "Someone proposes a feature as a big selling point, but every competitor has it.",
    ],
  }),
  term("take it offline", {
    register: "handy",
    meaning: "Discuss it separately, later, with fewer people.",
    plain: "talk about this separately",
    use: "A detail only matters to two people in the room.",
    avoid: "It's a way to avoid an uncomfortable question.",
    example:
      "That's a detail for the two of us; let's take it offline after this.",
    forms: ["take this offline", "taking it offline", "took it offline"],
    scenarios: [
      "Two people are debating a technical detail while eight others wait.",
    ],
    pairs: ["parking lot", "circle back"],
  }),
  term("touch base", {
    register: "handy",
    meaning: "A short check-in.",
    plain: "check in",
    use: "Proposing a light, short catch-up.",
    avoid: "It becomes an hour-long meeting.",
    example: "Let's touch base on Wednesday to see how the trial is going.",
    forms: ["touched base", "touching base"],
    scenarios: ["A trial has started and you want to check progress midweek."],
    pairs: ["sync"],
  }),
  term("win-win", {
    register: "handy",
    meaning: "Good for both sides.",
    plain: "good for both of us",
    use: "Framing a proposal around the other side's benefit.",
    avoid: "It's only good for you.",
    example: "It's a win-win: you get faster delivery and we fill our trucks.",
    forms: ["win win"],
    scenarios: ["You're proposing a deal to a partner company."],
  }),
  term("bottom line", {
    register: "handy",
    meaning: "The most important point, or the final result.",
    plain: "the main point",
    use: "Opening or closing with the one thing that matters.",
    avoid: "You say it, then keep talking for two minutes.",
    example: "The bottom line: we can launch on time if we drop one feature.",
    scenarios: ["The CEO has thirty seconds and wants your conclusion."],
    pairs: ["TL;DR"],
  }),
  term("big picture", {
    register: "handy",
    meaning: "The overall situation, not the details.",
    plain: "the overall view",
    use: "Pulling a detailed discussion back to what matters.",
    avoid: "It's used to dismiss real detail that matters.",
    example:
      "Stepping back to the big picture, this saves us a day every week.",
    scenarios: ["A discussion is lost in details and a decision is needed."],
  }),
  term("ballpark", {
    register: "handy",
    meaning: "A rough estimate.",
    plain: "a rough number",
    use: "Giving a range when a precise figure isn't ready.",
    avoid: "The number will be quoted back to you as a promise.",
    example: "As a ballpark, it's around twenty thousand ringgit.",
    forms: ["ballpark figure", "ballpark estimate"],
    scenarios: [
      "A client asks what a project might cost before you've scoped it.",
    ],
  }),
  term("pain point", {
    register: "handy",
    meaning: "A specific problem that frustrates a customer or user.",
    plain: "what annoys them",
    use: "Describing a real customer problem, with an example.",
    avoid: "You can't name a single customer who has it.",
    example:
      "The biggest pain point is having to call us to change a delivery date.",
    forms: ["pain points"],
    scenarios: [
      "You're explaining to your team why customers are leaving for a competitor.",
    ],
    pairs: ["value-add"],
  }),
  term("key takeaway", {
    register: "handy",
    meaning: "The main thing to remember from a talk, meeting or report.",
    plain: "the main point",
    use: "Ending a presentation on the one thing that matters.",
    avoid: "You have seven of them.",
    example:
      "The key takeaway is that repeat customers bring in most of our profit.",
    forms: ["key takeaways"],
    scenarios: [
      "You've just shown ten slides of survey results and have one minute left.",
    ],
    pairs: ["bottom line", "TL;DR"],
  }),
  term("punt", {
    register: "handy",
    meaning: "To put off a decision, or pass it to someone else.",
    plain: "put off",
    use: "Openly agreeing to decide later, with a date.",
    avoid: "The room may not know the slang. Say “postpone”.",
    example: "Let's punt the pricing question to next week's meeting.",
    forms: ["punted", "punting", "punts"],
    scenarios: [
      "A tricky decision is eating a meeting that has other urgent items.",
    ],
    pairs: ["parking lot"],
  }),
  term("table it", {
    register: "handy",
    meaning:
      "To set a topic aside for later, or, in older British use, to raise it for discussion.",
    plain: "set it aside",
    use: "Only when everyone in the room reads it the same way.",
    avoid:
      "The room mixes British and American English. It can mean opposite things, so say “postpone” or “raise”.",
    example: "We're out of time, so let's table it until Monday.",
    forms: ["table this", "tabled it", "tabling it"],
    scenarios: [
      "A heated debate needs to stop so the meeting can finish on time.",
    ],
    pairs: ["parking lot", "punt"],
  }),
  term("loop in", {
    register: "handy",
    meaning: "To add someone to a conversation so they're informed.",
    plain: "include",
    use: "Bringing in the person who needs to know or to decide.",
    avoid: "You're copying them in only to cover yourself.",
    example: "Let me loop in Farah from finance, since it affects the budget.",
    forms: [
      "looped in",
      "looping in",
      "loops in",
      "loop you in",
      "loop them in",
    ],
    scenarios: [
      "An email thread about a refund needs someone from finance to approve it.",
    ],
    pairs: ["in the loop", "stakeholder"],
  }),
  term("ramp up", {
    register: "handy",
    meaning: "To increase step by step, or to get a new person up to speed.",
    plain: "build up",
    use: "Describing a planned, gradual increase.",
    avoid: "It hides that you have no numbers. Say how much, by when.",
    example: "We'll ramp up production in March, ahead of Raya orders.",
    forms: ["ramps up", "ramped up", "ramping up", "ramp-up"],
    scenarios: [
      "A new hire starts on Monday and your manager asks how soon they'll be productive.",
    ],
    pairs: ["runway"],
  }),
  term("moving target", {
    register: "handy",
    meaning: "A goal or requirement that keeps changing.",
    plain: "it keeps changing",
    use: "Explaining why a plan slipped when the brief kept changing.",
    avoid: "You're using it to avoid owning a delay.",
    example: "The requirements have been a moving target since the kick-off.",
    forms: ["moving targets"],
    scenarios: [
      "A client has changed the brief three times and asks why the design is late.",
    ],
    pairs: ["scope creep"],
  }),
];

const buzzword: Term[] = [
  term("synergy", {
    register: "buzzword",
    meaning: "Two things working better together than apart.",
    plain: "working well together",
    use: "Rarely. Name the actual benefit instead.",
    avoid: "Almost always. It usually means nothing specific.",
    example: "The synergy is simple: their drivers, our warehouses.",
    forms: ["synergies"],
    scenarios: ["You're explaining why two teams should share resources."],
  }),
  term("leverage", {
    register: "buzzword",
    meaning: "To use something to get an advantage.",
    plain: "use",
    use: "Only when there's real advantage, like negotiating power.",
    avoid: "You just mean “use”.",
    example: "We can leverage our existing customer list for the launch.",
    forms: ["leveraged", "leveraging", "leverages"],
    scenarios: [
      "You want to reuse something the company already has for a new project.",
    ],
  }),
  term("double-click", {
    register: "buzzword",
    meaning: "To look more closely at something.",
    plain: "look closer at",
    use: "Only in teams that already say it.",
    avoid: "You could say “go into more detail”.",
    example: "Can we double-click on the delivery costs?",
    forms: ["double click", "double-clicking", "double clicking"],
    scenarios: ["One line in the budget looks odd and you want to discuss it."],
    pairs: ["deep dive"],
  }),
  term("game changer", {
    register: "buzzword",
    meaning: "Something that changes a situation completely.",
    plain: "a big improvement",
    use: "When it really does change how things work, with proof.",
    avoid: "It's an incremental improvement.",
    example: "Same-day delivery could be a game changer for our florists.",
    forms: ["game-changer", "game changers"],
    scenarios: ["You're pitching a feature you believe is transformative."],
  }),
  term("net-net", {
    register: "buzzword",
    meaning: "The final result after everything is considered.",
    plain: "overall",
    use: "Summarising pros and cons into one conclusion.",
    avoid: "“Overall” works everywhere net-net does.",
    example: "Net-net, the new supplier saves us money.",
    forms: ["net net"],
    scenarios: [
      "You've listed pros and cons of a change and need to conclude.",
    ],
    pairs: ["bottom line"],
  }),
  term("paradigm shift", {
    register: "buzzword",
    meaning: "A fundamental change in how something is done.",
    plain: "a big change in approach",
    use: "Almost never in a meeting.",
    avoid: "Any time a plainer phrase would work, which is always.",
    example: "Moving to self-service is a paradigm shift for our support team.",
    scenarios: ["Your company is changing how customers get help, completely."],
  }),
  term("boil the ocean", {
    register: "buzzword",
    meaning: "To attempt something far too big.",
    plain: "try to do everything",
    use: "Warning against an over-ambitious plan.",
    avoid: "You're using it to shut down a big idea without discussing it.",
    example: "Let's not boil the ocean; start with one city.",
    forms: ["boiling the ocean"],
    scenarios: ["A colleague proposes rebuilding the whole system at once."],
    pairs: ["low-hanging fruit"],
  }),
  term("value-add", {
    register: "buzzword",
    meaning: "An extra benefit.",
    plain: "a useful extra",
    use: "Rarely. Name the benefit itself.",
    avoid: "It hides the fact that you haven't named the benefit.",
    example: "The value-add is that customers can reschedule without calling.",
    forms: ["value add", "value-adds"],
    scenarios: ["A client asks what they get from the premium plan."],
  }),
  term("disrupt", {
    register: "buzzword",
    meaning: "To change an industry by doing something in a radically new way.",
    plain: "shake up",
    use: "Rarely. Describe what actually changes for customers.",
    avoid: "Almost always. Most products improve things; few disrupt anything.",
    example: "We won't disrupt logistics; we'll just make returns much easier.",
    forms: ["disrupts", "disrupted", "disrupting", "disruption", "disruptive"],
    scenarios: [
      "You're describing a new product to investors and are tempted to oversell it.",
    ],
    pairs: ["game changer"],
  }),
];

const cringe: Term[] = [
  term("run it up the flagpole", {
    register: "cringe",
    meaning: "To test an idea with someone senior.",
    plain: "check with my boss",
    use: "Never. It sounds like a 1960s advertising office.",
    avoid: "Always. Say “I'll check with my manager”.",
    example: "Let me run it up the flagpole and see what the director thinks.",
    forms: [
      "run this up the flagpole",
      "running it up the flagpole",
      "ran it up the flagpole",
    ],
    scenarios: [
      "You need your manager's approval before agreeing to a client request.",
    ],
  }),
  term("ideate", {
    register: "cringe",
    meaning: "To come up with ideas.",
    plain: "brainstorm",
    use: "Never out loud.",
    avoid: "Always. “Brainstorm” or “come up with ideas” is clearer.",
    example: "Let's ideate on new names for the service.",
    forms: ["ideation", "ideating"],
    scenarios: ["You're inviting the team to suggest names for a new product."],
  }),
  term("blue-sky thinking", {
    register: "cringe",
    meaning: "Creative ideas with no limits.",
    plain: "wild ideas",
    use: "Never. It signals the ideas won't be taken seriously.",
    avoid: "Always. Say “no bad ideas for the next ten minutes”.",
    example: "We need some blue-sky thinking about next year.",
    forms: ["blue sky thinking"],
    scenarios: ["You're opening a planning session and want bold ideas."],
  }),
  term("peel back the onion", {
    register: "cringe",
    meaning: "To look at a problem layer by layer.",
    plain: "look deeper",
    use: "Never. It makes a simple investigation sound mystical.",
    avoid: "Always. Say “let's find the root cause”.",
    example: "If we peel back the onion, the real issue is staffing.",
    forms: [
      "peel the onion",
      "peeling back the onion",
      "peel back the layers of the onion",
    ],
    scenarios: ["Complaints are rising and you suspect a deeper cause."],
  }),
  term("ninja", {
    register: "cringe",
    meaning: "An expert, used as a jokey job label.",
    plain: "expert",
    use: "Never, especially not in a job advert.",
    avoid: "Always. Say what the person is good at.",
    example: "She's our spreadsheet ninja.",
    forms: ["ninjas"],
    scenarios: ["You're introducing a colleague who is excellent with data."],
  }),
  term("thought shower", {
    register: "cringe",
    meaning: "A brainstorm, renamed by someone who found the old word awkward.",
    plain: "brainstorm",
    use: "Never. It confuses more people than it helps.",
    avoid: "Always. “Brainstorm” or “let's throw out some ideas” is fine.",
    example: "Grab a coffee and join the thought shower at two.",
    forms: ["thought showers"],
    scenarios: [
      "You're inviting the team to a session to come up with campaign ideas.",
    ],
    pairs: ["ideate", "blue-sky thinking"],
  }),
];

export const TERMS_EN: readonly Term[] = [
  ...workhorse,
  ...handy,
  ...buzzword,
  ...cringe,
];
