import { breakpointScale } from './breakpoints.js';
import { blockEdgeShadeRules } from './css-scroll-region.js';

/*
 * The side column's width, a named geometry of this frame; on a tablet held
 * upright it gives way to the main column.
 */
const sideWidthOf = (whole: '%' | 'vw') => `min(25rem, 44${whole})`;

const sideWidth = sideWidthOf('%');

/**
 * The side column's width as a custom property on the document while a
 * frame with a side is on the page and is two columns: what a top layer
 * box (a `Dialog placement="top"`) steps past to sit over the main column,
 * wherever in the page it is rendered. The frame is the window's width, so
 * the side's share of it is in `vw`.
 */
export const workstationSideInsetVariable = '--sw-workstation-side-inset';

/* The gate's width: a title, a hint and a grid of name tiles, 560 px. */
const gateWidth = '35rem';

/* The least a body keeps before the columns scroll instead. */
const bodyMinHeight = '6rem';

/*
 * The window that holds the frame whole: the layout breakpoint wide and at
 * least 30rem tall. A shorter one (a phone on its side, a page zoomed far
 * in) has no room for a header, a pinned foot and rows between them, so it
 * stacks as a narrow one does.
 */
const wholeFrame = `(min-width: ${breakpointScale.md}rem) and (min-height: 30rem)`;

/*
 * WorkstationFrame: a header over a main column and a side column. Stacked
 * (the default) it is one column that scrolls with the page: header, main,
 * its foot, the side, its foot. In a window that holds it, it is exactly
 * the window's height and only the main column's body and the side's body
 * scroll, each over its own foot. The side is the surface against the
 * frame's edge, a hairline on its inner side; the two feet end on one line.
 *
 * A body keeps a least height; where tall feet or enlarged words leave it
 * less, the two columns scroll together so nothing is out of reach. Each
 * scrolling box is positioned, so a visually hidden part low in it stays
 * inside its scroll (as in `scrollRegionRules`).
 *
 * The main body is a flex column whose only child fills it (`:where`, so
 * any rule of the child's own wins), and the child may be taller, when the
 * body scrolls. A Table with `maxHeight="fill"` scrolls its rows instead.
 *
 * A centred main (`mainAlign="center"`) is a gate: each child of the body
 * is at most the gate width and centred across it, and auto margins before
 * the first and after the last centre them down it. Auto margins, not
 * `justify-content`, so content taller than the body starts at its top
 * and scrolls, none of it out of reach above.
 *
 * A top main (`mainAlign="top"`) is the same column without those margins:
 * it starts at the body's top, which takes the side body's padding there,
 * so its first line is level with the side's.
 */
export function cssWorkstationFrameClasses(): string {
  return `.sw-workstation,
.sw-workstation-main,
.sw-workstation-main-body,
.sw-workstation-side,
.sw-workstation-side-body {
  display: flex;
  flex-direction: column;
  min-width: 0;
}

.sw-workstation {
  min-height: 100vh;
  min-height: 100dvh;
}

.sw-workstation-columns {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 0;
}

.sw-workstation-columns,
.sw-workstation-main-body,
.sw-workstation-side-body {
  position: relative;
}

.sw-workstation-header,
.sw-workstation-main-foot,
.sw-workstation-side-foot {
  flex: none;
}

.sw-workstation-main,
.sw-workstation-main-body,
.sw-workstation-side-body {
  flex: 1 1 auto;
}

.sw-workstation-main-body {
  gap: var(--sw-space-3);
  padding: var(--sw-space-4);
}

:where(.sw-workstation-main-body > :only-child) {
  flex: 1 0 auto;
}

.sw-workstation-main-center > .sw-workstation-main-body > *,
.sw-workstation-main-top > .sw-workstation-main-body > * {
  align-self: center;
  box-sizing: border-box;
  flex: none;
  max-width: ${gateWidth};
  width: 100%;
}

.sw-workstation-main-center > .sw-workstation-main-body > :first-child {
  margin-block-start: auto;
}

.sw-workstation-main-center > .sw-workstation-main-body > :last-child {
  margin-block-end: auto;
}

.sw-workstation-main-top > .sw-workstation-main-body {
  padding-block-start: var(--sw-space-5);
}

.sw-workstation-main-foot {
  padding: 0 var(--sw-space-4) var(--sw-space-4);
}

.sw-workstation-main-body:not(:last-child) {
  padding-block-end: var(--sw-space-3);
}

.sw-workstation-side {
  background: var(--sw-color-surface);
  border-block-start: 1px solid var(--sw-color-border);
}

.sw-workstation-side-body {
  padding: var(--sw-space-5);
}

.sw-workstation-side-foot {
  padding: var(--sw-space-4) var(--sw-space-5);
}

.sw-workstation-main-body:focus-visible,
.sw-workstation-side-body:focus-visible {
  outline: var(--sw-focus-ring-width) solid var(--sw-color-accent);
  outline-offset: calc(-1 * var(--sw-focus-ring-width));
}

@media screen and ${wholeFrame} {
  .sw-workstation {
    height: 100vh;
    height: 100dvh;
    min-height: 0;
    overflow: hidden;
  }

  :root:has(.sw-workstation-side) {
    ${workstationSideInsetVariable}: ${sideWidthOf('vw')};
  }

  .sw-workstation-columns {
    flex-direction: row;
    overflow: auto;
  }

  .sw-workstation-main-body,
  .sw-workstation-side-body {
    min-height: ${bodyMinHeight};
    overflow: auto;
    overscroll-behavior: contain;
  }

  .sw-workstation-main-body {
    flex-basis: 0;
  }

  .sw-workstation-side {
    border-block-start: 0;
    border-inline-start: 1px solid var(--sw-color-border);
    box-sizing: border-box;
    flex: none;
    width: ${sideWidth};
  }
}

${blockEdgeShadeRules({
  top: '.sw-workstation-side-body.sw-scroll-more-top',
  bottom: '.sw-workstation-side-body.sw-scroll-more-bottom',
  both: '.sw-workstation-side-body.sw-scroll-more-top.sw-scroll-more-bottom',
})}

@media (forced-colors: active) {
  .sw-workstation-side { border-color: CanvasText; }
}`;
}

export function workstationFrameClassCatalog(): string[] {
  return [
    'sw-workstation',
    'sw-workstation-header',
    'sw-workstation-columns',
    'sw-workstation-main',
    'sw-workstation-main-center',
    'sw-workstation-main-top',
    'sw-workstation-main-body',
    'sw-workstation-main-foot',
    'sw-workstation-side',
    'sw-workstation-side-body',
    'sw-workstation-side-foot',
  ];
}
