import { isBlankText } from '../../blank-text.js';

/**
 * Row selection in a `DataTable`: a check column on a wide screen (each
 * row's box, and the header's box over them), a box at each row's end on a
 * phone with the header's box over the list, its name drawn. The consumer
 * holds the chosen keys, so it has their count for its form bar.
 */
export type DataTableSelection<Row> = {
  /** The keys (`rowKey`) of the chosen rows, on any page. */
  selected: ReadonlySet<string>;
  /** Called with the chosen keys after a box is pressed. */
  onSelectedChange: (selected: ReadonlySet<string>) => void;
  /** A row's box's name, not drawn, such as "Select Mallard". */
  rowLabel: (row: Row) => string;
  /**
   * The header's box's name, such as "Select all" or "Check all": read on
   * a wide screen, drawn beside the box over a phone's list.
   */
  allLabel: string;
  /**
   * Every key the list holds, on every page, which the header's box
   * chooses. A table of every row (`rows`) takes its rows' keys when left
   * out; a paged table needs it.
   */
  keys?: readonly string[];
};

/** The header's box: chosen when every key is, mixed when only some are. */
export type DataTableAllBox = {
  label: string;
  checked: boolean;
  indeterminate: boolean;
  onCheckedChange: (next: boolean) => void;
};

/** What a table's two widths draw the selection from. */
export type DataTableSelectionParts<Row> = {
  isSelected: (key: string) => boolean;
  toggle: (key: string, next: boolean) => void;
  rowLabel: (row: Row) => string;
  all: DataTableAllBox;
};

function assertLabel(label: unknown) {
  if (typeof label !== 'string' || isBlankText(label))
    throw new RangeError('DataTable selection allLabel must not be empty');
}

/**
 * The selection's parts over the list's `keys`. Pressing the header's box
 * while it is not chosen (none, or mixed) chooses every key; pressing it
 * while it is unchooses them. Chosen keys outside the list are kept.
 */
export function selectionParts<Row>(
  selection: DataTableSelection<Row>,
  keys: readonly string[],
): DataTableSelectionParts<Row> {
  assertLabel(selection.allLabel);
  const { selected, onSelectedChange } = selection;
  const chosen = keys.filter((key) => selected.has(key)).length;
  const checked = keys.length > 0 && chosen === keys.length;
  const change = (keysToChange: readonly string[], next: boolean) => {
    const copy = new Set(selected);
    for (const key of keysToChange) {
      if (next) copy.add(key);
      else copy.delete(key);
    }
    onSelectedChange(copy);
  };
  return {
    isSelected: (key) => selected.has(key),
    toggle: (key, next) => change([key], next),
    rowLabel: selection.rowLabel,
    all: {
      label: selection.allLabel,
      checked,
      indeterminate: chosen > 0 && !checked,
      onCheckedChange: (next) => change(keys, next),
    },
  };
}

/**
 * Every key a paged list holds, which its selection must name: a page
 * holds only its own rows.
 */
export function pagedSelectionKeys<Row>(
  selection: DataTableSelection<Row>,
): readonly string[] {
  if (selection.keys === undefined)
    throw new RangeError(
      'DataTable selection needs keys on a paged table: every key the list holds',
    );
  return selection.keys;
}

/** A row's box: its name, whether it is chosen, and what a press does. */
export function rowBox<Row>(
  selection: DataTableSelectionParts<Row>,
  row: Row,
  key: string,
) {
  return {
    checked: selection.isSelected(key),
    label: selection.rowLabel(row),
    onCheckedChange: (next: boolean) => selection.toggle(key, next),
  };
}
