import { typographyVariants } from '@scalewing/tokens';

import { toneTintFill, toneTintInk } from './tone-tint.js';
import {
  cssFilterChipToneClasses,
  filterChipToneClassCatalog,
} from './css-filter-chip-tones.js';
import {
  cssFilterChipsLayoutClasses,
  filterChipsLayoutClassCatalog,
} from './css-filter-chips-layout.js';
import {
  cssFilterChipsSizeClasses,
  filterChipsSizeClassCatalog,
} from './css-filter-chips-size.js';
import {
  cssFilterChipsRowClasses,
  filterChipsRowClassCatalog,
} from './css-filter-chips-row.js';

const label = typographyVariants.label;
const data = typographyVariants.data;
const caption = typographyVariants.caption;

/**
 * How a chosen chip looks: `solid` (the default) is the accent fill with its
 * on-colour words; `subtle` is the accent's quiet tint with the accent's
 * words inside an accent edge, for a page where the chosen chip should not
 * outweigh the page's primary action; `neutral` is the text colour's dark
 * fill with the surface's words, for filters on a page whose one accent is
 * its form's or sheet's action.
 */
export const filterChipsSelectedStyles = [
  'solid',
  'subtle',
  'neutral',
] as const;
export type FilterChipsSelectedStyle =
  (typeof filterChipsSelectedStyles)[number];

/*
 * The compact density's chip height (`--sw-filter-chip-min-height`, set only
 * there), else the md control's.
 */
const chipMinHeight =
  'var(--sw-filter-chip-min-height, var(--sw-control-md-min-height))';

/*
 * `selectedStyle="subtle"`. The words are the accent's ink, the accent moved
 * toward the text colour, a Notice's way with a tint: the bare accent falls
 * to 4.24:1 on the tint in harvest dark, and the ink keeps 4.5:1 in every
 * palette. `:where()` holds the rule at the chosen chip's own specificity, so
 * what follows it wins as it does over the accent fill: an error's danger
 * edge and the forced colours' Highlight.
 */
function selectedSubtleRules(): string {
  return `:where(.sw-filter-chips-selected-subtle) .sw-filter-chip-input:checked + .sw-filter-chip-face {
  background: ${toneTintFill('accent')};
  border-color: var(--sw-color-accent);
  color: ${toneTintInk('accent')};
}`;
}

/*
 * `selectedStyle="neutral"`: the text colour as the fill and the surface as
 * the words, 4.5:1 or more in every palette and scheme (the text colour's
 * own contrast on the surface), dark in light and light in dark. Held at the
 * chosen chip's own specificity as `subtle` is.
 */
function selectedNeutralRules(): string {
  return `:where(.sw-filter-chips-selected-neutral) .sw-filter-chip-input:checked + .sw-filter-chip-face {
  background: var(--sw-color-text);
  border-color: var(--sw-color-text);
  color: var(--sw-color-surface);
}`;
}

