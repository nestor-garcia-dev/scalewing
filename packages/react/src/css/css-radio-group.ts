import { typographyVariants } from '@scalewing/tokens';

import { breakpointQuery } from './breakpoints.js';
import {
  choiceRowFocusRules,
  choiceRowMinHeight,
  radioGroupCompactClass,
} from './choice-row.js';
import {
  cssRadioGroupGridClasses,
  radioGroupGridClassCatalog,
} from './css-radio-group-grid.js';

const label = typographyVariants.label;
const caption = typographyVariants.caption;

export function cssRadioGroupClasses(): string {
  return `.sw-radio-group {
  border: 0;
  display: flex;
  flex-direction: column;
  gap: var(--sw-space-2);
  margin: 0;
  max-width: 100%;
  min-width: 0;
  padding: 0;
}

/* A drawn legend stands a step above its options, so the first option's
   focus tint never touches it (a fieldset's gap does not reach a legend). */
.sw-radio-group-legend:not(.sw-sr-only) {
  margin-block-end: var(--sw-space-2);
}

.sw-radio-group-legend {
  color: var(--sw-color-text);
  font-family: var(--sw-font-sans);
  font-size: ${label.fontSize}px;
  font-weight: ${label.fontWeight};
  line-height: ${label.lineHeight}px;
  padding: 0;
}

.sw-radio-group-options {
  display: flex;
  flex-direction: column;
  gap: var(--sw-space-1);
  min-width: 0;
}

.sw-radio-group-option {
  align-items: center;
  border-radius: var(--sw-radius-sm);
  cursor: pointer;
  display: inline-flex;
  gap: var(--sw-space-2);
  max-width: 100%;
  min-height: ${choiceRowMinHeight};
  width: max-content;
}

.sw-radio-group-control {
  align-items: center;
  display: inline-flex;
  flex: 0 0 var(--sw-space-5);
  height: var(--sw-space-5);
  position: relative;
}

.sw-radio-group-input {
  cursor: inherit;
  height: 100%;
  inset: 0;
  margin: 0;
  opacity: 0;
  position: absolute;
  width: 100%;
}

.sw-radio-group-mark {
  background: var(--sw-glass-fill);
  border: 1px solid var(--sw-color-border);
  border-radius: var(--sw-radius-pill);
  box-sizing: border-box;
  height: var(--sw-space-5);
  pointer-events: none;
  position: relative;
  width: var(--sw-space-5);
}

.sw-radio-group-mark::after {
  background: var(--sw-color-surface);
  border-radius: var(--sw-radius-pill);
  content: '';
  display: none;
  height: var(--sw-space-2);
  inset-block-start: calc((var(--sw-space-5) - var(--sw-space-2)) / 2);
  inset-inline-start: calc((var(--sw-space-5) - var(--sw-space-2)) / 2);
  position: absolute;
  width: var(--sw-space-2);
}

.sw-radio-group-input:checked + .sw-radio-group-mark {
  background: var(--sw-color-accent);
  border-color: var(--sw-color-accent);
}

.sw-radio-group-input:checked + .sw-radio-group-mark::after { display: block; }

${choiceRowFocusRules('.sw-radio-group-option', '.sw-radio-group-input')}

.sw-radio-group[aria-invalid='true'] .sw-radio-group-mark {
  border-color: var(--sw-color-danger);
}

.sw-radio-group-option:has(.sw-radio-group-input:disabled) {
  cursor: not-allowed;
  opacity: var(--sw-disabled-opacity);
}

/* A consumer glyph beside the label, in the label's color and the option's gap. */
.sw-radio-group-icon {
  align-items: center;
  color: var(--sw-color-text);
  display: inline-flex;
  flex: none;
}

.sw-radio-group-text {
  color: var(--sw-color-text);
  font-family: var(--sw-font-sans);
  font-size: ${label.fontSize}px;
  font-weight: ${label.fontWeight};
  line-height: ${label.lineHeight}px;
  min-width: 0;
}

${optionDescriptionRules()}

.sw-radio-group-description,
.sw-radio-group-error {
  font-family: var(--sw-font-sans);
  font-size: ${caption.fontSize}px;
  line-height: ${caption.lineHeight}px;
}

.sw-radio-group-description { color: var(--sw-color-muted); }
.sw-radio-group-error { color: var(--sw-color-danger); }
.sw-radio-group-error:empty { position: absolute; }

@media (prefers-reduced-transparency: reduce) {
  .sw-radio-group-mark { background: var(--sw-color-surface); }
  .sw-radio-group-input:checked + .sw-radio-group-mark { background: var(--sw-color-accent); }
}

@media (forced-colors: active) {
  .sw-radio-group-mark { background: Canvas; border-color: CanvasText; }
  .sw-radio-group-input:checked + .sw-radio-group-mark { background: Highlight; border-color: Highlight; }
  .sw-radio-group-input:checked + .sw-radio-group-mark::after { background: HighlightText; }
  .sw-radio-group[aria-invalid='true'] .sw-radio-group-mark { border-color: CanvasText; }
}

${cssRadioGroupGridClasses()}`;
}

