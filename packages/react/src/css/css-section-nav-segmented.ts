import { breakpointQuery, type Breakpoint } from './breakpoints.js';
import {
  pillShapeDeclarations,
  raisedItemDeclarations,
  raisedPillDarkDeclarations,
  raisedPillDeclarations,
  raisedSelectedDeclarations,
  raisedTrackDeclarations,
} from './raised-track.js';
import { quietFill } from './quiet-fill.js';

export const sectionNavSegmentedClass = 'sw-section-nav-segmented';

/** A link's own words, apart from its glyph, count and tag. */
export const sectionNavLabelClass = 'sw-section-nav-label';

/** The class that has a segmented row fill its column below a breakpoint. */
export function sectionNavFullWidthClass(breakpoint: Breakpoint): string {
  return `sw-section-nav-full-below-${breakpoint}`;
}

/*
 * `fullWidthBelow`: below the breakpoint the track fills its column and
 * shares it equally among its links (SegmentedControl's full-width grid),
 * so the row never scrolls; a link's label ends in an ellipsis past its
 * share, on the label's own box (an anonymous flex item cannot clip), and
 * the link's name keeps the whole label. A share pads its link a space-2
 * step, as SegmentedControl's small track does. Five
 * classes deep, after the segmented rules that size it to its links.
 */
function fullWidthRules(): string {
  const nav = `.sw-section-nav.${sectionNavSegmentedClass}.${sectionNavFullWidthClass('md')}`;
  return `@media ${breakpointQuery('below', 'md')} {
  ${nav} { width: 100%; }
  ${nav} .sw-section-nav-list {
    display: grid;
    grid-auto-columns: minmax(0, 1fr);
    grid-auto-flow: column;
    overflow-x: visible;
    width: 100%;
  }
  ${nav} .sw-section-nav-list > li { min-width: 0; }
  [data-theme] ${nav} .sw-section-nav-link {
    justify-content: center;
    min-width: 0;
    padding-inline: var(--sw-space-2);
    width: 100%;
  }
  ${nav} .${sectionNavLabelClass} {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}`;
}

/*
 * `segmented`: a page's views on SegmentedControl's raised track
 * (`raised-track.ts`, defined once for both), but links that keep the
 * address. The track is as wide as its links and never wider than its
 * column; the links stay on one row and, when they do not fit (a phone),
 * the track scrolls sideways inside itself, never the page (SectionNav
 * scrolls the current link into the track's view). Each link is
 * the track's height (over the 44 px target on a coarse pointer, where
 * the density is never compact), in label type on one line. A link's
 * focus ring is drawn inside it, so the track's scrolling never clips it.
 * Four classes deep with the canvas, so these win over the underline and
 * the side list. Forced colours outline the track and the current link in
 * Highlight; a focused current link takes a thicker CanvasText ring, so
 * focus stays apart from the current mark.
 */
export function cssSectionNavSegmentedClasses(): string {
  const nav = `.sw-section-nav.${sectionNavSegmentedClass}`;
  return `${nav} {
  max-width: 100%;
  min-width: 0;
}

${nav} .sw-section-nav-list {
${raisedTrackDeclarations()}
  box-sizing: border-box;
  display: inline-flex;
  flex-wrap: nowrap;
  gap: 0;
  max-width: 100%;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  scrollbar-width: thin;
  vertical-align: top;
}

${nav} .sw-section-nav-list > li { flex: none; }

[data-theme] ${nav} .sw-section-nav-link {
${raisedItemDeclarations()}
  border: 0;
  margin-bottom: 0;
  white-space: nowrap;
}

[data-theme] ${nav} .sw-section-nav-link:hover {
  background: transparent;
}

[data-theme] ${nav} .sw-section-nav-link:hover::before {
  background: ${quietFill};
${pillShapeDeclarations()}
}

[data-theme] ${nav} .sw-section-nav-link[aria-current] {
${raisedSelectedDeclarations()}
}

[data-theme] ${nav} .sw-section-nav-link[aria-current]::before {
${raisedPillDeclarations()}
}

[data-theme='dark'] ${nav} .sw-section-nav-link[aria-current]::before {
${raisedPillDarkDeclarations()}
}

@media (forced-colors: active) {
  ${nav} .sw-section-nav-list { border: 1px solid CanvasText; }
  [data-theme] ${nav} .sw-section-nav-link[aria-current] { outline: 2px solid Highlight; outline-offset: -2px; }
  [data-theme] ${nav} .sw-section-nav-link[aria-current]:focus-visible { outline: 3px solid CanvasText; outline-offset: -3px; }
}

${fullWidthRules()}`;
}

export function sectionNavSegmentedClassCatalog(): string[] {
  return [
    sectionNavSegmentedClass,
    sectionNavFullWidthClass('md'),
    sectionNavLabelClass,
  ];
}
