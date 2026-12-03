'use client';

import { type ReactNode, useRef } from 'react';

import { cx } from '../../class-names.js';
import { useScrollOverflow } from '../use-scroll-overflow.js';

/**
 * A column's scrolling part: a keyboard stop only while it has content
 * scrolled out of view, so it can be scrolled from the keyboard and is no
 * extra stop when it fits.
 */
export function FrameBody({
  children,
  className,
  label,
}: {
  children: ReactNode;
  className: string;
  /** Names the stop, as a group, while it is one. */
  label?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { bottom, top } = useScrollOverflow(ref);
  const scrolls = top || bottom;
  const named = scrolls && label !== undefined;
  return (
    <div
      ref={ref}
      aria-label={named ? label : undefined}
      className={cx(
        className,
        top && 'sw-scroll-more-top',
        bottom && 'sw-scroll-more-bottom',
      )}
      role={named ? 'group' : undefined}
      tabIndex={scrolls ? 0 : undefined}
    >
      {children}
    </div>
  );
}
