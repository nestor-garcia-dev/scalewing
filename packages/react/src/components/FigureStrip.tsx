import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';

import { cx } from '../class-names.js';
import {
  assertFigureStripColumns,
  type FigureStripColumn,
  type FigureStripSecondary,
} from '../figure-strip-input.js';
import { FigureStripCell } from './figure-strip/FigureStripCell.js';
import { hasSlot } from './slot.js';

export type { FigureStripColumn, FigureStripSecondary };

export type FigureStripProps = Omit<HTMLAttributes<HTMLElement>, 'children'> & {
  /** The figures, one to four columns side by side. */
  columns: readonly FigureStripColumn[];
  /** Muted words under a hairline, such as what the figures are compared with. */
  footer?: ReactNode;
};

/**
 * A period's figures as one card: up to four columns divided by hairlines,
 * each a label (with its span), a large figure, its change and a secondary
 * row of aligned figures, every column's rows the same height. One column
 * fills the width, the figure at the start and the secondary at the end.
 * Below `md` each column is a row: the label over the secondary at the
 * start, the figure over its change at the end. A footer line closes it.
 */
export const FigureStrip = forwardRef<HTMLElement, FigureStripProps>(
  function FigureStrip({ className, columns, footer, ...rest }, ref) {
    assertFigureStripColumns(columns);
    return (
      <section
        ref={ref}
        className={cx(
          'sw-figure-strip',
          columns.length === 1 && 'sw-figure-strip-single',
          className,
        )}
        {...rest}
      >
        <div
          className={cx(
            'sw-figure-strip-columns',
            `sw-figure-strip-columns-${columns.length}`,
          )}
        >
          {columns.map((column, index) => (
            <FigureStripCell column={column} key={index} />
          ))}
        </div>
        {hasSlot(footer) ? (
          <div className="sw-figure-strip-footer">{footer}</div>
        ) : null}
      </section>
    );
  },
);
