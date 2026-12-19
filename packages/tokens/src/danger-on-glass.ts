import { mixHexColors } from './color-mix.js';
import { contrastRatio } from './contrast.js';
import { glassOnPage } from './glass.js';
import { type Theme } from './theme.js';

/** How much of the muted colour the quiet fill lays over what is beneath. */
export const quietFillShare = 0.16;

/** WCAG 1.4.3, for words at their usual size. */
const textMinContrast = 4.5;

/**
 * The danger colour for words on floating glass, such as a menu's Delete:
 * the danger colour itself where it reads at 4.5:1, or moved toward the text
 * colour, a point at a time, until it does. That holds on glass over the
 * page, a surface and a subtle fill, and on the solid surface glass becomes
 * where transparency is reduced; not over a picture. `active` is for a row
 * with the quiet fill of one pressed or pointed at on top.
 */
export function dangerOnGlass({
  colors,
  glass,
}: Pick<Theme, 'colors' | 'glass'>): { active: string; rest: string } {
  const { background, danger, muted, subtle, surface, text } = colors;
  const grounds = [
    surface,
    ...[background, surface, subtle].map((beneath) =>
      glassOnPage(glass, beneath),
    ),
  ];
  const readableOn = (around: readonly string[]) => {
    for (let points = 0; points < 100; points += 1) {
      const ink = mixHexColors(danger, text, points / 100);
      if (
        around.every((ground) => contrastRatio(ink, ground) >= textMinContrast)
      )
        return ink;
    }
    return text;
  };
  return {
    active: readableOn(
      grounds.map((ground) => mixHexColors(ground, muted, quietFillShare)),
    ),
    rest: readableOn(grounds),
  };
}
