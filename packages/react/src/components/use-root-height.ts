import { useEffect } from 'react';

/**
 * Sets a measured height as a variable on the document's root while the caller
 * is mounted, for rules only the root can have, such as its scroll padding.
 * A null height sets nothing, so the rule's own fallback counts.
 */
export function useRootHeight(variable: string, height: number | null): void {
  useEffect(() => {
    if (height === null) return undefined;
    const { style } = document.documentElement;
    style.setProperty(variable, `${height}px`);
    return () => {
      style.removeProperty(variable);
    };
  }, [variable, height]);
}
