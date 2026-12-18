import { breakpointQuery } from './breakpoints.js';
import { zIndex } from './stacking.js';

/** The column a step page's questions stand in, centred on a wide window. */
export const stepPageWidth = '35rem';

/* A phone's page margin, the same in the column and its foot. */
const gutter = 'var(--sw-space-5)';

/** A step's bar, thin enough to stay quiet and seen at arm's length, as native's. */
const segmentHeight = '4px';

/** The close mark's disc, and the full target round it at every density. */
const closeDisc = '28px';
const closeTarget = '44px';

/*
 * Tall enough for a pinned foot. A shorter window (a page zoomed to 200 %,
 * a phone on its side) gives the foot back to the page, so it never takes
 * a third of what is left to read.
 */
const tallWindow = '(min-height: 30rem)';

/*
 * While the foot is pinned, the document keeps a focused control clear of
 * it (WCAG 2.4.11): the lg action, the quiet line under it, and the foot's
 * own fade and padding. An action or a quiet line that wraps is taller.
 */
export const stepPageClearance =
  'calc(var(--sw-control-lg-min-height) + var(--sw-control-md-min-height) + 2 * var(--sw-space-5) + env(safe-area-inset-bottom, 0px))';

/*
 * StepPage: one page of a stepped task. The document scrolls. On a phone
 * the page is the window's height and its foot rests at the bottom edge,
 * in thumb reach; from md the foot follows the questions, where the eye
 * already is, and sticks to the edge only when the page is longer than the
 * window. The foot fades the page out above it and is opaque behind its
 * words, so nothing shows through.
 */
export function cssStepPageClasses(): string {
  return `.sw-step-page {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  margin-inline: auto;
  max-width: ${stepPageWidth};
  min-height: 100vh;
  min-height: 100dvh;
  min-width: 0;
  width: 100%;
}

.sw-step-page-top {
  display: flex;
  flex-direction: column;
  gap: var(--sw-space-3);
  padding: calc(var(--sw-space-2) + env(safe-area-inset-top, 0px)) ${gutter} var(--sw-space-3);
}

.sw-step-page-bar {
  align-items: center;
  display: flex;
  gap: var(--sw-space-3);
  min-height: var(--sw-control-md-min-height);
}

.sw-step-page-progress {
  display: flex;
  flex: 1 1 auto;
  gap: var(--sw-space-1);
}

.sw-step-page-segment {
  background: var(--sw-color-border);
  border-radius: var(--sw-radius-pill);
  flex: 1 1 0;
  height: ${segmentHeight};
}

.sw-step-page-segment-reached { background: var(--sw-color-accent); }

/* A 44 px target whose disc lines up with the page margin. */
.sw-step-page-close {
  align-items: center;
  appearance: none;
  background: none;
  border: 0;
  border-radius: var(--sw-radius-pill);
  color: var(--sw-color-text);
  cursor: pointer;
  display: inline-flex;
  flex: none;
  height: ${closeTarget};
  justify-content: center;
  margin-block: calc((var(--sw-control-md-min-height) - ${closeTarget}) / 2);
  margin-inline: auto calc((${closeDisc} - ${closeTarget}) / 2);
  padding: 0;
  width: ${closeTarget};
}

.sw-step-page-close-disc {
  align-items: center;
  background: var(--sw-color-subtle);
  border: 1px solid transparent;
  border-radius: var(--sw-radius-pill);
  box-sizing: border-box;
  display: inline-flex;
  height: ${closeDisc};
  justify-content: center;
  width: ${closeDisc};
}

@media (hover: hover) {
  .sw-step-page-close:hover .sw-step-page-close-disc { border-color: var(--sw-color-border); }
}

.sw-step-page-close:focus-visible {
  outline: var(--sw-focus-ring-width) solid var(--sw-color-accent);
  outline-offset: calc(-1 * var(--sw-focus-ring-offset));
}

.sw-step-page-body {
  display: flex;
  flex: 1 0 auto;
  flex-direction: column;
  gap: var(--sw-space-5);
  min-width: 0;
  padding: 0 ${gutter} var(--sw-space-4);
}

.sw-step-page-foot {
  background: linear-gradient(to bottom, transparent, var(--sw-color-background) var(--sw-space-4));
  flex: none;
  padding: var(--sw-space-4) ${gutter} calc(var(--sw-space-3) + env(safe-area-inset-bottom, 0px));
}

.sw-step-page-action { display: grid; }

.sw-step-page-choices {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--sw-space-1) var(--sw-space-2);
  justify-content: space-between;
  margin-block-start: var(--sw-space-1);
  /* A quiet button has no edge, so its words line up with the column's. */
  margin-inline: calc(-1 * var(--sw-control-md-padding-inline) - 1px);
}

/* The page's own quiet choice: at the end beside Back, centred alone. */
.sw-step-page-choices > :only-child:not(.sw-step-page-back) { margin-inline: auto; }

@media ${tallWindow} {
  .sw-step-page-foot {
    bottom: 0;
    position: sticky;
    ${zIndex('bottomChrome')}
  }

  :root:has(.sw-step-page-foot) { scroll-padding-block-end: ${stepPageClearance}; }
}

@media ${breakpointQuery('from', 'md')} {
  .sw-step-page-body {
    flex-grow: 0;
    gap: var(--sw-space-4);
    padding-block-end: 0;
  }
}

@media (forced-colors: active) {
  .sw-step-page-segment { border: 1px solid CanvasText; box-sizing: border-box; height: 6px; }
  .sw-step-page-segment-reached { background: Highlight; border-color: Highlight; forced-color-adjust: none; }
  .sw-step-page-close-disc { border-color: ButtonText; }
  .sw-step-page-foot { background: Canvas; }
  /* Here a quiet button has an edge, which lines up with the column's. */
  .sw-step-page-choices { margin-inline: 0; }
}`;
}

export function stepPageClassCatalog(): string[] {
  return [
    'sw-step-page',
    'sw-step-page-top',
    'sw-step-page-bar',
    'sw-step-page-progress',
    'sw-step-page-segment',
    'sw-step-page-segment-reached',
    'sw-step-page-close',
    'sw-step-page-close-disc',
    'sw-step-page-body',
    'sw-step-page-foot',
    'sw-step-page-action',
    'sw-step-page-choices',
    'sw-step-page-back',
  ];
}
