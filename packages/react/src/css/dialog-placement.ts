/**
 * Where a Dialog sits from the layout breakpoint up: `center` (the
 * default) in the middle of the window; `end` a side panel docked to the
 * inline end (the right, the left in right-to-left); `top` a fixed step
 * under the window's top edge, so it does not move as its content grows,
 * and over a WorkstationFrame's main column while one with a side column
 * is on the page.
 */
export const dialogPlacements = ['center', 'end', 'top'] as const;

export type DialogPlacement = (typeof dialogPlacements)[number];
