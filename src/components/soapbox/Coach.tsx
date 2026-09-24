"use client";

/**
 * The AI Coach (plan §11): the settings panel where a visitor brings their own
 * key, and the coach block in the review.
 *
 * Nothing here calls a provider on its own. The key is checked when the
 * visitor presses Check key, and the coach runs when they press Ask; a
 * remembered key is never used on page load.
 */

import type { Tally } from "@/lib/soapbox/analysis";
import {
  type CoachSettings,
  forgetKey,
  getKey,
  isRemembered,
  setKey,
} from "@/lib/soapbox/coach/keys";
import {
  CLAUDE_CHEAP,
  CLAUDE_SUGGESTED,
} from "@/lib/soapbox/coach/providers/anthropic";
import {
  type CoachErrorKind,
  type ModelOption,
  PROVIDERS,
  type ProviderId,
} from "@/lib/soapbox/coach/providers/types";
import { listModels } from "@/lib/soapbox/coach/run";
import type { CoachResult } from "@/lib/soapbox/coach/schema";
import type { Review } from "@/lib/soapbox/review";
import { useEffect, useId, useState } from "react";
import { IconClose, InkTick } from "./ink";
import { useS } from "./strings-context";

const KEY_PAGE: Record<ProviderId, string> = {
  gemini: "https://aistudio.google.com/apikey",
  anthropic: "https://console.anthropic.com/settings/keys",
  openai: "https://platform.openai.com/api-keys",
};

const PRICING: Record<ProviderId, string> = {
  gemini: "https://ai.google.dev/gemini-api/docs/pricing",
  anthropic: "https://www.anthropic.com/pricing#api",
  openai: "https://openai.com/api/pricing/",
};

type CheckStatus =
  | { kind: "idle" }
  | { kind: "checking" }
  | { kind: "ready"; count: number }
  | { kind: "forgotten" }
  | { kind: "error"; error: CoachErrorKind };

interface SettingsProps {
  settings: CoachSettings;
  onSettings: (next: CoachSettings) => void;
  /** Bumped whenever a key is added or forgotten, so the panel re-reads it. */
  keyVersion: number;
  onKeyChange: () => void;
  onClose: () => void;
}

