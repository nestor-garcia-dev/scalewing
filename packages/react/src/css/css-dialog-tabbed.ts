import { breakpointQuery, breakpoints } from './breakpoints.js';
import { dialogSheetClass, sheetSidePadding } from './css-dialog.js';

export const dialogTabbedClass = 'sw-dialog-tabbed';

export const dialogTabsClass = 'sw-dialog-tabs';

export const dialogBodyClass = 'sw-dialog-body';

export const dialogFillHeightClass = 'sw-dialog-fill-height';

/* Two classes, so the tabbed rules outrank the fill-height and side-panel
   ones at any order, and the body's outranks its siblings'. */
const tabbed = `.sw-dialog.${dialogTabbedClass}`;
const fill = `.${dialogFillHeightClass}`;
const body = `${tabbed} > .sw-stack > .${dialogBodyClass}`;

/* How far the body's scrollport reaches past its content, so a focus ring
   at its edge is not clipped: a space-1 step up and down, and across the
   dialog's side padding (space-5, or a bottom sheet's safe-area padding). */
const bodyBleedBlock = 'var(--sw-space-1)';

function bodyBleedInline(left: string, right: string): string {
  return `margin-left: calc(-1 * ${left});
  margin-right: calc(-1 * ${right});
  padding-left: ${left};
  padding-right: ${right};`;
}

function sheetBodyRules(): string {
  return breakpoints
    .map(
      (breakpoint) => `@media ${breakpointQuery('below', breakpoint)} {
  .${dialogSheetClass(breakpoint)}${body} {
    ${bodyBleedInline(sheetSidePadding('left'), sheetSidePadding('right'))}
  }
}`,
    )
    .join('\n\n');
}

/*
 * `fillHeight` gives the dialog its height cap as its height whatever its
 * content (the centred dialog, the top placement, the side panel and the
 * bottom sheet each keep their own cap), so it holds one height as its
 * content changes, from one tab to the next, say. The open dialog is a
 * column whose Stack grows to that height, so its footer sits on the
 * bottom edge when the content is short, as the side panel's does; longer
 * content still scrolls the dialog under its sticky footer.
 *
 * A dialog with `tabs`: its title, the tabs under it and its footer stay
 * where they are, and only the content between them (the body) scrolls.
 * The open dialog is a column that never scrolls itself; its Stack fills
 * what the dialog's height cap leaves, the title, tabs and footer keep
 * their own height and the body takes the rest, scrolling inside past it.
 * The body's scrollport reaches past its content (its own padding puts the
 * content back where it was), so a field's focus ring at its edge is not
 * clipped. The side panel's Stack grows the same way, and may now shrink
 * to let its body scroll.
 */
export function cssDialogTabbedClasses(): string {
  return `${fill} { height: 100%; }

${fill}[open] {
  display: flex;
  flex-direction: column;
}

${fill} > .sw-stack { flex: 1 0 auto; }

${fill} > .sw-stack > .sw-dialog-footer { margin-top: auto; }

${tabbed}[open] {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

${tabbed} > .sw-stack {
  flex: 1 1 auto;
  min-height: 0;
}

${tabbed} > .sw-stack > * { flex: none; }

${body} {
  flex: 1 1 auto;
  margin-block: calc(-1 * ${bodyBleedBlock});
  ${bodyBleedInline('var(--sw-space-5)', 'var(--sw-space-5)')}
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
  padding-block: ${bodyBleedBlock};
}

${sheetBodyRules()}`;
}

export function dialogTabbedClassCatalog(): string[] {
  return [
    dialogTabbedClass,
    dialogTabsClass,
    dialogBodyClass,
    dialogFillHeightClass,
  ];
}
