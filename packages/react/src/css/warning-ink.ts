import { chartColorMix, chartInkMixes } from './chart-tones.js';

/*
 * Warning words on a page: the warning colour moved halfway to the text
 * colour (a chart's warning ink). The warning colour alone falls under
 * 4.5:1 on the surface in some palettes; this ink keeps 4.5:1 or more on
 * the surface, the canvas (grouped too), the glass and the subtle fill in
 * every palette (`field-read-only-tone.test.tsx`). A warning Field
 * description, a toned read-only value and a ListRow's warning value all
 * draw in it, so they read as one amber.
 */
export const warningInk = chartColorMix(chartInkMixes.warning);
