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

/** A pill's padding on each side: more for a tile, which has two lines. */
export function gridPillPadding(theme: Theme, tile: boolean): number {
  return tile ? theme.space[3] : theme.space[2];
}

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
    paddingHorizontal: gridPillPadding(theme, state.tile),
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
 * A heavy label character's average width, as a share of its size: on the
 * generous side (SF Pro and Roboto bold run 0.55 to 0.60, "Wednesday"
 * about 0.60), so a word that is judged to fit does fit.
 */
export const GRID_CHAR_WIDTH_EM = 0.65;

/** The longest single word among the labels, in characters. */
export function longestLabelWord(labels: readonly string[]): number {
  return labels.reduce(
    (longest, label) =>
      label
        .split(/\s+/u)
        .reduce((most, word) => Math.max(most, [...word].length), longest),
    0,
  );
}

/**
 * Columns at an accessibility text size, given the grid's width: the most
 * up to `gridColumnsAt` in which the longest word fits inside a pill, so
 * labels and details wrap between words and never inside one
 * ("Wednesday", "Mujeres").
 * Short answers ("1" to "5") keep their columns. Below an accessibility
 * size, or before the grid is measured, it is `gridColumnsAt`.
 */
export function gridColumnsToFit(input: {
  columns: number;
  fontScale: number;
  /** The grid's own width, 0 until it is measured. */
  width: number;
  /**
   * The widest word among the pills' lines, as characters times its type
   * size before the reader's scale (a label word at the label size, a
   * detail word at the caption size).
   */
  longestWordPoints: number;
  gap: number;
  /** A pill's padding and border on each side. */
  inset: number;
}): number {
  const most = gridColumnsAt(input.columns, input.fontScale);
  if (!isAccessibilityTextScale(input.fontScale) || input.width <= 0)
    return most;
  const word = input.longestWordPoints * input.fontScale * GRID_CHAR_WIDTH_EM;
  for (let count = most; count > 1; count -= 1) {
    const pill = (input.width - input.gap * (count - 1)) / count;
    if (word <= pill - 2 * input.inset) return count;
  }
  return 1;
}

/**
 * A pill label's line cap: two lines keep a grid's rows even, but at an
 * accessibility text size nothing is cut, since the reader asked for the
 * words to be bigger, not shorter.
 */
export function gridPillLabelLines(fontScale: number): number | undefined {
  return isAccessibilityTextScale(fontScale) ? undefined : 2;
}
