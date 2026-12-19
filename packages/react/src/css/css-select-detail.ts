import { typographyVariants } from '@scalewing/tokens';

import { mutedReadsAsText } from './quiet-fill.js';

const caption = typographyVariants.caption;
const label = typographyVariants.label;

/*
 * Options with more than a label: the label over a muted description at the
 * start, the badge and the figure at the end, so a list of choices compares
 * down one edge. The list is as wide as its words need (never narrower than
 * the trigger, even a full-width one), since a figure cut off says nothing.
 * The closed trigger draws the figure, muted, after its label. A muted
 * option takes the muted colour and the regular weight; on the highlight's
 * fill its muted words read as text, which keeps them 4.5:1.
 */
export function cssSelectDetailClasses(): string {
  return `.sw-select .sw-select-list-detailed {
  width: max-content;
}

.sw-select-list-detailed .sw-select-option {
  padding-block: var(--sw-space-1);
}

.sw-select-detail {
  align-items: center;
  column-gap: var(--sw-space-3);
  display: flex;
  flex: 1 1 auto;
  min-width: 0;
}

.sw-select-detail-words {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
}

.sw-select-detail-label,
.sw-select-detail-end,
.sw-select-value-figured {
  font-weight: ${label.fontWeight};
}

.sw-select-detail-description {
  color: var(--sw-color-muted);
  font-size: ${caption.fontSize}px;
  font-weight: ${caption.fontWeight};
  letter-spacing: ${caption.letterSpacing}px;
  line-height: ${caption.lineHeight}px;
}

.sw-select-detail-end {
  flex: none;
  font-variant-numeric: tabular-nums;
  white-space: nowrap;
}

.sw-select-detail-muted :is(.sw-select-detail-label, .sw-select-detail-end) {
  color: var(--sw-color-muted);
  font-weight: ${typographyVariants.body.fontWeight};
}

${mutedReadsAsText([".sw-select-option[data-active='true'] .sw-select-detail *"])}

.sw-select-value-end,
.sw-select-value-sizer[data-end]::after {
  color: var(--sw-color-muted);
  font-variant-numeric: tabular-nums;
  font-weight: ${typographyVariants.body.fontWeight};
  margin-inline-start: var(--sw-space-1);
}

.sw-select-value-sizer[data-end]::after {
  content: ' ' attr(data-end);
}`;
}

export function selectDetailClassCatalog(): string[] {
  return [
    'sw-select-list-detailed',
    'sw-select-detail',
    'sw-select-detail-muted',
    'sw-select-detail-words',
    'sw-select-detail-label',
    'sw-select-detail-description',
    'sw-select-detail-end',
    'sw-select-value-figured',
    'sw-select-value-end',
  ];
}