export function CoachSettingsPanel({
  settings,
  onSettings,
  keyVersion,
  onKeyChange,
  onClose,
}: SettingsProps) {
  const s = useS();
  const c = s.coach;
  const id = useId();
  const { provider } = settings;
  const [draft, setDraft] = useState("");
  const [remember, setRemember] = useState(false);
  const [status, setStatus] = useState<CheckStatus>({ kind: "idle" });
  const [models, setModels] = useState<ModelOption[] | null>(null);
  const [held, setHeld] = useState<string | null>(null);

  // Re-read the key whenever the provider or the key store changes.
  // biome-ignore lint/correctness/useExhaustiveDependencies: keyVersion is the trigger
  useEffect(() => {
    setHeld(getKey(provider));
    setRemember(isRemembered(provider));
  }, [provider, keyVersion]);

  const chosen = settings.models[provider] ?? "";
  const setModel = (model: string) =>
    onSettings({
      ...settings,
      models: { ...settings.models, [provider]: model },
    });

  const pickProvider = (p: ProviderId) => {
    if (p === provider) return;
    setModels(null);
    setDraft("");
    setStatus({ kind: "idle" });
    onSettings({ ...settings, provider: p });
  };

  const check = async () => {
    const key = draft.trim() || held;
    if (!key || status.kind === "checking") return;
    setStatus({ kind: "checking" });
    try {
      const list = await listModels(provider, key);
      setKey(provider, key, remember);
      setDraft("");
      setModels(list);
      setStatus({ kind: "ready", count: list.length });
      onKeyChange();
      if (!chosen || !list.some((m) => m.id === chosen)) {
        const suggested =
          provider === "anthropic"
            ? list.find((m) => m.id.startsWith(CLAUDE_SUGGESTED))?.id
            : undefined;
        if (suggested) setModel(suggested);
      }
    } catch (err) {
      const kind = (err as { kind?: CoachErrorKind }).kind ?? "unknown";
      setStatus({ kind: "error", error: kind });
    }
  };

  const forget = () => {
    forgetKey(provider);
    setModels(null);
    setDraft("");
    setStatus({ kind: "forgotten" });
    onKeyChange();
  };

  const toggleRemember = (on: boolean) => {
    setRemember(on);
    if (held) {
      setKey(provider, held, on);
      onKeyChange();
    }
  };

  const tag = (m: string) =>
    provider !== "anthropic"
      ? ""
      : m.startsWith(CLAUDE_SUGGESTED)
        ? ` · ${c.suggested}`
        : m.startsWith(CLAUDE_CHEAP)
          ? ` · ${c.cheap}`
          : "";
  const options: ModelOption[] =
    models ?? (chosen ? [{ id: chosen, label: chosen }] : []);

  return (
    <section
      className="sb-workouts sb-coach-settings"
      aria-labelledby={`${id}-title`}
    >
      <div className="sb-workouts-head">
        <h2 id={`${id}-title`} className="sb-workouts-title">
          {c.heading}
        </h2>
        <button
          type="button"
          className="sb-btn sb-btn-quiet sb-btn-small sb-workouts-close"
          onClick={onClose}
        >
          <IconClose />
          {c.close}
        </button>
      </div>
      <div className="sb-coach-pitch">
        <p className="sb-coach-lead">{c.lead}</p>
        <p className="sb-coach-intro">{c.what}</p>
        <h3 className="sb-field-label">{c.stepsLabel}</h3>
        <ol className="sb-coach-steps">
          {c.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
        <p className="sb-note sb-coach-privacy">{c.privacy}</p>
      </div>

      <fieldset className="sb-coach-providers">
        <legend className="sb-field-label">{c.provider}</legend>
        {PROVIDERS.map((p) => (
          <button
            key={p}
            type="button"
            className="sb-toggle"
            aria-pressed={p === provider}
            onClick={() => pickProvider(p)}
          >
            {c.providers[p]}
          </button>
        ))}
      </fieldset>

      <div className="sb-coach-key">
        <label className="sb-field-label" htmlFor={`${id}-key`}>
          {c.key}
        </label>
        <div className="sb-coach-key-row">
          <input
            id={`${id}-key`}
            className="sb-input"
            type="password"
            autoComplete="off"
            spellCheck={false}
            placeholder={held ? "••••••••••••" : c.keyPlaceholder}
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                e.preventDefault();
                check();
              }
            }}
          />
          <button
            type="button"
            className="sb-btn sb-btn-small"
            onClick={check}
            disabled={status.kind === "checking" || !(draft.trim() || held)}
          >
            {status.kind === "checking" ? c.checking : c.check}
          </button>
          {held && (
            <button
              type="button"
              className="sb-btn sb-btn-quiet sb-btn-small"
              onClick={forget}
            >
              {c.forget}
            </button>
          )}
        </div>
        <p className="sb-field-hint">
          {held && <span>{c.keyHeld(remember)} </span>}
          {c.safeKey[provider]}{" "}
          <a
            href={KEY_PAGE[provider]}
            target="_blank"
            rel="noreferrer noopener"
          >
            {c.getKey}
          </a>
        </p>
        <label className="sb-check">
          <input
            type="checkbox"
            checked={remember}
            onChange={(e) => toggleRemember(e.target.checked)}
          />
          {c.remember}
        </label>
        {remember && <p className="sb-note sb-coach-warn">{c.rememberWarn}</p>}
        <output className="sb-coach-status" data-kind={status.kind}>
          {status.kind === "ready" && (
            <>
              <InkTick className="sb-workout-tick" />
              {c.ready(status.count)}
            </>
          )}
          {status.kind === "forgotten" && c.forgotten}
          {status.kind === "error" && c.errors[status.error]}
        </output>
      </div>

      <div className="sb-coach-model">
        <label className="sb-field-label" htmlFor={`${id}-model`}>
          {c.model}
        </label>
        <div className="sb-coach-key-row">
          <select
            id={`${id}-model`}
            className={options.length ? "sb-input cursor-target" : "sb-input"}
            value={options.some((m) => m.id === chosen) ? chosen : ""}
            onChange={(e) => setModel(e.target.value)}
            disabled={options.length === 0}
          >
            <option value="">{c.chooseModel}</option>
            {options.map((m) => (
              <option key={m.id} value={m.id}>
                {m.label}
                {tag(m.id)}
              </option>
            ))}
          </select>
          <input
            className="sb-input sb-coach-custom"
            aria-label={c.customModel}
            placeholder={c.customModel}
            spellCheck={false}
            defaultValue={options.some((m) => m.id === chosen) ? "" : chosen}
            key={`${provider}-${chosen}`}
            onBlur={(e) => {
              const v = e.target.value.trim();
              if (v && v !== chosen) setModel(v);
            }}
          />
        </div>
        <p className="sb-field-hint">
          {provider === "anthropic" && <span>{c.claudeCost} </span>}
          <a href={PRICING[provider]} target="_blank" rel="noreferrer noopener">
            {c.pricing}
          </a>
        </p>
      </div>
    </section>
  );
}

