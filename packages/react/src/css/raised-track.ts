import { trackInset, typographyVariants } from '@scalewing/tokens';

import { quietFill } from './quiet-fill.js';

/** The grey around the selected pill. */
const pillInset = 2 * trackInset;

/** Reaches 3 px below the pill, inside the inset. */
const pillShadow =
  '0 1px 2px color-mix(in srgb, var(--sw-color-text) 12%, transparent)';

/*
 * The raised track, defined once for the two controls that draw it: the
 * raised SegmentedControl (`css-segmented-raised.ts`) and SectionNav's
 * segmented views (`css-section-nav-segmented.ts`). The track is the quiet
 * grey fill with corners one pill inset rounder than the pill's small
 * radius, so the two curves stay concentric. Each item is as tall as the
 * track (the md control height and one track inset above and below), so
 * the whole height is its target; its words are in the text colour at
 * weight 500, the selected (or current) one's at the label weight. The
 * selected item is marked by a pill painted behind its words (`::before`):
 * the surface, a pill inset short of the track's top and bottom, the
 * track's own inline padding keeping the same at its two ends. Its shadow
 * is fainter than the small elevation and fits that inset, so a track that
 * scrolls (and so clips) does not cut it off. In the dark scheme a shadow
 * does not show and the surface is about the track's grey, so the pill
 * draws a hairline ring in the muted colour instead (3:1 or more against
 * the track in every dark palette, on the canvas or a card). Each control
 * adds its own selector and what is its own (borders, type, scrolling,
 * forced colours).
 */

/** Declarations as a rule's body lines, each indented under its selector. */
function block(lines: readonly string[]): string {
  return lines.map((line) => `  ${line}`).join('\n');
}

/** The track: the quiet fill, its concentric corners and its ends. */
export function raisedTrackDeclarations(): string {
  return block([
    `background: ${quietFill};`,
    'border: 0;',
    `border-radius: calc(var(--sw-radius-sm) + ${pillInset}px);`,
    `padding: 0 ${pillInset}px;`,
  ]);
}

/** An item on the track: its corners, words and height. */
export function raisedItemDeclarations(): string {
  return block([
    'border-radius: var(--sw-radius-sm);',
    'color: var(--sw-color-text);',
    'font-weight: 500;',
    'isolation: isolate;',
    `min-height: calc(var(--sw-control-md-min-height) + ${2 * trackInset}px);`,
    'padding-inline: var(--sw-space-4);',
    'position: relative;',
  ]);
}

/** The selected item: its words; the pill is its `::before`. */
export function raisedSelectedDeclarations(): string {
  return block([
    'background: transparent;',
    `font-weight: ${typographyVariants.label.fontWeight};`,
  ]);
}

/** A pill's shape, painted behind the item's words (`::before`). */
export function pillShapeDeclarations(): string {
  return block([
    'border-radius: var(--sw-radius-sm);',
    "content: '';",
    `inset: ${pillInset}px 0;`,
    'pointer-events: none;',
    'position: absolute;',
    'z-index: -1;',
  ]);
}

/** The selected item's `::before`: the pill, raised. */
export function raisedPillDeclarations(): string {
  return `${block([
    'background: var(--sw-color-surface);',
    `box-shadow: ${pillShadow};`,
  ])}
${pillShapeDeclarations()}`;
}

/** The pill in the dark scheme: a hairline ring for the shadow. */
export function raisedPillDarkDeclarations(): string {
  return block(['box-shadow: inset 0 0 0 1px var(--sw-color-muted);']);
}
