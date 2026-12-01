import { forwardRef, type HTMLAttributes, type ReactNode } from 'react';

import { cx } from '../class-names.js';
import { hasSlot } from './slot.js';

export type ToolbarProps = Omit<HTMLAttributes<HTMLDivElement>, 'children'> & {
  /** The controls at the row's start, such as the scope's chips. */
  children?: ReactNode;
  /** The controls at the row's end, such as a period picker. */
  end?: ReactNode;
};

/**
 * One row of a page's controls above what they change: the start (scope)
 * and the end (period) on one line, centred so controls of one height
 * share a baseline, each wrapping on its own; below `md` the start and the
 * end take a row each. Give every control in it one size. It is a layout,
 * not an ARIA toolbar: each control keeps its own Tab stop and keys.
 */
export const Toolbar = forwardRef<HTMLDivElement, ToolbarProps>(
  function Toolbar({ children, className, end, ...rest }, ref) {
    return (
      <div ref={ref} className={cx('sw-toolbar', className)} {...rest}>
        {hasSlot(children) ? (
          <div className="sw-toolbar-start">{children}</div>
        ) : null}
        {hasSlot(end) ? <div className="sw-toolbar-end">{end}</div> : null}
      </div>
    );
  },
);
