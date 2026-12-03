import type { Locator } from '@playwright/test';

/** A computed style of the pill painted behind a raised item's words. */
export function pillStyle(
  item: Locator,
  property: 'backgroundColor' | 'boxShadow',
): Promise<string> {
  return item.evaluate(
    (node, name) => getComputedStyle(node, '::before')[name],
    property,
  );
}

/** The grey above and below the pill, and the item's whole height. */
export function pillGeometry(
  item: Locator,
): Promise<{ bottom: number; height: number; target: number; top: number }> {
  return item.evaluate((node) => {
    const pill = getComputedStyle(node, '::before');
    return {
      bottom: parseFloat(pill.bottom),
      height: parseFloat(pill.height),
      target: node.getBoundingClientRect().height,
      top: parseFloat(pill.top),
    };
  });
}
