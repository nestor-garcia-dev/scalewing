import { describe, expect, it } from 'vitest';

import { barRuns, shelfBarcodeBars } from './shelf-barcode-bars.js';

/*
 * Known symbols' runs, worked out apart from barcode.ts with the GS1
 * tables (set A, its inverse C, C reversed B, and the first digit's
 * parity), each [start, width] in modules from the symbol's start edge,
 * its light margin included.
 */
// prettier-ignore
const upcA074100012126 = [
  [9, 1], [11, 1], [15, 2], [18, 1], [20, 3], [24, 2], [27, 1], [31, 2],
  [35, 2], [39, 1], [43, 2], [46, 1], [50, 2], [53, 1], [55, 1], [57, 1],
  [59, 3], [64, 1], [66, 2], [70, 2], [73, 2], [76, 2], [80, 2], [84, 2],
  [87, 2], [90, 2], [94, 1], [96, 1], [101, 1], [103, 1],
] as const;
// prettier-ignore
const ean13_7501031311309 = [
  [11, 1], [13, 1], [15, 2], [20, 1], [22, 1], [25, 3], [30, 2], [34, 1],
  [36, 1], [39, 3], [43, 4], [48, 1], [50, 2], [54, 2], [57, 1], [59, 1],
  [61, 1], [66, 1], [68, 2], [72, 2], [75, 2], [79, 2], [82, 1], [87, 1],
  [89, 3], [94, 1], [96, 3], [100, 1], [103, 1], [105, 1],
] as const;

function runs(pairs: readonly (readonly [number, number])[]) {
  return pairs.map(([start, width]) => ({ start, width }));
}

describe('shelfBarcodeBars', () => {
  it('gives a UPC-A as runs inside its 9-module light margins', () => {
    expect(shelfBarcodeBars('074100012126')).toEqual({
      kind: 'upc-a',
      modules: 113,
      quietStart: 9,
      quietEnd: 9,
      bars: runs(upcA074100012126),
    });
  });

  it('gives a GTIN-13 starting with 0 as its UPC-A, the same bars', () => {
    expect(shelfBarcodeBars('0074100012126')).toEqual(
      shelfBarcodeBars('074100012126'),
    );
  });

  it('gives an EAN-13 as runs inside its 11- and 7-module light margins', () => {
    const symbol = shelfBarcodeBars('7501031311309')!;
    expect(symbol).toEqual({
      kind: 'ean-13',
      modules: 113,
      quietStart: 11,
      quietEnd: 7,
      bars: runs(ean13_7501031311309),
    });
    // The start guard opens the margin's end and the end guard closes the
    // symbol 7 modules from the edge.
    const last = symbol.bars.at(-1)!;
    expect(last.start + last.width).toBe(symbol.modules - symbol.quietEnd);
  });

  it('keeps every symbol 95 modules between its margins', () => {
    for (const digits of ['074100012126', '7501031311309', '5901234123457']) {
      const symbol = shelfBarcodeBars(digits)!;
      expect(symbol.quietStart + 95 + symbol.quietEnd).toBe(symbol.modules);
      expect(symbol.bars[0]!.start).toBe(symbol.quietStart);
      // A UPC-A or EAN-13 has 30 bars of 1 to 4 modules, never touching.
      expect(symbol.bars).toHaveLength(30);
      expect(symbol.bars.every((bar) => bar.width >= 1 && bar.width <= 4)).toBe(
        true,
      );
    }
  });

  it('gives null where a ShelfLabel draws no bars', () => {
    // A case's ITF-14, printed as digits only.
    expect(shelfBarcodeBars('10614141000415')).toBeNull();
    // An EAN-8 and a UPC-E (8 digits) are not shelf barcodes.
    expect(shelfBarcodeBars('96385074')).toBeNull();
    expect(shelfBarcodeBars('01234565')).toBeNull();
    expect(shelfBarcodeBars('123456')).toBeNull();
    // A wrong check digit, words, nothing.
    expect(shelfBarcodeBars('074100012127')).toBeNull();
    expect(shelfBarcodeBars('PLU 4011')).toBeNull();
    expect(shelfBarcodeBars('')).toBeNull();
  });
});

describe('barRuns', () => {
  it('joins adjacent bars into one run each', () => {
    expect(barRuns('1011001110')).toEqual([
      { start: 0, width: 1 },
      { start: 2, width: 2 },
      { start: 6, width: 3 },
    ]);
    expect(barRuns('000')).toEqual([]);
  });
});
