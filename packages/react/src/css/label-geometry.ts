/*
 * The physical sizes of printed shelf labels, in inches, and the print
 * type that fills them, in points. They are paper's sizes, not the
 * screen's scale: a label is drawn at its real size (the CSS inch is 96
 * px), so the screen preview and the printed tag match, and the print
 * type is stated in points because it is read on paper, not on a screen
 * (`type-floor.test.ts` keeps the screen's 13 px floor; these are its one
 * exception). Pure values, read by the label generators and by the
 * sheet's cut lines and ruler, so the paper is measured in one place.
 */

/** The three label sizes: a Letter sheet's tag, a roll's tag and a sign of a whole page. */
export const shelfLabelSizes = ['letter', 'roll', 'sign'] as const;
export type ShelfLabelSize = (typeof shelfLabelSizes)[number];

/** A US Letter page, 8.5 × 11 in. */
export const letterPage = { width: 8.5, height: 11 } as const;

/** A document on Letter: half an inch of margin on every side, inside any printer's unprintable edge. */
export const letterPaper = { margin: 0.5 } as const;

/**
 * The Letter sheet of tags: 3 × 8 tags of 2.75 × 1.25 in. (a 1.25 in.
 * shelf channel), 1/8 in. in from the sides and 1/2 in. from the top and
 * bottom, outside any printer's unprintable edge.
 */
export const letterTagSheet = {
  columns: 3,
  rows: 8,
  insetInline: 0.125,
  insetBlock: 0.5,
} as const;

/** A label's box, its bars and its unit price's box, in inches. */
type LabelBox = {
  width: number;
  height: number;
  /** The bars with their light margins, wide and tall. */
  barsWidth: number;
  barsHeight: number;
  /** The unit price's box at its narrowest. */
  unitWidth: number;
};

/*
 * The bars' width includes their light margins: 113 modules for a UPC-A
 * or an EAN-13. GS1 sets the smallest module for retail EAN/UPC at
 * 0.264 mm, 80 % of the nominal 0.33 mm, so the symbol is never narrower
 * than 113 × 0.264 mm = 29.8 mm, 1.175 in. (`minimumBarsWidth`). The tags'
 * 1.2 in. is a module of 0.270 mm, 82 %. Their height is cut to a shelf
 * tag's quarter inch (GS1's full height at 80 % is about 0.72 in.), as
 * shelf tags commonly are, so a reader at the shelf reads them; they are
 * still to scan on the store's own printers.
 */
export const minimumBarsWidth = 1.175;

export const shelfLabelBoxes: Record<ShelfLabelSize, LabelBox> = {
  letter: {
    width: 2.75,
    height: 1.25,
    barsWidth: 1.2,
    barsHeight: 0.25,
    unitWidth: 0.6,
  },
  roll: {
    width: 2.4,
    height: 1.25,
    barsWidth: 1.2,
    barsHeight: 0.25,
    unitWidth: 0.5,
  },
  sign: { ...letterPage, barsWidth: 2.2, barsHeight: 0.6, unitWidth: 0.9 },
};

/**
 * Each size's print type and insets, in points: the name (and its line),
 * the item's size under it, the price and its raised currency and unit
 * after it, a deal's step in the price's place, the small lines, the unit
 * price's figure and words, the department and day, the barcode's digits,
 * the flag's word and the flag's edge (a sign's banner is its line
 * height), the box's tag, and the label's padding (its top, its sides
 * and its bottom). `nameLines` is how many lines a name takes before it
 * is cut.
 */
export type ShelfLabelType = {
  padding: { blockStart: number; inline: number; blockEnd: number };
  name: number;
  nameLine: number;
  nameLines: number;
  detail: number;
  price: number;
  priceLine: number;
  currency: number;
  per: number;
  deal: number;
  dealLine: number;
  line: number;
  lineHeight: number;
  unitValue: number;
  unitWord: number;
  meta: number;
  digits: number;
  flag: number;
  flagEdge: number;
  box: number;
};

