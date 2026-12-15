import { type Theme } from '@scalewing/tokens';
import { type TextStyle, type ViewStyle } from 'react-native';

import { isAccessibilityTextScale } from './text-scale.js';

/** A pressed cell dims to this, like a grid pill. */
export const ITEM_CELL_PRESSED_OPACITY = 0.7;

/**
 * Cells per row: two, or one at an accessibility text size, where half
 * the screen leaves a name too little room.
 */
export function itemGridColumnsAt(fontScale: number): number {
  return isAccessibilityTextScale(fontScale) ? 1 : 2;
}

/** A label's line cap: two, and none at an accessibility text size. */
export function itemCellLabelLines(fontScale: number): number | undefined {
  return isAccessibilityTextScale(fontScale) ? undefined : 2;
}

export function mapItemGridStyle(theme: Theme): ViewStyle {
  return { rowGap: theme.space[2] };
}

export function mapItemGridRowStyle(theme: Theme): ViewStyle {
  return { columnGap: theme.space[2], flexDirection: 'row' };
}

/**
 * One cell that opens something: a mark and a name on the quiet `subtle`
 * fill, at least a control's height, so it reads as a thing to tap and
 * not as a choice (the grid pills are choices).
 */
export function mapItemCellStyle(theme: Theme, pressed: boolean): ViewStyle {
  return {
    alignItems: 'center',
    backgroundColor: theme.colors.subtle,
    borderRadius: theme.radius.md,
    columnGap: theme.space[2],
    flex: 1,
    flexDirection: 'row',
    minHeight: theme.control.md.minHeight,
    minWidth: 0,
    opacity: pressed ? ITEM_CELL_PRESSED_OPACITY : 1,
    paddingHorizontal: theme.space[3],
    paddingVertical: theme.space[2],
  };
}

export function mapItemCellLabelStyle(): TextStyle {
  return { flexShrink: 1, fontWeight: '600' };
}

/** Keeps a short row's cells at the width of a full row's. */
export function mapItemGridSpacerStyle(): ViewStyle {
  return { flex: 1 };
}
