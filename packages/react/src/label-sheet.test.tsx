import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';

import { LabelSheet, ShelfLabel } from './index.js';
import { tagPages } from './components/label-sheet/sheet-labels.js';
import { cutLines, ruler } from './components/label-sheet/sheet-marks.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';
import {
  labelSheetMarks,
  letterPage,
  letterTagSheet,
  minimumBarsWidth,
  shelfLabelBoxes,
} from './css/label-geometry.js';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

function tags(count: number) {
  return Array.from({ length: count }, (_, index) => (
    <ShelfLabel
      key={index}
      name={`Tag ${index + 1}`}
      price={{ currency: '$', amount: '1.00' }}
    />
  ));
}

describe('the Letter sheet’s geometry', () => {
  it('draws the bars no narrower than GS1’s 80 % floor for EAN/UPC', () => {
    // 113 modules of 0.264 mm.
    expect(minimumBarsWidth).toBeCloseTo((113 * 0.264) / 25.4, 2);
    for (const box of Object.values(shelfLabelBoxes))
      expect(box.barsWidth).toBeGreaterThanOrEqual(minimumBarsWidth);
  });

  it('fits 3 × 8 tags of 2.75 × 1.25 in. on Letter with even insets', () => {
    const tag = shelfLabelBoxes.letter;
    expect(
      letterTagSheet.insetInline * 2 + letterTagSheet.columns * tag.width,
    ).toBe(letterPage.width);
    expect(
      letterTagSheet.insetBlock * 2 + letterTagSheet.rows * tag.height,
    ).toBe(letterPage.height);
  });

  it('draws a cut line at every column’s and row’s edge, across the grid', () => {
    const lines = cutLines();
    expect(lines).toHaveLength(4 + 9);
    expect(lines[0]).toEqual({ x1: 12, y1: 48, x2: 12, y2: 1008 });
    expect(lines[3]).toEqual({ x1: 804, y1: 48, x2: 804, y2: 1008 });
    expect(lines[4]).toEqual({ x1: 12, y1: 48, x2: 804, y2: 48 });
    expect(lines.at(-1)).toEqual({ x1: 12, y1: 1008, x2: 804, y2: 1008 });
  });

  it('rules 8 inches across and 10 down, an eighth a tick, the inches numbered', () => {
    const across = ruler('across');
    expect(across.ticks).toHaveLength(8 * 8 + 1);
    expect(across.numbers.map((number) => number.text)).toEqual([
      '0',
      '1',
      '2',
      '3',
      '4',
      '5',
      '6',
      '7',
      '8',
    ]);
    expect(across.numbers[1]!.x - across.numbers[0]!.x).toBe(96);
    // An inch's tick is the longest, an eighth's the shortest.
    expect(across.ticks[8]!.y1 - across.ticks[8]!.y2).toBeCloseTo(
      labelSheetMarks.tick.inch * 96,
    );
    expect(across.ticks[1]!.y1 - across.ticks[1]!.y2).toBeCloseTo(
      labelSheetMarks.tick.eighth * 96,
    );
    const down = ruler('down');
    expect(down.ticks).toHaveLength(10 * 8 + 1);
    // The side ruler's numbers sit beside it, lifted clear of a cut line.
    expect(down.numbers.at(-1)).toEqual({ x: 34.08, y: 1000.32, text: '10' });
  });

  it('pages labels from a start position, 24 positions a page', () => {
    const pages = tagPages(['a', 'b', 'c'], 23);
    expect(pages).toHaveLength(2);
    expect(pages[0]!.slice(20)).toEqual([null, null, 'a', 'b']);
    expect(pages[1]!.slice(0, 2)).toEqual(['c', null]);
    expect(pages[1]).toHaveLength(24);
    expect(tagPages([], 1)).toEqual([Array.from({ length: 24 }, () => null)]);
  });
});

