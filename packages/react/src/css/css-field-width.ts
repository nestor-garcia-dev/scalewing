import { typedInputs } from './css-document.js';
import { type TableColumnSize, tableColumnSizes } from './css-table-layout.js';

/**
 * The widths a field's control can be capped at: the Table column sizes
 * (`xs` 4rem to `xl` 16rem), so a short value such as a rate or a count
 * sits in a box its own size instead of across the form's column.
 */
export type FieldWidth = TableColumnSize;

export const fieldWidths = Object.keys(tableColumnSizes) as FieldWidth[];

export function fieldWidthClass(width: FieldWidth): string {
  return `sw-field-width-${width}`;
}

export function assertFieldWidth(width: unknown): void {
  if (width !== undefined && !(fieldWidths as unknown[]).includes(width))
    throw new RangeError(`Unknown Field width: ${String(width)}`);
}

/**
 * The field's own control: a native text control or select, or the frame
 * round an adorned or search input. A checkbox, radio, range, colour or
 * file input keeps its own size.
 */
export const sizedFieldControl = `:is(${typedInputs}, select, .sw-field-adorned, .sw-field-search)`;

/** The frame round an adorned or search input: a box, not a native control. */
const frame = ':is(.sw-field-adorned, .sw-field-search)';

/*
 * A sized field keeps its label, description and error at the column's
 * width and caps only its control, at the start of the column, never wider
 * than the column on a narrow screen. Every capped control measures its
 * border box, and a resized textarea stays inside the column. A frame
 * states its width instead of `min(100%, …)`: in a column that sizes to its
 * content (a table's) a frame's percentage width cannot resolve, so it
 * would ask for its native input's own width (about 15rem); a native
 * control's percentage width lets it shrink there, as before. A select
 * is a content box in the canvas (its height leaves out its two
 * hairlines), so a sized one states the whole control height instead, at
 * md or xs.
 */
export function cssFieldWidthClasses(): string {
  const widths = Object.entries(tableColumnSizes)
    .map(
      ([size, rem]) =>
        `.${fieldWidthClass(size as FieldWidth)} { --sw-field-width: ${rem}rem; }`,
    )
    .join('\n');
  return `${widths}

.sw-field-sized > ${sizedFieldControl} {
  align-self: flex-start;
  box-sizing: border-box;
  inline-size: min(100%, var(--sw-field-width));
  max-inline-size: 100%;
}

/* The typed inputs in the rule above outrank a class: the field's own class
   lifts this one past them. */
.sw-field.sw-field-sized > ${frame} {
  inline-size: var(--sw-field-width);
}

[data-theme] .sw-field-sized > select {
  height: var(--sw-control-md-min-height);
}

[data-theme] .sw-field-xs.sw-field-sized > select {
  height: var(--sw-control-xs-min-height);
}`;
}

export function fieldWidthClassCatalog(): string[] {
  return ['sw-field-sized', ...fieldWidths.map(fieldWidthClass)];
}
