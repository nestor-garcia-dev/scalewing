import { type SemanticColorKey, type Theme } from '@scalewing/tokens';
import { type TextStyle, type ViewStyle } from 'react-native';
import { isAccessibilityTextScale } from './text-scale.js';

export type GridPillState = {
  disabled: boolean;
  pressed: boolean;
  selected: boolean;
  /** A tile has a second line under its label. */
  tile: boolean;
};

/** A tile's height: a title line and a caption line with room around them. */
export const GRID_TILE_MIN_HEIGHT = 76;

/** The edge a chosen pill draws, wide enough to read as a border. */
export const GRID_SELECTED_BORDER_WIDTH = 1.5;

/**
 * Pressed pills dim to this, so a tap registers before the page moves on.
 * Local, like the close mark's 0.6 and FloatingAction's 0.85: a pressed
 * opacity owned by tokens is a later tokens change.
 */
export const GRID_PRESSED_OPACITY = 0.7;

/**
 * An answer in a grid of equal cells. Unchosen: outlined in `border`.
 * Chosen: filled with the primary action fill, with an `accent` edge. In a
 * palette whose fill is pale on a pale page (lime), the fill alone is not a
 * visible state, so the edge and the heavier words carry it without colour.
 */
export function mapGridPillStyle(
  theme: Theme,
  state: GridPillState,
): ViewStyle {
  return {
    alignItems: state.tile ? 'flex-start' : 'center',
    backgroundColor: state.selected ? theme.colors.primary : 'transparent',
    borderColor: state.selected ? theme.colors.accent : theme.colors.border,
    borderRadius: state.tile ? theme.radius.md : theme.radius.pill,
    borderWidth: state.selected ? GRID_SELECTED_BORDER_WIDTH : 1,
    flex: 1,
    justifyContent: 'center',
    minHeight: state.tile ? GRID_TILE_MIN_HEIGHT : theme.control.md.minHeight,
    opacity: state.disabled
      ? theme.disabledOpacity
      : state.pressed
        ? GRID_PRESSED_OPACITY
        : 1,
    paddingHorizontal: state.tile ? theme.space[3] : theme.space[2],
    paddingVertical: theme.space[1],
    rowGap: 2,
  };
}

export function gridPillLabelColor(selected: boolean): SemanticColorKey {
  return selected ? 'onPrimary' : 'text';
}

export function gridPillDetailColor(selected: boolean): SemanticColorKey {
  return selected ? 'onPrimary' : 'muted';
}

/** The chosen pill's words step up a weight: the state without colour. */
export function mapGridPillLabelStyle(
  selected: boolean,
  tile: boolean,
): TextStyle {
  return {
    fontWeight: selected || tile ? '700' : '600',
    textAlign: tile ? 'left' : 'center',
  };
}

/**
 * Columns at the reader's text size: at an accessibility size (the font
 * scale from 1.35) a grid halves, rounding up, so words keep their size and
 * wrap less (5 → 3, 3 → 2, 2 → 1).
 */
export function gridColumnsAt(columns: number, fontScale: number): number {
  return isAccessibilityTextScale(fontScale) ? Math.ceil(columns / 2) : columns;
}

/**
 * A pill label's line cap: two lines keep a grid's rows even, but at an
 * accessibility text size nothing is cut, since the reader asked for the
 * words to be bigger, not shorter.
 */
export function gridPillLabelLines(fontScale: number): number | undefined {
  return isAccessibilityTextScale(fontScale) ? undefined : 2;
}

/** Items in rows of `columns`; the last row may be short. */
export function gridRows<T>(items: readonly T[], columns: number): T[][] {
  const rows: T[][] = [];
  for (let start = 0; start < items.length; start += columns) {
    rows.push(items.slice(start, start + columns));
  }
  return rows;
}
