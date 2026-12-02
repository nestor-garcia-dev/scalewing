'use client';

import { type RefObject } from 'react';

import { useObservedMeasure } from './use-observed-measure.js';

/** The border box's height, or null for an element that draws no box. */
function readHeight(box: HTMLElement): number | null {
  const height = box.getBoundingClientRect().height;
  return height > 0 ? height : null;
}

const measureHeight = { read: readHeight };

/**
 * Follows the height of an element's border box, in CSS pixels: on
 * mount, before the first paint, and whenever its box changes size. It is
 * `null` before that, on the server, while `enabled` is false and while the
 * element draws no box (`display: none`), so a caller can fall back to a
 * value of its own. A browser with no ResizeObserver measures on window
 * resizes instead.
 */
export function useElementHeight(
  ref: RefObject<HTMLElement | null>,
  enabled = true,
): number | null {
  return useObservedMeasure(ref, enabled, measureHeight);
}
