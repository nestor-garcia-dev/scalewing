import { cx } from '../../class-names.js';
import { type ListGroupColumn } from '../../list-line.js';

/**
 * A ListGroup's pinned header of column labels, drawn over the rows'
 * cells in the same columns. Each cell reads its own label, so the header
 * is hidden from assistive technology.
 */
export function ListColumnsHead({
  columns,
}: {
  columns: readonly ListGroupColumn[];
}) {
  return (
    <div
      aria-hidden="true"
      className={cx(
        'sw-list-columns-head',
        `sw-list-columns-${columns.length}`,
      )}
    >
      {columns.map((column, index) => (
        <span
          className={cx(
            'sw-list-column',
            column.align === 'start' && 'sw-list-cell-start',
          )}
          key={`${column.label}-${index}`}
        >
          {column.label}
        </span>
      ))}
    </div>
  );
}
