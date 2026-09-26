"use client";

/**
 * "Your modes": a visitor's own decks of topics, the builder, and sharing.
 *
 * Opened from the hand-lettered + in the tab bar. It takes the sheet's place
 * rather than floating over it, like the other panels on this page. Decks are
 * kept in this browser; a link carries a deck to someone else (codec.ts), and
 * a file is the backup.
 */

import { deckLink } from "@/lib/soapbox/custom/codec";
import {
  type CustomDeck,
  type CustomSheet,
  LIMITS,
  SHEETS,
  formatTopics,
  newDeckId,
  parseLines,
  parseTopics,
} from "@/lib/soapbox/custom/deck";
import { deckFile, deckFromFile } from "@/lib/soapbox/custom/library";
import { fromTemplate, templateTitles } from "@/lib/soapbox/custom/templates";
import { FRAMEWORKS } from "@/lib/soapbox/frameworks";
import { LANG_INFO } from "@/lib/soapbox/langs";
import {
  PREP_CHOICES,
  SPEAK_CHOICES,
  THINK_CHOICES,
} from "@/lib/soapbox/session";
import {
  FRAMEWORK_IDS,
  type FrameworkId,
  LANGS,
  type Lang,
} from "@/lib/soapbox/types";
import { useEffect, useId, useRef, useState } from "react";
import { Pill } from "./Controls";
import { QrCode } from "./QrCode";
import { IconClose, IconLink } from "./ink";
import { local, useS } from "./strings-context";

export type ModesView =
  | { kind: "list" }
  | { kind: "edit"; deck: CustomDeck; isNew: boolean }
  | { kind: "share"; deck: CustomDeck };

interface Props {
  view: ModesView;
  library: readonly CustomDeck[];
  uiLang: Lang;
  onView: (view: ModesView | null) => void;
  onOpen: (deck: CustomDeck) => void;
  onSave: (deck: CustomDeck) => void;
  onDelete: (id: string) => void;
  onAnnounce: (text: string) => void;
}

function blankDeck(lang: Lang): CustomDeck {
  return {
    v: 1,
    id: newDeckId(),
    title: "",
    sheet: "notebook",
    lang,
    timing: { thinkMs: 30_000, speakMs: 60_000 },
    framework: null,
    topics: [],
    followUps: [],
    ask: 0,
  };
}

function download(name: string, blob: Blob) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1_000);
}

export function CustomModes(props: Props) {
  const { view } = props;
  if (view.kind === "edit") return <Builder {...props} view={view} />;
  if (view.kind === "share") return <Share {...props} deck={view.deck} />;
  return <Library {...props} />;
}

// ── the list ────────────────────────────────────────────────────────────────

