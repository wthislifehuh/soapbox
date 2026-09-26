/**
 * Starting points for a custom mode: pre-filled decks to copy and edit. They
 * are practice decks in the style of common tests, not official material.
 */

import { type CustomDeck, newDeckId } from "./deck";

type Template = Omit<CustomDeck, "id" | "v">;

const TEMPLATES: readonly { key: string; deck: Template }[] = [
  {
    key: "cue-card",
    deck: {
      title: "Speaking test: cue cards",
      sheet: "notebook",
      lang: "en",
      timing: { thinkMs: 60_000, speakMs: 120_000 },
      framework: null,
      topics: [
        {
          text: "Describe a place you would like to visit.",
          cues: [
            "where it is",
            "how you heard about it",
            "what you would do there",
            "and explain why you want to go",
          ],
        },
        {
          text: "Describe a person who has influenced you.",
          cues: [
            "who the person is",
            "how you know them",
            "what they did",
            "and explain how they influenced you",
          ],
        },
        {
          text: "Describe a skill you learned that took a long time.",
          cues: [
            "what the skill is",
            "when you started",
            "what made it hard",
            "and explain how you feel about it now",
          ],
        },
        {
          text: "Describe a memorable meal you had.",
          cues: [
            "where you had it",
            "who you were with",
            "what you ate",
            "and explain why it was memorable",
          ],
        },
        {
          text: "Describe a piece of technology you use every day.",
          cues: [
            "what it is",
            "how often you use it",
            "what you use it for",
            "and explain how your life would change without it",
          ],
        },
        {
          text: "Describe a time you helped someone.",
          cues: [
            "who you helped",
            "what the problem was",
            "what you did",
            "and explain how you felt afterwards",
          ],
        },
      ],
      followUps: [
        "Why do you think people feel that way?",
        "Has this changed compared with your parents' generation?",
        "What would you say to someone who disagrees?",
        "Do you think this will be different in twenty years?",
      ],
      ask: 1,
    },
  },
  {
    key: "oral-test",
    deck: {
      title: "English oral test",
      sheet: "notebook",
      lang: "en",
      timing: { thinkMs: 60_000, speakMs: 120_000 },
      framework: "prep",
      topics: [
        {
          text: "Should secondary school students be allowed to use phones in class?",
          cues: [],
        },
        {
          text: "Is it better to live in a city or in a small town?",
          cues: [],
        },
        { text: "Should homework be banned in primary schools?", cues: [] },
        {
          text: "Are online friendships as meaningful as real-life ones?",
          cues: [],
        },
        {
          text: "Should every student learn to cook before leaving school?",
          cues: [],
        },
        {
          text: "Is social media doing more harm than good to teenagers?",
          cues: [],
        },
        { text: "Should public transport be free for students?", cues: [] },
        { text: "Is it important to learn a third language?", cues: [] },
      ],
      followUps: [
        "Can you give an example from your own life?",
        "What is the strongest argument against your view?",
        "What should schools do about it?",
      ],
      ask: 1,
    },
  },
  {
    key: "concept-check",
    deck: {
      title: "Concept check: computer science",
      sheet: "stage",
      lang: "en",
      timing: { thinkMs: 30_000, speakMs: 90_000 },
      framework: "pyramid",
      topics: [
        { text: "Explain recursion to a first-year student.", cues: [] },
        { text: "What is a hash table, and when would you use one?", cues: [] },
        {
          text: "Explain the difference between a process and a thread.",
          cues: [],
        },
        {
          text: "What does Big-O notation tell us, and what doesn't it?",
          cues: [],
        },
        { text: "Explain how HTTPS keeps a login safe.", cues: [] },
        {
          text: "What is the difference between a stack and a queue?",
          cues: [],
        },
        {
          text: "Explain what a database index is and what it costs.",
          cues: [],
        },
        { text: "What is version control, and why do teams use it?", cues: [] },
      ],
      followUps: [
        "Can you give a real-world example?",
        "What is a common mistake people make with it?",
        "How would you explain it to a ten-year-old?",
      ],
      ask: 1,
    },
  },
];

export const TEMPLATE_KEYS = TEMPLATES.map((t) => t.key);

/** A fresh, editable copy of a template. */
export function fromTemplate(key: string): CustomDeck | null {
  const t = TEMPLATES.find((x) => x.key === key);
  if (!t) return null;
  return structuredClone({ v: 1 as const, id: newDeckId(), ...t.deck });
}

export function templateTitles(): {
  key: string;
  title: string;
  topics: number;
}[] {
  return TEMPLATES.map((t) => ({
    key: t.key,
    title: t.deck.title,
    topics: t.deck.topics.length,
  }));
}
