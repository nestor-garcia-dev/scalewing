import { describe, expect, it } from 'vitest';

import {
  barRuns,
  ean13Modules,
  gs1CheckDigit,
  readShelfBarcode,
} from './barcode.js';

/*
 * The GS1 tables typed here on their own, not read from barcode.ts, so a
 * slip in either shows: set B (even parity) and set C (the right half).
 */
const setB = [
  '0100111',
  '0110011',
  '0011011',
  '0100001',
  '0011101',
  '0111001',
  '0000101',
  '0010001',
  '0001001',
  '0010111',
];
const setC = [
  '1110010',
  '1100110',
  '1101100',
  '1000010',
  '1011100',
  '1001110',
  '1010000',
  '1000100',
  '1001000',
  '1110100',
];
/** Set A is set C with every module turned. */
const setA = setC.map((code) =>
  [...code].map((bit) => (bit === '1' ? '0' : '1')).join(''),
);
const parity = [
  'AAAAAA',
  'AABABB',
  'AABBAB',
  'AABBBA',
  'ABAABB',
  'ABBAAB',
  'ABBBAA',
  'ABABAB',
  'ABABBA',
  'ABBABA',
];

/** Reads the 95 modules back to 13 digits with the tables above. */
function decode(modules: string): string {
  expect(modules).toHaveLength(95);
  expect(modules.slice(0, 3)).toBe('101');
  expect(modules.slice(45, 50)).toBe('01010');
  expect(modules.slice(92)).toBe('101');
  const left = Array.from({ length: 6 }, (_, index) =>
    modules.slice(3 + index * 7, 10 + index * 7),
  );
  const right = Array.from({ length: 6 }, (_, index) =>
    modules.slice(50 + index * 7, 57 + index * 7),
  );
  const sets = left.map((code) => (setA.includes(code) ? 'A' : 'B')).join('');
  const first = parity.indexOf(sets);
  expect(first).toBeGreaterThanOrEqual(0);
  const leftDigits = left.map((code) => {
    const digit = setA.indexOf(code);
    return digit >= 0 ? digit : setB.indexOf(code);
  });
  const rightDigits = right.map((code) => setC.indexOf(code));
  for (const digit of [...leftDigits, ...rightDigits])
    expect(digit).toBeGreaterThanOrEqual(0);
  return [first, ...leftDigits, ...rightDigits].join('');
}

describe('gs1CheckDigit', () => {
  it('gives the check digit of known codes', () => {
    // UPC-A, EAN-13 and GTIN-14 codes as printed on packs.
    expect(gs1CheckDigit('03600029145')).toBe(2);
    expect(gs1CheckDigit('400638133393')).toBe(1);
    expect(gs1CheckDigit('590123412345')).toBe(7);
    expect(gs1CheckDigit('978020137962')).toBe(4);
    expect(gs1CheckDigit('0001234567890')).toBe(5);
    expect(gs1CheckDigit('1061414100041')).toBe(5);
  });
});

describe('readShelfBarcode', () => {
  it('draws a UPC-A as the EAN-13 with a leading 0, printed 1-5-5-1', () => {
    const upc = readShelfBarcode('036000291452');
    expect(upc.kind).toBe('upc-a');
    expect(upc.text).toBe('0 36000 29145 2');
    if (upc.kind === 'itf-14') throw new Error('bars expected');
    expect(decode(upc.modules)).toBe('0036000291452');
    // A UPC-A's left half is all set A, so its first digit adds no bars.
    expect(upc.modules).toBe(ean13Modules('0036000291452'));
  });

  it('reads a GTIN-13 that starts with 0 as its UPC-A', () => {
    const gtin = readShelfBarcode('0074100012126');
    expect(gtin).toEqual(readShelfBarcode('074100012126'));
    expect(gtin.text).toBe('0 74100 01212 6');
  });

  it('draws an EAN-13 with its first digit in the left half’s parity, printed 1-6-6', () => {
    for (const digits of ['4006381333931', '5901234123457', '9780201379624']) {
      const ean = readShelfBarcode(digits);
      expect(ean.kind).toBe('ean-13');
      if (ean.kind === 'itf-14') throw new Error('bars expected');
      expect(decode(ean.modules)).toBe(digits);
    }
    expect(readShelfBarcode('5901234123457').text).toBe('5 901234 123457');
  });

  it('draws the known modules of 5901234123457', () => {
    // GS1's own example: first digit 5 sets the left half ABBAAB.
    const ean = readShelfBarcode('5901234123457');
    if (ean.kind === 'itf-14') throw new Error('bars expected');
    expect(ean.modules).toBe(
      [
        '101',
        setA[9],
        setB[0],
        setB[1],
        setA[2],
        setA[3],
        setB[4],
        '01010',
        setC[1],
        setC[2],
        setC[3],
        setC[4],
        setC[5],
        setC[7],
        '101',
      ].join(''),
    );
  });

  it('prints a case’s 14 digits with no bars', () => {
    expect(readShelfBarcode('10614141000415')).toEqual({
      kind: 'itf-14',
      text: '1 06 14141 00041 5',
    });
  });

  it('refuses a wrong check digit, other lengths and other characters', () => {
    expect(() => readShelfBarcode('036000291453')).toThrow(
      /wrong check digit \(it would be 2\)/,
    );
    expect(() => readShelfBarcode('12345670')).toThrow(RangeError);
    expect(() => readShelfBarcode('03600029145X')).toThrow(/digits only/);
    expect(() => readShelfBarcode('')).toThrow(RangeError);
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
