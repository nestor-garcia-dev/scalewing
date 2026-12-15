import {
  Children,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
} from 'react';

import { tagsPerSheet } from '../../css/label-geometry.js';

/**
 * A sheet's labels, one a position (or a `PaperSheet`'s pages): its children with fragments opened
 * (at any depth), so `<>{tags}</>` is each of its tags and not one cell.
 * Empty children (`null`, `false`) are left out, as `Children.toArray`
 * leaves them.
 */
export function sheetLabels(children: ReactNode): ReactNode[] {
  return Children.toArray(children).flatMap((child) =>
    isValidElement(child) && child.type === Fragment
      ? sheetLabels(
          (child as ReactElement<{ children?: ReactNode }>).props.children,
        )
      : [child],
  );
}

/**
 * Labels in pages of a Letter sheet: the first page starts at `start`
 * (1 to 24; the positions before it are left blank), the next ones at the
 * first position. Each page is its 24 positions, a label or none.
 */
export function tagPages<Item>(
  items: readonly Item[],
  start: number,
): (Item | null)[][] {
  const pages: (Item | null)[][] = [];
  let page: (Item | null)[] = Array.from({ length: start - 1 }, () => null);
  for (const item of items) {
    page.push(item);
    if (page.length === tagsPerSheet) {
      pages.push(page);
      page = [];
    }
  }
  if (page.length > 0 || pages.length === 0) pages.push(page);
  return pages.map((positions) => [
    ...positions,
    ...Array.from({ length: tagsPerSheet - positions.length }, () => null),
  ]);
}
