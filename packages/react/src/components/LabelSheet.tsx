'use client';

import { type ReactNode, useRef, useState } from 'react';

import { type AccessibleName } from '../accessible-name.js';
import { isBlankText } from '../blank-text.js';
import { cx } from '../class-names.js';
import {
  labelSheetClass,
  labelSheetPartClass,
} from '../css/css-label-sheet.js';
import { type ShelfLabelSize, tagsPerSheet } from '../css/label-geometry.js';
import { PrintCopy } from './label-sheet/PrintCopy.js';
import { sheetLabels, tagPages } from './label-sheet/sheet-labels.js';
import { CutLines, Rulers } from './label-sheet/SheetMarks.js';
import { LabelSheetSizeContext } from './shelf-label/label-sheet-context.js';
import { useScrollOverflow } from './use-scroll-overflow.js';

/** What a sheet's pages hold: Letter tags in a grid, a sign a page, or the test sheet. */
export const labelSheetLayouts = ['tags', 'signs', 'test'] as const;
export type LabelSheetLayout = (typeof labelSheetLayouts)[number];

export type LabelSheetProps = AccessibleName & {
  /**
   * `tags` (the default): Letter pages of 3 × 8 tags of 2.75 × 1.25 in.
   * with dotted cut lines, each child a `ShelfLabel` (a Letter tag);
   * `signs`: one child a page, each a `ShelfLabel` sign; `test`: the one
   * page a device's first print offers, the cut lines and rulers, no
   * labels.
   */
  layout?: LabelSheetLayout;
  /**
   * The first page's first position, 1 to 24 (the default 1), across
   * then down, for a sheet whose first tags were used: the positions
   * before it are hatched on screen and blank on paper. Tags only.
   */
  start?: number;
  /** The labels, in the order they print. */
  children?: ReactNode;
  /** A line in the test sheet's bottom margin, such as how to measure it. Test only. */
  note?: string;
  /**
   * While mounted, printing the document prints only this sheet's pages,
   * each set to Letter with no margin (a named page, `@page sw-label-sheet
   * { size: letter; margin: 0 }`), so at Actual size the tags meet their
   * cut lines. The page around it, a Dialog included, is left off.
   */
  printOnly?: boolean;
};

const sizeOfLayout: Record<LabelSheetLayout, ShelfLabelSize | null> = {
  tags: 'letter',
  signs: 'sign',
  test: null,
};

function assertLabelSheet(
  layout: unknown,
  start: unknown,
  note: unknown,
  labels: number,
) {
  if (!(labelSheetLayouts as readonly unknown[]).includes(layout))
    throw new RangeError(`Unknown LabelSheet layout: ${String(layout)}`);
  if (start !== undefined) {
    if (layout !== 'tags')
      throw new RangeError('LabelSheet start is for a sheet of tags');
    if (
      !Number.isInteger(start) ||
      (start as number) < 1 ||
      (start as number) > tagsPerSheet
    )
      throw new RangeError(
        `LabelSheet start is a position from 1 to ${tagsPerSheet}`,
      );
  }
  if (note !== undefined && (layout !== 'test' || isBlankText(note)))
    throw new RangeError('LabelSheet note is words on the test sheet');
  if (layout === 'test' && labels > 0)
    throw new RangeError('The LabelSheet test sheet holds no labels');
}

function TagPage({
  positions,
  skipped,
}: {
  positions: readonly ReactNode[];
  skipped: number;
}) {
  return (
    <div className={labelSheetPartClass('page')}>
      <div className={labelSheetPartClass('grid')}>
        {positions.map((label, index) => (
          <div
            className={cx(
              labelSheetPartClass('cell'),
              index < skipped && labelSheetPartClass('skip'),
            )}
            key={index}
          >
            {label}
          </div>
        ))}
      </div>
      <CutLines />
    </div>
  );
}

function Pages({
  layout,
  labels,
  start,
  note,
}: {
  layout: LabelSheetLayout;
  labels: readonly ReactNode[];
  start: number;
  note?: string;
}) {
  if (layout === 'test')
    return (
      <div className={labelSheetPartClass('page')}>
        <CutLines />
        <Rulers />
        {note !== undefined ? (
          <p className={labelSheetPartClass('note')}>{note}</p>
        ) : null}
      </div>
    );
  if (layout === 'signs')
    return labels.map((label, index) => (
      <div
        className={cx(
          labelSheetPartClass('page'),
          labelSheetPartClass('sign-page'),
        )}
        key={index}
      >
        {label}
      </div>
    ));
  return tagPages(labels, start).map((positions, index) => (
    <TagPage
      key={index}
      positions={positions}
      skipped={index === 0 ? start - 1 : 0}
    />
  ));
}

/**
 * Labels laid out on Letter pages at their real size: a sheet of 3 × 8
 * tags with dotted cut lines and a start position, a sign a page, or the
 * one-page test sheet of cut lines and rulers. On screen the pages stand
 * one under another on a stage that scrolls sideways when narrower than a
 * page, and is then a tab stop, so keys scroll it too; `printOnly` prints
 * them, alone, on pages set to Letter with no margin. Its children are
 * its labels, fragments opened. Its labels take the sheet's size. An unknown layout, a start
 * outside 1 to 24 or on another layout, a note off the test sheet and
 * labels on it throw a `RangeError`.
 */
export function LabelSheet({
  layout = 'tags',
  start,
  children,
  note,
  printOnly = false,
  ...name
}: LabelSheetProps) {
  const labels = sheetLabels(children);
  const stage = useRef<HTMLDivElement>(null);
  const overflow = useScrollOverflow(stage);
  // The stage keeps its tab stop while it holds the focus, so a window
  // widened under it (the stage no longer scrolling) never drops the focus.
  const [focused, setFocused] = useState(false);
  const scrolls = overflow.start || overflow.end;
  assertLabelSheet(layout, start, note, labels.length);
  const pages = (
    <Pages labels={labels} layout={layout} note={note} start={start ?? 1} />
  );
  return (
    <LabelSheetSizeContext.Provider value={sizeOfLayout[layout]}>
      {/* A tab stop only while it scrolls sideways (so keys can scroll it)
          or holds the focus. */}
      <div
        {...name}
        className={labelSheetClass}
        ref={stage}
        role="group"
        tabIndex={scrolls || focused ? 0 : undefined}
        onBlur={(event) => {
          if (event.target === event.currentTarget) setFocused(false);
        }}
        onFocus={(event) => {
          if (event.target === event.currentTarget) setFocused(true);
        }}
      >
        {pages}
      </div>
      {printOnly ? (
        <PrintCopy>
          <div className={labelSheetClass}>{pages}</div>
        </PrintCopy>
      ) : null}
    </LabelSheetSizeContext.Provider>
  );
}
