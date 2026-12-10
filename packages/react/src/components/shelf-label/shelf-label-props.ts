import { isBlankText } from '../../blank-text.js';
import {
  type ShelfLabelSize,
  shelfLabelSizes,
} from '../../css/label-geometry.js';

/** A price as a tag draws it: the currency raised before the amount, a unit after it. */
export type ShelfLabelPrice = {
  /** The amount as the consumer formats it, such as "0.92" or "24.09". */
  amount: string;
  /** Drawn raised before the amount, such as "$". */
  currency?: string;
  /** Drawn small after the amount, such as "/lb" for an item sold by weight. */
  per?: string;
};

/** A unit price in the box at the foot's start: "2.7¢" over "per fl oz". */
export type ShelfLabelUnitPrice = {
  value: string;
  unit: string;
};

type ShelfLabelBase = {
  /**
   * `letter` (the default, or the size its `LabelSheet` sets), a Letter
   * sheet's 2.75 × 1.25 in. tag; `roll`, a roll's 2.4 × 1.25 in. tag;
   * `sign`, a whole Letter page.
   */
  size?: ShelfLabelSize;
  /** The item's name, cut after two lines on a Letter tag and three on a roll tag or sign. */
  name: string;
  /** The item's size under its name, such as "12 oz". */
  detail?: string;
  /** A tag over the name for a box's label, such as "Box of 24". */
  box?: string;
  /** Up to two small lines under the name and price, such as "Reg. 4.29 · Save 0.50". */
  lines?: readonly string[];
  /** A sale's word, such as "SALE": a filled edge down a tag's start, a banner across a sign. */
  flag?: string;
  /** The unit price, in a box at the foot's start. */
  unitPrice?: ShelfLabelUnitPrice;
  /**
   * The item's barcode digits: 12 (UPC-A) or 13 (EAN-13; a UPC-A's GTIN-13
   * starting 0 is drawn as its UPC-A), drawn as bars with the digits
   * under them, or 14 (a case's ITF-14), drawn as its digits alone. A
   * wrong check digit or another length is a `RangeError`. A box's tag
   * takes the case's own code, or none: never the single item's, which
   * would ring one unit at the box's shelf.
   */
  barcode?: string;
  /** Words drawn in the barcode's place, such as "PLU 4011". Not with `barcode`. */
  plu?: string;
  /** The department, at the foot's end. */
  department?: string;
  /** The tag's day under the department, such as "Dec 8" or "From Mon, Dec 14". */
  date?: string;
};

/** A tag shows a price, or a deal's step in the price's place: one of the two. */
export type ShelfLabelProps = ShelfLabelBase &
  (
    | { price: ShelfLabelPrice; deal?: never }
    | {
        /** A deal's step drawn large in the price's place, such as "2 for $5.00". */
        deal: string;
        price?: never;
      }
  );

/** The most small lines a tag draws. */
export const shelfLabelMaxLines = 2;

function assertWords(value: unknown, name: string) {
  if (value !== undefined && isBlankText(value))
    throw new RangeError(`ShelfLabel ${name} must not be empty`);
}

/** Refuses what a tag cannot draw, by `RangeError`. */
export function assertShelfLabel(
  props: ShelfLabelProps,
  size: unknown,
): asserts size is ShelfLabelSize {
  if (!(shelfLabelSizes as readonly unknown[]).includes(size))
    throw new RangeError(`Unknown ShelfLabel size: ${String(size)}`);
  if (isBlankText(props.name))
    throw new RangeError('ShelfLabel name must not be empty');
  const priced = props.price !== undefined;
  if (priced === (props.deal !== undefined))
    throw new RangeError('ShelfLabel takes a price or a deal, one of the two');
  if (priced) assertWords(props.price!.amount ?? '', 'price amount');
  else assertWords(props.deal, 'deal');
  if (props.barcode !== undefined && props.plu !== undefined)
    throw new RangeError('ShelfLabel takes a barcode or a plu, not both');
  if ((props.lines?.length ?? 0) > shelfLabelMaxLines)
    throw new RangeError(
      `ShelfLabel draws at most ${shelfLabelMaxLines} lines`,
    );
  for (const line of props.lines ?? []) assertWords(line, 'line');
  for (const key of [
    'detail',
    'box',
    'flag',
    'plu',
    'department',
    'date',
  ] as const)
    assertWords(props[key], key);
  if (props.unitPrice !== undefined) {
    assertWords(props.unitPrice.value ?? '', 'unitPrice value');
    assertWords(props.unitPrice.unit ?? '', 'unitPrice unit');
  }
}
