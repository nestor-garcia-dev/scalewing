import { trackInset, typographyVariants } from '@scalewing/tokens';

import { quietFill } from './quiet-fill.js';
import { coarsePointerQuery, touchTarget } from './touch-target.js';

const label = typographyVariants.label;

export const sectionNavSegmentedClass = 'sw-section-nav-segmented';

/*
 * `segmented`: a page's views as SegmentedControl's raised track, but
 * links that keep the address. The track is the quiet grey fill with
 * corners one track inset rounder than the links' small radius, as wide
 * as its links and never wider than its column; the links stay on one row
 * and, when they do not fit (a phone), the track scrolls sideways inside
 * itself, never the page. Each link is the md control height (the 44 px
 * target on a coarse pointer) in label type, its words in the text colour
 * at weight 500 on one line; the current one is the surface raised by the
 * small elevation (its shadow clipped at the track's edge, which
 * scrolls), at the label weight. In the dark scheme a shadow does
 * not show, so the current link draws a hairline ring in the muted colour
 * instead, as the raised SegmentedControl does. A link's focus ring is
 * drawn inside it, so the track's scrolling never clips it. Four classes
 * deep with the canvas, so these win over the underline and the side
 * list. Forced colours outline the track and the current link in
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
  background: ${quietFill};
  border-bottom: 0;
  border-radius: calc(var(--sw-radius-sm) + ${trackInset}px);
  box-sizing: border-box;
  display: inline-flex;
  flex-wrap: nowrap;
  gap: 0;
  max-width: 100%;
  overflow-x: auto;
  overscroll-behavior-x: contain;
  padding: ${trackInset}px;
  scrollbar-width: thin;
  vertical-align: top;
}

${nav} .sw-section-nav-list > li { flex: none; }

[data-theme] ${nav} .sw-section-nav-link {
  border: 0;
  border-radius: var(--sw-radius-sm);
  color: var(--sw-color-text);
  font-weight: 500;
  margin-bottom: 0;
  min-height: var(--sw-control-md-min-height);
  padding-inline: var(--sw-space-4);
  white-space: nowrap;
}

[data-theme] ${nav} .sw-section-nav-link[aria-current] {
  background: var(--sw-color-surface);
  box-shadow: var(--sw-elevation-sm);
  font-weight: ${label.fontWeight};
}

[data-theme='dark'] ${nav} .sw-section-nav-link[aria-current] {
  box-shadow: inset 0 0 0 1px var(--sw-color-muted);
}

@media ${coarsePointerQuery} {
  [data-theme] ${nav} .sw-section-nav-link { min-height: ${touchTarget}; }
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
