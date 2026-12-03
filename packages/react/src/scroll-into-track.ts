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
  return shiftIntoView([item.left, item.right], [view.left, view.right]);
}

/** A block span on the screen: its top and bottom edges in pixels. */
export type BlockSpan = { top: number; bottom: number };

/** `inlineShiftIntoView` for a box that scrolls its rows: a shift of `scrollTop`. */
export function blockShiftIntoView(item: BlockSpan, view: BlockSpan): number {
  return shiftIntoView([item.top, item.bottom], [view.top, view.bottom]);
}

/** One axis' shift from the item's and the view's leading and trailing edges. */
function shiftIntoView(
  [itemStart, itemEnd]: [number, number],
  [viewStart, viewEnd]: [number, number],
): number {
  const before = itemStart - viewStart;
  const after = itemEnd - viewEnd;
  if (before >= 0 && after <= 0) return 0;
  if (itemEnd - itemStart > viewEnd - viewStart || before < 0) return before;
  return after;
}
