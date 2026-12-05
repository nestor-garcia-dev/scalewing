import { typedInputs } from './css-document.js';
import { sizedFieldControl } from './css-field-width.js';

export const fieldNumericClass = 'sw-field-numeric';

/*
 * A numeric field's value is a figure: tabular figures, ending at the
 * control's inline end, as a numeric table cell draws its own. The input may
 * sit one level down, inside an adorned frame.
 *
 * In a numeric table cell a sized field's control leaves the column's start
 * for its end, so its end edge is the line the column's header and the
 * totals under it end on (a cell's padding is outside both). The field's
 * hidden label and its messages follow the cell's own alignment.
 */
export function cssFieldNumericClasses(): string {
  return `[data-theme] .${fieldNumericClass} :is(${typedInputs}) {
  font-variant-numeric: tabular-nums;
  text-align: end;
}

.sw-table .sw-table-numeric .sw-field-sized > ${sizedFieldControl} {
  align-self: flex-end;
}`;
}

export function fieldNumericClassCatalog(): string[] {
  return [fieldNumericClass];
}
