import { mixHexColors } from './color-mix.js';
import { type ColorTokens } from './colors.js';
import { type ColorScheme } from './theme.js';

/**
 * How much of the muted colour the light grouped canvas mixes into the
 * background: a grey a step off white that keeps the text and muted
 * colours at 4.5:1 or more in every palette.
 */
export const groupedCanvasMutedShare = 0.07;

/** The grouped canvas's colour: the background itself in the dark. */
export function groupedCanvasColor(
  colors: Pick<ColorTokens, 'background' | 'muted'>,
  colorScheme: ColorScheme,
): string {
  return colorScheme === 'dark'
    ? colors.background
    : mixHexColors(colors.background, colors.muted, groupedCanvasMutedShare);
}
