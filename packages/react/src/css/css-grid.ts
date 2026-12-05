import {
  breakpointQuery,
  breakpoints,
  type Breakpoint,
  type VisibilityBreakpoint,
  visibilityBreakpoints,
} from './breakpoints.js';

export const gridColumnCounts = [1, 2, 3, 4, 6] as const;

export type GridColumns = (typeof gridColumnCounts)[number];

/**
 * A fitted grid's narrowest column: as many columns as fit the grid's width
 * at this minimum, each stretched to share the row, and one column when
 * the grid is narrower than the minimum.
 */
export const gridFitWidths = {
  narrow: '15rem',
  medium: '16.25rem',
  wide: '18.75rem',
} as const;

export type GridFit = keyof typeof gridFitWidths;

export const gridFits = Object.keys(gridFitWidths) as GridFit[];

export function gridFitClass(fit: GridFit): string {
  return `sw-grid-fit-${fit}`;
}

/**
 * A rail grid's breakpoint: from it up, the first column takes the free
 * space and a fixed rail sits beside it; below it, one column.
 */
export type GridRail = VisibilityBreakpoint;

export const gridRails = visibilityBreakpoints;

/* The side rail's width, a named geometry of this layout. */
const gridRailWidth = '20rem';

/**
 * How wide the rail is beside the main column: `fixed` (the default), the
 * 20rem rail; `wide`, two fifths of the grid, a 3:2 split, for a rail that
 * holds a form or a table of its own.
 */
export const gridRailWidths = ['fixed', 'wide'] as const;

export type GridRailWidth = (typeof gridRailWidths)[number];

/* The two columns a rail grid lays out from its breakpoint. */
const railColumns: Record<GridRailWidth, string> = {
  fixed: `minmax(0, 1fr) ${gridRailWidth}`,
  wide: 'minmax(0, 3fr) minmax(0, 2fr)',
};

export function gridRailClass(
  rail: GridRail,
  width: GridRailWidth = 'fixed',
): string {
  return width === 'fixed'
    ? `sw-grid-rail-${rail}`
    : `sw-grid-rail-${width}-${rail}`;
}

function railRules(rail: GridRail, width: GridRailWidth): string {
  const name = gridRailClass(rail, width);
  return `.${name} { grid-template-columns: minmax(0, 1fr); }
@media ${breakpointQuery('from', rail)} {
  .${name} { grid-template-columns: ${railColumns[width]}; }
}`;
}

/** Every rail grid: each width at each breakpoint, the fixed ones first. */
function railGrids(): [GridRail, GridRailWidth][] {
  return gridRailWidths.flatMap((width) =>
    gridRails.map((rail): [GridRail, GridRailWidth] => [rail, width]),
  );
}

/** Every rail grid's class, for the catalog and the rules about all of them. */
export function gridRailClasses(): string[] {
  return railGrids().map(([rail, width]) => gridRailClass(rail, width));
}

export function gridColumnsClass(columns: GridColumns): string {
  return `sw-grid-cols-${columns}`;
}

export function gridColumnsBelowClass(
  breakpoint: Breakpoint,
  columns: GridColumns,
): string {
  return `sw-grid-cols-below-${breakpoint}-${columns}`;
}

/** A class's equal columns, never wider than the box: Grid's, a strip's, a list's. */
export function equalColumnsRule(className: string, columns: number): string {
  return `.${className} { grid-template-columns: repeat(${columns}, minmax(0, 1fr)); }`;
}

export function cssGridClasses(): string {
  const base = `.sw-grid {
  display: grid;
  min-width: 0;
}`;
  const columns = gridColumnCounts.map((count) =>
    equalColumnsRule(gridColumnsClass(count), count),
  );
  const below = breakpoints.map(
    (breakpoint) => `@media ${breakpointQuery('below', breakpoint)} {
${gridColumnCounts
  .map((count) =>
    equalColumnsRule(gridColumnsBelowClass(breakpoint, count), count),
  )
  .join('\n')}
}`,
  );

  const fitted = gridFits.map(
    (fit) =>
      `.${gridFitClass(fit)} { grid-template-columns: repeat(auto-fit, minmax(min(100%, ${gridFitWidths[fit]}), 1fr)); }`,
  );

  return [
    base,
    ...columns,
    ...below,
    ...fitted,
    ...railGrids().map(([rail, width]) => railRules(rail, width)),
  ].join('\n');
}

export function gridClassCatalog(): string[] {
  return [
    'sw-grid',
    ...gridColumnCounts.map((count) => gridColumnsClass(count)),
    ...breakpoints.flatMap((breakpoint) =>
      gridColumnCounts.map((count) => gridColumnsBelowClass(breakpoint, count)),
    ),
    ...gridFits.map(gridFitClass),
    ...gridRailClasses(),
  ];
}
