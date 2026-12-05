import { typographyVariants } from '@scalewing/tokens';

import { quietFill } from './quiet-fill.js';
import { coarsePointerQuery, touchTarget } from './touch-target.js';

const caption = typographyVariants.caption;
const label = typographyVariants.label;

/**
 * A row of an always-open listbox whose field keeps the focus, as
 * CommandPalette and PickList draw it (`<block>-item`): its label over its
 * muted detail (`-words`, `-label`, `-detail`) and, on the active row
 * (`aria-selected`, the arrow keys' or the pointer's), a fill: the quiet
 * grey, or the list's own (`activeFill`, PickList's current tint). The
 * touch target's height on a coarse pointer. On the fill the detail
 * reads as text, which keeps 4.5:1 in every palette. Forced colours draw the active row
 * in Highlight.
 */
export function optionRowRules(
  block: string,
  {
    minHeight,
    activeFill = quietFill,
  }: {
    minHeight: string;
    /** The active row's fill: the quiet grey unless the list names another. */
    activeFill?: string;
  },
): string {
  const item = `${block}-item`;
  const active = `${item}[aria-selected='true']`;
  return `${item} {
  align-items: center;
  border-radius: var(--sw-radius-sm);
  box-sizing: border-box;
  cursor: pointer;
  display: flex;
  font-family: var(--sw-font-sans);
  font-size: ${label.fontSize}px;
  gap: var(--sw-space-3);
  letter-spacing: ${label.letterSpacing}px;
  line-height: ${label.lineHeight}px;
  min-height: ${minHeight};
  overflow-wrap: anywhere;
  padding: var(--sw-space-1) var(--sw-space-2);
}

${active} {
  background: ${activeFill};
}

${block}-words {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
}

${block}-label {
  font-weight: 500;
}

${block}-detail {
  color: var(--sw-color-muted);
  font-size: ${caption.fontSize}px;
  letter-spacing: ${caption.letterSpacing}px;
  line-height: ${caption.lineHeight}px;
}

${active} ${block}-detail {
  color: var(--sw-color-text);
}

@media ${coarsePointerQuery} {
  ${item} { min-height: ${touchTarget}; }
}

@media (forced-colors: active) {
  ${active} { background: Highlight; color: HighlightText; forced-color-adjust: none; }
  ${active} ${block}-detail { color: HighlightText; }
}`;
}
