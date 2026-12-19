import { mixHexColors } from './color-mix.js';
import { type ColorTokens } from './colors.js';
import { contrastRatio } from './contrast.js';
import { glassOnPage } from './glass.js';
import { groupedCanvasColor } from './grouped-canvas.js';
import { type Theme } from './theme.js';

/**
 * The secondary action's outline: the hairline while its fill is the
 * surface (an outlined pill), and its own fill once a palette makes it
 * solid, so a solid secondary shows no ring.
 */
export function secondaryActionBorder(
  colors: Pick<ColorTokens, 'border' | 'secondary' | 'surface'>,
): string {
  return colors.secondary === colors.surface ? colors.border : colors.secondary;
}

/** The edges a button with one can draw: its palette's hairline, or a clear one. */
export const buttonEdges = ['hairline', 'strong'] as const;
export type ButtonEdge = (typeof buttonEdges)[number];

/** WCAG 1.4.11: what marks a control out stands 3:1 from what is around it. */
export const strongActionBorderMinContrast = 3;

/**
 * A clear edge for an outlined action that is a page's main choice, such as
 * one of several ways to sign in. It stands `strongActionBorderMinContrast`
 * from all a button may sit on: the page, the grouped canvas, and an
 * outlined, filled or glass card. The secondary's own edge stays when it is
 * that clear, as a solid fill's is; otherwise the hairline moves toward the
 * text colour, a point at a time, until it is.
 */
export function strongActionBorder({
  colors,
  colorScheme,
  glass,
}: Pick<Theme, 'colors' | 'colorScheme' | 'glass'>): string {
  const { background, border, subtle, surface, text } = colors;
  const around = [
    background,
    groupedCanvasColor(colors, colorScheme),
    surface,
    subtle,
    glassOnPage(glass, background),
  ];
  const clear = (edge: string) =>
    around.every(
      (color) => contrastRatio(edge, color) >= strongActionBorderMinContrast,
    );
  const own = secondaryActionBorder(colors);
  if (clear(own)) return own;
  for (let points = 1; points < 100; points += 1) {
    const edge = mixHexColors(border, text, points / 100);
    if (clear(edge)) return edge;
  }
  return text;
}
