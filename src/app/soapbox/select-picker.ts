/**
 * Themed dropdown lists (customisable select, `appearance: base-select`).
 *
 * These rules use pseudo-elements the CSS compiler doesn't parse yet
 * (::picker(select), ::picker-icon, ::checkmark, :open), so instead of living
 * in soapbox.css they are served inline by the route's layout. Browsers that
 * don't support them skip the whole @supports block and keep the native list.
 */
export const SELECT_PICKER_CSS = `
@supports (appearance: base-select) {
    .sb-root select,
    .sb-root select::picker(select) {
        appearance: base-select;
    }

    /* A customisable select lays out its button as a box of its own; keep the
       chosen value on the pill's centre line, beside its label. */
    .sb-pill select,
    .sb-lang-select {
        display: inline-flex;
        align-items: center;
        line-height: 1.2;
    }

    /* The pills and the language picker draw their own caret. */
    .sb-pill select::picker-icon,
    .sb-lang-select::picker-icon {
        display: none;
    }

    .sb-input::picker-icon {
        color: var(--sb-brown);
    }

    .sb-root select::picker(select) {
        min-width: max(anchor-size(width), 11rem);
        max-height: min(22rem, 60vh);
        margin-block: 0.4rem;
        padding: 0.35rem;
        overflow-y: auto;
        border: 1px solid var(--sb-rule-strong);
        border-radius: 14px;
        background: var(--sb-sheet);
        box-shadow: var(--sb-lift);
        color: var(--sb-ink);
        opacity: 1;
        translate: 0 0;
        transition:
            opacity 160ms ease,
            translate 200ms var(--sb-ease),
            overlay 200ms allow-discrete,
            display 200ms allow-discrete;
    }

    @starting-style {
        .sb-root select:open::picker(select) {
            opacity: 0;
            translate: 0 -4px;
        }
    }

    .sb-root option {
        display: flex;
        align-items: center;
        gap: 0.55rem;
        min-height: 2.3rem;
        padding: 0.4rem 0.75rem;
        border-radius: 9px;
        background: transparent;
        font: 500 0.92rem/1.25 var(--sb-sans);
        color: var(--sb-ink-2);
        cursor: pointer;
        transition: background 120ms ease, color 120ms ease;
    }

    .sb-root option:hover,
    .sb-root option:focus-visible {
        outline: none;
        background: var(--sb-paper);
        color: var(--sb-ink);
    }

    .sb-root option:checked {
        background: var(--sb-sheet-2);
        color: var(--sb-ink);
        font-weight: 600;
    }

    .sb-root option::checkmark {
        color: var(--sb-brown);
    }

    .sb-root option:disabled {
        cursor: not-allowed;
        opacity: 0.5;
    }
}

@media (prefers-reduced-motion: reduce) {
    .sb-root select::picker(select) {
        transition: none;
    }
}
`;
