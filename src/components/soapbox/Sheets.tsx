"use client";

/**
 * One machine, three sheets.
 *
 * Every sheet receives the same finished parts (filters, reel, lever, clock,
 * framework, detail, actions, and the panels a rep can grow) and only
 * arranges them. None of them owns a copy of any part, so a fix to the reel is
 * a fix on all three pages at once.
 *
 *   Stage     Random                         the reference's split: steps | machine
 *   Notebook  Interview, Vocab, Research     a ruled page, beats in the margin
 *   Agenda    Corporate                      a typed agenda: Topic, Structure, Time
 */

import { type ReactNode, type RefObject, useLayoutEffect, useRef } from "react";
import type { LeverSkin } from "./Lever";
import { InkArrow, InkLoop, InkSquiggle, InkTick } from "./ink";
import { useS } from "./strings-context";

export interface SheetParts {
  filters: ReactNode;
  reel: ReactNode;
  lever: (skin: LeverSkin) => ReactNode;
  lights: ReactNode;
  meta: ReactNode;
  detail: ReactNode;
  /** null when the card has no framework (terms, moves, words). */
  framework: ((orientation: "row" | "column") => ReactNode) | null;
  clock: ReactNode;
  actions: ReactNode;
  /** The follow-up question or Hot Seat interruption on screen, if any. */
  followUp: ReactNode;
  /** Pitch It: "pitch my own idea". */
  ownIdea: ReactNode;
  /** Pitch It: the outline boxes. */
  outline: ReactNode;
  /** Deep Research: notes and cue card. */
  pad: ReactNode;
  /** Type-instead: the answer box. */
  typed: ReactNode;
  /** While speaking: input level and the filler counter. */
  live: ReactNode;
  /** After the rep: what the audio and the words said. */
  review: ReactNode;
  /** The AI Coach, under the review (plan §11). */
  coach: ReactNode;
}

export interface StageSteps {
  /** 0 spin, 1 think, 2 speak, 3 all done. */
  at: 0 | 1 | 2 | 3;
  spin: string;
  think: string;
  speak: string;
}

/**
 * A piece of the House look's illustrated set dressing (public/soapbox/house,
 * drawn for the cat-house revamp). Rendered in both looks and shown only by
 * soapbox.house.css, so neither look flashes the other's markup on first
 * paint. Lazy and `display: none` in Classic, so Classic never downloads it.
 */
export function HouseDeco({
  name,
  className,
  width,
  height,
}: {
  name: string;
  className?: string;
  width: number;
  height: number;
}) {
  return (
    <img
      className={`sb-house-only sb-deco sb-deco-${name}${className ? ` ${className}` : ""}`}
      src={`/soapbox/house/${name}.webp`}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      loading="lazy"
      decoding="async"
      draggable={false}
    />
  );
}

function LeverNote({ children }: { children: ReactNode }) {
  return (
    <p className="sb-lever-note" aria-hidden="true">
      <span className="sb-hand">{children}</span>
      <InkArrow className="sb-lever-arrow" />
    </p>
  );
}

export function StageSheet({
  parts,
  steps,
}: { parts: SheetParts; steps: StageSteps }) {
  const s = useS();
  const lines = [steps.spin, steps.think, steps.speak];
  return (
    <div className="sb-sheet" data-sheet="stage">
      <aside className="sb-steps" aria-label={s.steps.label}>
        <ol>
          {lines.map((line, i) => (
            <li
              // Three fixed steps; the index is the step.
              // biome-ignore lint/suspicious/noArrayIndexKey: fixed ordered steps
              key={i}
              className="sb-step"
              aria-current={steps.at === i ? "step" : undefined}
            >
              <span className="sb-step-n">{i + 1})</span>
              <span className="sb-step-text">
                {line}
                {steps.at === i && <InkLoop className="sb-step-loop" />}
              </span>
              {steps.at > i && <InkTick className="sb-step-tick" />}
            </li>
          ))}
        </ol>
        <InkSquiggle className="sb-steps-rule" />
        {/* House: the brand cat on its soapbox, mid-speech. */}
        <div className="sb-house-only sb-podium" aria-hidden="true">
          <HouseDeco name="cat-on-crate" width={906} height={1100} />
          <span className="sb-podium-word">Soapbox</span>
        </div>
      </aside>

      <div className="sb-stage-main">
        {parts.filters}
        <div className="sb-machine">
          <HouseDeco name="pushpin" width={226} height={360} />
          <div className="sb-drum">
            {parts.lights}
            {parts.reel}
          </div>
          <div className="sb-lever-col">
            <LeverNote>{s.notes.lever}</LeverNote>
            {parts.lever("stage")}
          </div>
        </div>
        {parts.followUp}
        {parts.meta}
        <div className="sb-controls">
          <HouseDeco name="stopwatch" width={265} height={360} />
          {parts.clock}
          {parts.live}
          {parts.actions}
        </div>
        {parts.typed}
        {parts.review}
        {parts.coach}
        {parts.framework?.("row")}
        {parts.detail}
      </div>
    </div>
  );
}

