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
import { scenarioFor, spokenDuration } from "@/lib/soapbox/session";
import type { Card } from "@/lib/soapbox/types";

interface CardDetailProps {
  card: Card;
  round: number;
  speakMs: number;
}

export function CardMeta({ card }: { card: Card }) {
  let parts: string[] = [];
  switch (card.kind) {
    case "prompt":
      parts = [
        categoryFor(card.mode, card.category)?.label.en ?? card.category,
        card.difficulty,
      ];
      break;
    case "term":
      parts = ["Jargon", REGISTER_LABELS[card.register].label.en];
      break;
    case "move":
      parts = ["Meeting move"];
      break;
    case "word":
      parts =
        card.level === "idiom"
          ? [VOCAB_LEVEL_LABELS.idiom.en]
          : [VOCAB_LEVEL_LABELS[card.level].en, card.pos];
      break;
    case "scenario":
      parts = [CORPORATE_DRILL_INFO[card.drill].label.en, card.difficulty];
      break;
  }
  return <p className="sb-meta">{parts.join(" · ")}</p>;
}

export function CardDetail({ card, round, speakMs }: CardDetailProps) {
  const time = spokenDuration(speakMs);
  switch (card.kind) {
    case "prompt":
      return null;

    case "word":
      return (
        <div className="sb-detail" data-kind="word">
          <p className="sb-detail-lead">{card.definition}</p>
          <p className="sb-example">“{card.example}”</p>
          <p className="sb-task">
            Use “{card.headword}” naturally within {time}: a story, an opinion,
            anything.
          </p>
        </div>
      );

    case "term": {
      const scenario = scenarioFor(card, round);
      const register = REGISTER_LABELS[card.register];
      return (
        <div className="sb-detail" data-kind="term">
          <p className="sb-task">
            {scenario} <strong>Use “{card.term}”.</strong>
          </p>
          <dl className="sb-facts">
            <div>
              <dt>Means</dt>
              <dd>{card.meaning}</dd>
            </div>
            <div>
              <dt>Plain English</dt>
              <dd>“{card.plainEnglish}”</dd>
            </div>
            <div>
              <dt>Say it when</dt>
              <dd>{card.useWhen}</dd>
            </div>
            <div>
              <dt>Don't when</dt>
              <dd>{card.avoidWhen}</dd>
            </div>
          </dl>
          <p className="sb-example">“{card.example}”</p>
          <p className="sb-register" data-register={card.register}>
            <span className="sb-register-tag">{register.label.en}</span>{" "}
            {register.note.en}
          </p>
          {card.pairsWith && card.pairsWith.length > 0 && (
            <p className="sb-pairs">
              Travels with: {card.pairsWith.join(", ")}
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
              <dt>Firm</dt>
              <dd>“{card.phrasings.firm}”</dd>
            </div>
            <div>
              <dt>Neutral</dt>
              <dd>“{card.phrasings.neutral}”</dd>
            </div>
            <div>
              <dt>Soft</dt>
              <dd>“{card.phrasings.soft}”</dd>
            </div>
          </dl>
          <p className="sb-mistake">
            <span className="sb-mistake-tag">Common mistake</span>{" "}
            {card.mistake}
          </p>
        </div>
      );
    }

    case "scenario": {
      const task =
        card.drill === "pitch"
          ? `Pitch it in ${time}. Say the recommendation first and end on what you need.`
          : card.drill === "hotseat"
            ? `Hold this position for ${time}, and give your strongest reason first.`
            : `Answer, add one detail they can pick up, and ask one back. About ${time}.`;
      return (
        <div className="sb-detail" data-kind="scenario">
          <p className="sb-task">{task}</p>
          {card.drill === "pitch" && (
            <p className="sb-pairs">
              Speaking to {AUDIENCE_LABELS.manager.label.en.toLowerCase()}:{" "}
              {AUDIENCE_LABELS.manager.lens.en.toLowerCase()}.
            </p>
          )}
        </div>
      );
    }
  }
}
