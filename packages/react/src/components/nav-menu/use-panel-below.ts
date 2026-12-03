import { useLayoutEffect, type RefObject } from 'react';

import { showManualPopover } from '../show-manual-popover.js';

/**
 * Shows a mounted panel on the top layer from the bottom edge of the header
 * its trigger is in (or of the trigger itself, outside a header) down to
 * the window's, and keeps it there through scroll, a resize and a change in
 * the header's own size.
 */
export function usePanelBelow(
  panelRef: RefObject<HTMLElement | null>,
  triggerRef: RefObject<HTMLElement | null>,
) {
  useLayoutEffect(() => {
    const panel = panelRef.current;
    const trigger = triggerRef.current;
    if (!panel || !trigger) return;
    const edge = trigger.closest('.sw-app-header') ?? trigger;
    const hide = showManualPopover(panel);
    function place() {
      if (!panel) return;
      const bottom = Math.max(0, edge.getBoundingClientRect().bottom);
      panel.style.top = `${bottom}px`;
    }
    place();
    const resizes =
      typeof ResizeObserver === 'function' ? new ResizeObserver(place) : null;
    resizes?.observe(edge);
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, true);
    return () => {
      resizes?.disconnect();
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', place, true);
      hide();
    };
  }, [panelRef, triggerRef]);
}
