import { useLayoutEffect, type RefObject } from 'react';

/**
 * Writes the anchor's width (a px length) to `property` on an open popup (a CSS
 * property such as `min-width`, or a custom property its stylesheet reads),
 * and keeps it while the anchor resizes. A top-layer popup is laid out
 * against the viewport, so a percentage cannot follow its anchor.
 * ResizeObserver is missing in some runtimes, such as jsdom: the width is
 * then written once. The popup unmounts with its property, so nothing is
 * cleared.
 */
export function useAnchorWidth(
  popupRef: RefObject<HTMLElement | null>,
  anchorRef: RefObject<HTMLElement | null>,
  property: string,
) {
  useLayoutEffect(() => {
    const popup = popupRef.current;
    const anchor = anchorRef.current;
    if (!popup || !anchor) return;
    const fit = () =>
      popup.style.setProperty(property, `${anchor.offsetWidth}px`);
    fit();
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(fit);
    observer.observe(anchor);
    return () => observer.disconnect();
  }, [anchorRef, popupRef, property]);
}
