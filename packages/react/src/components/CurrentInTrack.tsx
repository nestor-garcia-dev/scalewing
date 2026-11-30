'use client';

import { useLayoutEffect, useRef } from 'react';

import { inlineShiftIntoView } from '../scroll-into-track.js';

/** The span a box's content occupies: inside its border and inline padding. */
function contentSpan(box: HTMLElement) {
  const bounds = box.getBoundingClientRect();
  const style = getComputedStyle(box);
  const start = bounds.left + box.clientLeft;
  return {
    left: start + (parseFloat(style.paddingLeft) || 0),
    right: start + box.clientWidth - (parseFloat(style.paddingRight) || 0),
  };
}

/**
 * Keeps the current item of a row that scrolls sideways in the row's view
 * (SectionNav's segmented track on a phone): on mount and whenever
 * `current` changes, before the browser paints the client render, it
 * scrolls `rowSelector`, a sibling inside the same parent, so the item
 * marked `aria-current` is wholly inside the row's content box. Only the
 * row scrolls, never the page. A client part of its own, so the component
 * that draws the row still renders on the server (whose first paint shows
 * the row unscrolled until hydration); it draws only a hidden marker it
 * finds the row from. A row mounted while hidden (a closed disclosure or
 * dialog) measures nothing and is scrolled the next time `current`
 * changes.
 */
export function CurrentInTrack({
  current,
  rowSelector,
}: {
  current: string | undefined;
  rowSelector: string;
}) {
  const marker = useRef<HTMLSpanElement>(null);
  useLayoutEffect(() => {
    const row =
      marker.current?.parentElement?.querySelector<HTMLElement>(rowSelector);
    const item = row?.querySelector('[aria-current]');
    if (!row || !item) return;
    const shift = inlineShiftIntoView(
      item.getBoundingClientRect(),
      contentSpan(row),
    );
    if (shift !== 0) row.scrollLeft += shift;
  }, [current, rowSelector]);
  return <span ref={marker} hidden />;
}