function Library({
  library,
  uiLang,
  onView,
  onOpen,
  onDelete,
  onSave,
  onAnnounce,
}: Props) {
  const s = useS();
  const c = s.custom;
  const id = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [confirming, setConfirming] = useState<string | null>(null);
  const [importError, setImportError] = useState(false);

  const importFile = async (file: File | undefined) => {
    if (!file) return;
    const deck =
      file.size < 400_000 ? deckFromFile(await file.text(), uiLang) : null;
    setImportError(!deck);
    if (deck) {
      onSave(deck);
      onAnnounce(c.savedShared);
    }
  };

  return (
    <section className="sb-workouts sb-modes" aria-labelledby={`${id}-title`}>
      <div className="sb-workouts-head">
        <h2 id={`${id}-title`} className="sb-workouts-title">
          {c.heading}
        </h2>
        <button
          type="button"
          className="sb-btn sb-btn-quiet sb-btn-small sb-workouts-close"
          onClick={() => onView(null)}
        >
          <IconClose />
          {c.close}
        </button>
      </div>
      <p className="sb-coach-intro">{c.intro}</p>

      {library.length === 0 ? (
        <p className="sb-note">{c.empty}</p>
      ) : (
        <ul className="sb-modes-list">
          {library.map((deck) => (
            <li key={deck.id} className="sb-modes-item">
              <div className="sb-modes-item-text">
                <p className="sb-modes-item-title">{deck.title}</p>
                <p className="sb-field-hint">
                  {c.topicCount(deck.topics.length)} · {c.designs[deck.sheet]} ·{" "}
                  {LANG_INFO[deck.lang].name}
                </p>
              </div>
              <div className="sb-modes-item-actions">
                <button
                  type="button"
                  className="sb-btn sb-btn-small sb-btn-primary"
                  onClick={() => onOpen(deck)}
                >
                  {c.open}
                </button>
                <button
                  type="button"
                  className="sb-btn sb-btn-small"
                  onClick={() => onView({ kind: "edit", deck, isNew: false })}
                >
                  {c.edit}
                </button>
                <button
                  type="button"
                  className="sb-btn sb-btn-small"
                  onClick={() => onView({ kind: "share", deck })}
                >
                  {c.share}
                </button>
                {confirming === deck.id ? (
                  <button
                    type="button"
                    className="sb-btn sb-btn-small sb-btn-danger"
                    onClick={() => {
                      setConfirming(null);
                      onDelete(deck.id);
                    }}
                  >
                    {c.removeConfirm(deck.title)}
                  </button>
                ) : (
                  <button
                    type="button"
                    className="sb-btn sb-btn-quiet sb-btn-small"
                    onClick={() => setConfirming(deck.id)}
                  >
                    {c.remove}
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="sb-modes-start">
        <button
          type="button"
          className="sb-btn sb-btn-primary"
          onClick={() =>
            onView({ kind: "edit", deck: blankDeck(uiLang), isNew: true })
          }
        >
          {c.create}
        </button>
        <button
          type="button"
          className="sb-btn"
          onClick={() => fileRef.current?.click()}
        >
          {c.importFile}
        </button>
        <input
          ref={fileRef}
          type="file"
          accept=".json,application/json"
          className="sb-visually-hidden"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            importFile(e.target.files?.[0]);
            e.target.value = "";
          }}
        />
      </div>
      {importError && (
        <output className="sb-note sb-voice-error">{c.importFailed}</output>
      )}

      <div className="sb-modes-templates">
        <h3 className="sb-field-label">{c.templates}</h3>
        <ul className="sb-modes-template-list">
          {templateTitles().map((t) => (
            <li key={t.key}>
              <button
                type="button"
                className="sb-modes-template"
                onClick={() => {
                  const deck = fromTemplate(t.key);
                  if (deck) onView({ kind: "edit", deck, isNew: true });
                }}
              >
                <span className="sb-modes-template-title">{t.title}</span>
                <span className="sb-field-hint">{c.topicCount(t.topics)}</span>
              </button>
            </li>
          ))}
        </ul>
        <p className="sb-note">{c.templateNote}</p>
      </div>
    </section>
  );
}

// ── the builder ─────────────────────────────────────────────────────────────

/** A tiny drawing of each sheet, so the choice is seen rather than read. */
function SheetPreview({ sheet }: { sheet: CustomSheet }) {
  return (
    <svg className="sb-sheet-preview" viewBox="0 0 64 44" aria-hidden="true">
      <rect x="1" y="1" width="62" height="42" rx="4" className="sb-sp-paper" />
      {sheet === "notebook" && (
        <>
          {[12, 19, 26, 33].map((y) => (
            <line key={y} x1="8" x2="58" y1={y} y2={y} className="sb-sp-rule" />
          ))}
          <line x1="14" x2="14" y1="4" y2="40" className="sb-sp-margin" />
          <rect
            x="18"
            y="16"
            width="26"
            height="4"
            rx="1"
            className="sb-sp-ink"
          />
          <rect x="54" y="1" width="4" height="12" className="sb-sp-ink" />
        </>
      )}
      {sheet === "stage" && (
        <>
          <rect
            x="8"
            y="10"
            width="36"
            height="24"
            rx="3"
            className="sb-sp-frame"
          />
          <rect
            x="13"
            y="20"
            width="26"
            height="4"
            rx="1"
            className="sb-sp-ink"
          />
          <line x1="52" x2="52" y1="14" y2="34" className="sb-sp-lever" />
          <circle cx="52" cy="12" r="3" className="sb-sp-knob" />
        </>
      )}
      {sheet === "agenda" && (
        <>
          <rect
            x="8"
            y="7"
            width="22"
            height="5"
            rx="1"
            className="sb-sp-ink"
          />
          {[18, 26, 34].map((y) => (
            <g key={y}>
              <rect
                x="8"
                y={y - 2}
                width="3"
                height="3"
                className="sb-sp-ink"
              />
              <line x1="14" x2="54" y1={y} y2={y} className="sb-sp-rule" />
            </g>
          ))}
          <line x1="1" x2="63" y1="3" y2="3" className="sb-sp-bar" />
        </>
      )}
    </svg>
  );
}

function Builder({
  view,
  onView,
  onSave,
}: Props & { view: Extract<ModesView, { kind: "edit" }> }) {
  const s = useS();
  const c = s.custom;
  const id = useId();
  const d = view.deck;
  const [title, setTitle] = useState(d.title);
  const [topicsText, setTopicsText] = useState(formatTopics(d.topics));
  const [followText, setFollowText] = useState(d.followUps.join("\n"));
  const [ask, setAsk] = useState(d.ask);
  const [framework, setFramework] = useState<FrameworkId | null>(d.framework);
  const [sheet, setSheet] = useState<CustomSheet>(d.sheet);
  const [lang, setLang] = useState<Lang>(d.lang);
  const [prepMs, setPrepMs] = useState(d.timing.prepMs ?? 0);
  const [thinkMs, setThinkMs] = useState(d.timing.thinkMs);
  const [speakMs, setSpeakMs] = useState(d.timing.speakMs);
  const [error, setError] = useState(false);

  const topics = parseTopics(topicsText);
  const followUps = parseLines(followText, LIMITS.followUps, LIMITS.followUp);
  const L = s.lang;
  const ms = (v: number) => ({ value: String(v), label: s.duration.short(v) });

  const save = () => {
    if (topics.length === 0) {
      setError(true);
      return;
    }
    onSave({
      v: 1,
      id: d.id,
      title: title.trim().slice(0, LIMITS.title) || c.newTitle,
      sheet,
      lang,
      timing: { ...(prepMs > 0 ? { prepMs } : {}), thinkMs, speakMs },
      framework,
      topics,
      followUps,
      ask,
    });
  };

  return (
    <section
      className="sb-workouts sb-modes sb-builder"
      aria-labelledby={`${id}-title`}
    >
      <div className="sb-workouts-head">
        <h2 id={`${id}-title`} className="sb-workouts-title">
          {view.isNew ? c.newTitle : c.editTitle}
        </h2>
        <button
          type="button"
          className="sb-btn sb-btn-quiet sb-btn-small sb-workouts-close"
          onClick={() => onView({ kind: "list" })}
        >
          <IconClose />
          {c.cancel}
        </button>
      </div>

      <div className="sb-builder-field">
        <label className="sb-field-label" htmlFor={`${id}-t`}>
          {c.title}
        </label>
        <input
          id={`${id}-t`}
          className="sb-input"
          value={title}
          maxLength={LIMITS.title}
          placeholder={c.titlePlaceholder}
          onChange={(e) => setTitle(e.target.value)}
        />
      </div>

      <div className="sb-builder-field">
        <label className="sb-field-label" htmlFor={`${id}-p`}>
          {c.topics}{" "}
          <span className="sb-builder-count">
            {c.topicCount(topics.length)}
          </span>
        </label>
        <textarea
          id={`${id}-p`}
          className="sb-input sb-builder-topics"
          value={topicsText}
          rows={10}
          placeholder={c.topicsPlaceholder}
          aria-describedby={`${id}-ph`}
          onChange={(e) => {
            setTopicsText(e.target.value);
            setError(false);
          }}
        />
        <p id={`${id}-ph`} className="sb-field-hint">
          {c.topicsHint}
        </p>
        {error && (
          <output className="sb-note sb-voice-error">{c.needTopic}</output>
        )}
      </div>

      <fieldset className="sb-builder-field sb-builder-designs">
        <legend className="sb-field-label">{c.design}</legend>
        {SHEETS.map((key) => (
          <label
            key={key}
            className="sb-design-choice"
            data-checked={sheet === key ? "" : undefined}
          >
            <input
              type="radio"
              name={`${id}-sheet`}
              value={key}
              checked={sheet === key}
              onChange={() => setSheet(key)}
              className="sb-visually-hidden"
            />
            <SheetPreview sheet={key} />
            <span className="sb-design-name">{c.designs[key]}</span>
            <span className="sb-field-hint">{c.designHints[key]}</span>
          </label>
        ))}
      </fieldset>

      <div className="sb-builder-row">
        <Pill
          label={s.filters.research}
          value={String(prepMs)}
          options={PREP_CHOICES.map(ms)}
          onChange={(v) => setPrepMs(Number(v))}
        />
        <Pill
          label={s.filters.think}
          value={String(thinkMs)}
          options={THINK_CHOICES.map(ms)}
          onChange={(v) => setThinkMs(Number(v))}
        />
        <Pill
          label={s.filters.speak}
          value={String(speakMs)}
          options={SPEAK_CHOICES.map(ms)}
          onChange={(v) => setSpeakMs(Number(v))}
        />
        <Pill
          label={c.framework}
          value={framework ?? ""}
          options={[
            { value: "", label: c.noFramework },
            ...FRAMEWORK_IDS.map((f) => ({
              value: f,
              label: `${FRAMEWORKS[f].name} · ${local(FRAMEWORKS[f].title, L)}`,
            })),
          ]}
          onChange={(v) => setFramework((v || null) as FrameworkId | null)}
        />
        <Pill
          label={c.topicLang}
          value={lang}
          options={LANGS.map((l) => ({ value: l, label: LANG_INFO[l].name }))}
          onChange={(v) => setLang(v as Lang)}
        />
      </div>

      <div className="sb-builder-field">
        <label className="sb-field-label" htmlFor={`${id}-q`}>
          {c.followUps}
        </label>
        <textarea
          id={`${id}-q`}
          className="sb-input"
          value={followText}
          rows={4}
          aria-describedby={`${id}-qh`}
          onChange={(e) => {
            setFollowText(e.target.value);
            if (ask === 0 && e.target.value.trim()) setAsk(1);
          }}
        />
        <p id={`${id}-qh`} className="sb-field-hint">
          {c.followUpsHint}
        </p>
        <div className="sb-builder-row">
          <Pill
            label={c.ask}
            value={String(ask)}
            options={[0, 1, 2, 3].map((n) => ({
              value: String(n),
              label: String(n),
            }))}
            onChange={(v) => setAsk(Number(v))}
          />
        </div>
      </div>

      <div className="sb-modes-start">
        <button type="button" className="sb-btn sb-btn-primary" onClick={save}>
          {c.save}
        </button>
        <button
          type="button"
          className="sb-btn sb-btn-quiet"
          onClick={() => onView({ kind: "list" })}
        >
          {c.cancel}
        </button>
      </div>
    </section>
  );
}

// ── sharing ─────────────────────────────────────────────────────────────────

function Share({ deck, onView, onAnnounce }: Props & { deck: CustomDeck }) {
  const s = useS();
  const c = s.custom;
  const id = useId();
  const [link, setLink] = useState("");

  useEffect(() => {
    let alive = true;
    deckLink(deck, window.location.origin).then((l) => {
      if (alive) setLink(l);
    });
    return () => {
      alive = false;
    };
  }, [deck]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(link);
      onAnnounce(c.copied);
    } catch {
      onAnnounce(s.say.copyFailed);
    }
  };

  return (
    <section
      className="sb-workouts sb-modes sb-share"
      aria-labelledby={`${id}-title`}
    >
      <div className="sb-workouts-head">
        <h2 id={`${id}-title`} className="sb-workouts-title">
          {c.shareHeading(deck.title)}
        </h2>
        <button
          type="button"
          className="sb-btn sb-btn-quiet sb-btn-small sb-workouts-close"
          onClick={() => onView({ kind: "list" })}
        >
          <IconClose />
          {c.close}
        </button>
      </div>
      <p className="sb-coach-intro">{c.shareIntro}</p>

      <div className="sb-share-body">
        <div className="sb-share-link">
          <label className="sb-field-label" htmlFor={`${id}-l`}>
            {c.copyLink}
          </label>
          <input
            id={`${id}-l`}
            className="sb-input sb-share-input"
            value={link}
            readOnly
            onFocus={(e) => e.target.select()}
          />
          <div className="sb-modes-start">
            <button
              type="button"
              className="sb-btn sb-btn-primary"
              onClick={copy}
              disabled={!link}
            >
              <IconLink />
              {c.copyLink}
            </button>
            <button
              type="button"
              className="sb-btn"
              onClick={() => {
                const f = deckFile(deck);
                download(f.name, f.blob);
              }}
            >
              {c.download}
            </button>
          </div>
          <p className="sb-note">{c.editNote}</p>
        </div>
        <figure className="sb-share-qr">
          {link && <QrCode text={link} label={c.qr} tooLong={c.qrTooLong} />}
          <figcaption className="sb-field-hint">{c.qr}</figcaption>
        </figure>
      </div>
    </section>
  );
}
