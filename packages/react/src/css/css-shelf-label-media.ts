import { lightTheme } from '@scalewing/tokens';

import {
  shelfLabelClass,
  shelfLabelPart as part,
} from './shelf-label-classes.js';

/*
 * Forced colours drop the shadow and the fill: the tag keeps an outline,
 * and the flag's word is the system's text on its canvas inside a border.
 */
function forcedColorRules(): string {
  return `@media (forced-colors: active) {
  .${shelfLabelClass} { outline: 1px solid CanvasText; }
  ${part('flag')} {
    background: Canvas;
    border: 1px solid CanvasText;
    color: CanvasText;
  }
}`;
}

/*
 * Printed, a label is always ink on paper: the light theme's text,
 * surface and border, so a lone or roll label printed from a dark theme
 * is not light words on a dark fill (which a browser drops in print).
 */
function printRules(): string {
  const { colors } = lightTheme;
  return `@media print {
  .${shelfLabelClass} {
    --sw-color-border: ${colors.border};
    --sw-color-surface: ${colors.surface};
    --sw-color-text: ${colors.text};
  }
}`;
}

/** A label's rules for print and for forced colours. */
export function cssShelfLabelMediaRules(): string {
  return [printRules(), forcedColorRules()].join('\n\n');
}
