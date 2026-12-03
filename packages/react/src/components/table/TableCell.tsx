import {
  forwardRef,
  type TdHTMLAttributes,
  type ThHTMLAttributes,
} from 'react';

import { cx } from '../../class-names.js';
import {
  assertTableCellTone,
  type TableCellTone,
} from '../../css/css-table-ledger.js';
import { tableHiddenHeadingClass } from '../../css/css-table-hidden-heading.js';
import {
  assertTableColumnWidth,
  tableColumnWidthClass,
  type TableColumnWidth,
} from './table-layout.js';
import { tabStop } from '../../tab-stop.js';

export type { TableColumnWidth };

type TableCellAlign = 'start' | 'end';

/**
 * A sortable column's state: sorted `ascending` or `descending`, or `none`
 * (sortable, not the column the table is sorted by).
 */
export type TableSort = 'ascending' | 'descending' | 'none';

type TableHeaderSort = {
  /**
   * Makes a header cell (`as="th"`) a sort control: its children become a
   * button in the header's own text style, with a sort glyph after them (an
   * up chevron when `ascending`, a down chevron when `descending`, a muted
   * pair when `none`, shown only on hover and focus where a pointer can
   * hover), and the cell carries `aria-sort` while it is the
   * sorted column. Pass it with `onSort`, on `th` cells only.
   */
  sort?: TableSort;
  /** Called when the header's sort button is pressed; the consumer sorts. */
  onSort?: () => void;
  /**
   * Keeps a column heading (`as="th"` in `TableHeader`) for assistive
   * technology without drawing its words, such as an actions column's or,
   * on every heading, a list whose columns need no names to read. The
   * column keeps its `width`. Not with `sort`.
   */
  labelVisuallyHidden?: boolean;
};

export type TableCellProps = (
  | (Omit<TdHTMLAttributes<HTMLTableCellElement>, 'width'> & {
      as?: 'td';
      sort?: never;
      onSort?: never;
      labelVisuallyHidden?: never;
    })
  | (Omit<ThHTMLAttributes<HTMLTableCellElement>, 'width'> & {
      as: 'th';
    } & TableHeaderSort)
) & {
  align?: TableCellAlign;
  numeric?: boolean;
  truncate?: boolean;
  /**
   * The column's width, on its header cell: `xs` to `xl` are widths in rem
   * (4, 6, 8, 12 and 16), which a `fixed` table keeps whatever the rows
   * hold. `min` gives an `auto` table's column the least room its content
   * allows and keeps this cell's text on one line, so set it on every cell
   * of that column; a `fixed` table, which never measures content, treats
   * it as no width.
   */
  width?: TableColumnWidth;
  /**
   * Colours the cell's text: `success` and `danger` for signed figures
   * (money in, a shortfall), `accent` for a figure to act on, `muted` for
   * a quiet one, in the theme's colour as `Text color` uses it. A colour
   * is never the only signal: keep the sign or the words.
   */
  tone?: TableCellTone;
  /**
   * Makes the cell's children a button in the cell's own text style at
   * weight 600, underlined while hovered or focused: a row's one action,
   * such as the name of a search result that picks it. Pair it with
   * `TableRow pressable` so a press anywhere on the row does the same. A
   * body cell's (`td`, or a row header `th` in `TableBody`; not for a
   * column header in `TableHeader`), never with `sort`.
   */
  onPress?: () => void;
};

const tableSorts: readonly TableSort[] = ['ascending', 'descending', 'none'];

/** A cell's press is a function, and never on a sortable header. */
function assertPress(
  onPress: (() => void) | undefined,
  sort: TableSort | undefined,
) {
  if (onPress === undefined) return;
  if (typeof onPress !== 'function')
    throw new TypeError('TableCell onPress is a function');
  if (sort !== undefined)
    throw new TypeError('TableCell onPress is not for a sortable header');
}

/** A hidden heading is a header cell with words and no control. */
function assertHiddenLabel(
  as: 'td' | 'th',
  hidden: boolean,
  sort: TableSort | undefined,
  onPress: (() => void) | undefined,
) {
  if (!hidden) return;
  if (as !== 'th')
    throw new TypeError(
      'TableCell labelVisuallyHidden is for a header cell (as="th")',
    );
  if (sort !== undefined || onPress !== undefined)
    throw new TypeError('A visually hidden heading cannot be pressed');
}

/** `sort` and `onSort` come together, on a header cell, with a known value. */
function assertSort(
  as: 'td' | 'th',
  sort: TableSort | undefined,
  onSort: (() => void) | undefined,
) {
  if (sort === undefined && onSort === undefined) return;
  if (as !== 'th')
    throw new TypeError('TableCell sort is for a header cell (as="th")');
  if (sort === undefined || typeof onSort !== 'function')
    throw new TypeError('TableCell sort and onSort are passed together');
  if (!tableSorts.includes(sort))
    throw new RangeError(`Unknown TableCell sort: ${String(sort)}`);
}

export const TableCell = forwardRef<HTMLTableCellElement, TableCellProps>(
  function TableCell(
    {
      align = 'start',
      as = 'td',
      children,
      className,
      labelVisuallyHidden = false,
      numeric = false,
      onPress,
      onSort,
      sort,
      tone,
      truncate = false,
      width,
      ...rest
    },
    ref,
  ) {
    assertSort(as, sort, onSort);
    assertPress(onPress, sort);
    assertHiddenLabel(as, labelVisuallyHidden, sort, onPress);
    assertTableColumnWidth(width);
    assertTableCellTone(tone);
    const Component = as;
    const alignmentClass = numeric
      ? 'sw-table-numeric'
      : align === 'end'
        ? 'sw-table-end'
        : undefined;

    return (
      <Component
        ref={ref}
        aria-sort={sort === undefined || sort === 'none' ? undefined : sort}
        className={cx(
          alignmentClass,
          labelVisuallyHidden && tableHiddenHeadingClass,
          truncate && 'sw-table-clip',
          tone && `sw-table-tone-${tone}`,
          width && tableColumnWidthClass(width),
          className,
        )}
        {...rest}
      >
        {sort !== undefined && onSort ? (
          <button
            className="sw-table-sort"
            onClick={onSort}
            tabIndex={tabStop}
            type="button"
          >
            {children}
            <span
              aria-hidden="true"
              className={cx('sw-table-sort-glyph', `sw-table-sort-${sort}`)}
            />
          </button>
        ) : onPress ? (
          <button
            className="sw-table-action"
            onClick={onPress}
            tabIndex={tabStop}
            type="button"
          >
            {children}
          </button>
        ) : labelVisuallyHidden ? (
          <span className="sw-sr-only">{children}</span>
        ) : (
          children
        )}
      </Component>
    );
  },
);
