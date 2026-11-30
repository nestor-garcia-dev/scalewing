import { typographyVariants } from '@scalewing/tokens';

import {
  raisedItemDeclarations,
  raisedSelectedDarkDeclarations,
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
 * track's rules and the reduced-transparency surface; the track's
 * transparent border would also win over the error outline
 * (`.sw-segmented[aria-invalid='true']`, the same specificity, earlier),
 * so the danger border, and Mark in forced colors, is restated last.
 * Forced colors outline the track and the selected segment.
 */
export function cssSegmentedRaisedClasses(): string {
  return `${raised} {
${raisedTrackDeclarations()}
  border-color: transparent;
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

[data-theme='dark'] ${raised} .sw-segmented-item-selected {
${raisedSelectedDarkDeclarations()}
}

${raised}[aria-invalid='true'] {
  border-color: var(--sw-color-danger);
}

@media (forced-colors: active) {
  ${raised} { border-color: CanvasText; }
  ${raised} .sw-segmented-item-selected { outline: 2px solid Highlight; }
  ${raised}[aria-invalid='true'] { border-color: Mark; }
}`;
}

export function segmentedRaisedClassCatalog(): string[] {
  return [segmentedRaisedClass];
}
