'use client';

import { type RefObject, useLayoutEffect } from 'react';

import { blockShiftIntoView, type BlockSpan } from '../../scroll-into-track.js';

/**
 * The part of a bounded table's region its rows show in: between a pinned
 * header and a pinned footer.
 */
function rowsView(region: HTMLElement): BlockSpan {
  const top = region.getBoundingClientRect().top + region.clientTop;
  const height = (selector: string) =>
    region.querySelector(selector)?.getBoundingClientRect().height ?? 0;
  return {
    top: top + height(':scope > .sw-table-sticky > thead'),
    bottom:
      top +
      region.clientHeight -
      height(':scope > .sw-table > .sw-table-footer-sticky'),
  };
}

/**
 * Keeps a bounded table's current row in view: when it becomes current,
 * and when the region changes height (a message over the table, a window
 * made shorter) unless the person had scrolled it away. A row that stays
 * current does not scroll again. Only the region scrolls, never the page,
 * and a row wholly in view does not move. A table that is not bounded scrolls with the page
 * and is left alone.
 */
export function useCurrentInView(
  ref: RefObject<HTMLTableRowElement | null>,
  current: boolean,
): void {
  useLayoutEffect(() => {
    const row = ref.current;
    const region = row?.closest<HTMLElement>('.sw-table-bounded');
    if (!current || !row || !region) return;
    const shiftToRow = () =>
      blockShiftIntoView(row.getBoundingClientRect(), rowsView(region));
    const bringIn = () => {
      const shift = shiftToRow();
      if (shift !== 0) region.scrollTop += shift;
    };
    bringIn();
    if (typeof ResizeObserver !== 'function') return;
    // A person who scrolled the row away is not pulled back by a resize.
    let inView = true;
    const look = () => {
      inView = shiftToRow() === 0;
    };
    region.addEventListener('scroll', look, { passive: true });
    let height = region.clientHeight;
    const resizes = new ResizeObserver(() => {
      if (region.clientHeight === height) return;
      height = region.clientHeight;
      if (inView) bringIn();
    });
    resizes.observe(region);
    return () => {
      region.removeEventListener('scroll', look);
      resizes.disconnect();
    };
  }, [current, ref]);
}