// ── in the review ───────────────────────────────────────────────────────────

export type CoachState =
  | { status: "idle" }
  | { status: "running" }
  | { status: "done"; result: CoachResult; model: string }
  | { status: "error"; error: CoachErrorKind };

interface PanelProps {
  state: CoachState;
  /** Whether a request could be sent now, and if not, why. */
  readiness: "ready" | "no-words" | "no-key";
  providerLabel: string;
  capped: boolean;
  /** The page's own counts (fillers, hedges), shown beside the coach's tips. */
  review: Review;
  onAsk: () => void;
  onSettings: () => void;
}

const KEY_ERRORS: readonly CoachErrorKind[] = [
  "bad-key",
  "no-access",
  "model",
  "credit",
];

export function CoachPanel({
  state,
  readiness,
  providerLabel,
  capped,
  review,
  onAsk,
  onSettings,
}: PanelProps) {
  const s = useS();
  const c = s.coach;
  const id = useId();

  return (
    <section
      className="sb-coach"
      aria-labelledby={`${id}-title`}
      aria-busy={state.status === "running"}
    >
      <h2 id={`${id}-title`} className="sb-review-title">
        {c.heading}
      </h2>

      {state.status !== "done" && (
        <div className="sb-coach-ask">
          {readiness === "ready" && (
            <button
              type="button"
              className="sb-btn"
              onClick={onAsk}
              disabled={state.status === "running"}
            >
              {state.status === "running" ? c.asking : c.ask}
            </button>
          )}
          {readiness === "no-key" && (
            <button type="button" className="sb-btn" onClick={onSettings}>
              {c.settings}
            </button>
          )}
          <div className="sb-coach-ask-text">
            <p className="sb-coach-ask-hint">{c.askHint}</p>
            <p className="sb-field-hint">
              {readiness === "ready" && c.sends(providerLabel)}
              {readiness === "ready" && capped && ` ${c.capped}`}
              {readiness === "no-words" && c.needsWords}
              {readiness === "no-key" && c.needsKey}
            </p>
          </div>
        </div>
      )}

      <div aria-live="polite">
        {state.status === "error" && (
          <div className="sb-coach-error">
            <p className="sb-note sb-voice-error">{c.errors[state.error]}</p>
            {KEY_ERRORS.includes(state.error) ? (
              <button
                type="button"
                className="sb-btn sb-btn-small"
                onClick={onSettings}
              >
                {c.settings}
              </button>
            ) : (
              <button
                type="button"
                className="sb-btn sb-btn-small"
                onClick={onAsk}
              >
                {c.retry}
              </button>
            )}
          </div>
        )}
        {state.status === "done" && (
          <CoachResultView
            result={state.result}
            model={state.model}
            review={review}
          />
        )}
      </div>
    </section>
  );
}

function Mark({ ok }: { ok: boolean }) {
  return ok ? (
    <InkTick className="sb-review-mark" />
  ) : (
    <IconClose className="sb-review-mark sb-review-mark-no" />
  );
}

/** The words the page counted, as quoted chips: "um" ×2. */
function Chips({ tally }: { tally: Tally | null }) {
  if (!tally || tally.total === 0) return null;
  return (
    <ul className="sb-coach-chips">
      {tally.byPhrase.map((p) => (
        <li key={p.phrase}>
          <q>{p.phrase}</q>
          <span className="sb-coach-times">×{p.count}</span>
        </li>
      ))}
    </ul>
  );
}

