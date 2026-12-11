import {
  barcodeQuietZones,
  barcodeWidthInModules,
  type BarredSymbolKind,
  readShelfBarcode,
  type ShelfBarcode,
} from './barcode.js';

/*
 * A barcode's bars as data, in modules: the one encoding `ShelfLabel`
 * draws its SVG from, and the one a consumer reads to draw the same
 * symbol elsewhere (a thermal printer's whole dots, say) without reading
 * the label's markup.
 */

/** One bar: its start and its width in modules. */
export type ShelfBarcodeBar = {
  readonly start: number;
  readonly width: number;
};

/**
 * A UPC-A's or an EAN-13's symbol, in modules: `modules` is its whole
 * width with its light margins (113), `quietStart` and `quietEnd` those
 * margins (9 and 9, or 11 and 7), and each bar's `start` is counted from
 * the symbol's start edge, its light margin included, so a bar is drawn
 * at `start × module` from that edge.
 */
export type ShelfBarcodeBars = {
  readonly kind: BarredSymbolKind;
  readonly modules: number;
  readonly quietStart: number;
  readonly quietEnd: number;
  readonly bars: readonly ShelfBarcodeBar[];
};

/** The modules' bars, each bar (adjacent '1' modules) one rectangle to draw. */
export function barRuns(modules: string): ShelfBarcodeBar[] {
  const runs: ShelfBarcodeBar[] = [];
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

/** A read symbol with bars, as runs placed after its start margin. */
export function symbolBars(
  symbol: Extract<ShelfBarcode, { modules: string }>,
): ShelfBarcodeBars {
  const quiet = barcodeQuietZones[symbol.kind];
  return {
    kind: symbol.kind,
    modules: barcodeWidthInModules,
    quietStart: quiet.start,
    quietEnd: quiet.end,
    bars: barRuns(symbol.modules).map((run) => ({
      start: quiet.start + run.start,
      width: run.width,
    })),
  };
}

/**
 * The bars `ShelfLabel` draws for these digits, in modules, or `null`
 * when it draws none: a case's 14 digits (printed with no bars) or digits
 * that are not a shelf barcode (`isShelfBarcode` is false: another
 * length, such as an EAN-8 or a UPC-E, or a wrong check digit).
 */
export function shelfBarcodeBars(digits: string): ShelfBarcodeBars | null {
  let symbol: ShelfBarcode;
  try {
    symbol = readShelfBarcode(digits);
  } catch {
    return null;
  }
  return symbol.kind === 'itf-14' ? null : symbolBars(symbol);
}
