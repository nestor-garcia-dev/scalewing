import { typographyVariants } from '@scalewing/tokens';

import { breakpointQuery } from './breakpoints.js';

const title = typographyVariants.title;

/** Which way a figure moved: an arrow drawn before the change's words. */
export const statTileChangeDirections = ['up', 'down', 'flat'] as const;

export type StatTileChangeDirection = (typeof statTileChangeDirections)[number];

/**
 * The colour of a change's words and arrow, through `Text color`. The
 * consumer decides whether a move is good (`success`) or bad (`danger`):
 * up is not always good. `muted` is a change with nothing to compare.
 */
export const statTileChangeTones = [
  'default',
  'muted',
  'success',
  'danger',
  'warning',
] as const;

export type StatTileChangeTone = (typeof statTileChangeTones)[number];

/** The class that turns a tile compact below a breakpoint. */
export function statTileCompactClass(breakpoint: 'md'): string {
  return `sw-stat-tile-compact-below-${breakpoint}`;
}

/*
 * A change line: the arrow and the change's words (its sign included) in
 * the change's tone at weight 600, then muted words after them. The arrow
 * is private chrome, a small triangle (a bar for flat) in the words'
 * colour, decorative: the sign in the words says the direction, so the
 * change never rests on colour or the arrow alone.
 */
function changeRules(): string {
  return `.sw-stat-tile-change {
  align-items: baseline;
  column-gap: var(--sw-space-1);
  display: flex;
  flex-wrap: wrap;
  min-width: 0;
}

.sw-stat-tile-change-value {
  align-items: center;
  display: inline-flex;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  gap: var(--sw-space-1);
  overflow-wrap: anywhere;
}

.sw-stat-tile-arrow {
  background: currentColor;
  display: inline-block;
  flex: none;
  height: var(--sw-space-2);
  width: var(--sw-space-2);
}

.sw-stat-tile-arrow-up { clip-path: polygon(50% 0, 100% 100%, 0 100%); }
.sw-stat-tile-arrow-down { clip-path: polygon(0 0, 100% 0, 50% 100%); }
.sw-stat-tile-arrow-flat { border-radius: var(--sw-radius-pill); height: 2px; }`;
}

/*
 * A tile with a change or a second figure has several lines: it aligns to
 * its top, so the lines of a row of tiles line up, and its words take the
 * tile's width, so the second figure's hairline spans it.
 */
function stackedRules(): string {
  return `.sw-stat-tile-stacked { align-items: flex-start; }
.sw-stat-tile-stacked .sw-stat-tile-body { flex: 1 1 auto; }`;
}

/*
 * The second block: another figure (a margin beside a total) under a
 * hairline, with its own optional label, change line and caption.
 */
function secondaryRules(): string {
  return `.sw-stat-tile-secondary {
  border-top: 1px solid var(--sw-color-border);
  display: grid;
  gap: var(--sw-space-1);
  margin-top: var(--sw-space-2);
  padding-top: var(--sw-space-3);
}

.sw-stat-tile-secondary-value {
  font-variant-numeric: tabular-nums;
  overflow-wrap: anywhere;
}`;
}

/*
 * Compact below a breakpoint, for a phone: a tighter tile, the figure at
 * the title size, and the caption and the change's muted words left out,
 * so a row of tiles reaches what follows them.
 */
function compactRules(): string {
  const compact = `.${statTileCompactClass('md')}`;
  return `@media ${breakpointQuery('below', 'md')} {
  ${compact}:not(.sw-stat-tile-plain) { padding: var(--sw-space-3); }
  ${compact} .sw-stat-tile-value {
    font-size: ${title.fontSize}px;
    letter-spacing: ${title.letterSpacing}px;
    line-height: ${title.lineHeight}px;
  }
  ${compact} :is(.sw-stat-tile-caption, .sw-stat-tile-change-detail) { display: none; }
}`;
}

export function cssStatTileChangeClasses(): string {
  return `${stackedRules()}

${changeRules()}

${secondaryRules()}

${compactRules()}

@media (forced-colors: active) {
  .sw-stat-tile-arrow { background: CanvasText; }
  .sw-stat-tile-secondary { border-top-color: CanvasText; }
}`;
}

export function statTileChangeClassCatalog(): string[] {
  return [
    'sw-stat-tile-stacked',
    'sw-stat-tile-change',
    'sw-stat-tile-change-value',
    'sw-stat-tile-change-detail',
    'sw-stat-tile-arrow',
    ...statTileChangeDirections.map(
      (direction) => `sw-stat-tile-arrow-${direction}`,
    ),
    'sw-stat-tile-secondary',
    'sw-stat-tile-secondary-label',
    'sw-stat-tile-secondary-value',
    statTileCompactClass('md'),
  ];
}
