import { typographyVariants } from '@scalewing/tokens';
import { checkStrokeIn } from './chevron.js';
import {
  checkboxCompactClass,
  choiceRingFocusRules,
  choiceRowFocusRules,
  choiceRowMinHeight,
} from './choice-row.js';
import {
  checkboxBesideFieldClassCatalog,
  cssCheckboxBesideFieldClasses,
} from './css-checkbox-beside-field.js';
import {
  checkboxTileClassCatalog,
  cssCheckboxTileClasses,
} from './css-checkbox-tile.js';
import { coarsePointerQuery, touchTarget } from './touch-target.js';

const label = typographyVariants.label;
const caption = typographyVariants.caption;

export function cssCheckboxClasses(): string {
  return `.sw-checkbox {
  display: flex;
  flex-direction: column;
  gap: var(--sw-space-1);
  max-width: 100%;
}

.sw-checkbox-label {
  align-items: center;
  border-radius: var(--sw-radius-sm);
  cursor: pointer;
  display: inline-flex;
  gap: var(--sw-space-2);
  max-width: 100%;
  min-height: ${choiceRowMinHeight};
  width: max-content;
}

.sw-checkbox-control {
  align-items: center;
  display: inline-flex;
  flex: 0 0 var(--sw-space-5);
  height: var(--sw-space-5);
  position: relative;
}

.sw-checkbox-input {
  cursor: inherit;
  height: 100%;
  inset: 0;
  margin: 0;
  opacity: 0;
  position: absolute;
  width: 100%;
}

.sw-checkbox-mark {
  background: var(--sw-glass-fill);
  border: 1px solid var(--sw-color-border);
  border-radius: var(--sw-radius-sm);
  box-sizing: border-box;
  height: var(--sw-space-5);
  pointer-events: none;
  position: relative;
  width: var(--sw-space-5);
}

.sw-checkbox-mark::after {
  ${checkStrokeIn('var(--sw-color-surface)')}
  content: '';
  display: none;
  height: var(--sw-space-2);
  inset-block-start: var(--sw-space-1);
  inset-inline-start: var(--sw-space-2);
  position: absolute;
  transform: rotate(45deg);
  width: var(--sw-space-1);
}

.sw-checkbox-input:checked + .sw-checkbox-mark {
  background: var(--sw-color-accent);
  border-color: var(--sw-color-accent);
}

.sw-checkbox-input:checked + .sw-checkbox-mark::after { display: block; }

/* The mixed state: the accent fill with a dash in place of the check. */
.sw-checkbox-input:indeterminate + .sw-checkbox-mark {
  background: var(--sw-color-accent);
  border-color: var(--sw-color-accent);
}

.sw-checkbox-input:indeterminate + .sw-checkbox-mark::after {
  border-right: 0;
  display: block;
  height: 0;
  inset-block-start: calc(50% - 1px);
  inset-inline-start: calc(50% - var(--sw-space-3) / 2);
  transform: none;
  width: var(--sw-space-3);
}

/* A visually hidden label: the box alone is the target, its own size on a
   fine pointer (so a compact table row keeps its height), the 44 px touch
   target both ways on a coarse one. */
.sw-checkbox-label-hidden {
  justify-content: center;
  min-height: 0;
  position: relative;
}

@media ${coarsePointerQuery} {
  .sw-checkbox-label-hidden {
    min-height: ${touchTarget};
    min-width: ${touchTarget};
  }
}

/* A box that stands alone (its label hidden) has no row to tint: the ring
   is round the box. */
${choiceRingFocusRules(
  '.sw-checkbox-label-hidden .sw-checkbox-input:focus-visible + .sw-checkbox-mark',
)}

${choiceRowFocusRules(
  '.sw-checkbox:not(.sw-checkbox-tile) > .sw-checkbox-label:not(.sw-checkbox-label-hidden)',
  '.sw-checkbox-input',
)}

.sw-checkbox-input[aria-invalid='true'] + .sw-checkbox-mark {
  border-color: var(--sw-color-danger);
}

.sw-checkbox-label:has(.sw-checkbox-input:disabled) {
  cursor: not-allowed;
  opacity: var(--sw-disabled-opacity);
}

.sw-checkbox-text {
  color: var(--sw-color-text);
  font-family: var(--sw-font-sans);
  font-size: ${label.fontSize}px;
  font-weight: ${label.fontWeight};
  line-height: ${label.lineHeight}px;
  min-width: 0;
}

.sw-checkbox-description,
.sw-checkbox-error {
  font-family: var(--sw-font-sans);
  font-size: ${caption.fontSize}px;
  line-height: ${caption.lineHeight}px;
}

.sw-checkbox-description { color: var(--sw-color-muted); }
.sw-checkbox-error { color: var(--sw-color-danger); }
.sw-checkbox-error:empty { position: absolute; }

${cssCheckboxTileClasses()}

${cssCheckboxBesideFieldClasses()}

@media (prefers-reduced-transparency: reduce) {
  .sw-checkbox-mark { background: var(--sw-color-surface); }
  .sw-checkbox-input:is(:checked, :indeterminate) + .sw-checkbox-mark { background: var(--sw-color-accent); }
}

@media (forced-colors: active) {
  .sw-checkbox-mark { background: Canvas; border-color: CanvasText; }
  .sw-checkbox-input:is(:checked, :indeterminate) + .sw-checkbox-mark { background: Highlight; border-color: Highlight; }
  .sw-checkbox-input:is(:checked, :indeterminate) + .sw-checkbox-mark::after { border-color: HighlightText; }
  .sw-checkbox-input[aria-invalid='true'] + .sw-checkbox-mark { border-color: CanvasText; }
}`;
}

export function checkboxClassCatalog(): string[] {
  return [
    'sw-checkbox',
    checkboxCompactClass,
    'sw-checkbox-label',
    'sw-checkbox-label-hidden',
    'sw-checkbox-control',
    'sw-checkbox-input',
    'sw-checkbox-mark',
    'sw-checkbox-text',
    'sw-checkbox-description',
    'sw-checkbox-error',
    ...checkboxTileClassCatalog(),
    ...checkboxBesideFieldClassCatalog(),
  ];
}
