# Soapbox

Impromptu speaking practice in the browser. Pull the lever for a topic, take a few seconds to think, then talk against the clock.

**Try it: [joeee.dev/soapbox](https://joeee.dev/soapbox)**

![Soapbox: a cat on a wooden crate beside a pinned prompt card, a brass lever and a stopwatch](public/soapbox/screenshot.png)

## What it does

- **Five modes:** random topics, interview questions, vocabulary, research talks, and a corporate mode for jargon, meeting moves and pitching an idea.
- **A timed rep:** think time, talk time, green, amber and red lights, then follow-up questions.
- **A review afterwards:** time to first word, pace, fillers and pauses, with playback of your recording.
- **Thirteen languages,** from Bahasa Melayu to Arabic. English and Bahasa Melayu cover every mode; the others have their own random-topics deck.
- **Your own decks:** write topics for a class or an oral test and share them as a link. The deck travels inside the link, so there is no database.
- **An optional AI coach** on your own Gemini, Claude or OpenAI key.

## Privacy

There is no backend and no account.

- Recordings and pause analysis stay in the browser.
- The live transcript is off by default. It uses the browser's own speech service, so while it is on, some browsers send your audio out: Chrome sends it to Google.
- Follow-up questions are read aloud with your browser's voices. Some of those voices run online, so the question text may leave your device; mute turns this off.
- The coach sends the transcript, never the audio, straight from your browser to the provider you chose, and only when you ask for it. Your key is kept in memory unless you tick "Remember on this device".

## Run it

Needs Node 22 or newer. There is nothing to configure.

```bash
npm install
npm run dev        # http://localhost:3000/soapbox
```

```bash
npm test           # unit and property-based tests
npm run typecheck
npm run lint
npm run build
```

## Where things are

| Path | What is there |
|---|---|
| `src/lib/soapbox` | The engine, free of React: decks, shuffle bag, timing, review, coach, languages |
| `src/lib/soapbox/corpora` | The prompts, questions, words and office terms |
| `src/components/soapbox` | The page: reel, lever, clock, sheets, review |
| `src/components/site` | The frame around it: way home, theme, intro film, help notes |
| `src/lib/site.ts` | Page title, description, help text and the home address |

## Hosting it

It is a static Next.js app, so any Next.js host works. To run your own copy, change `HOME_URL` in `src/lib/site.ts`; the interface text also mentions joeee.dev by name.

Everything is served under `/soapbox` and `/soapbox-static`, so another Next.js site can show it at its own address with two rewrites:

```js
{ source: "/soapbox/:path*", destination: "https://your-soapbox.example/soapbox/:path*" },
{ source: "/soapbox-static/:path*", destination: "https://your-soapbox.example/soapbox-static/:path*" },
```

## Licence

The code is [MIT](LICENSE). The fonts in `src/fonts` are under the SIL Open Font License; each folder has its copy. The cat artwork, screenshot and intro film in `public/soapbox` are © Joe Ee Ho and are not covered by the MIT licence.

Early commits come from the private repo of [joeee.dev](https://joeee.dev), where Soapbox was first built, so they do not build on their own.
