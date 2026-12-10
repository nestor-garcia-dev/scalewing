import { type ReactNode } from 'react';

import { type AccessibleName } from '../accessible-name.js';
import { cx } from '../class-names.js';
import { type Breakpoint, breakpoints } from '../css/breakpoints.js';
import {
  sectionNavListClass,
  sectionNavVerticalClass,
} from '../css/css-section-nav.js';
import {
  assertSectionNavAppearance,
  type SectionNavAppearance,
} from '../css/css-section-nav-filled.js';
import {
  assertSectionNavOverflow,
  sectionNavScrollClass,
  type SectionNavOverflow,
} from '../css/css-section-nav-scroll.js';
import {
  sectionNavFullWidthClass,
  sectionNavLabelClass,
  sectionNavSegmentedClass,
} from '../css/css-section-nav-segmented.js';
import { tabStop } from '../tab-stop.js';
import { plainPress } from './link-press.js';
import { CurrentInTrack } from './CurrentInTrack.js';
import { hasSlot } from './slot.js';
import { SectionNavRow } from './section-nav/SectionNavRow.js';
import {
  assertNavItems,
  navItemAriaCurrent,
  type NavItemCurrent,
} from './nav-items.js';

export type { SectionNavAppearance, SectionNavOverflow };
export { sectionNavOverflows } from '../css/css-section-nav-scroll.js';
export { sectionNavAppearances } from '../css/css-section-nav-filled.js';

export type SectionNavItem = {
  id: string;
  label: string;
  href: string;
  /**
   * `page` when the item is this page, `location` (or `true`) when the page
   * is inside the item's section, such as a detail page under its list.
   */
  current?: NavItemCurrent;
  /** A decorative glyph before the label. */
  icon?: ReactNode;
  /**
   * How many things wait in the section, such as tasks to do: a filled pill
   * after the label, read as part of the link's name ("Tasks 3"). A whole
   * number; 0 (or none) shows no pill. There is no cap: a long number
   * widens the link.
   */
  count?: number;
  /**
   * What the count means, in the consumer's words ("3 tasks to do"): read
   * in the link's name in place of the bare number ("Tasks 3 tasks to
   * do"; "Tasks 3 waiting" with "3 waiting"), the pill then hidden from
   * assistive technology. Needs `count`.
   */
  countLabel?: string;
  /**
   * A short status after the label (and after the count pill, if any),
   * such as `<Badge tone="warning">Needs setup</Badge>`: inside the link,
   * so it is read as part of its name ("Sales Needs setup"). In a row it
   * follows the label; in a side list it sits at the item's end. Not with
   * `appearance="segmented"`. Words or a Badge, never a control: it is
   * inside the link.
   */
  tag?: ReactNode;
};

export type SectionNavProps = AccessibleName & {
  items: readonly SectionNavItem[];
  /**
   * Called for a plain press on an item (the main button, no modifier key),
   * after the browser's own navigation is prevented, so a client router
   * moves instead. A press with a modifier key, or a middle press, keeps the
   * browser's behavior (a new tab or window). Without it the links navigate.
   */
  onNavigate?: (item: SectionNavItem) => void;
  /**
   * From this breakpoint up the items stack as a side list (the current one
   * marked by a bar at its start) instead of a row (marked by an underline).
   */
  verticalFrom?: Breakpoint;
  /**
   * How the current item is marked: `underline` (default) under a hairline
   * row, or a bar at its start in a side list; `filled`, a quiet row of
   * page buttons whose current one takes a soft fill, for an area's
   * sub-navigation beside its name; `segmented`, a page's views as a
   * segmented control (a grey track, the current one raised) that keeps
   * the address, on one row that scrolls sideways inside itself when it
   * does not fit. Not with `verticalFrom` or an item's `tag`.
   */
  appearance?: SectionNavAppearance;
  /**
   * What a `filled` row does when its links do not fit: `wrap` (the
   * default) onto more lines, or `scroll` sideways inside one line, the
   * current link brought into view and an edge with more past it faded.
   * `scroll` is for `filled` rows only.
   */
  overflow?: SectionNavOverflow;
  /**
   * Below this breakpoint a `segmented` row fills its column and its links
   * share the width equally, as `SegmentedControl fullWidthBelow`, instead
   * of scrolling sideways; a label longer than its share ends in "…" (the
   * link's name keeps the whole label). Keep the labels short enough to
   * fit a phone. Only with `appearance="segmented"`.
   */
  fullWidthBelow?: Breakpoint;
};

