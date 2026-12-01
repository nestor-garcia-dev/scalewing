import { type ReactNode } from 'react';

import { type AccessibleName } from '../../accessible-name.js';
import { type TableCellTone } from '../../css/css-table-ledger.js';
import { type ListRowProps } from '../ListRow.js';
import { type TableColumnWidth, type TableSort } from '../table/TableCell.js';

/**
 * One column: its heading, each row's cell and the total under it. A
 * column marked `phone` shows on a phone too, so its `cell` returns text
 * and its `total` is text (the consumer formats numbers; `null` or
 * `undefined` reads as blank, and anything else throws a `RangeError` when
 * drawn): `fact`, a labelled fact under the row's title (its `header` the
 * label, up to three such columns; a blank cell leaves that row's fact
 * out), or `cell`, a figure in the list's columns under a pinned header of
 * their `header`s (two to eight such columns; a blank cell or a missing
 * total is an empty cell). A table marks facts or cells, not both. An
 * unmarked column shows on a wide screen only.
 */
export type DataTableColumn<Row> = {
  id: string;
  /** The column's heading; on a phone, the label of its fact or cell. */
  header: string;
  /**
   * The cell for a row; the first column's names the row. Text in a
   * column marked `phone`.
   */
  cell: (row: Row) => ReactNode;
  numeric?: boolean;
  /** A cell's colour for a row, as `TableCell tone`; a phone's fact or cell takes it too. */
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
  /** Shows the column on a phone too, as each row's fact or cell. */
  phone?: DataTablePhoneShape;
};

export type DataTablePhoneShape = 'fact' | 'cell';

/**
 * A row as a phone lists it: a `ListRow`'s words and slots. `facts` are
 * given here only when no column is marked `phone`, such as facts a
 * consumer works out on its own; `onPress` presses a row when the table
 * has no `onOpen`.
 */
export type DataTableListRow = Pick<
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
  /** The row as a phone lists it. */
  listRow: (row: Row) => DataTableListRow;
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
  /** Hairlines between the columns, as `Table columnRules`. */
  columnRules?: boolean;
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
};

/**
 * Every row at once, bounded to `maxRows` rows that scroll inside the
 * table with its header and total pinned, so a total is always every row.
 */
export type DataTableTotalProps<Row> = DataTableBaseProps<Row> & {
  rows: readonly Row[];
  /** The total row as a phone shows it, pinned under the list; none draws no total. */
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
  rows?: never;
  total?: never;
};

export type DataTableProps<Row> =
  DataTableTotalProps<Row> | DataTablePagedProps<Row>;
