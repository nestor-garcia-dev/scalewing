import { type ReactNode } from 'react';

import { isBlankText } from '../blank-text.js';
import { cx } from '../class-names.js';
import { hasSlot } from './slot.js';
import { FrameBody } from './workstation/FrameBody.js';

export const workstationMainAligns = ['fill', 'center', 'top'] as const;

/**
 * How the main column holds its content: `fill` (the default), one child
 * filling the column; `center`, the content at the gate width (35rem),
 * centred on both axes; `top`, the same centred column anchored at the
 * column's top.
 */
export type WorkstationMainAlign = (typeof workstationMainAligns)[number];

export type WorkstationFrameProps = {
  /** The bar across the top, such as an `AppHeader appearance="bar"` (not sticky). */
  header: ReactNode;
  /**
   * The main column's content. One child fills the column, so a centred
   * Stack or a Card holding a `Table maxHeight="fill"` takes all of it.
   */
  children: ReactNode;
  /**
   * `center` draws the main content as a gate: a screen that asks one
   * thing before work goes on (who is at the counter, say), at most 35rem
   * wide and centred in the column on both axes, scrolling from its top
   * where the window is too short for it. Compose the gate itself from a
   * centred `Stack`: a title, one hint line, the choices (a `PersonPicker`
   * or `ListGroup` tiles) and a control under them. `fill` (the default)
   * is unchanged. `top` is the same 35rem column centred across the main
   * column and anchored at its top, level with the side's first line (its
   * heading), for a step worked beside the side, such as taking a
   * payment: the eye stays on one line across both columns. An unknown
   * value throws a `RangeError`.
   */
  mainAlign?: WorkstationMainAlign;
  /** Pinned under the main content, such as a row of keys. */
  mainFoot?: ReactNode;
  /** The side column's content, which scrolls on its own. */
  side?: ReactNode;
  /** Pinned under the side's content, such as a total and its action. */
  sideFoot?: ReactNode;
  /** The side column's name, such as "Total". Needed with `side` or `sideFoot`. */
  sideLabel?: string;
};

/**
 * A screen worked at all day, such as a counter or a dispatch desk: a
 * header, a main column (`main`) and a side column (a named `aside`, white,
 * flush to the window's edge), exactly the window's height, so the page
 * itself never scrolls: only the main content and the side's content do,
 * each over its pinned foot. Below the `md` breakpoint, or in a window too
 * short for it, it is one column that scrolls with the page. Put it alone
 * on the page. A side without a name throws a `RangeError`.
 */
export function WorkstationFrame({
  children,
  header,
  mainAlign = 'fill',
  mainFoot,
  side,
  sideFoot,
  sideLabel,
}: WorkstationFrameProps) {
  const hasSide = hasSlot(side) || hasSlot(sideFoot);
  if (hasSide && isBlankText(sideLabel))
    throw new RangeError('WorkstationFrame side needs a nonempty sideLabel');
  if (!(workstationMainAligns as readonly unknown[]).includes(mainAlign))
    throw new RangeError(
      `Unknown WorkstationFrame mainAlign: ${String(mainAlign)}`,
    );
  return (
    <div className="sw-workstation">
      <div className="sw-workstation-header">{header}</div>
      <div className="sw-workstation-columns">
        <main
          className={cx(
            'sw-workstation-main',
            mainAlign === 'center' && 'sw-workstation-main-center',
            mainAlign === 'top' && 'sw-workstation-main-top',
          )}
        >
          <FrameBody className="sw-workstation-main-body">{children}</FrameBody>
          {hasSlot(mainFoot) ? (
            <div className="sw-workstation-main-foot">{mainFoot}</div>
          ) : null}
        </main>
        {hasSide ? (
          <aside aria-label={sideLabel} className="sw-workstation-side">
            <FrameBody className="sw-workstation-side-body" label={sideLabel}>
              {side}
            </FrameBody>
            {hasSlot(sideFoot) ? (
              <div className="sw-workstation-side-foot">{sideFoot}</div>
            ) : null}
          </aside>
        ) : null}
      </div>
    </div>
  );
}
