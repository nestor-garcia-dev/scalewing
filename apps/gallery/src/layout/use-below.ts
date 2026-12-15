import { breakpointQuery } from '@scalewing/react';
import { useSyncExternalStore } from 'react';

type Breakpoint = Parameters<typeof breakpointQuery>[1];

/** The query `hideBelow` uses for the breakpoint, or none where there is no matchMedia. */
function belowList(breakpoint: Breakpoint): MediaQueryList | null {
  return typeof window.matchMedia === 'function'
    ? window.matchMedia(breakpointQuery('below', breakpoint))
    : null;
}

/** Whether the screen is below the breakpoint, by the query `hideBelow` uses. */
export function useBelow(breakpoint: Breakpoint): boolean {
  return useSyncExternalStore(
    (onChange) => {
      const list = belowList(breakpoint);
      list?.addEventListener('change', onChange);
      return () => list?.removeEventListener('change', onChange);
    },
    () => belowList(breakpoint)?.matches ?? false,
    () => false,
  );
}
