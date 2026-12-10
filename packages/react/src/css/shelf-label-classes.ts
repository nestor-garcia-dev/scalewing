import { type ShelfLabelSize } from './label-geometry.js';

export const shelfLabelClass = 'sw-shelf-label';

export function shelfLabelSizeClass(size: ShelfLabelSize): string {
  return `${shelfLabelClass}-${size}`;
}
/** The label's parts, each one class. */
export const shelfLabelParts = [
  'flagged',
  'flag',
  'flag-word',
  'head',
  'title',
  'box',
  'name',
  'detail',
  'price',
  'currency',
  'per',
  'deal',
  'middle',
  'lines',
  'foot',
  'unit',
  'unit-word',
  'code',
  'bars',
  'digits',
  'plu',
  'meta',
] as const;

export type ShelfLabelPart = (typeof shelfLabelParts)[number];

export function shelfLabelPartClass(part: ShelfLabelPart): string {
  return `${shelfLabelClass}-${part}`;
}

/** A part's class as a selector. */
export function shelfLabelPart(name: ShelfLabelPart): string {
  return `.${shelfLabelPartClass(name)}`;
}