export const shelfLabelType: Record<ShelfLabelSize, ShelfLabelType> = {
  letter: {
    padding: { blockStart: 5, inline: 7, blockEnd: 4.5 },
    name: 9.5,
    nameLine: 10.5,
    nameLines: 3,
    detail: 8.5,
    price: 30,
    priceLine: 28.5,
    currency: 13,
    per: 10,
    deal: 16.5,
    dealLine: 18,
    line: 7.5,
    lineHeight: 9,
    unitValue: 8,
    unitWord: 6.5,
    meta: 6.5,
    digits: 5.5,
    flag: 8,
    flagEdge: 15,
    box: 7.5,
  },
  roll: {
    padding: { blockStart: 5, inline: 7, blockEnd: 4.5 },
    name: 9,
    nameLine: 10,
    nameLines: 3,
    detail: 8.5,
    price: 24,
    priceLine: 24,
    currency: 11,
    per: 9,
    deal: 15,
    dealLine: 16.5,
    line: 7,
    lineHeight: 8.5,
    unitValue: 8,
    unitWord: 6.5,
    meta: 6.5,
    digits: 5.5,
    flag: 8,
    flagEdge: 14,
    box: 7.5,
  },
  sign: {
    padding: { blockStart: 40, inline: 48, blockEnd: 40 },
    name: 36,
    nameLine: 40.5,
    nameLines: 3,
    detail: 22.5,
    price: 187.5,
    priceLine: 172.5,
    currency: 72,
    per: 48,
    deal: 96,
    dealLine: 100,
    line: 22.5,
    lineHeight: 30,
    unitValue: 16.5,
    unitWord: 10.5,
    meta: 10.5,
    digits: 9,
    flag: 54,
    flagEdge: 72,
    box: 18,
  },
};

/**
 * A tag's fixed print measures, in points, the same at every size: the
 * gap between its rows and between the parts in a row, the room between a
 * flag's edge and the words, the box tag's rule, corner, padding and space
 * under it, the unit price box's rule and padding, and the hair of space
 * that sets a raised currency or a unit off its price. A sign spaces its
 * head, price and small lines apart by `sign`.
 */
export const shelfLabelMeasures = {
  rowGap: 1,
  partGap: 4,
  flagGap: 6,
  boxRule: 1,
  boxCorner: 2,
  boxPaddingInline: 3,
  boxBelow: 1.5,
  unitRule: 1.1,
  unitPaddingBlock: 0.5,
  unitPaddingInline: 3,
  priceMark: 0.5,
  sign: { head: 30, price: 27, lines: 21 },
} as const;

/**
 * The bars' drawing height, in the barcode's own units (its modules run
 * across), stretched to the size's `barsHeight`: any height draws the
 * same bars, so this only sets the drawing's proportion.
 */
export const barsDrawingHeight = 40;

/**
 * The sheet's marks, in inches: the cut lines' dash, gap and stroke; the
 * test sheet's ruler ticks by the fraction of an inch they mark; where a
 * ruler's inch numbers sit (above the top ruler's ticks, beside the side
 * ruler's and lifted clear of a cut line on the same inch); and the
 * numbers' and the test sheet's note's print type, in points, with the
 * note's distance from the page's bottom edge.
 */
export const labelSheetMarks = {
  cutDash: 0.02,
  cutGap: 0.03,
  cutStroke: 0.01,
  rulerStroke: 0.01,
  tick: { inch: 0.15, half: 0.09, quarter: 0.06, eighth: 0.04 },
  numberAbove: 0.19,
  numberBeside: 0.23,
  numberLift: 0.08,
  numberType: 8,
  noteType: 9,
  noteInset: 0.2,
} as const;

/** How many tags a Letter sheet holds. */
export const tagsPerSheet = letterTagSheet.columns * letterTagSheet.rows;

/** An inch measure as CSS, without float noise. */
export function inches(value: number): string {
  return `${Number(value.toFixed(4))}in`;
}

/** A point measure as CSS. */
export function points(value: number): string {
  return `${Number(value.toFixed(2))}pt`;
}
