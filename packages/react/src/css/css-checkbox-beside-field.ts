import { typographyVariants } from '@scalewing/tokens';

import { choiceRowMinHeight } from './choice-row.js';

export const checkboxBesideFieldClass = 'sw-checkbox-beside-field';

/** A Field's label line: its `<label>` inherits the canvas's body type. */
const fieldLabelLine = `${typographyVariants.body.lineHeight}px`;

/*
 * A Checkbox in a row with labelled Fields (a Grid or an Inline that starts
 * its items at the top) sits on their controls' line, not their labels':
 * the room a Field's label and its gap take is left over the checkbox's
 * row, and a row shorter than the md control (a compact one) is centred on
 * that control. A description or error under either still starts under its
 * own control.
 */
export function cssCheckboxBesideFieldClasses(): string {
  return `.${checkboxBesideFieldClass} {
  padding-block-start: calc(${fieldLabelLine} + var(--sw-space-1) + (var(--sw-control-md-min-height) - ${choiceRowMinHeight}) / 2);
}`;
}

export function checkboxBesideFieldClassCatalog(): string[] {
  return [checkboxBesideFieldClass];
}
