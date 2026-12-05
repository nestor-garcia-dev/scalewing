'use client';

import { createContext, type ReactNode, useContext, useState } from 'react';
import { createPortal } from 'react-dom';

import {
  type AppShellContentMaxWidth,
  appShellContentMaxWidths,
} from '../css/css-app-shell.js';
import { cx } from '../class-names.js';
import { isOneOf } from '../is-one-of.js';
import { hasSlot } from './slot.js';

/** `container` centres the page and the foot at the container width, as AppShell's. */
export type PageFrameContentMaxWidth = AppShellContentMaxWidth;

export type PageFrameProps = {
  /** The bar across the top, such as an `AppHeader appearance="bar"` (not sticky). */
  header?: ReactNode;
  /** The page, in `main`, which scrolls with the document. */
  children: ReactNode;
  /**
   * Pinned at the window's bottom edge, such as the page's `ActionBar`.
   * A page deep in the frame's children gives its own with `PageFrameFoot`.
   */
  foot?: ReactNode;
  /** `container` centres the page and the foot at the container width. Default `none`. */
  contentMaxWidth?: PageFrameContentMaxWidth;
};

/** The frame's foot element, for `PageFrameFoot`; `undefined` outside a frame. */
const FootContext = createContext<HTMLElement | null | undefined>(undefined);

/**
 * A page's frame with a pinned foot, for a page of forms and tables that
 * is not a WorkstationFrame: a bar across the top, the page (`main`) and
 * a foot that stays at the window's bottom edge, on a short page too
 * (where an `ActionBar` at the end of the page would rest under its last
 * row, halfway up the window). The document scrolls, not the frame. Put
 * it alone on the page, not inside an AppShell, whose `main` it would
 * repeat. An unknown `contentMaxWidth` throws a `RangeError`.
 */
export function PageFrame({
  children,
  contentMaxWidth = 'none',
  foot,
  header,
}: PageFrameProps) {
  if (!isOneOf(appShellContentMaxWidths, contentMaxWidth))
    throw new RangeError(
      `Unknown PageFrame contentMaxWidth: ${String(contentMaxWidth)}`,
    );
  const container = contentMaxWidth === 'container';
  const [footNode, setFootNode] = useState<HTMLElement | null>(null);
  return (
    <div className="sw-page-frame">
      {hasSlot(header) ? (
        <div className="sw-page-frame-header">{header}</div>
      ) : null}
      <main className="sw-page-frame-main">
        <FootContext.Provider value={footNode}>
          {container ? (
            <div className="sw-container">{children}</div>
          ) : (
            children
          )}
        </FootContext.Provider>
      </main>
      <div className="sw-page-frame-foot">
        {/* Both feet are drawn here, the `foot` prop and then a page's
            `PageFrameFoot`; while it is empty the foot takes no room. */}
        <div
          className={cx(
            'sw-page-frame-foot-inner',
            container && 'sw-container',
          )}
          ref={setFootNode}
        >
          {hasSlot(foot) ? foot : null}
        </div>
      </div>
    </div>
  );
}

/**
 * Draws its children in the nearest `PageFrame`'s pinned foot, from
 * anywhere in the frame's page: the page that knows its actions renders
 * `<PageFrameFoot><ActionBar>…</ActionBar></PageFrameFoot>` where it
 * would have put the bar. In the document the foot follows `main`, so the
 * actions are still the page's last stop. Nothing is drawn on the server
 * or before the frame has mounted. Outside a PageFrame it throws a
 * `RangeError`.
 */
export function PageFrameFoot({ children }: { children: ReactNode }) {
  const footNode = useContext(FootContext);
  if (footNode === undefined)
    throw new RangeError('PageFrameFoot needs a PageFrame around it');
  return footNode === null ? null : createPortal(children, footNode);
}
