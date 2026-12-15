import { isValidElement, type ReactNode } from 'react';

import { type AccessibleName } from '../accessible-name.js';
import { cx } from '../class-names.js';
import { labelSheetPartClass } from '../css/css-label-sheet.js';
import { paperPageClass, paperPagePartClass } from '../css/css-paper-sheet.js';
import { sheetLabels } from './label-sheet/sheet-labels.js';
import { SheetStage } from './label-sheet/SheetStage.js';
import { hasSlot } from './slot.js';

export type PaperPageProps = {
  /** Over the page's content, such as the document's title and whom it is from and to. */
  head?: ReactNode;
  /** What the page holds. What does not fit between the head and the foot is cut, as on paper: give each page what fits it. */
  children?: ReactNode;
  /** At the page's bottom margin, such as who printed it; with `footEnd`, at the line's start. */
  foot?: ReactNode;
  /** At the end of the foot's line, such as "Page 1 of 2". */
  footEnd?: ReactNode;
};

/**
 * One Letter page of a `PaperSheet`: a head, the content and a foot inside
 * half an inch of margin. The consumer decides what goes on each page (so
 * many rows a page) and writes its number; nothing flows from one page to
 * the next.
 */
export function PaperPage({ head, children, foot, footEnd }: PaperPageProps) {
  return (
    <div className={cx(labelSheetPartClass('page'), paperPageClass)}>
      {hasSlot(head) ? (
        <div className={paperPagePartClass('head')}>{head}</div>
      ) : null}
      <div className={paperPagePartClass('body')}>{children}</div>
      {hasSlot(foot) || hasSlot(footEnd) ? (
        <div className={paperPagePartClass('foot')}>
          <span>{foot}</span>
          <span>{footEnd}</span>
        </div>
      ) : null}
    </div>
  );
}

export type PaperSheetProps = AccessibleName & {
  /** The pages, each a `PaperPage`, in the order they print; a page left out by a condition is not one. */
  children: ReactNode;
  /**
   * While mounted, printing the document prints only these pages, each
   * set to Letter with no margin of the browser's (the page keeps its
   * own), as `LabelSheet printOnly` does for labels. The page around it,
   * a Dialog included, is left off.
   */
  printOnly?: boolean;
};

/**
 * A document laid out on Letter pages at their real size, such as an order
 * for a supplier: on screen the pages stand one under another on a stage
 * that scrolls sideways when narrower than a page; `printOnly` prints
 * them, alone. It shares `LabelSheet`'s stage and print rules, so labels
 * and documents print the same way. Its children are its pages, fragments
 * opened and empty ones (`null`, `false`) left out, as a label sheet's are;
 * anything else throws a `TypeError`.
 */
export function PaperSheet({
  children,
  printOnly = false,
  ...name
}: PaperSheetProps) {
  // As a label sheet's children: fragments opened, empty ones left out.
  const pages = sheetLabels(children);
  for (const page of pages)
    if (!isValidElement(page) || page.type !== PaperPage)
      throw new TypeError('A PaperSheet holds PaperPage pages');
  return <SheetStage {...name} pages={pages} printOnly={printOnly} />;
}
