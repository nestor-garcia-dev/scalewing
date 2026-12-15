'use client';

import { type ReactNode, useRef, useState } from 'react';

import { type AccessibleName } from '../../accessible-name.js';
import { labelSheetClass } from '../../css/css-label-sheet.js';
import { useScrollOverflow } from '../use-scroll-overflow.js';
import { PrintCopy } from './PrintCopy.js';

/**
 * The stage Letter pages stand on, for `LabelSheet` and `PaperSheet`: a
 * named group, its pages one under another, scrolling sideways when
 * narrower than a page (and then a tab stop, so keys scroll it too); and,
 * with `printOnly`, the copy of those pages that prints alone.
 */
export function SheetStage({
  pages,
  printOnly,
  ...name
}: AccessibleName & { pages: ReactNode; printOnly: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const overflow = useScrollOverflow(stage);
  // The stage keeps its tab stop while it holds the focus, so a window
  // widened under it (the stage no longer scrolling) never drops the focus.
  const [focused, setFocused] = useState(false);
  const scrolls = overflow.start || overflow.end;
  return (
    <>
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
    </>
  );
}
