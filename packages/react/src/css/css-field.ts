import { typographyVariants } from '@scalewing/tokens';

import {
  controlSurface,
  disabledControlForcedColors,
  disabledControlSurface,
} from './css-document.js';
import { cssFieldChangedClasses } from './css-field-changed.js';
import {
  cssFieldDescriptionClasses,
  fieldDescriptionClassCatalog,
} from './css-field-description.js';
import {
  cssFieldReadOnlyClasses,
  fieldReadOnlyClassCatalog,
} from './css-field-read-only.js';
import {
  cssFieldWidthClasses,
  fieldWidthClassCatalog,
} from './css-field-width.js';
import { cssFieldLgClasses, fieldLgClassCatalog } from './css-field-lg.js';
import {
  cssFieldTitleClasses,
  fieldTitleClassCatalog,
} from './css-field-title.js';
import {
  cssFieldNumericClasses,
  fieldNumericClassCatalog,
} from './css-field-numeric.js';
import {
  cssFieldQuietClasses,
  fieldQuietClassCatalog,
} from './css-field-quiet.js';
import {
  cssFieldTrailingClasses,
  fieldTrailingClassCatalog,
} from './css-field-trailing.js';
import {
  cssFieldSearchClasses,
  fieldSearchClassCatalog,
} from './css-field-search.js';

const caption = typographyVariants.caption;

/*
 * A prefix or suffix sits inside the control frame: the wrapper draws the
 * canvas control surface and the focus ring, and the native input inside it
 * drops its own frame so the text and the value read as one control.
 */
function adornmentRules(): string {
  return `.sw-field-adorned {
  ${controlSurface}
  align-items: center;
  box-sizing: border-box;
  cursor: text;
  display: flex;
  gap: var(--sw-space-1);
  min-height: var(--sw-control-md-min-height);
}

[data-theme] .sw-field-adorned > input {
  align-self: stretch;
  background: transparent;
  border: 0;
  border-radius: 0;
  flex: 1 1 auto;
  min-height: 0;
  min-width: 0;
  padding-inline: 0;
}

[data-theme] .sw-field-adorned > input:focus-visible { outline: none; }

.sw-field-adorned:focus-within {
  outline: var(--sw-focus-ring-width) solid var(--sw-color-accent);
  outline-offset: var(--sw-focus-ring-offset);
}

.sw-field-prefix,
.sw-field-suffix {
  color: var(--sw-color-muted);
  flex: none;
  user-select: none;
  white-space: nowrap;
}

.sw-field-xs .sw-field-adorned {
  font-size: ${caption.fontSize}px;
  letter-spacing: ${caption.letterSpacing}px;
  line-height: ${caption.lineHeight}px;
  min-height: var(--sw-control-xs-min-height);
  padding-inline: var(--sw-control-xs-padding-inline);
}

.sw-field-invalid .sw-field-adorned { border-color: var(--sw-color-danger); }

/* The frame draws the surface, so it carries the disabled look for its input. */
.sw-field-adorned:has(> input:disabled) {
  ${disabledControlSurface}
}

[data-theme] .sw-field-adorned > input:disabled { background: transparent; }`;
}

export function cssFieldClasses(): string {
  return `.sw-field-required { color: var(--sw-color-danger); }

.sw-field-description,
.sw-field-error {
  font-family: var(--sw-font-sans);
  font-size: ${caption.fontSize}px;
  line-height: ${caption.lineHeight}px;
}

.sw-field-description { color: var(--sw-color-muted); }
.sw-field-error { color: var(--sw-color-danger); }

${cssFieldDescriptionClasses()}

/* An error region is always rendered as a live region; empty, it leaves the layout (and its gap) but stays in the accessibility tree. */
.sw-field-error:empty { position: absolute; }

${cssFieldQuietClasses()}

[data-theme] .sw-field-invalid :is(input, select, textarea) {
  border-color: var(--sw-color-danger);
}

${adornmentRules()}

${cssFieldTrailingClasses()}

${cssFieldReadOnlyClasses()}

${cssFieldSearchClasses()}

${cssFieldChangedClasses()}

${cssFieldWidthClasses()}

${cssFieldNumericClasses()}

${cssFieldLgClasses()}

${cssFieldTitleClasses()}

@media (forced-colors: active) {
  [data-theme] .sw-field-invalid :is(input, select, textarea),
  .sw-field-invalid .sw-field-adorned { border-color: Mark; }
  .sw-field-prefix, .sw-field-suffix { color: CanvasText; }
  .sw-field-adorned:has(> input:disabled) {
    ${disabledControlForcedColors}
  }
  .sw-field-error, .sw-field-required { color: Mark; }
}`;
}

export function fieldClassCatalog(): string[] {
  return [
    'sw-field',
    'sw-field-required',
    'sw-field-description',
    ...fieldDescriptionClassCatalog(),
    'sw-field-error',
    'sw-field-invalid',
    'sw-field-changed',
    'sw-field-warning',
    'sw-field-adorned',
    'sw-field-prefix',
    'sw-field-suffix',
    ...fieldSearchClassCatalog(),
    ...fieldReadOnlyClassCatalog(),
    ...fieldWidthClassCatalog(),
    ...fieldNumericClassCatalog(),
    ...fieldLgClassCatalog(),
    ...fieldTitleClassCatalog(),
    ...fieldQuietClassCatalog(),
    ...fieldTrailingClassCatalog(),
  ];
}
