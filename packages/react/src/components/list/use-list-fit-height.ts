'use client';

import { type RefObject } from 'react';

import { listFitHeight, type ListRowBox } from '../../list-fit.js';
import { useObservedMeasure } from '../use-observed-measure.js';

function px(value: string): number {
  return Number.parseFloat(value) || 0;
}

function inFlow(style: CSSStyleDeclaration): boolean {
  return (
    style.display !== 'none' &&
    style.position !== 'absolute' &&
    style.position !== 'fixed'
  );
}

/*
 * How much of the page's in-flow content lies below `node`: in each box
 * that holds it, up to the document, what follows it (a later sibling's
 * bottom and margin, the node's own margin) and the box's bottom padding
 * and border. A box stretched past its content (a `min-height` page) adds
 * nothing for the empty stretch, which would shrink as the page fits.
 */
function contentBelow(node: HTMLElement): number {
  let below = 0;
  let child: Element = node;
  for (
    let box = node.parentElement;
    box !== null;
    child = box, box = box.parentElement
  ) {
    const childBottom = child.getBoundingClientRect().bottom;
    let end = childBottom;
    for (const each of Array.from(box.children)) {
      const style = getComputedStyle(each);
      if (inFlow(style))
        end = Math.max(
          end,
          each.getBoundingClientRect().bottom + px(style.marginBottom),
        );
    }
    const own = getComputedStyle(box);
    below +=
      end - childBottom + px(own.paddingBottom) + px(own.borderBottomWidth);
  }
  return below;
}

/** The region's list items, measured from the top of its content. */
function rowBoxes(region: HTMLElement): ListRowBox[] {
  const origin = region.getBoundingClientRect().top - region.scrollTop;
  return Array.from(region.querySelectorAll(':scope > ul > li')).map((item) => {
    const box = item.getBoundingClientRect();
    return { top: box.top - origin, bottom: box.bottom - origin };
  });
}

/** The room the window leaves the region: its height less the page around it. */
function roomInWindow(region: HTMLElement): number {
  const top = region.getBoundingClientRect().top + window.scrollY;
  return document.documentElement.clientHeight - top - contentBelow(region);
}

/** The region, every box holding it, and its list: what moves the room. */
function regionAndAround(region: HTMLElement): readonly Element[] {
  const watched: Element[] = [];
  for (let box: Element | null = region; box; box = box.parentElement)
    watched.push(box);
  const list = region.querySelector(':scope > ul');
  if (list) watched.push(list);
  return watched;
}

const measureFit = {
  read: (region: HTMLElement) =>
    listFitHeight(rowBoxes(region), roomInWindow(region)),
  watch: regionAndAround,
  windowResize: true,
};

/**
 * The height of a `maxHeight={{ rows: 'fit' }}` region (`on`): the whole
 * rows that fit the room the window leaves it, measured before paint and
 * again whenever the window, the region, its list or a box holding it
 * changes size. Null while off, before it is measured, and when every row
 * fits, so the list then shows all its rows.
 */
export function useListFitHeight(
  ref: RefObject<HTMLElement | null>,
  on: boolean,
): number | null {
  return useObservedMeasure(ref, on, measureFit);
}
