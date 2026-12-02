'use client';

import { forwardRef, type ReactNode, useRef } from 'react';

import { cx } from '../class-names.js';
import { listGroupLargeClass } from '../css/css-list-size.js';
import {
  type ListGroupTileColumns,
  listTileColumnsClass,
} from '../css/css-list-tiles.js';
import {
  assertListGroup,
  listMaxHeightStyle,
  type ListGroupMaxHeight,
  type ListGroupSize,
  type ListGroupVariant,
} from '../list-options.js';
import {
  assertListColumns,
  ListColumnsContext,
  type ListGroupColumn,
} from '../list-line.js';
import { ListColumnsHead } from './list/ListColumnsHead.js';
import { useListFitHeight } from './list/use-list-fit-height.js';
import { ListRowContainer } from './list/list-row-container.js';
import { ScrollRegion } from './ScrollRegion.js';

export type ListGroupProps = {
  /** `ListRow` elements; the group draws a hairline between each pair. */
  children: ReactNode;
  /** Names the list, such as its card's heading. Required with `maxHeight`. */
  'aria-label'?: string;
  'aria-labelledby'?: string;
  /**
   * `panel` (the default) is one bordered panel; `plain` draws no panel
   * and no hairline above the first row, for rows inside a Card;
   * `tiles` sets each row on a panel of its own, in `tileColumns` equal
   * columns from `md` up and one a row below it, still one list.
   */
  variant?: ListGroupVariant;
  /** How many tiles share a row from `md` up (`tiles` only): 2, 3 (default) or 4. */
  tileColumns?: ListGroupTileColumns;
  /**
   * `md` (the default) rows are as tall as their words; `lg` rows stand
   * at least 56 px on every pointer with their words centred, a larger
   * press target such as a name pressed at a shared counter.
   */
  size?: ListGroupSize;
  /**
   * Bounds the list to a row count of its own region, `{ rows }` rows of a
   * title and one detail line, where the rest scroll; the region is a named
   * keyboard stop and shades an edge with more rows past it. With `tiles`
   * it counts rows of tiles, the grid scrolling inside the region, and
   * the tiles fade out at an edge with more past it. `{ rows: 'fit' }` is
   * as many whole rows as the window has room for, so the page fits it:
   * every row, without a scroll, when they all fit, and at least one.
   */
  maxHeight?: ListGroupMaxHeight;
  /**
   * Pinned under the rows, outside the scroll, under a hairline: a total
   * the rows add up to, such as a `ListRow` with the count and the sum.
   */
  footer?: ReactNode;
  /**
   * Number rows under a pinned header, for a table read on a phone: the
   * columns' labels (2 to 8, figures at the end unless `align: 'start'`)
   * in a header pinned to the top of the page, or of the group's region
   * with `maxHeight`; each row's `cells` sit in the same columns under its
   * title, each read after its column's label, and so do a footer
   * row's. Not with `tiles`.
   */
  columns?: readonly ListGroupColumn[];
  className?: string;
  id?: string;
};

/**
 * Rows in one list (`ul`, its list role kept) with hairlines between them:
 * a panel of its own, or plain rows inside a surface; or the same list's
 * rows as tiles, each a panel, bounded to a count of rows (of tiles)
 * that scroll in a named region. The ref reaches the outer box.
 */
export const ListGroup = forwardRef<HTMLDivElement, ListGroupProps>(
  function ListGroup(
    {
      children,
      'aria-label': label,
      'aria-labelledby': labelledBy,
      variant = 'panel',
      tileColumns,
      size = 'md',
      maxHeight,
      footer,
      columns,
      className,
      id,
    },
    ref,
  ) {
    if (columns !== undefined) {
      assertListColumns(columns);
      if (variant === 'tiles')
        throw new RangeError('ListGroup columns are not for tiles');
    }
    assertListGroup({
      label,
      labelledBy,
      variant,
      size,
      maxHeight,
      tileColumns,
      hasFooter: footer !== undefined,
    });
    const region = useRef<HTMLDivElement>(null);
    const fitHeight = useListFitHeight(region, maxHeight?.rows === 'fit');
    const list = (
      <>
        {columns === undefined ? null : <ListColumnsHead columns={columns} />}
        <ul
          aria-label={label}
          aria-labelledby={labelledBy}
          className="sw-list"
          // A list styled without bullets loses its role in Safari.
          role="list"
        >
          <ListRowContainer.Provider value="li">
            {children}
          </ListRowContainer.Provider>
        </ul>
      </>
    );
    // The footer's total row shares the rows' columns, so its cells line up.
    return (
      <ListColumnsContext.Provider value={columns ?? null}>
        <div
          className={cx(
            'sw-list-group',
            `sw-list-group-${variant}`,
            variant === 'tiles' && listTileColumnsClass(tileColumns ?? 3),
            size === 'lg' && listGroupLargeClass,
            className,
          )}
          id={id}
          ref={ref}
        >
          {maxHeight === undefined ? (
            list
          ) : (
            <ScrollRegion
              aria-label={label}
              aria-labelledby={labelledBy}
              boxRef={region}
              className="sw-list-group-scroll"
              style={listMaxHeightStyle(maxHeight, fitHeight)}
            >
              {list}
            </ScrollRegion>
          )}
          {footer === undefined ? null : (
            <div className="sw-list-group-footer">
              {/* A footer row is no list item, even in a list inside a row. */}
              <ListRowContainer.Provider value="div">
                {footer}
              </ListRowContainer.Provider>
            </div>
          )}
        </div>
      </ListColumnsContext.Provider>
    );
  },
);