export function cssFilterChipsClasses(): string {
  return `.sw-filter-chips {
  border: 0;
  margin: 0;
  max-width: 100%;
  min-width: 0;
  padding: 0;
}

.sw-filter-chips-legend {
  color: var(--sw-color-text);
  font-family: var(--sw-font-sans);
  font-size: ${label.fontSize}px;
  font-weight: ${label.fontWeight};
  line-height: ${label.lineHeight}px;
  padding: 0 0 var(--sw-space-2);
}

.sw-filter-chips-options {
  display: flex;
  flex-wrap: wrap;
  gap: var(--sw-space-2);
  min-width: 0;
}

.sw-filter-chip {
  cursor: pointer;
  display: inline-flex;
  max-width: 100%;
  position: relative;
}

.sw-filter-chip-input {
  cursor: inherit;
  height: 100%;
  inset: 0;
  margin: 0;
  opacity: 0;
  position: absolute;
  width: 100%;
}

.sw-filter-chip-face {
  align-items: center;
  background: var(--sw-glass-fill);
  border: 1px solid var(--sw-color-border);
  border-radius: var(--sw-radius-pill);
  box-sizing: border-box;
  color: var(--sw-color-text);
  display: inline-flex;
  font-family: var(--sw-font-sans);
  font-size: ${label.fontSize}px;
  gap: var(--sw-space-2);
  line-height: ${label.lineHeight}px;
  min-height: ${chipMinHeight};
  min-width: 0;
  overflow-wrap: anywhere;
  padding: var(--sw-space-1) var(--sw-space-3);
}

.sw-filter-chip-count {
  color: var(--sw-color-muted);
  flex: none;
  font-size: ${data.fontSize}px;
  font-variant-numeric: tabular-nums;
  font-weight: ${data.fontWeight};
  letter-spacing: ${data.letterSpacing}px;
  line-height: ${data.lineHeight}px;
}

/*
 * A zero-count chip is quiet without fading: it drops the glass fill and
 * sets its label in the muted color, which is 4.5:1 on the canvas, surface
 * and subtle fill in every palette. It can still be chosen, so it never
 * reads as disabled.
 */
.sw-filter-chip-quiet:not(:has(.sw-filter-chip-input:checked)) .sw-filter-chip-face {
  background: transparent;
  color: var(--sw-color-muted);
}

.sw-filter-chip-input:checked + .sw-filter-chip-face {
  background: var(--sw-color-accent);
  border-color: var(--sw-color-accent);
  color: var(--sw-color-onAccent);
}

${selectedSubtleRules()}

${selectedNeutralRules()}

.sw-filter-chip-input:checked + .sw-filter-chip-face .sw-filter-chip-count {
  color: inherit;
}

.sw-filter-chip-input:focus-visible + .sw-filter-chip-face {
  outline: var(--sw-focus-ring-width) solid var(--sw-color-accent);
  outline-offset: var(--sw-focus-ring-offset);
}

.sw-filter-chip:has(.sw-filter-chip-input:disabled) {
  cursor: not-allowed;
  opacity: var(--sw-disabled-opacity);
}

/*
 * An error: the message under the chips in the danger colour (a polite live
 * region, out of the layout while empty) and every chip's edge in danger,
 * the chosen one too (it keeps its accent fill), in normal and forced
 * colours alike.
 */
.sw-filter-chips-error {
  color: var(--sw-color-danger);
  display: block;
  font-family: var(--sw-font-sans);
  font-size: ${caption.fontSize}px;
  line-height: ${caption.lineHeight}px;
  padding-top: var(--sw-space-2);
}

.sw-filter-chips-error:empty { position: absolute; }

.sw-filter-chips[aria-invalid='true'] .sw-filter-chip-face {
  border-color: var(--sw-color-danger);
}

${cssFilterChipsLayoutClasses()}

${cssFilterChipsSizeClasses()}

${cssFilterChipToneClasses()}

${cssFilterChipsRowClasses()}

@media (forced-colors: active) {
  .sw-filter-chip-face { background: Canvas; border-color: CanvasText; color: CanvasText; }
  .sw-filter-chips-error { color: Mark; }
  /* Chromium paints a Canvas backplate behind text in forced colours; HighlightText on it vanishes. */
  .sw-filter-chip-input:checked + .sw-filter-chip-face { background: Highlight; border-color: Highlight; color: HighlightText; forced-color-adjust: none; }
  .sw-filter-chip-input:focus-visible + .sw-filter-chip-face { outline-color: Highlight; }
  .sw-filter-chip-count { color: inherit; }
  /* After the checked rule, so every chip, the chosen one too, takes the edge. */
  .sw-filter-chips[aria-invalid='true'] .sw-filter-chip-face { border-color: Mark; }
}`;
}

export function filterChipsClassCatalog(): string[] {
  return [
    'sw-filter-chips',
    'sw-filter-chips-legend',
    'sw-filter-chips-options',
    'sw-filter-chip',
    'sw-filter-chip-input',
    'sw-filter-chip-face',
    'sw-filter-chip-count',
    'sw-filter-chip-quiet',
    ...filterChipsSelectedStyles
      .filter((style) => style !== 'solid')
      .map((style) => `sw-filter-chips-selected-${style}`),
    'sw-filter-chips-error',
    ...filterChipsLayoutClassCatalog(),
    ...filterChipsSizeClassCatalog(),
    ...filterChipToneClassCatalog(),
    ...filterChipsRowClassCatalog(),
  ];
}
