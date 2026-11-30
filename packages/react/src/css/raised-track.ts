import { trackInset, typographyVariants } from '@scalewing/tokens';

import { quietFill } from './quiet-fill.js';

/*
 * The raised track, defined once for the two controls that draw it: the
 * raised SegmentedControl (`css-segmented-raised.ts`) and SectionNav's
 * segmented views (`css-section-nav-segmented.ts`). The track is the quiet
 * grey fill with corners one track inset rounder than its items' small
 * radius, so the two curves stay concentric. Each item is the md control
 * height, its words in the text colour at weight 500; the selected (or
 * current) one is the surface raised by the small elevation at the label
 * weight. In the dark scheme a shadow does not show and the surface is
 * about the track's grey, so the selected item draws a hairline ring in
 * the muted colour instead (3:1 or more against the track in every dark
 * palette, on the canvas or a card). Each control adds its own selector
 * and what is its own (borders, type, scrolling, forced colours).
 */

/** Declarations as a rule's body lines, each indented under its selector. */
function block(lines: readonly string[]): string {
  return lines.map((line) => `  ${line}`).join('\n');
}

/** The track: the quiet fill and its concentric corners. */
export function raisedTrackDeclarations(): string {
  return block([
    `background: ${quietFill};`,
    `border-radius: calc(var(--sw-radius-sm) + ${trackInset}px);`,
  ]);
}

/** An item on the track: its corners, words and height. */
export function raisedItemDeclarations(): string {
  return block([
    'border-radius: var(--sw-radius-sm);',
    'color: var(--sw-color-text);',
    'font-weight: 500;',
    'min-height: var(--sw-control-md-min-height);',
    'padding-inline: var(--sw-space-4);',
  ]);
}

/** The selected item, raised. */
export function raisedSelectedDeclarations(): string {
  return block([
    'background: var(--sw-color-surface);',
    'box-shadow: var(--sw-elevation-sm);',
    `font-weight: ${typographyVariants.label.fontWeight};`,
  ]);
}

/** The selected item in the dark scheme: a hairline ring for the shadow. */
export function raisedSelectedDarkDeclarations(): string {
  return block(['box-shadow: inset 0 0 0 1px var(--sw-color-muted);']);
}
