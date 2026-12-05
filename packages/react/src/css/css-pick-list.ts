import { typographyVariants } from '@scalewing/tokens';

import { currentTint } from './current-tint.js';
import { optionRowRules } from './option-row.js';
import { touchTarget } from './touch-target.js';

const label = typographyVariants.label;

/** The custom property PickList sets its row count on. */
export const pickListRowsVariable = '--sw-pick-list-rows';

/*
 * PickList: the field over its rows. The list keeps one height, its row
 * count of one-line rows (or 40 % of a short window), whatever the words
 * leave in it, so a dialog around it does not move as a person types; the
 * rows past it scroll. The rows reach a step past the list's sides, so
 * their words line up with the field's edge and the active row's fill
 * stands outside it. The active row is the current tint, a Table's
 * current row's, so the row a key will pick reads as the row a table is
 * on; its detail and end read as text, which keeps 4.5:1 on the tint.
 */
export function cssPickListClasses(): string {
  return `.sw-pick-list {
  display: flex;
  flex-direction: column;
  gap: var(--sw-space-3);
  min-width: 0;
}

.sw-pick-list-list,
.sw-pick-list-empty {
  box-sizing: border-box;
  height: min(var(${pickListRowsVariable}) * ${touchTarget}, 40vh);
  height: min(var(${pickListRowsVariable}) * ${touchTarget}, 40dvh);
  margin-inline: calc(-1 * var(--sw-space-2));
}

.sw-pick-list-list {
  outline: none;
  overflow-y: auto;
  overscroll-behavior: contain;
  position: relative;
}

${optionRowRules('.sw-pick-list', {
  activeFill: currentTint,
  minHeight: touchTarget,
})}

/* A label over its detail is the one-line row's height too. */
.sw-pick-list-item {
  padding-block: 0;
}

.sw-pick-list-end {
  color: var(--sw-color-muted);
  flex: none;
  font-variant-numeric: tabular-nums;
  text-align: end;
}

.sw-pick-list-item[aria-selected='true'] .sw-pick-list-end {
  color: var(--sw-color-text);
}

.sw-pick-list-empty {
  color: var(--sw-color-muted);
  font-family: var(--sw-font-sans);
  font-size: ${label.fontSize}px;
  letter-spacing: ${label.letterSpacing}px;
  line-height: ${label.lineHeight}px;
  margin-block: 0;
  padding: var(--sw-space-3) var(--sw-space-2);
}

@media (forced-colors: active) {
  .sw-pick-list-item[aria-selected='true'] .sw-pick-list-end { color: HighlightText; }
}`;
}

export function pickListClassCatalog(): string[] {
  return [
    'sw-pick-list',
    'sw-pick-list-list',
    'sw-pick-list-item',
    'sw-pick-list-words',
    'sw-pick-list-label',
    'sw-pick-list-detail',
    'sw-pick-list-end',
    'sw-pick-list-empty',
  ];
}
