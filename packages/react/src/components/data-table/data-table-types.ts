import { type ReactNode } from 'react';

import { type AccessibleName } from '../../accessible-name.js';
import { type TableCellTone } from '../../css/css-table-ledger.js';
import { type ListRowProps } from '../ListRow.js';
import { type TableVerticalAlign } from '../table/table-layout.js';
import { type TableColumnWidth, type TableSort } from '../table/TableCell.js';
import { type DataTableSelection } from './selection.js';

/**
 * One column: its heading, each row's cell and the total under it. On a
 * wide screen every column draws; `phone` gives it a role in a phone's row
 * (see `DataTablePhoneRole`), and a column with a role that draws words
 * has text for its `cell` and `total` (the consumer formats numbers; `null`
 * or `undefined` reads as blank, and anything else throws a `RangeError`
 * when drawn). The columns' roles are checked on every render; a row's
 * values (text, and a slot given by a role and by `listRow`) only when a
 * phone draws the row.
 */
export type DataTableColumn<Row> = {
  id: string;
  /**
   * The column's whole name: its heading (or, under a `group`, its read
   * name), and on a phone the label of its fact or cell unless `phoneLabel`.
   */
  header: string;
  /** The cell for a row; the first column's names the row. */
  cell: (row: Row) => ReactNode;
  numeric?: boolean;
  /** A cell's colour for a row, as `TableCell tone`; a phone's figure, fact or cell takes it too. */
  tone?: (row: Row) => TableCellTone | undefined;
  /** As `TableCell width`: `min` goes on every cell of the column, a size on its header. */
  width?: TableColumnWidth;
  /** A sortable column's state, with `onSort`; the consumer sorts. */
  sort?: TableSort;
  onSort?: () => void;
  /** This column's cell of the total row. */
  total?: ReactNode;
  /** The total cell's colour (a table with a total). */
  totalTone?: TableCellTone;
  /** The heading is read, not drawn, for a column whose cells say what they are. */
  headerHidden?: boolean;
  /**
   * A wide table's group header over this column and its neighbours with
   * the same `label`, and this column's short `header` under it ("Week of"
   * over "Sep 1"). Adjacent columns with one label share one header cell
   * (`scope="colgroup"`); the other columns' headings span both header
   * rows. A phone never draws it.
   */
  group?: DataTableColumnGroup;
  /** The column's role in a phone's row; none follows the table's rule. */
  phone?: DataTablePhoneRole;
  /** A phone fact's or cell's label when not `header`, such as a shorter word. */
  phoneLabel?: string;
};

/** A column's place under a wide table's group header. */
export type DataTableColumnGroup = {
  /** The group header's words, shared by adjacent columns. */
  label: string;
  /** The column's short heading under the group header. */
  header: ReactNode;
};

/**
 * A column's role in a phone's `ListRow`, at most one column each except
 * `fact`: `title`, the row's name; `subtitle`, the quiet line under it
 * (`detail`); `figure`, the one value at the row's end, toned as the
 * column; `fact`, one of up to three labelled facts in fixed columns (a
 * blank one left out); `hidden`, not on a phone. In a `grid` table `fact`
 * is refused and every column without a role is a cell. Without a role in
 * a `facts` table a column is wide-only, as `hidden`.
 */
export type DataTablePhoneRole =
  'title' | 'subtitle' | 'figure' | 'fact' | 'hidden';

/**
 * How a phone lays out a row's columns: `facts` (the default), labelled
 * facts under the title; `grid`, a number grid, each row's cells in the
 * list's columns under a pinned header of their labels (two to eight; a
 * blank cell, or a missing total, an empty cell).
 */
export type DataTablePhoneLayout = 'facts' | 'grid';

/**
 * A row as a phone lists it: a `ListRow`'s words and slots. With no phone
 * role and a `facts` layout it is the whole row, as `title` and the rest
 * (its `facts` here, such as facts the consumer works out). Once roles or
 * a `grid` layout are used, the columns build the row and this adds only
 * what no role fills (`leading`, `tag`, `action`, `onPress`, `titleLang`,
 * a slot whose role has no value); a slot given both ways, or `facts`, is
 * a `RangeError` naming the column. `onPress` presses a row when the table
 * has no `onOpen`.
 */
export type DataTableListRow = Partial<
  Pick<
    ListRowProps,
    | 'title'
    | 'titleLang'
    | 'detail'
    | 'value'
    | 'valueDetail'
    | 'valueTone'
    | 'valueBadge'
    | 'leading'
    | 'tag'
    | 'action'
    | 'onPress'
    | 'facts'
  >
>;

/** A list read a page at a time, as the consumer's paging state holds it. */
export type DataTablePages<Row> = {
  /** `loading` and `error` are the first page's; `ready` once it is read. */
  status: 'loading' | 'ready' | 'error';
  /** The page a wide screen shows. */
  rows: readonly Row[];
  /** Every row read so far, which a phone lists one page under another. */
  listed: readonly Row[];
  /** The page shown, from 1, and how many there are. */
  page: number;
  pageCount: number;
  /** The first and last row shown, from 1, and how many rows there are. */
  first: number;
  last: number;
  total: number;
  /** Whether there are rows after those read, for a phone's more button. */
  hasMore: boolean;
  /** The next page's read: none, on its way, or failed. */
  more: 'idle' | 'loading' | 'failed';
  /** Shows a page (a wide screen's steps). */
  goTo: (page: number) => void;
  /** Reads the next page and lists it under the others (a phone). */
  showMore: () => void;
};