/** The page's ruling: one rule every 2rem, starting 0.9rem down (soapbox.css .sb-page). */
const RULE_PITCH_REM = 2;
const RULE_ORIGIN_REM = 0.9;

/**
 * Write the margin onto the page's lines. The margin's text is set at the
 * rule pitch, so it only needs to start on a rule band: this pads its top by
 * however far it sits from the next band, measured whenever the page reflows
 * (the filter row wraps differently at every width).
 */
function useOnTheLines(
  page: RefObject<HTMLDivElement | null>,
  margin: RefObject<HTMLElement | null>,
) {
  useLayoutEffect(() => {
    const pageEl = page.current;
    const marginEl = margin.current;
    if (!pageEl || !marginEl) return;
    const align = () => {
      const rem =
        Number.parseFloat(
          getComputedStyle(document.documentElement).fontSize,
        ) || 16;
      const pitch = RULE_PITCH_REM * rem;
      const origin = RULE_ORIGIN_REM * rem;
      const top =
        marginEl.offsetTop +
        Number.parseFloat(getComputedStyle(marginEl).borderTopWidth || "0");
      const pad = (((origin - top) % pitch) + pitch) % pitch;
      marginEl.style.setProperty("--sb-margin-pad", `${pad}px`);
    };
    align();
    const ro = new ResizeObserver(align);
    ro.observe(pageEl);
    return () => ro.disconnect();
  }, [page, margin]);
}

export function NotebookSheet({ parts }: { parts: SheetParts }) {
  const s = useS();
  const framework = parts.framework?.("column");
  const page = useRef<HTMLDivElement>(null);
  const margin = useRef<HTMLElement>(null);
  useOnTheLines(page, margin);
  return (
    <div className="sb-sheet" data-sheet="notebook">
      <div className="sb-page" ref={page}>
        <HouseDeco name="paperclip" width={123} height={360} />
        <HouseDeco name="pencil" width={360} height={314} />
        <div className="sb-page-top">{parts.filters}</div>
        <aside className="sb-margin" ref={margin}>
          {framework ?? parts.detail}
        </aside>
        <div className="sb-page-body">
          {parts.lights}
          {parts.reel}
          {parts.followUp}
          {parts.meta}
          {framework ? parts.detail : null}
          {parts.pad}
          {parts.typed}
          {parts.review}
          {parts.coach}
        </div>
        <div className="sb-ribbon">
          <LeverNote>{s.notes.ribbon}</LeverNote>
          {parts.lever("ribbon")}
        </div>
        <div className="sb-page-foot sb-controls">
          {parts.clock}
          {parts.live}
          {parts.actions}
        </div>
      </div>
    </div>
  );
}

interface AgendaProps {
  parts: SheetParts;
  length: string;
}

export function AgendaSheet({ parts, length }: AgendaProps) {
  const s = useS();
  return (
    <div className="sb-sheet" data-sheet="agenda">
      <div className="sb-agenda">
        <HouseDeco name="paperclip" width={123} height={360} />
        <HouseDeco name="microphone" width={201} height={360} />
        <header className="sb-agenda-head">
          <h2 className="sb-agenda-title">{s.agenda.title}</h2>
          <dl className="sb-agenda-meta">
            <div>
              <dt>{s.agenda.length}</dt>
              <dd>{length}</dd>
            </div>
            <div>
              <dt>{s.agenda.attending}</dt>
              <dd>{s.agenda.you}</dd>
            </div>
          </dl>
          {parts.filters}
        </header>

        <ol className="sb-items">
          <li className="sb-item" data-item="topic">
            {/* The light shares the heading line, so it costs the item no height. */}
            <div className="sb-item-head sb-item-head-row">
              <h3 className="sb-item-title">{s.agenda.topic}</h3>
              {parts.lights}
            </div>
            <div className="sb-item-body">
              {parts.reel}
              {parts.followUp}
              {parts.meta}
              {parts.ownIdea}
            </div>
          </li>
          <li className="sb-item" data-item="structure">
            <h3 className="sb-item-head">{s.agenda.structure}</h3>
            <div className="sb-item-body">
              {parts.detail}
              {parts.framework?.("row")}
              {parts.outline}
            </div>
          </li>
          <li className="sb-item" data-item="time">
            <h3 className="sb-item-head">{s.agenda.time}</h3>
            <div className="sb-item-body">
              <div className="sb-controls">
                {parts.clock}
                {parts.live}
                {parts.actions}
              </div>
            </div>
          </li>
        </ol>

        {/* What the rep grows (the typed answer, the review, the coach) gets
            the sheet's full width rather than the Time item's column. */}
        <div className="sb-agenda-after">
          {parts.typed}
          {parts.review}
          {parts.coach}
        </div>

        <aside className="sb-agenda-margin">
          <LeverNote>{s.notes.agenda}</LeverNote>
          {parts.lever("doodle")}
        </aside>
      </div>
    </div>
  );
}
