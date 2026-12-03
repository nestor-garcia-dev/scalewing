import { typographyVariants } from '@scalewing/tokens';

import {
  raisedItemDeclarations,
  raisedPillDarkDeclarations,
  raisedPillDeclarations,
  raisedSelectedDeclarations,
  raisedTrackDeclarations,
} from './raised-track.js';

const label = typographyVariants.label;

export const segmentedRaisedClass = 'sw-segmented-raised';

const raised = `.sw-segmented.${segmentedRaisedClass}`;

/*
 * The raised track (`raised-track.ts`, shared with SectionNav's segmented
 * views), with no border, sized to its segments even in a Stack (unlike
 * compact). Every segment is in label type; with marks, a segment pads a
 * step less before its mark. Two classes, so these win over the compact
 * track's rules and the reduced-transparency surface. The track has no
 * border, so the grey around the pill is exactly its inset; an error is a
 * 1 px danger outline drawn inside the edge (Mark in forced colors), and
 * forced colors outline the track and, inside it, the selected segment (a
 * focused one takes a thicker CanvasText ring).
 */
export function cssSegmentedRaisedClasses(): string {
  return `${raised} {
${raisedTrackDeclarations()}
}

/* Sized to its segments even where the field is stretched (a Stack). */
.sw-segmented-field > ${raised} {
  align-self: flex-start;
}

${raised} .sw-segmented-item {
${raisedItemDeclarations()}
  font-size: ${label.fontSize}px;
  letter-spacing: ${label.letterSpacing}px;
  line-height: ${label.lineHeight}px;
}

${raised}.sw-segmented-with-icons .sw-segmented-item {
  padding-inline: var(--sw-space-2) var(--sw-space-3);
}

${raised} .sw-segmented-item-selected {
${raisedSelectedDeclarations()}
}

${raised} .sw-segmented-item-selected::before {
${raisedPillDeclarations()}
}

[data-theme='dark'] ${raised} .sw-segmented-item-selected::before {
${raisedPillDarkDeclarations()}
}

${raised}[aria-invalid='true'] {
  outline: 1px solid var(--sw-color-danger);
  outline-offset: -1px;
}

@media (forced-colors: active) {
  ${raised} { outline: 1px solid CanvasText; outline-offset: -1px; }
  ${raised} .sw-segmented-item-selected { outline: 2px solid Highlight; outline-offset: -2px; }
  ${raised} .sw-segmented-item-selected:focus-visible { outline: 3px solid CanvasText; outline-offset: -3px; }
  ${raised}[aria-invalid='true'] { outline-color: Mark; }
}`;
}

export function segmentedRaisedClassCatalog(): string[] {
  return [segmentedRaisedClass];
}
