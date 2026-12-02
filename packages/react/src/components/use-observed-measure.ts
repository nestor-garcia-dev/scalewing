'use client';

import { type RefObject, useLayoutEffect, useState } from 'react';

/** What `useObservedMeasure` reads, and when it reads it again. */
export type ObservedMeasure<T> = {
  /** The value read from the box; null for none. Keep it stable (module scope). */
  read: (box: HTMLElement) => T | null;
  /**
   * The elements whose size changes call for a new read: the box alone
   * by default. Keep it stable (module scope).
   */
  watch?: (box: HTMLElement) => readonly Element[];
  /** Read again on every window resize too, not only without ResizeObserver. */
  windowResize?: boolean;
};

function boxAlone(box: HTMLElement): readonly Element[] {
  return [box];
}

/**
 * A value read from an element on mount, before the first paint, and
 * again whenever a watched element changes size (ResizeObserver), or the
 * window does (with `windowResize`, or in a browser with no
 * ResizeObserver). It is `null` before that, on the server and while
 * `enabled` is false. On unmount the observer is disconnected and the
 * window listener removed.
 */
export function useObservedMeasure<T>(
  ref: RefObject<HTMLElement | null>,
  enabled: boolean,
  { read, watch = boxAlone, windowResize = false }: ObservedMeasure<T>,
): T | null {
  const [value, setValue] = useState<T | null>(null);

  useLayoutEffect(() => {
    const box = ref.current;
    if (!box || !enabled) {
      setValue(null);
      return;
    }
    const measured = box;
    function measure() {
      setValue(read(measured));
    }
    measure();
    const observer =
      typeof ResizeObserver === 'undefined'
        ? null
        : new ResizeObserver(measure);
    const listens = windowResize || observer === null;
    if (listens) window.addEventListener('resize', measure);
    if (observer)
      for (const element of watch(measured)) observer.observe(element);
    return () => {
      if (listens) window.removeEventListener('resize', measure);
      observer?.disconnect();
    };
  }, [ref, enabled, read, watch, windowResize]);

  return value;
}
