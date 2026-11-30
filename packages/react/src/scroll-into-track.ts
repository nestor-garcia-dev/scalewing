/** An inline span on the screen: its left and right edges in pixels. */
export type InlineSpan = { left: number; right: number };

/**
 * How far a box that scrolls sideways must scroll so an item inside it is
 * wholly in its view, along that one axis only, so the page itself never
 * moves. 0 when the item is already in view; the item's nearer edge is
 * brought in when it is out, as `scrollIntoView`'s `inline: 'nearest'`
 * would for an item that fits. An item wider than the view has its start
 * brought in, where `nearest` might leave it. Edges come from
 * `getBoundingClientRect`; in left-to-right, a positive shift adds to
 * `scrollLeft`, showing what is further right.
 */
export function inlineShiftIntoView(
  item: InlineSpan,
  view: InlineSpan,
): number {
  const before = item.left - view.left;
  const after = item.right - view.right;
  if (before >= 0 && after <= 0) return 0;
  if (item.right - item.left > view.right - view.left || before < 0)
    return before;
  return after;
}
