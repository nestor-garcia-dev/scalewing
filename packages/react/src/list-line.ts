import { createContext } from 'react';

import {
  listRowValueTones,
  type ListRowValueTone,
} from './css/css-list-row.js';
import { isBlankText } from './blank-text.js';
import { isOneOf } from './is-one-of.js';
import {
  listColumnCounts,
  listRowFactLimit,
  type ListColumnCount,
} from './list-line-limits.js';

export { listColumnCounts, listRowFactLimit, type ListColumnCount };

/** One labelled fact under a row's title: its label, its value, a tone. */
export type ListRowFact = {
  label: string;
  value: string;
  tone?: ListRowValueTone;
};

/**
 * One number in a row of a ListGroup with `columns`: its value and a tone.
 * A blank value is a column with no figure in this row: an empty cell,
 * hidden from assistive technology, so its column's label is not read.
 */
export type ListRowCell = { value: string; tone?: ListRowValueTone };

/**
 * One column of a ListGroup's pinned header: its label, read before each
 * row's cell in it, and its alignment (`end` for figures, the default).
 */
export type ListGroupColumn = { label: string; align?: 'start' | 'end' };

/** The columns a ListGroup gives its rows; none outside one with `columns`. */
export const ListColumnsContext = createContext<
  readonly ListGroupColumn[] | null
>(null);

function assertTone(what: string, tone: unknown): void {
  if (tone !== undefined && !isOneOf(listRowValueTones, tone))
    throw new RangeError(`Unknown ListRow ${what} tone: ${String(tone)}`);
}

/** Refuses columns a header cannot draw: a count out of range, blank words, an unknown alignment. */
export function assertListColumns(columns: readonly ListGroupColumn[]): void {
  if (!(listColumnCounts as readonly number[]).includes(columns.length))
    throw new RangeError(
      `ListGroup columns must number ${listColumnCounts[0]} to ${listColumnCounts.at(-1)}; received ${columns.length}`,
    );
  for (const column of columns) {
    if (isBlankText(column.label))
      throw new RangeError('ListGroup column label must be non-empty text');
    if (column.align !== undefined && !isOneOf(['start', 'end'], column.align))
      throw new RangeError(
        `Unknown ListGroup column align: ${String(column.align)}`,
      );
  }
}

/**
 * Refuses a row line it cannot draw: more than three facts, a blank fact
 * label or value, a cell value that is not text, an unknown tone, cells
 * outside a ListGroup with `columns` or not one per column, and facts and
 * cells on one row.
 */
export function assertListRowLine(
  facts: readonly ListRowFact[] | undefined,
  cells: readonly ListRowCell[] | undefined,
  columns: readonly ListGroupColumn[] | null,
): void {
  if (facts !== undefined && cells !== undefined)
    throw new RangeError('A ListRow shows facts or cells, not both');
  if (facts !== undefined) {
    if (facts.length === 0 || facts.length > listRowFactLimit)
      throw new RangeError(
        `ListRow facts must number 1 to ${listRowFactLimit}; received ${facts.length}`,
      );
    for (const fact of facts) {
      if (isBlankText(fact.label) || isBlankText(fact.value))
        throw new RangeError('ListRow fact label and value must be non-empty');
      assertTone('fact', fact.tone);
    }
  }
  if (cells !== undefined) {
    if (columns === null)
      throw new RangeError('ListRow cells need a ListGroup with columns');
    if (cells.length !== columns.length)
      throw new RangeError(
        `ListRow cells must be one per column (${columns.length}); received ${cells.length}`,
      );
    for (const cell of cells) {
      if (typeof cell.value !== 'string')
        throw new RangeError('ListRow cell value must be text');
      assertTone('cell', cell.tone);
    }
  }
}
