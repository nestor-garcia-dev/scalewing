import { breakpointQuery } from './breakpoints.js';

/*
 * A toolbar is one row of a page's controls: its start (the scope, such as
 * chips) and its end (such as the period), each a wrapping row of
 * controls, centred on one line so controls of one height share a
 * baseline, a space-3 apart, the end pushed to the row's end. Below md the
 * start and the end take a row each, the end at the start edge and its
 * controls sharing the row's width, so a phone reads the scope, then the
 * period across the screen. Every control in it should take
 * one size (all md, or all sm): the toolbar sets no heights of its own.
 */
export function cssToolbarClasses(): string {
  return `.sw-toolbar {
  align-items: center;
  display: flex;
  gap: var(--sw-space-3);
  justify-content: space-between;
  max-width: 100%;
  min-width: 0;
}

.sw-toolbar-start,
.sw-toolbar-end {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--sw-space-2);
  min-width: 0;
}

.sw-toolbar-start { flex: 1 1 auto; }

.sw-toolbar-end { flex: 0 1 auto; justify-content: flex-end; margin-inline-start: auto; }

@media ${breakpointQuery('below', 'md')} {
  .sw-toolbar { align-items: stretch; flex-direction: column; }
  .sw-toolbar-end { justify-content: flex-start; margin-inline-start: 0; }
  .sw-toolbar-end > * { flex: 1 1 auto; }
}`;
}

export function toolbarClassCatalog(): string[] {
  return ['sw-toolbar', 'sw-toolbar-start', 'sw-toolbar-end'];
}
