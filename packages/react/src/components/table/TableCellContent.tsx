import { type ReactNode } from 'react';

import { tabStop } from '../../tab-stop.js';
import { cx } from '../../class-names.js';
import { type TableSort } from './TableCell.js';

const tableSorts: readonly TableSort[] = ['ascending', 'descending', 'none'];

/** A cell's press is a function, and never on a sortable header. */
export function assertPress(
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
export function assertHiddenLabel(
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
export function assertSort(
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

/** A cell's own content: a sort button, a press action, hidden words, or as given. */
export function CellContent({
  children,
  labelVisuallyHidden,
  onPress,
  onSort,
  sort,
}: {
  children: ReactNode;
  labelVisuallyHidden: boolean;
  onPress: (() => void) | undefined;
  onSort: (() => void) | undefined;
  sort: TableSort | undefined;
}) {
  return (
    <>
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
    </>
  );
}
