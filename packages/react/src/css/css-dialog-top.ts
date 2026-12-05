import { breakpointQuery, type Breakpoint } from './breakpoints.js';
import { workstationSideInsetVariable } from './css-workstation-frame.js';

export const dialogTopClass = 'sw-dialog-top';

/** The top placement takes its place from this breakpoint up. */
export const dialogTopFrom: Breakpoint = 'md';

const top = `.${dialogTopClass}`;

/** A WorkstationFrame's side column, which the dialog keeps clear of; nothing without one. */
const sideInset = `var(${workstationSideInsetVariable}, 0px)`;

/* The strip of backdrop under the dialog at its tallest. */
const heightCap = (unit: 'vh' | 'dvh') =>
  `100${unit} - var(--sw-space-8) - var(--sw-space-5)`;

/*
 * From md up, `placement="top"` anchors the dialog a space-8 step under
 * the window's top edge at its size's one width, so a line that comes and
 * goes (an error, a status) grows it downward and never moves its title or
 * its fields. It keeps a space-5 strip of backdrop under it at its tallest
 * and scrolls inside past that.
 *
 * While a WorkstationFrame with a side column is on the page, it is
 * centred over the main column: the frame states its side's width in a
 * custom property on the document, and the dialog's inline-end inset and
 * width cap step past it. The side (a count's total, say) stays in view,
 * dimmed by the same backdrop. With no such frame, or where the frame is
 * one column, the property is not set and the dialog is centred on the
 * window.
 *
 * Below md the class draws nothing: the dialog is centred, or a bottom
 * sheet with `sheetBelow`. Emitted after the size rules so its width cap
 * wins at equal specificity.
 */
export function cssDialogTopClasses(): string {
  return `@media ${breakpointQuery('from', dialogTopFrom)} {
  ${top} {
    --sw-dialog-top-max: var(--sw-dialog-max);
    inset-inline-end: ${sideInset};
    margin-block: var(--sw-space-8) auto;
    max-height: min(${heightCap('vh')}, ${heightCap('dvh')});
    max-width: min(var(--sw-dialog-top-max), calc(100vw - ${sideInset} - var(--sw-space-8)));
  }

  ${top}.sw-dialog-lg { --sw-dialog-top-max: var(--sw-dialog-max-lg); }
  ${top}.sw-dialog-xl { --sw-dialog-top-max: var(--sw-dialog-max-xl); }
}`;
}

export function dialogTopClassCatalog(): string[] {
  return [dialogTopClass];
}