/**
 * An option with a description fills the group's width. Its label and
 * description share a wrapping body: the label grows, so the description sits
 * at the row's inline end while both fit, and wraps to its own line, starting
 * under the label text, when they do not. The label keeps the row first.
 * Below md the description always takes its own line. The radio and glyph
 * sit on the label's line, which starts where a one-line option centers it.
 * Items align to the line's start, not a shared baseline, so a description
 * taller than the label (a default-size Badge) grows the row downward and
 * never pushes the label off the radio's line; a caption line is centred
 * on the label's line box.
 */
function optionDescriptionRules(): string {
  return `.sw-radio-group-option:has(> .sw-radio-group-body) {
  align-items: flex-start;
  box-sizing: border-box;
  padding-block-start: calc((${choiceRowMinHeight} - var(--sw-space-5)) / 2);
  width: 100%;
}

.sw-radio-group-option:has(> .sw-radio-group-body) > .sw-radio-group-icon {
  min-height: var(--sw-space-5);
}

.sw-radio-group-body {
  align-items: flex-start;
  column-gap: var(--sw-space-3);
  display: flex;
  flex: 1 1 0;
  flex-wrap: wrap;
  min-width: 0;
  padding-block-start: calc((var(--sw-space-5) - ${label.lineHeight}px) / 2);
}

.sw-radio-group-body > .sw-radio-group-text { flex: 1 1 auto; }

.sw-radio-group-option-description {
  color: var(--sw-color-muted);
  flex: 0 1 auto;
  font-family: var(--sw-font-sans);
  font-size: ${caption.fontSize}px;
  font-weight: ${caption.fontWeight};
  line-height: ${caption.lineHeight}px;
  margin-block-start: calc((${label.lineHeight}px - ${caption.lineHeight}px) / 2);
  min-width: 0;
}

@media ${breakpointQuery('below', 'md')} {
  .sw-radio-group-option-description { flex-basis: 100%; }
}

/* Stacked: every description on its own line under its label, at any width. */
.sw-radio-group-stacked .sw-radio-group-option-description { flex-basis: 100%; }`;
}

export function radioGroupClassCatalog(): string[] {
  return [
    'sw-radio-group',
    'sw-radio-group-stacked',
    radioGroupCompactClass,
    'sw-radio-group-legend',
    'sw-radio-group-options',
    'sw-radio-group-option',
    'sw-radio-group-control',
    'sw-radio-group-input',
    'sw-radio-group-mark',
    'sw-radio-group-icon',
    'sw-radio-group-text',
    'sw-radio-group-body',
    'sw-radio-group-option-description',
    'sw-radio-group-description',
    'sw-radio-group-error',
    ...radioGroupGridClassCatalog(),
  ];
}
