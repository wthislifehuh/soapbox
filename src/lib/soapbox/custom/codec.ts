/**
 * A deck inside a link: `/soapbox#deck=1.<data>`.
 *
 * The data is the deck as compact JSON, deflated with the browser's own
 * CompressionStream and written as base64url. It sits in the fragment (after
 * `#`), which browsers never send to a server, so a shared deck never reaches
 * joeee.dev at all: nothing to store, nothing to clean up, and only people
 * holding the link can open it.
 */

import type { Lang } from "../types";
import { type CustomDeck, sanitizeDeck } from "./deck";

const PREFIX = "deck=";
const VERSION = "1";

function toBase64Url(bytes: Uint8Array): string {
  let bin = "";
  for (const b of bytes) bin += String.fromCharCode(b);
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromBase64Url(text: string): Uint8Array {
  const b64 = text.replace(/-/g, "+").replace(/_/g, "/");
  const bin = atob(b64 + "=".repeat((4 - (b64.length % 4)) % 4));
  return Uint8Array.from(bin, (c) => c.charCodeAt(0));
}

async function pipe(
  bytes: Uint8Array,
  stream: GenericTransformStream,
): Promise<Uint8Array> {
  const source = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(bytes);
      controller.close();
    },
  });
  const out = source.pipeThrough(stream);
  return new Uint8Array(await new Response(out).arrayBuffer());
}

/** The wire form: short keys, no local id (the receiver's copy gets its own). */
function toWire(deck: CustomDeck) {
  return {
    t: deck.title,
    s: deck.sheet,
    l: deck.lang,
    m: [deck.timing.prepMs ?? 0, deck.timing.thinkMs, deck.timing.speakMs],
    f: deck.framework,
    p: deck.topics.map((t) => (t.cues.length ? [t.text, ...t.cues] : t.text)),
    q: deck.followUps,
    a: deck.ask,
  };
}

function fromWire(w: Record<string, unknown>) {
  const m = Array.isArray(w.m) ? w.m : [];
  return {
    title: w.t,
    sheet: w.s,
    lang: w.l,
    timing: { prepMs: m[0], thinkMs: m[1], speakMs: m[2] },
    framework: w.f,
    topics: Array.isArray(w.p)
      ? w.p.map((p) =>
          Array.isArray(p)
            ? { text: p[0], cues: p.slice(1) }
            : { text: p, cues: [] },
        )
      : [],
    followUps: w.q,
    ask: w.a,
  };
}

export async function encodeDeck(deck: CustomDeck): Promise<string> {
  const json = new TextEncoder().encode(JSON.stringify(toWire(deck)));
  const packed = await pipe(json, new CompressionStream("deflate-raw"));
  return `${VERSION}.${toBase64Url(packed)}`;
}

/** Any string to a deck, or null. Never throws. */
export async function decodeDeck(
  data: string,
  fallbackLang: Lang = "en",
): Promise<CustomDeck | null> {
  try {
    const [version, body] = data.split(".", 2);
    if (version !== VERSION || !body || body.length > 60_000) return null;
    const bytes = await pipe(
      fromBase64Url(body),
      new DecompressionStream("deflate-raw"),
    );
    if (bytes.length > 200_000) return null;
    const wire = JSON.parse(new TextDecoder().decode(bytes));
    if (!wire || typeof wire !== "object") return null;
    return sanitizeDeck(fromWire(wire), fallbackLang);
  } catch {
    return null;
  }
}

export async function deckLink(
  deck: CustomDeck,
  origin: string,
): Promise<string> {
  return `${origin.replace(/\/$/, "")}/soapbox#${PREFIX}${await encodeDeck(deck)}`;
}

/** The deck data in a location hash, if there is one. */
export function deckFromHash(hash: string): string | null {
  const h = hash.replace(/^#/, "");
  return h.startsWith(PREFIX) ? h.slice(PREFIX.length) : null;
}
