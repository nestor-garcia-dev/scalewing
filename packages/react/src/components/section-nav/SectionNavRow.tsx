'use client';

import { type ReactNode, useRef } from 'react';

import { cx } from '../../class-names.js';
import { sectionNavListClass } from '../../css/css-section-nav.js';
import { useScrollOverflow } from '../use-scroll-overflow.js';

/** A scrolling SectionNav's list: an edge with more links past it fades. */
export function SectionNavRow({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const overflow = useScrollOverflow(ref);
  return (
    <ul
      className={cx(
        sectionNavListClass,
        overflow.start && 'sw-scroll-more-start',
        overflow.end && 'sw-scroll-more-end',
      )}
      ref={ref}
    >
      {children}
    </ul>
  );
}