describe('LabelSheet', () => {
  it('lays out tags on Letter pages from the start position, the skipped ones hatched', () => {
    render(
      <LabelSheet aria-label="Shelf tags" start={4}>
        {tags(23)}
      </LabelSheet>,
    );
    const sheet = screen.getByRole('group', { name: 'Shelf tags' });
    expect(sheet.className).toBe('sw-label-sheet');
    // jsdom lays nothing out, so the stage does not scroll: no tab stop.
    expect(sheet.hasAttribute('tabindex')).toBe(false);
    const pages = sheet.querySelectorAll('.sw-label-sheet-page');
    expect(pages).toHaveLength(2);
    const cells = pages[0]!.querySelectorAll('.sw-label-sheet-cell');
    expect(cells).toHaveLength(24);
    expect([...cells].slice(0, 4).map((cell) => cell.className)).toEqual([
      'sw-label-sheet-cell sw-label-sheet-skip',
      'sw-label-sheet-cell sw-label-sheet-skip',
      'sw-label-sheet-cell sw-label-sheet-skip',
      'sw-label-sheet-cell',
    ]);
    expect(cells[3]!.textContent).toContain('Tag 1');
    expect(pages[1]!.querySelectorAll('.sw-shelf-label')).toHaveLength(2);
    expect(pages[1]!.querySelector('.sw-label-sheet-skip')).toBeNull();
    expect(
      pages[0]!
        .querySelector('svg.sw-label-sheet-cuts')!
        .getAttribute('viewBox'),
    ).toBe('0 0 816 1056');
  });

  it('prints a sign a page and the test sheet’s rulers and note', () => {
    render(
      <>
        <LabelSheet aria-label="Signs" layout="signs">
          {[
            <ShelfLabel
              key="a"
              flag="SALE"
              name="Milk"
              price={{ amount: '3.79' }}
            />,
            <ShelfLabel key="b" deal="2 for $5.00" name="Tortillas" />,
          ]}
        </LabelSheet>
        <LabelSheet
          aria-label="Test sheet"
          layout="test"
          note="Measure 1 in."
        />
      </>,
    );
    const signs = screen.getByRole('group', { name: 'Signs' });
    expect(signs.querySelectorAll('.sw-label-sheet-sign-page')).toHaveLength(2);
    const test = screen.getByRole('group', { name: 'Test sheet' });
    expect(test.querySelector('svg.sw-label-sheet-ruler text')).not.toBeNull();
    expect(test.querySelector('svg.sw-label-sheet-cuts')).not.toBeNull();
    expect(test.querySelector('.sw-label-sheet-note')!.textContent).toBe(
      'Measure 1 in.',
    );
  });

  it('puts a copy that prints alone at the end of body, in the light theme', () => {
    render(
      <LabelSheet aria-label="Shelf tags" printOnly>
        {tags(2)}
      </LabelSheet>,
    );
    const copy = document.body.lastElementChild!;
    expect(copy.className).toBe('sw-label-print');
    expect(copy.getAttribute('data-theme')).toBe('light');
    expect(copy.getAttribute('aria-hidden')).toBe('true');
    expect(copy.querySelectorAll('.sw-shelf-label')).toHaveLength(2);
    cleanup();
    expect(document.querySelector('.sw-label-print')).toBeNull();
  });

  it('opens fragments, so each of their labels takes a position', () => {
    render(
      <LabelSheet aria-label="Shelf tags">
        <>{tags(2)}</>
        <>
          <>{tags(1)}</>
        </>
      </LabelSheet>,
    );
    const cells = screen
      .getByRole('group', { name: 'Shelf tags' })
      .querySelectorAll('.sw-label-sheet-cell');
    expect(
      [...cells]
        .slice(0, 4)
        .map((cell) => cell.querySelectorAll('article').length),
    ).toEqual([1, 1, 1, 0]);
  });

  it('prints every sheet marked printOnly, each a copy at the end of body in mount order', () => {
    render(
      <>
        <LabelSheet aria-label="Shelf tags" printOnly>
          {tags(1)}
        </LabelSheet>
        <LabelSheet aria-label="Test sheet" layout="test" printOnly />
      </>,
    );
    const copies = document.querySelectorAll('body > .sw-label-print');
    expect(copies).toHaveLength(2);
    expect(copies[0]!.querySelector('.sw-shelf-label')).not.toBeNull();
    expect(copies[1]!.querySelector('.sw-label-sheet-ruler')).not.toBeNull();
  });

  it('refuses what it cannot lay out', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<LabelSheet aria-label="Tags" start={25} />)).toThrow(
      'LabelSheet start is a position from 1 to 24',
    );
    expect(() =>
      render(<LabelSheet aria-label="Signs" layout="signs" start={2} />),
    ).toThrow('LabelSheet start is for a sheet of tags');
    expect(() =>
      render(<LabelSheet aria-label="Tags" note="Measure" />),
    ).toThrow('LabelSheet note is words on the test sheet');
    expect(() =>
      render(
        <LabelSheet aria-label="Test" layout="test">
          {tags(1)}
        </LabelSheet>,
      ),
    ).toThrow('The LabelSheet test sheet holds no labels');
    expect(() =>
      render(<LabelSheet aria-label="Tags" layout={'a4' as never} />),
    ).toThrow('Unknown LabelSheet layout: a4');
  });
});

