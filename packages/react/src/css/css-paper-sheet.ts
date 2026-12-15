import { typographyVariants } from '@scalewing/tokens';

import { labelPrintClass, labelSheetPartClass } from './css-label-sheet.js';
import { inches, letterPaper } from './label-geometry.js';

export const paperPageClass = 'sw-paper-page';

const parts = ['head', 'body', 'foot'] as const;

export type PaperPagePart = (typeof parts)[number];

export function paperPagePartClass(part: PaperPagePart): string {
  return `${paperPageClass}-${part}`;
}

const caption = typographyVariants.caption;

/*
 * A page of a document on a Letter sheet (`PaperSheet`): the sheet's page
 * (its size, its surface and, printed alone, the named page with no
 * margin) with the paper's own margin inside it, so the browser adds none
 * and a page holds what it was given. Its head, its body and its foot are
 * one column: the body takes the room between them and cuts what does not
 * fit, as a sheet of paper does, so the foot (a page's number) is always
 * at the page's bottom margin. The foot is the caption type in the muted
 * colour, its parts at its two ends.
 */
export function cssPaperSheetClasses(): string {
  const page = `.${labelSheetPartClass('page')}.${paperPageClass}`;
  return `${page} {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  gap: var(--sw-space-4);
  padding: ${inches(letterPaper.margin)};
}

.${paperPagePartClass('head')},
.${paperPagePartClass('foot')} { flex: none; }

.${paperPagePartClass('body')} {
  flex: 1 1 auto;
  min-height: 0;
  overflow: hidden;
}

.${paperPagePartClass('foot')} {
  align-items: baseline;
  color: var(--sw-color-muted);
  display: flex;
  font-size: ${caption.fontSize}px;
  gap: var(--sw-space-4);
  justify-content: space-between;
  letter-spacing: ${caption.letterSpacing}px;
  line-height: ${caption.lineHeight}px;
}

@media print {
  .${labelPrintClass} .${paperPagePartClass('foot')} { color: var(--sw-color-text); }
}`;
}

export function paperSheetClassCatalog(): string[] {
  return [paperPageClass, ...parts.map(paperPagePartClass)];
}
