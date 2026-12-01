/**
 * The most a top-layer popup may measure on either axis: the viewport
 * (on the top layer 100% is the viewport without a classic scrollbar) less a
 * `space-2` inset on each side, the inset `useAnchoredPopover` keeps.
 */
export const popoverViewportCap =
  'calc(100% - var(--sw-space-2) - var(--sw-space-2))';
