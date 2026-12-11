import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { lightTheme } from '@scalewing/tokens';

import {
  isShelfBarcode,
  LabelSheet,
  ShelfLabel,
  shelfBarcodeBars,
  type ShelfLabelProps,
} from './index.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

const water: ShelfLabelProps = {
  name: 'Clear Spring Water',
  detail: '1 L',
  price: { currency: '$', amount: '0.92' },
  unitPrice: { value: '2.7¢', unit: 'per fl oz' },
  barcode: '041508800129',
  department: 'Drinks',
  date: 'Dec 8',
};

function refuses(props: ShelfLabelProps, message: RegExp | string) {
  vi.spyOn(console, 'error').mockImplementation(() => {});
  expect(() => render(<ShelfLabel {...props} />)).toThrow(message);
}

describe('ShelfLabel', () => {
  it('lays out a Letter tag from its fields, named by its name', () => {
    render(<ShelfLabel {...water} />);
    const tag = screen.getByRole('article', { name: 'Clear Spring Water' });
    expect(tag.className).toBe('sw-shelf-label sw-shelf-label-letter');
    expect(tag.querySelector('.sw-shelf-label-name')!.textContent).toBe(
      'Clear Spring Water',
    );
    expect(tag.querySelector('.sw-shelf-label-detail')!.textContent).toBe(
      '1 L',
    );
    expect(tag.querySelector('.sw-shelf-label-price')!.textContent).toBe(
      '$0.92',
    );
    expect(tag.querySelector('.sw-shelf-label-currency')!.textContent).toBe(
      '$',
    );
    expect(tag.querySelector('.sw-shelf-label-unit')!.textContent).toBe(
      '2.7¢ per fl oz',
    );
    expect(tag.querySelector('.sw-shelf-label-digits')!.textContent).toBe(
      '0 41508 80012 9',
    );
    expect(tag.querySelector('.sw-shelf-label-meta')!.textContent).toBe(
      'DrinksDec 8',
    );
  });

  it('draws the bars as one hidden path, a rectangle a run, inside the light margins', () => {
    render(<ShelfLabel {...water} />);
    const bars = document.querySelector('svg.sw-shelf-label-bars')!;
    expect(bars.getAttribute('aria-hidden')).toBe('true');
    expect(bars.getAttribute('viewBox')).toBe('0 0 113 40');
    expect(bars.getAttribute('data-symbol')).toBe('upc-a');
    const d = bars.querySelector('path')!.getAttribute('d')!;
    // The start guard's first bar sits after UPC-A's 9 modules of margin.
    expect(d.startsWith('M9 0h1v40h-1z')).toBe(true);
    // The end guard's last bar ends 9 modules before the edge.
    expect(d.endsWith('M103 0h1v40h-1z')).toBe(true);
    // A UPC-A has 30 bars; adjacent modules join, so fewer rectangles.
    expect(d.match(/M/g)!.length).toBe(30);
  });

  it('draws its bars from shelfBarcodeBars, the one encoding a consumer reads', () => {
    for (const barcode of ['074100012126', '7501031311309']) {
      cleanup();
      render(<ShelfLabel {...water} barcode={barcode} />);
      const svg = document.querySelector('svg.sw-shelf-label-bars')!;
      const symbol = shelfBarcodeBars(barcode)!;
      expect(svg.getAttribute('data-symbol')).toBe(symbol.kind);
      expect(svg.getAttribute('viewBox')).toBe(`0 0 ${symbol.modules} 40`);
      const drawn = [
        ...svg
          .querySelector('path')!
          .getAttribute('d')!
          .matchAll(/M(\d+) 0h(\d+)v40h-\2z/g),
      ].map(([, start, width]) => ({
        start: Number(start),
        width: Number(width),
      }));
      expect(drawn).toEqual(symbol.bars);
    }
  });

  it('draws a deal in the price’s place, a sale’s flag, a box’s tag and its lines', () => {
    render(
      <ShelfLabel
        box="Box of 24"
        deal="2 for $5.00"
        flag="SALE"
        lines={['Reg. 2.69 each', 'Limit 4']}
        name="Corn Tortillas, box"
        size="roll"
      />,
    );
    const tag = screen.getByRole('article', { name: 'Corn Tortillas, box' });
    expect(tag.className).toBe(
      'sw-shelf-label sw-shelf-label-roll sw-shelf-label-flagged',
    );
    expect(tag.firstElementChild!.className).toBe('sw-shelf-label-flag');
    expect(tag.querySelector('.sw-shelf-label-box')!.textContent).toBe(
      'Box of 24',
    );
    expect(tag.querySelector('.sw-shelf-label-price')).toBeNull();
    expect(tag.querySelector('.sw-shelf-label-deal')!.textContent).toBe(
      '2 for $5.00',
    );
    expect(
      [...tag.querySelectorAll('.sw-shelf-label-lines > span')].map(
        (line) => line.textContent,
      ),
    ).toEqual(['Reg. 2.69 each', 'Limit 4']);
    // No code: an empty place keeps the foot's three columns.
    expect(tag.querySelector('.sw-shelf-label-code')).toBeNull();
  });

  it('prints a case’s 14 digits with no bars, and a PLU’s words in a code’s place', () => {
    render(
      <>
        <ShelfLabel {...water} barcode="10041508800126" name="Case" />
        <ShelfLabel
          barcode={undefined}
          name="Bananas"
          plu="PLU 4011"
          price={{ currency: '$', amount: '0.89', per: '/lb' }}
        />
      </>,
    );
    const box = screen.getByRole('article', { name: 'Case' });
    expect(box.querySelector('svg')).toBeNull();
    expect(box.querySelector('.sw-shelf-label-digits')!.textContent).toBe(
      '1 00 41508 80012 6',
    );
    const bananas = screen.getByRole('article', { name: 'Bananas' });
    expect(bananas.querySelector('.sw-shelf-label-plu')!.textContent).toBe(
      'PLU 4011',
    );
    expect(bananas.querySelector('.sw-shelf-label-per')!.textContent).toBe(
      '/lb',
    );
  });

  it('refuses what it cannot draw', () => {
    refuses({ ...water, name: ' ' }, 'ShelfLabel name must not be empty');
    refuses(
      { ...water, deal: '2 for $5.00' } as unknown as ShelfLabelProps,
      'ShelfLabel takes a price or a deal, one of the two',
    );
    refuses(
      { ...water, plu: 'PLU 4011' },
      'ShelfLabel takes a barcode or a plu, not both',
    );
    refuses({ ...water, lines: ['a', 'b', 'c'] }, /at most 2 lines/);
    refuses({ ...water, barcode: '041508800128' }, /wrong check digit/);
    refuses({ ...water, size: 'a4' as never }, 'Unknown ShelfLabel size: a4');
    refuses({ ...water, department: '' }, /department must not be empty/);
  });

  it('lets a consumer check a code before drawing it', () => {
    expect(isShelfBarcode('012345678905')).toBe(true);
    expect(isShelfBarcode('5901234123457')).toBe(true);
    expect(isShelfBarcode('10012345678919')).toBe(true);
    // A wrong check digit, an EAN-8, 11 digits, words.
    expect(isShelfBarcode('012345678906')).toBe(false);
    expect(isShelfBarcode('96385074')).toBe(false);
    expect(isShelfBarcode('01234567890')).toBe(false);
    expect(isShelfBarcode('PLU 4011')).toBe(false);
  });

  it('puts the department and the day at the end of the small lines, the bars alone beside the unit price', () => {
    render(<ShelfLabel {...water} lines={['Each 0.92']} />);
    const middle = document.querySelector('.sw-shelf-label-middle')!;
    expect(middle.querySelector('.sw-shelf-label-lines')!.textContent).toBe(
      'Each 0.92',
    );
    expect(middle.querySelector('.sw-shelf-label-meta')!.textContent).toBe(
      'DrinksDec 8',
    );
    const foot = document.querySelector('.sw-shelf-label-foot')!;
    expect([...foot.children].map((child) => child.className)).toEqual([
      'sw-shelf-label-unit',
      'sw-shelf-label-code',
    ]);
  });

  it('takes its sheet’s size and refuses another', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    render(
      <LabelSheet aria-label="Signs" layout="signs">
        <ShelfLabel {...water} />
      </LabelSheet>,
    );
    expect(
      screen.getByRole('article', { name: 'Clear Spring Water' }).className,
    ).toBe('sw-shelf-label sw-shelf-label-sign');
    cleanup();
    expect(() =>
      render(
        <LabelSheet aria-label="Tags">
          <ShelfLabel {...water} size="roll" />
        </LabelSheet>,
      ),
    ).toThrow('A ShelfLabel in this LabelSheet is size "letter", not "roll"');
  });
});