function assertBreakpoint(verticalFrom: Breakpoint | undefined) {
  if (verticalFrom !== undefined && !breakpoints.includes(verticalFrom))
    throw new RangeError(
      `SectionNav verticalFrom must be one of ${breakpoints.join(', ')}`,
    );
}

function SectionNavList({ children }: { children: ReactNode }) {
  return <ul className={sectionNavListClass}>{children}</ul>;
}

/**
 * A page's secondary navigation between the sections of one area, such as
 * an admin portal's pages: a labelled `nav` of links, quieter than the
 * workspace's own navigation, in a row that wraps or, from `verticalFrom`,
 * a side list. The current item carries `aria-current`.
 */
export function SectionNav({
  appearance = 'underline',
  items,
  onNavigate,
  overflow = 'wrap',
  verticalFrom,
  fullWidthBelow,
  ...label
}: SectionNavProps) {
  const segmented = appearance === 'segmented';
  const scroll = overflow === 'scroll';
  assertNavItems('SectionNav', items);
  assertBreakpoint(verticalFrom);
  assertSectionNavAppearance(appearance);
  assertSectionNavOverflow(overflow);
  if (scroll && (appearance !== 'filled' || verticalFrom))
    throw new RangeError(
      'SectionNav overflow="scroll" is for a filled row with no verticalFrom',
    );
  if (segmented && verticalFrom)
    throw new RangeError(
      'SectionNav segmented is one row; it takes no verticalFrom',
    );
  if (fullWidthBelow !== undefined && !breakpoints.includes(fullWidthBelow))
    throw new RangeError(
      `Unknown SectionNav fullWidthBelow: ${String(fullWidthBelow)}`,
    );
  if (fullWidthBelow !== undefined && !segmented)
    throw new RangeError('SectionNav fullWidthBelow is for a segmented row');
  if (segmented && items.some((item) => hasSlot(item.tag)))
    throw new RangeError(
      'SectionNav segmented is a row of views; its items take no tag',
    );
  const List = scroll ? SectionNavRow : SectionNavList;
  return (
    <nav
      className={cx(
        'sw-section-nav',
        verticalFrom && sectionNavVerticalClass(verticalFrom),
        appearance === 'filled' && 'sw-section-nav-filled',
        segmented && sectionNavSegmentedClass,
        fullWidthBelow && sectionNavFullWidthClass(fullWidthBelow),
        scroll && sectionNavScrollClass,
      )}
      {...label}
    >
      {segmented || scroll ? (
        // The current link scrolled into its row's view on a phone.
        <CurrentInTrack
          current={items.find((item) => item.current)?.id}
          rowSelector={`:scope > .${sectionNavListClass}`}
        />
      ) : null}
      <List>
        {items.map((item) => (
          <li key={item.id}>
            <a
              aria-current={navItemAriaCurrent(item.current)}
              className="sw-section-nav-link"
              href={item.href}
              tabIndex={tabStop}
              // Only a given onNavigate attaches a handler, so the links
              // render from a server component without one.
              onClick={
                onNavigate
                  ? (event) => {
                      if (!plainPress(event)) return;
                      event.preventDefault();
                      onNavigate(item);
                    }
                  : undefined
              }
            >
              {item.icon ? (
                <span aria-hidden="true" className="sw-section-nav-icon">
                  {item.icon}
                </span>
              ) : null}
              <span className={sectionNavLabelClass}>{item.label}</span>
              {item.count ? (
                <>
                  {item.countLabel ? (
                    <span className="sw-sr-only">{` ${item.countLabel}`}</span>
                  ) : (
                    ' '
                  )}
                  <span
                    aria-hidden={item.countLabel ? true : undefined}
                    className="sw-section-nav-count"
                  >
                    {item.count}
                  </span>
                </>
              ) : null}
              {hasSlot(item.tag) ? (
                <>
                  {' '}
                  <span className="sw-section-nav-tag">{item.tag}</span>
                </>
              ) : null}
            </a>
          </li>
        ))}
      </List>
    </nav>
  );
}
