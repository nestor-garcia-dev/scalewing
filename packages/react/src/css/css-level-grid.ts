import { typographyVariants } from '@scalewing/tokens';

import { breakpointQuery } from './breakpoints.js';

const caption = typographyVariants.caption;

/** The four levels a cell can be at, lowest first. */
export const levelGridLevels = [0, 1, 2, 3] as const;

export type LevelGridLevel = (typeof levelGridLevels)[number];

/**
 * How much of the accent the levels' colour keeps, moved toward the text
 * colour: a strong accent that stands well apart from the surface in every
 * palette, even one whose accent is pale.
 */
export const levelGridAccentShare = 0.65;

/**
 * How much of that colour each level mixes into the surface, lowest first.
 * The steps differ in lightness, not only in hue, so they read apart
 * without colour vision; `level-grid.test.tsx` holds each step apart from
 * the one before it in every palette and scheme.
 */
export const levelGridShares: Record<LevelGridLevel, number> = {
  0: 0.1,
  1: 0.3,
  2: 0.6,
  3: 1,
};

const levelColor = `color-mix(in srgb, var(--sw-color-accent) ${levelGridAccentShare * 100}%, var(--sw-color-text))`;

/** A level's fill as CSS. */
export function levelGridFill(level: LevelGridLevel): string {
  const share = levelGridShares[level];
  if (share === 1) return levelColor;
  return `color-mix(in srgb, ${levelColor} ${Math.round(share * 100)}%, var(--sw-color-surface))`;
}

export function levelGridLevelClass(level: LevelGridLevel): string {
  return `sw-level-grid-level-${level}`;
}

/*
 * A level class hands its fill to what is inside it as `--sw-chart-fill`,
 * the property a legend's `bar` swatch reads, so the key is drawn with
 * ChartLegend's classes in the same colours as the cells.
 */
function levelRules(): string {
  return levelGridLevels
    .map(
      (level) =>
        `.${levelGridLevelClass(level)} { --sw-chart-fill: ${levelGridFill(level)}; }`,
    )
    .join('\n');
}

/*
 * The grid is a table: a muted header per column and per row in the
 * caption type, each cell a rounded tile of its level's fill. A value sits
 * centred on the tile in a small pill of the surface in the text colour
 * (tabular), so it keeps 4.5:1 whatever the level: no one ink does on
 * every level's fill. The lowest level is so faint that its tile and
 * swatch take a hairline edge. The row headers take only the width their
 * words need; the cells share the rest.
 */
function tableRules(): string {
  return `.sw-level-grid {
  display: grid;
  gap: var(--sw-space-3);
  min-width: 0;
}

.sw-level-grid-table {
  border-collapse: separate;
  border-spacing: 2px;
  color: var(--sw-color-text);
  font-family: var(--sw-font-sans);
  font-size: ${caption.fontSize}px;
  letter-spacing: ${caption.letterSpacing}px;
  line-height: ${caption.lineHeight}px;
  width: 100%;
}

.sw-level-grid-table th {
  color: var(--sw-color-muted);
  font-weight: ${caption.fontWeight};
  padding: 0 var(--sw-space-1);
}

.sw-level-grid-table th[scope='col'] {
  overflow-wrap: anywhere;
  text-align: center;
}

.sw-level-grid-table th[scope='row'] {
  text-align: start;
  white-space: nowrap;
  width: 1%;
}

.sw-level-grid-table td { padding: 0; }

.sw-level-grid-cell {
  align-items: center;
  background: var(--sw-chart-fill);
  border-radius: calc(var(--sw-radius-sm) / 2);
  box-sizing: border-box;
  display: flex;
  justify-content: center;
  min-height: var(--sw-space-6);
  padding: 2px;
}

.sw-level-grid-value {
  background: var(--sw-color-surface);
  border-radius: var(--sw-radius-pill);
  color: var(--sw-color-text);
  font-variant-numeric: tabular-nums;
  padding-inline: var(--sw-space-1);
  text-align: center;
  white-space: nowrap;
}

.${levelGridLevelClass(0)} .sw-chart-legend-swatch,
.sw-level-grid-cell.${levelGridLevelClass(0)} {
  box-shadow: inset 0 0 0 1px var(--sw-color-border);
}`;
}

/*
 * Forced colours replace the fills, so each level is drawn in the system
 * colours by a step of its own: an outline, a thick outline, the grey
 * text colour, the highlight colour.
 */
function forcedColorRules(): string {
  const both = (level: LevelGridLevel) =>
    `.sw-level-grid-cell.${levelGridLevelClass(level)},\n  .${levelGridLevelClass(level)} .sw-chart-legend-swatch`;
  return `@media (forced-colors: active) {
  ${both(0)} { background: Canvas; border: 1px solid CanvasText; }
  ${both(1)} { background: Canvas; border: 3px solid CanvasText; }
  ${both(2)} { background: GrayText; }
  ${both(3)} { background: Highlight; }
  .sw-level-grid-value { background: Canvas; color: CanvasText; }
}`;
}

/*
 * A phone gives each column a seventh of a narrow card, so below md the
 * grid packs closer: a hairline of space between tiles, the tile's inset
 * and the value pill's sides at a pixel, and the headers at the edge of
 * their words. A short `compactValue` ("1.4K") then fits a week's seven
 * columns at 390 px without widening the page.
 */
function phoneRules(): string {
  return `@media ${breakpointQuery('below', 'md')} {
  .sw-level-grid-table { border-spacing: 1px; }
  .sw-level-grid-table th { padding: 0 1px; }
  .sw-level-grid-cell { padding: 1px; }
  .sw-level-grid-value { padding-inline: 2px; }
}`;
}

export function cssLevelGridClasses(): string {
  return `${levelRules()}

${tableRules()}

${phoneRules()}

${forcedColorRules()}`;
}

export function levelGridClassCatalog(): string[] {
  return [
    'sw-level-grid',
    'sw-level-grid-table',
    'sw-level-grid-cell',
    'sw-level-grid-value',
    ...levelGridLevels.map(levelGridLevelClass),
  ];
}
