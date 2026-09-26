"use client";

/**
 * Everything about the current card that isn't the line on the reel.
 *
 * A prompt needs almost nothing (its category and difficulty); a corporate
 * term needs its whole conscience (what it means, when to say it, when not
 * to, what to say instead); a move needs its three phrasings. Each sheet puts
 * this block where its layout wants it.
 */

import {
  AUDIENCE_LABELS,
  CORPORATE_DRILL_INFO,
  REGISTER_LABELS,
  VOCAB_LEVEL_LABELS,
  categoryFor,
} from "@/lib/soapbox/categories";
import { scenarioFor } from "@/lib/soapbox/session";
import { canSpeak, speak } from "@/lib/soapbox/speech";
import type { Audience, Card, Lang } from "@/lib/soapbox/types";
import { useEffect, useState } from "react";
import { IconVoice } from "./ink";
import { local, useS } from "./strings-context";

interface CardDetailProps {
  card: Card;
  round: number;
  speakMs: number;
  audience: Audience;
}

export function CardMeta({ card }: { card: Card }) {
  const s = useS();
  const L = s.lang;
  let parts: string[] = [];
  switch (card.kind) {
    case "prompt":
      // A custom deck's card carries the deck's title and no difficulty.
      parts =
        card.mode === "custom"
          ? [card.category]
          : [
              local(
                categoryFor(card.mode, card.category)?.label ?? {
                  en: card.category,
                },
                L,
              ),
              s.filters.difficulty[card.difficulty],
            ];
      break;
    case "term":
      parts = [s.detail.jargon, local(REGISTER_LABELS[card.register].label, L)];
      break;
    case "move":
      parts = [s.detail.move];
      break;
    case "word":
      parts =
        card.level === "idiom"
          ? [local(VOCAB_LEVEL_LABELS.idiom, L)]
          : [local(VOCAB_LEVEL_LABELS[card.level], L), card.pos];
      break;
    case "scenario":
      parts = [
        local(CORPORATE_DRILL_INFO[card.drill].label, L),
        s.filters.difficulty[card.difficulty],
      ];
      break;
  }
  return (
    <div className="sb-meta-row">
      <p className="sb-meta">{parts.join(" · ")}</p>
      {card.kind === "word" && (
        <Pronounce word={card.headword} lang={card.lang} />
      )}
    </div>
  );
}

/** Hear the headword. Rendered only after mount, and only where the browser can speak. */
function Pronounce({ word, lang }: { word: string; lang: Card["lang"] }) {
  const s = useS();
  const [able, setAble] = useState(false);
  useEffect(() => setAble(canSpeak()), []);
  if (!able) return null;
  return (
    <button
      type="button"
      className="sb-btn sb-btn-quiet sb-btn-small sb-pronounce"
      onClick={() => speak(word, lang, 0.9)}
      aria-label={s.detail.pronounce(word)}
    >
      <IconVoice />
    </button>
  );
}

/**
 * The audience lens reads as the end of a sentence ("Speaking to the CFO:
 * cost, payback and risk"), so its first letter drops to lower case. Only the
 * first letter, so "CEO" survives, and never in German, where nouns keep
 * their capital.
 */
function lensAfterColon(lens: string, lang: Lang): string {
  if (lang === "de") return lens;
  return lens.charAt(0).toLocaleLowerCase(lang) + lens.slice(1);
}

/** A custom topic's cue-card points, in the order the teacher wrote them. */
export function CueList({ cues }: { cues: readonly string[] }) {
  return (
    <ul className="sb-cues">
      {cues.map((cue) => (
        <li key={cue}>{cue}</li>
      ))}
    </ul>
  );
}

export function CardDetail({
  card,
  round,
  speakMs,
  audience,
}: CardDetailProps) {
  const s = useS();
  const L = s.lang;
  const time = s.duration.spoken(speakMs);
  switch (card.kind) {
    case "prompt":
      return card.cues?.length ? <CueList cues={card.cues} /> : null;

    case "word":
      return (
        <div className="sb-detail" data-kind="word">
          <p className="sb-detail-lead">{card.definition}</p>
          <p className="sb-example">“{card.example}”</p>
          <p className="sb-task">{s.detail.useWord(card.headword, time)}</p>
        </div>
      );

    case "term": {
      const scenario = scenarioFor(card, round);
      const register = REGISTER_LABELS[card.register];
      return (
        <div className="sb-detail" data-kind="term">
          <p className="sb-task">
            {scenario} <strong>{s.detail.useTerm(card.term)}</strong>
          </p>
          <dl className="sb-facts">
            <div>
              <dt>{s.detail.means}</dt>
              <dd>{card.meaning}</dd>
            </div>
            <div>
              <dt>{s.detail.plain}</dt>
              <dd>“{card.plainEnglish}”</dd>
            </div>
            <div>
              <dt>{s.detail.sayWhen}</dt>
              <dd>{card.useWhen}</dd>
            </div>
            <div>
              <dt>{s.detail.dontWhen}</dt>
              <dd>{card.avoidWhen}</dd>
            </div>
          </dl>
          <p className="sb-example">“{card.example}”</p>
          <p className="sb-register" data-register={card.register}>
            <span className="sb-register-tag">{local(register.label, L)}</span>{" "}
            {local(register.note, L)}
          </p>
          {card.pairsWith && card.pairsWith.length > 0 && (
            <p className="sb-pairs">
              {s.detail.travels}: {card.pairsWith.join(", ")}
            </p>
          )}
        </div>
      );
    }

    case "move": {
      const scenario = scenarioFor(card, round);
      return (
        <div className="sb-detail" data-kind="move">
          <p className="sb-task">{scenario}</p>
          <dl className="sb-phrasings">
            <div>
              <dt>{s.detail.firm}</dt>
              <dd>“{card.phrasings.firm}”</dd>
            </div>
            <div>
              <dt>{s.detail.neutral}</dt>
              <dd>“{card.phrasings.neutral}”</dd>
            </div>
            <div>
              <dt>{s.detail.soft}</dt>
              <dd>“{card.phrasings.soft}”</dd>
            </div>
          </dl>
          <p className="sb-mistake">
            <span className="sb-mistake-tag">{s.detail.mistake}</span>{" "}
            {card.mistake}
          </p>
        </div>
      );
    }

    case "scenario": {
      const task =
        card.drill === "pitch"
          ? s.detail.pitchTask(time)
          : card.drill === "hotseat"
            ? s.detail.hotseatTask(time)
            : s.detail.smalltalkTask(time);
      const who = AUDIENCE_LABELS[audience];
      return (
        <div className="sb-detail" data-kind="scenario">
          <p className="sb-task">{task}</p>
          {card.drill === "pitch" && (
            <p className="sb-pairs">
              {s.detail.speakingTo(
                local(who.label, L),
                lensAfterColon(local(who.lens, L), L),
              )}
            </p>
          )}
        </div>
      );
    }
  }
}
