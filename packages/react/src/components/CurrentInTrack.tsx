'use client';

import { useLayoutEffect, useRef } from 'react';

import { inlineShiftIntoView } from '../scroll-into-track.js';

/** The span a box's content occupies: inside its border and inline (or scroll) padding. */
function contentSpan(box: HTMLElement) {
  const bounds = box.getBoundingClientRect();
  const style = getComputedStyle(box);
  const start = bounds.left + box.clientLeft;
  // A row with scroll padding keeps its links that far from its edges.
  const inset = (edge: 'Left' | 'Right') =>
    Math.max(
      parseFloat(style[`padding${edge}`]) || 0,
      parseFloat(style[`scrollPadding${edge}`]) || 0,
    );
  return {
    left: start + inset('Left'),
    right: start + box.clientWidth - inset('Right'),
  };
}

/**
 * Keeps the current item of a row that scrolls sideways in the row's view
 * (SectionNav's segmented track or scrolling row on a phone). On mount,
 * whenever `current` changes (before the browser paints the client render)
 * and when the row's own width changes (even if the person had scrolled it
 * away), it scrolls `rowSelector`, a sibling inside the same parent, so the
 * item marked `aria-current` is wholly inside the row's content box. Only the
 * row scrolls, never the page. A client part of its own, so the component
 * that draws the row still renders on the server (whose first paint shows
 * the row unscrolled until hydration); it draws only a hidden marker it
 * finds the row from. A row mounted while hidden (a closed disclosure or
 * dialog) measures nothing and is scrolled when it gets its width.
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
    if (!row) return;
    const bringIn = () => {
      const item = row.querySelector('[aria-current]');
      if (!item) return;
      const shift = inlineShiftIntoView(
        item.getBoundingClientRect(),
        contentSpan(row),
      );
      if (shift !== 0) row.scrollLeft += shift;
    };
    bringIn();
    if (typeof ResizeObserver !== 'function') return;
    // Only a new width: otherwise the row stays where the person scrolled it.
    let width = row.clientWidth;
    const resizes = new ResizeObserver(() => {
      if (row.clientWidth === width) return;
      width = row.clientWidth;
      bringIn();
    });
    resizes.observe(row);
    return () => resizes.disconnect();
  }, [current, rowSelector]);
  return <span ref={marker} hidden />;
}