/** A paged table's words, in the consumer's language. */
export type DataTablePagedLabels = {
  /** The steps' names, as `Pagination labels`. */
  previous: string;
  next: string;
  /** A phone's button that lists the next page, such as "Show 25 more". */
  showMore: string;
  /** The same button after the next page failed, such as "Try again". */
  tryAgain: string;
  /** Said, as an alert, when the next page failed. */
  moreFailed: string;
};

/** The words of a bounded table's line once it scrolls, from its row count. */
export type DataTableScrollNote = {
  /** Under the wide table, such as "14 nests · the table scrolls · the total is all 14". */
  table: (count: number) => string;
  /** Under a phone's list. */
  list: (count: number) => string;
};

export type DataTableBaseProps<Row> = AccessibleName & {
  columns: readonly DataTableColumn<Row>[];
  /** A row's key among those shown; `index` is its place, for rows that repeat. */
  rowKey: (row: Row, index: number) => string;
  /**
   * The row as a phone lists it; with phone roles, what they leave (left
   * out, a `title` column names the row).
   */
  listRow?: (row: Row) => DataTableListRow;
  /** How a phone lays out a row's columns (`facts` by default). */
  phoneLayout?: DataTablePhoneLayout;
  /** Opens a row: the whole row presses, on both widths. */
  onOpen?: (row: Row) => void;
  /** Said when there is no row. */
  empty: string;
  /**
   * A short line under a row, such as what needs doing: across the row
   * under its cells on a wide screen, inside the row under its facts on a
   * phone, and the row's description (`aria-describedby`) on both. Its
   * words carry the meaning, never a colour alone. Nothing for a row
   * without one.
   */
  rowNote?: (row: Row) => ReactNode;
  /**
   * The key (`rowKey`) of the one row the page is on, such as the row a
   * field under the table edits: on a wide screen it is drawn as `TableRow
   * current` (the quiet accent tint across the row, `aria-current`, and
   * scrolled into view in a bounded table). A key no shown row has marks
   * none. A phone's list draws no current row.
   */
  currentRowKey?: string;
  /** Hairlines between the columns, as `Table columnRules`. */
  columnRules?: boolean;
  /**
   * Where a wide table's cell sits in a row taller than it, as `Table
   * verticalAlign`: `middle` (default), `top`, or `baseline` for rows that
   * mix words, figures and a field, some with a line under them. A phone's
   * rows never read it.
   */
  verticalAlign?: TableVerticalAlign;
  /**
   * The table sits in a card: flush with the card's padding on a wide
   * screen (`Table flush`, unless `flush` says otherwise), rows with no
   * panel of their own on a phone (`ListGroup variant="plain"`).
   */
  inCard?: boolean;
  /**
   * Decides the wide table's flush on its own when given, over `inCard`
   * (`inCard` with `flush={false}`: plain phone rows, a table that is not
   * flush). Left out, `inCard` decides. A phone's rows never read it.
   */
  flush?: boolean;
  /**
   * Row selection: a check column before the first on a wide screen (each
   * row's box, a chosen row drawn `TableRow selected`, and the header's
   * box, mixed while only some rows are chosen), and on a phone a box at
   * each row's end (its `action`) under the header's box, drawn with its
   * name. Each box is a native checkbox, so Space toggles it.
   */
  selection?: DataTableSelection<Row>;
};

/**
 * Every row at once, bounded to `maxRows` rows that scroll inside the
 * table with its header and total pinned, so a total is always every row.
 */
export type DataTableTotalProps<Row> = DataTableBaseProps<Row> & {
  rows: readonly Row[];
  /**
   * The total row, drawn from the columns' `total` on both widths (on a
   * phone by the same roles, with this row's own slots as `listRow`'s, or
   * all of it without roles), pinned under the rows; none draws no total.
   */
  total?: DataTableListRow;
  /** How many rows show before the rest scroll (12 by default). */
  maxRows?: number;
  /** A quiet line under the table once its rows are more than `maxRows`. */
  scrollNote?: DataTableScrollNote;
  pages?: never;
};

/**
 * A page at a time: steps on a wide screen, each next page listed under
 * the others on a phone.
 */
export type DataTablePagedProps<Row> = DataTableBaseProps<Row> & {
  pages: DataTablePages<Row>;
  /** What the page shows, such as "1–25 of 130 changes". */
  rangeLabel: (first: number, last: number, total: number) => string;
  /** A quiet line under a phone's list, such as "All 8 shown · 25 at a time". */
  listedLabel?: (shown: number, total: number) => string;
  labels: DataTablePagedLabels;
  /** Shown while the first page reads, such as a spinner and its words. */
  loading: ReactNode;
  /** Shown when the first page failed, such as the words and a retry. */
  error: ReactNode;
  /** A page holds only its rows, so the selection names every key the list holds. */
  selection?: DataTableSelection<Row> & { keys: readonly string[] };
  rows?: never;
  total?: never;
};

export type DataTableProps<Row> =
  DataTableTotalProps<Row> | DataTablePagedProps<Row>;