function CoachResultView({
  result,
  model,
  review,
}: { result: CoachResult; model: string; review: Review }) {
  const s = useS();
  const c = s.coach;
  const r = result;
  const fillerTotal = review.fillers?.total ?? 0;
  const hedgeTotal = review.hedges?.total ?? 0;
  const shape = (["open", "body", "close"] as const).map((part) => ({
    part,
    label: c.parts[part],
    pct: r.structure[part],
  }));
  return (
    <div className="sb-coach-result">
      <p className="sb-coach-headline">{r.headline}</p>

      <div className="sb-coach-measures">
        <div className="sb-coach-measure" data-measure="grammar">
          <h3 className="sb-coach-label">{c.grammar}</h3>
          {r.grammar.length === 0 ? (
            <p className="sb-coach-note">{c.grammarNone}</p>
          ) : (
            <ol className="sb-coach-grammar">
              {r.grammar.map((g) => (
                <li key={g.before}>
                  <p className="sb-coach-note">{g.why}</p>
                  <dl className="sb-coach-ba">
                    <div>
                      <dt>{c.before}</dt>
                      <dd>
                        <del>{g.before}</del>
                      </dd>
                    </div>
                    <div>
                      <dt>{c.after}</dt>
                      <dd>
                        <ins>{g.after}</ins>
                      </dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ol>
          )}
        </div>

        <div className="sb-coach-measure" data-measure="fillers">
          <h3 className="sb-coach-label">{c.fillerRate}</h3>
          <p className="sb-coach-count">
            {fillerTotal ? c.flagged(fillerTotal) : c.fillersNone}
          </p>
          <Chips tally={review.fillers} />
          <p className="sb-coach-note">{r.fillerTip}</p>
        </div>

        <div className="sb-coach-measure" data-measure="confidence">
          <h3 className="sb-coach-label">{c.confidence}</h3>
          <p className="sb-coach-count">
            {hedgeTotal ? c.hedgeCount(hedgeTotal) : c.hedgesNone}
          </p>
          <Chips tally={review.hedges} />
          <p className="sb-coach-note">{r.confidenceTip}</p>
        </div>

        <div className="sb-coach-measure" data-measure="structure">
          <h3 className="sb-coach-label">{c.speechStructure}</h3>
          <div className="sb-coach-shape" aria-hidden="true">
            {shape.map((p) => (
              <span
                key={p.part}
                data-part={p.part}
                style={{ flexGrow: Math.max(p.pct, 1) }}
              />
            ))}
          </div>
          <ul className="sb-coach-shape-legend">
            {shape.map((p) => (
              <li key={p.part} data-part={p.part}>
                <span className="sb-coach-swatch" aria-hidden="true" />
                {p.label}
                <strong>{p.pct}%</strong>
              </li>
            ))}
          </ul>
          <p className="sb-coach-note">{r.structure.note}</p>
        </div>
      </div>

      {r.framework.length > 0 && (
        <div className="sb-coach-block">
          <h3 className="sb-coach-label">{c.structure}</h3>
          <ol className="sb-coach-beats">
            {r.framework.map((b, i) => (
              // Beats are in order and may repeat by name (PREP ends on Point).
              // biome-ignore lint/suspicious/noArrayIndexKey: ordered beats
              <li key={i} data-present={b.present ? "" : undefined}>
                <Mark ok={b.present} />
                <span className="sb-coach-beat">{b.beat}</span>
                <span className="sb-visually-hidden">
                  {b.present ? c.present : c.missing}
                </span>
                {b.quote && <q className="sb-coach-quote">{b.quote}</q>}
              </li>
            ))}
          </ol>
        </div>
      )}

      <dl className="sb-coach-checks">
        <div>
          <dt>
            <Mark ok={r.pointFirst.ok} />
            {c.pointFirst}
          </dt>
          <dd>{r.pointFirst.note}</dd>
        </div>
        {r.ask && (
          <div>
            <dt>
              <Mark ok={r.ask.ok} />
              {c.theAsk}
            </dt>
            <dd>{r.ask.note}</dd>
          </div>
        )}
        {r.termUse.map((t) => (
          <div key={t.term}>
            <dt>
              <Mark ok={t.natural} />
              {c.terms}: {t.term}{" "}
              <span className="sb-visually-hidden">
                {t.natural ? c.natural : c.forced}
              </span>
            </dt>
            <dd>{t.note}</dd>
          </div>
        ))}
      </dl>

      <div className="sb-coach-pair">
        {r.strengths.length > 0 && (
          <div className="sb-coach-block">
            <h3 className="sb-coach-label">{c.strengths}</h3>
            <ul>
              {r.strengths.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
          </div>
        )}
        {r.fixes.length > 0 && (
          <div className="sb-coach-block">
            <h3 className="sb-coach-label">{c.fixes}</h3>
            <ol>
              {r.fixes.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ol>
          </div>
        )}
      </div>

      <div className="sb-coach-block">
        <h3 className="sb-coach-label">{c.tighter}</h3>
        <blockquote className="sb-coach-tighter">{r.tighterVersion}</blockquote>
      </div>

      <div className="sb-coach-block">
        <h3 className="sb-coach-label">{c.curveball}</h3>
        <p className="sb-coach-curveball">{r.curveball}</p>
      </div>

      <p className="sb-field-hint">{c.from(model)}</p>
    </div>
  );
}
