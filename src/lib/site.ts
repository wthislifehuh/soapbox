/** Where this copy is hosted, and the words the page uses to describe itself. Running your own? Change HOME_URL. */

export const HOME_URL = "https://joeee.dev";

export const PAGE = {
  path: "/soapbox",
  name: "Soapbox",
  title: "Impromptu Speaking Practice — Random Topics | Soapbox",
  socialTitle: "Soapbox — impromptu speaking practice",
  description:
    "Spin a random topic, take a few seconds to think, then speak against the clock. Practise impromptu speaking, interview answers, vocabulary and meetings.",
} as const;

/** schema.org WebApplication. No aggregateRating: there are no real ratings to give it. */
export const WEB_APP_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: PAGE.name,
  url: `${HOME_URL}${PAGE.path}`,
  description: PAGE.description,
  applicationCategory: "EducationalApplication",
  operatingSystem: "Any",
  browserRequirements: "Requires JavaScript",
  isAccessibleForFree: true,
  offers: { "@type": "Offer", price: "0", priceCurrency: "MYR" },
  author: { "@type": "Person", name: "Joe Ee Ho", url: HOME_URL },
  isPartOf: { "@type": "WebSite", name: "joeee.dev", url: HOME_URL },
};

export const INTRO = {
  src: "/soapbox/intro.mp4",
  poster: "/soapbox/intro-poster.jpg",
  seconds: 25,
  label: "Soapbox — Speaking Practice",
  description:
    "A cat climbs on a soapbox with nothing to say. The speech bubble fills with um, uh and err until it bursts. We've all been there. So pull the lever for a topic: durian, the king of fruits, or just very loud? Fifteen seconds to think, one minute to speak. “King. You smell it before you see it. That's not a smell. That's an entrance.” Then how it went: one filler. Spin a topic, think, speak, and swat the last stray um. The speech is an example.",
};

export interface GuideCopy {
  /** Becomes the heading id. */
  id: string;
  heading: string;
  lede: string;
  steps: string[];
  faqs: { q: string; a: string }[];
  /** Other tools worth a click from this one. */
  related: { name: string; href: string }[];
}

export const GUIDE: GuideCopy = {
  id: "soapbox",
  heading: "How to practise impromptu speaking",
  lede: "Spin for a prompt, take a few seconds to think, then speak against a timer with green, amber and red lights — across random topics, interviews, vocabulary, research and office talk.",
  steps: [
    "Pick a mode and spin the reel for a topic or question.",
    "Use the think window, then speak until the light turns red.",
    "Review your pace, fillers and pauses, and replay the recording.",
  ],
  faqs: [
    {
      q: "How do you practise impromptu speaking?",
      a: "Speak on topics you haven't prepared, against a clock. Soapbox gives you a random prompt, a short think window with a suggested framework such as PREP, then a timed talk. Afterwards it shows your time to first word, pace, fillers and pauses.",
    },
    {
      q: "How long should an impromptu speech be?",
      a: "Short. Random topics default to 15 seconds to think and one minute to speak, and you can set anything from 30 seconds to five minutes. The light turns green at half the target, amber at 80% and red at the target.",
    },
    {
      q: "How do I practise answering interview questions out loud?",
      a: "Use Interview mode. Questions are grouped by type — behavioural, motivation, conflict, failure, leadership and more — each with a suggested framework such as STAR. The default is 30 seconds to think and two minutes to answer, then one follow-up question.",
    },
    {
      q: "Does it record or upload my voice?",
      a: "Recording is off until you switch it on, and audio stays in your browser for playback or download — there is nowhere to upload it to. The optional live transcript uses your browser's own speech service, which in Chrome means Google.",
    },
    {
      q: "Can I practise speaking in Bahasa Melayu?",
      a: "Yes. Choose Bahasa Melayu in the language menu: every mode has native Malay prompts, including Malaysian office talk. Eleven more languages have a random-topics deck of their own.",
    },
    {
      q: "Can teachers create their own speaking topics?",
      a: "Yes. Custom modes let you write a deck of topics with cue points, timings and follow-up questions, then share it as a link. The deck travels inside the link itself, so nothing is stored on a server.",
    },
  ],
  related: [
    { name: "Typewright", href: `${HOME_URL}/typewright` },
    { name: "POMODORO", href: `${HOME_URL}/pomodoro` },
  ],
};