describe('ShelfLabel CSS', () => {
  const css = generateStylesheet();

  it('sizes each label in inches and its print type in points', () => {
    expect(css).toContain(
      '.sw-shelf-label-letter {\n  width: 2.75in;\n  height: 1.25in;',
    );
    expect(css).toContain(
      '.sw-shelf-label-roll {\n  width: 2.4in;\n  height: 1.25in;',
    );
    expect(css).toContain(
      '.sw-shelf-label-sign {\n  width: 8.5in;\n  height: 11in;',
    );
    expect(css).toContain('--sw-shelf-label-price: 30pt;');
    expect(css).toContain('--sw-shelf-label-bars-width: 1.2in;');
  });

  it('sets the foot’s end from the paper’s edge, the label’s padding by default', () => {
    expect(css).toContain('--sw-shelf-label-padding: 5pt 7pt 4.5pt;');
    expect(css).toContain('--sw-shelf-label-padding: 40pt 48pt 40pt;');
    expect(css).toMatch(
      /\.sw-shelf-label-roll \{[^}]*--sw-shelf-label-padding-inline: 7pt;[^}]*--sw-shelf-label-foot-end: 7pt;/,
    );
    expect(css).toMatch(
      /\.sw-shelf-label-sign \{[^}]*--sw-shelf-label-foot-end: 48pt;/,
    );
    expect(css).toMatch(
      /\.sw-shelf-label-foot \{[^}]*margin-inline-end: calc\(var\(--sw-shelf-label-foot-end\) - var\(--sw-shelf-label-padding-inline\)\);/,
    );
  });

  it('keeps a flag’s fill in print and draws the bars in the text colour', () => {
    expect(css).toMatch(
      /\.sw-shelf-label-flag \{[^}]*print-color-adjust: exact;/,
    );
    expect(css).toMatch(/\.sw-shelf-label-bars \{[^}]*fill: currentColor;/);
    expect(css).toContain(
      '@media (forced-colors: active) {\n  .sw-shelf-label { outline: 1px solid CanvasText; }',
    );
  });

  it('prints a label in the light theme’s ink and paper, whatever the screen’s theme', () => {
    const { colors } = lightTheme;
    expect(css).toContain(
      `@media print {\n  .sw-shelf-label {\n    --sw-color-border: ${colors.border};\n    --sw-color-surface: ${colors.surface};\n    --sw-color-text: ${colors.text};\n  }\n}`,
    );
  });

  it('adds its classes to the catalog', () => {
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining([
        'sw-shelf-label',
        'sw-shelf-label-letter',
        'sw-shelf-label-roll',
        'sw-shelf-label-sign',
        'sw-shelf-label-flag',
        'sw-shelf-label-bars',
      ]),
    );
  });
});
