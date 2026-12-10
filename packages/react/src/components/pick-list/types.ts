import { type ReactNode } from 'react';

/** One row of a PickList. */
export type PickListItem = {
  id: string;
  label: string;
  /** A muted line under the label, such as a code. */
  description?: string;
  /** A short value at the row's end, such as a price. */
  end?: ReactNode;
};

export type PickListProps = {
  /** The field's name and the list's, such as "Species or tag". */
  label: string;
  labelVisuallyHidden?: boolean;
  placeholder?: string;
  /**
   * The field's words. Filter `items` from them in the same render, or pass
   * none until they match: Enter picks from the rows shown. New words, the
   * consumer's own too, start at the first row.
   */
  query: string;
  onQueryChange: (query: string) => void;
  /** The rows, best match first: the first one is the active row. */
  items: readonly PickListItem[];
  /** A row was chosen, with Enter or a press. */
  onPick: (id: string) => void;
  /**
   * The active row, as it changes and once at the start (`undefined` with
   * no rows), for a footer button that picks it. Never a commit late: a
   * key or pointer move calls it from its handler, so a state setter
   * changes in the same commit as the rows; new rows or new words call it
   * before the browser paints and before any press, so a footer never
   * shows or picks the row before. Any function will do; the latest one
   * passed is the one called.
   */
  onActiveChange?: (id: string | undefined) => void;
  /** Shown in the list's place, and announced, when there are no rows. */
  emptyText: string;
  /** The words announced for the number of rows, such as `(n) => \`${n} items\``. */
  countText?: (count: number) => string;
  /** How many one-line rows tall the list is, whatever it holds: 1 to 12, 6 by default. */
  rows?: number;
  /** Takes the focus on mount, as the field of a Dialog just opened. */
  autoFocus?: boolean;
};
