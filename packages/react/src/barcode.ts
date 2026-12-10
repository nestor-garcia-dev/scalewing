/*
 * The bars of a retail barcode, from its digits (GS1 General
 * Specifications, section 5.2: EAN/UPC). A symbol is 95 modules: the
 * start guard (101), six digits of seven modules, the centre guard
 * (01010), six more, and the end guard (101). The left half's digits are
 * set A (odd parity) or B (even parity), in the pattern the first digit of
 * an EAN-13 names, which is how that digit is carried without bars of its
 * own; the right half's are set C. A UPC-A is an EAN-13 whose first digit
 * is 0, so its bars are the same and only its printed digits differ.
 */

/** Set A (odd parity) for each digit; set C is its inverse, set B set C reversed. */
const setA = [
  '0001101',
  '0011001',
  '0010011',
  '0111101',
  '0100011',
  '0110001',
  '0101111',
  '0111011',
  '0110111',
  '0001011',
] as const;

/** For each first digit of an EAN-13, the sets of the left half's six digits. */
const leftParity = [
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
] as const;

const startGuard = '101';
const centreGuard = '01010';
const endGuard = '101';

/** The light margins a reader needs either side, in modules (UPC-A's 9, EAN-13's 11 and 7). */
export const barcodeQuietZones = {
  'upc-a': { start: 9, end: 9 },
  'ean-13': { start: 11, end: 7 },
} as const;

/** Every symbol's width with its light margins: 113 modules for both kinds. */
export const barcodeWidthInModules = 113;

function invert(pattern: string): string {
  return [...pattern].map((bit) => (bit === '1' ? '0' : '1')).join('');
}

function digitPattern(digit: number, set: 'A' | 'B' | 'C'): string {
  const a = setA[digit]!;
  if (set === 'A') return a;
  const c = invert(a);
  return set === 'C' ? c : [...c].reverse().join('');
}

/**
 * The GS1 check digit of a code's other digits: from the right, the
 * digits are weighted 3, 1, 3 …; the check brings the sum to a multiple
 * of ten. The same rule for GTIN-8, -12, -13 and -14.
 */
export function gs1CheckDigit(body: string): number {
  let sum = 0;
  for (let index = 0; index < body.length; index += 1) {
    const digit = Number(body[body.length - 1 - index]);
    sum += index % 2 === 0 ? digit * 3 : digit;
  }
  return (10 - (sum % 10)) % 10;
}

/** The 95 modules of an EAN-13 (thirteen digits, a UPC-A's with a leading 0), '1' a bar. */
export function ean13Modules(digits: string): string {
  const parity = leftParity[Number(digits[0])]!;
  const left = [...digits.slice(1, 7)]
    .map((digit, index) =>
      digitPattern(Number(digit), parity[index] as 'A' | 'B'),
    )
    .join('');
  const right = [...digits.slice(7)]
    .map((digit) => digitPattern(Number(digit), 'C'))
    .join('');
  return `${startGuard}${left}${centreGuard}${right}${endGuard}`;
}

/** A barcode as a shelf label draws it: bars with their digits, or the digits alone. */
export type ShelfBarcode =
  | {
      kind: 'upc-a' | 'ean-13';
      /** The 95 modules, '1' a bar. */
      modules: string;
      /** The digits as printed under the bars: "0 74100 01212 6", "7 501031 311309". */
      text: string;
    }
  | {
      /** A case's 14-digit code (ITF-14), drawn as digits only. */
      kind: 'itf-14';
      text: string;
    };

function grouped(digits: string, sizes: readonly number[]): string {
  const groups: string[] = [];
  let at = 0;
  for (const size of sizes) {
    groups.push(digits.slice(at, at + size));
    at += size;
  }
  return groups.join(' ');
}

/**
 * Reads a barcode's digits: 12 a UPC-A; 13 an EAN-13, or a UPC-A when it
 * starts with 0 (a UPC-A's GTIN-13, the same bars); 14 a case's ITF-14,
 * whose digits are printed and whose bars are not drawn. Anything else,
 * or a wrong check digit, is a `RangeError`.
 */
export function readShelfBarcode(digits: string): ShelfBarcode {
  if (typeof digits !== 'string' || !/^\d+$/.test(digits))
    throw new RangeError('A barcode is digits only');
  if (![12, 13, 14].includes(digits.length))
    throw new RangeError(
      `A barcode is 12 (UPC-A), 13 (EAN-13) or 14 (ITF-14) digits, not ${digits.length}`,
    );
  const check = gs1CheckDigit(digits.slice(0, -1));
  if (check !== Number(digits.at(-1)))
    throw new RangeError(
      `Barcode ${digits} has a wrong check digit (it would be ${check})`,
    );
  if (digits.length === 14)
    return { kind: 'itf-14', text: grouped(digits, [1, 2, 5, 5, 1]) };
  const upc =
    digits.length === 12
      ? digits
      : digits.startsWith('0')
        ? digits.slice(1)
        : null;
  if (upc !== null)
    return {
      kind: 'upc-a',
      modules: ean13Modules(`0${upc}`),
      text: grouped(upc, [1, 5, 5, 1]),
    };
  return {
    kind: 'ean-13',
    modules: ean13Modules(digits),
    text: grouped(digits, [1, 6, 6]),
  };
}

/**
 * Whether a `ShelfLabel` can draw these digits as its `barcode`: 12, 13 or
 * 14 digits with a right GS1 check digit. A consumer checks a code with it
 * first and, for one that is not, draws the label with its `plu` or with
 * no code, so one bad code never stops a sheet.
 */
export function isShelfBarcode(digits: string): boolean {
  try {
    readShelfBarcode(digits);
    return true;
  } catch {
    return false;
  }
}

/** A run of adjacent bars: where it starts and how many modules wide. */
export type BarRun = { start: number; width: number };

/** The modules' bars as runs, each run one rectangle to draw. */
export function barRuns(modules: string): BarRun[] {
  const runs: BarRun[] = [];
  let start = -1;
  for (let index = 0; index <= modules.length; index += 1) {
    const bar = modules[index] === '1';
    if (bar && start < 0) start = index;
    if (!bar && start >= 0) {
      runs.push({ start, width: index - start });
      start = -1;
    }
  }
  return runs;
}