describe('LabelSheet CSS', () => {
  const css = generateStylesheet();

  it('sets its own named page to Letter with no margin, never the document’s', () => {
    expect(css).toContain(
      '@page sw-label-sheet {\n  margin: 0;\n  size: letter;\n}',
    );
    expect(css).not.toMatch(/@page\s*\{/);
    expect(css).toContain(
      '.sw-label-print .sw-label-sheet-page {\n    box-shadow: none;\n    break-after: page;\n    page: sw-label-sheet;\n  }',
    );
  });

  it('prints the copy alone and keeps it laid out, unseen, on screen', () => {
    expect(css).toMatch(
      /\.sw-label-print \{\n {2}block-size: 1px;\n {2}clip-path: inset\(50%\);[^}]*visibility: hidden;\n\}/,
    );
    expect(css).not.toContain('.sw-label-print { display: none; }');
    expect(css).toContain(
      '@media print {\n  body:has(> .sw-label-print) > :not(.sw-label-print) { display: none; }',
    );
    expect(css).toMatch(
      /@media print \{[^@]*\.sw-label-print \{\n {4}block-size: auto;[^}]*position: static;\n {4}visibility: visible;/,
    );
  });

  it('sets the ruler’s numbers and the note in print points from the geometry', () => {
    expect(css).toContain('.sw-label-sheet-ruler text { font-size: 8pt; }');
    expect(css).toMatch(
      /\.sw-label-sheet-note \{\n {2}font-size: 9pt;\n {2}inset-block-end: 0\.2in;/,
    );
  });

  it('lays the page and the grid out in inches', () => {
    expect(css).toMatch(
      /\.sw-label-sheet-page \{[^}]*height: 11in;[^}]*width: 8\.5in;/,
    );
    expect(css).toMatch(
      /\.sw-label-sheet-grid \{[^}]*grid-auto-rows: 1\.25in;\n {2}grid-template-columns: repeat\(3, 2\.75in\);\n {2}inset-block-start: 0\.5in;\n {2}inset-inline-start: 0\.125in;/,
    );
  });

  it('marks a skipped position in forced colours, where the hatch drops', () => {
    expect(css).toMatch(
      /@media \(forced-colors: active\) \{[^@]*\.sw-label-sheet-skip \{\n {4}outline: 2px dashed CanvasText;/,
    );
  });

  it('takes every print measure from label-geometry.ts: no point or inch typed in a label generator', () => {
    // The package's folder is the working folder of its tests.
    const folder = join(process.cwd(), 'src', 'css');
    const generators = readdirSync(folder).filter(
      (file) =>
        /^(css-shelf-label|css-label-sheet|shelf-label-classes)/.test(file) &&
        !file.endsWith('.test.ts'),
    );
    expect(generators.length).toBeGreaterThanOrEqual(6);
    for (const file of generators) {
      const source = readFileSync(join(folder, file), 'utf8');
      // A typed number (`12pt`, `.5pt`), or a template slot followed by a unit (`${x}pt`).
      expect(source.match(/(\d*\.?\d+|\})(pt|in)\b/g), file).toBeNull();
    }
  });

  it('adds its classes to the catalog', () => {
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining([
        'sw-label-sheet',
        'sw-label-print',
        'sw-label-sheet-page',
        'sw-label-sheet-skip',
        'sw-label-sheet-cuts',
        'sw-label-sheet-ruler',
      ]),
    );
  });
});
