"use client";

/**
 * One machine, three sheets.
 *
 * Every sheet receives the same finished parts (filters, reel, lever, clock,
 * framework, detail, actions) and only arranges them. None of them owns a copy
 * of any part, so a fix to the reel is a fix on all three pages at once.
 *
 *   Stage     Random                         the reference's split: steps | machine
 *   Notebook  Interview, Vocab, Research     a ruled page, beats in the margin
 *   Agenda    Corporate                      a typed agenda: Topic, Structure, Time
 */

import { type ReactNode, type RefObject, useLayoutEffect, useRef } from "react";
import type { LeverSkin } from "./Lever";
import { InkArrow, InkLoop, InkSquiggle, InkTick } from "./ink";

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
}

export interface StageSteps {
  /** 0 spin, 1 think, 2 speak, 3 all done. */
  at: 0 | 1 | 2 | 3;
  think: string;
  speak: string;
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
  const lines = ["Spin a topic", steps.think, steps.speak];
  return (
    <div className="sb-sheet" data-sheet="stage">
      <aside className="sb-steps" aria-label="How it works">
        <ol>
          {lines.map((line, i) => (
            <li
              key={line}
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
      </aside>

      <div className="sb-stage-main">
        {parts.filters}
        <div className="sb-machine">
          <div className="sb-drum">
            {parts.lights}
            {parts.reel}
          </div>
          <div className="sb-lever-col">
            <LeverNote>pull the lever</LeverNote>
            {parts.lever("stage")}
          </div>
        </div>
        {parts.meta}
        <div className="sb-controls">
          {parts.clock}
          {parts.actions}
        </div>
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
  const framework = parts.framework?.("column");
  const page = useRef<HTMLDivElement>(null);
  const margin = useRef<HTMLElement>(null);
  useOnTheLines(page, margin);
  return (
    <div className="sb-sheet" data-sheet="notebook">
      <div className="sb-page" ref={page}>
        <div className="sb-page-top">{parts.filters}</div>
        <aside className="sb-margin" ref={margin}>
          {framework ?? parts.detail}
        </aside>
        <div className="sb-page-body">
          {parts.lights}
          {parts.reel}
          {parts.meta}
          {framework ? parts.detail : null}
        </div>
        <div className="sb-ribbon">
          <LeverNote>pull the ribbon</LeverNote>
          {parts.lever("ribbon")}
        </div>
        <div className="sb-page-foot sb-controls">
          {parts.clock}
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
  return (
    <div className="sb-sheet" data-sheet="agenda">
      <div className="sb-agenda">
        <header className="sb-agenda-head">
          <h2 className="sb-agenda-title">Agenda</h2>
          <dl className="sb-agenda-meta">
            <div>
              <dt>Length</dt>
              <dd>{length}</dd>
            </div>
            <div>
              <dt>Attending</dt>
              <dd>You</dd>
            </div>
          </dl>
          {parts.filters}
        </header>

        <ol className="sb-items">
          <li className="sb-item" data-item="topic">
            {/* The light shares the heading line, so it costs the item no height. */}
            <div className="sb-item-head sb-item-head-row">
              <h3 className="sb-item-title">Topic</h3>
              {parts.lights}
            </div>
            <div className="sb-item-body">
              {parts.reel}
              {parts.meta}
            </div>
          </li>
          <li className="sb-item" data-item="structure">
            <h3 className="sb-item-head">Structure</h3>
            <div className="sb-item-body">
              {parts.detail}
              {parts.framework?.("row")}
            </div>
          </li>
          <li className="sb-item" data-item="time">
            <h3 className="sb-item-head">Time</h3>
            <div className="sb-item-body sb-controls">
              {parts.clock}
              {parts.actions}
            </div>
          </li>
        </ol>

        <aside className="sb-agenda-margin">
          <LeverNote>pull for the next item</LeverNote>
          {parts.lever("doodle")}
        </aside>
      </div>
    </div>
  );
}
