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
}`;
}

export function sectionNavSegmentedClassCatalog(): string[] {
  return [sectionNavSegmentedClass];
}
