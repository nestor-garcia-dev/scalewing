import { type LevelGridLevel, levelGridLevels } from './css/css-level-grid.js';

/**
 * One cell: its level, and optionally a value the consumer has written, with
 * a shorter form of it (`compactValue`, such as "$1.4K" for "$1,440") shown
 * below `md` in its place.
 */
export type LevelGridCell = {
  level: LevelGridLevel;
  value?: string;
  compactValue?: string;
};

/** One row: its header and a cell per column, in column order. */
export type LevelGridRow = { label: string; cells: readonly LevelGridCell[] };

export type LevelGridInput = {
  label: string;
  columns: readonly string[];
  rows: readonly LevelGridRow[];
  levels: readonly string[];
};

function refuse(message: string): never {
  throw new RangeError(`LevelGrid ${message}`);
}

function assertWords(what: string, value: unknown): void {
  if (typeof value !== 'string' || value.trim() === '')
    refuse(`${what} must not be empty`);
}

/**
 * Refuses what a level grid cannot draw, with a `RangeError`: empty words,
 * other than four level names, a row whose cells do not match the columns,
 * a level outside 0 to 3, and a compact value without a value.
 */
export function assertLevelGridInput(input: LevelGridInput): void {
  assertWords('label', input.label);
  if (input.levels.length !== levelGridLevels.length)
    refuse(
      `levels must name ${levelGridLevels.length} levels, lowest first; received ${input.levels.length}`,
    );
  input.levels.forEach((name) => assertWords('level name', name));
  input.columns.forEach((column) => assertWords('column', column));
  for (const row of input.rows) {
    assertWords('row label', row.label);
    if (row.cells.length !== input.columns.length)
      refuse(
        `row ${row.label} must have a cell per column (${input.columns.length}); received ${row.cells.length}`,
      );
    for (const cell of row.cells) {
      if (!(levelGridLevels as readonly unknown[]).includes(cell.level))
        refuse(
          `cell level must be one of ${levelGridLevels.join(', ')}; received ${String(cell.level)}`,
        );
      if (cell.value !== undefined) assertWords('cell value', cell.value);
      if (cell.compactValue !== undefined) {
        if (cell.value === undefined) refuse('cell compactValue needs a value');
        assertWords('cell compactValue', cell.compactValue);
      }
    }
  }
}

/**
 * The same grid turned: its columns become rows and its rows columns, each
 * cell kept, so a wide grid of few rows reads down a phone.
 */
export function transposeLevelGrid(
  columns: readonly string[],
  rows: readonly LevelGridRow[],
): { columns: string[]; rows: LevelGridRow[] } {
  return {
    columns: rows.map((row) => row.label),
    rows: columns.map((label, index) => ({
      label,
      cells: rows.map((row) => row.cells[index]!),
    })),
  };
}
