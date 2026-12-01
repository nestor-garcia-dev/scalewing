import { cleanup, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import { FigureStrip } from './components/FigureStrip.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';
import { type FigureStripColumn } from './figure-strip-input.js';

afterEach(() => cleanup());

const css = generateStylesheet();

const week: FigureStripColumn = {
  label: 'This week',
  span: 'Mon–Sat',
  value: '1,240',
  change: {
    value: '+5.3%',
    direction: 'up',
    tone: 'success',
    detail: '1,178 last year',
  },
  secondary: {
    label: 'Fledged',
    values: ['812', '65.5%'],
    change: { value: '+0.4 pts', direction: 'up', tone: 'success' },
  },
};
const day: FigureStripColumn = { label: 'Sat, Nov 28', value: '310' };

describe('FigureStrip', () => {
  it('draws one card of columns, each a group named by its label', () => {
    render(
      <FigureStrip
        aria-label="Sightings"
        columns={[day, week]}
        footer="Compared with last year, same weekdays"
      />,
    );
    const strip = screen.getByRole('region', { name: 'Sightings' });
    expect(strip.className).toBe('sw-figure-strip');
    expect(strip.firstElementChild!.className).toBe(
      'sw-figure-strip-columns sw-figure-strip-columns-2',
    );
    const column = screen.getByRole('group', { name: 'This week · Mon–Sat' });
    expect(within(column).getByText('1,240').className).toContain(
      'sw-figure-strip-value',
    );
    expect(within(column).getByText('65.5%').className).toContain(
      'sw-figure-strip-secondary-value',
    );
    expect(within(column).getByText('+0.4 pts')).toBeTruthy();
    expect(
      screen.getByText('Compared with last year, same weekdays').className,
    ).toBe('sw-figure-strip-footer');
  });

  it('marks a single column to fill the width, and leaves out an empty footer', () => {
    render(<FigureStrip aria-label="Total" columns={[week]} footer="" />);
    const strip = screen.getByRole('region', { name: 'Total' });
    expect(strip.className).toBe('sw-figure-strip sw-figure-strip-single');
    expect(strip.querySelector('.sw-figure-strip-footer')).toBeNull();
  });

  it('refuses no columns, more than four, blank words and too many secondary figures', () => {
    expect(() => render(<FigureStrip columns={[]} />)).toThrow(
      'FigureStrip columns must number 1 to 4; received 0',
    );
    expect(() =>
      render(<FigureStrip columns={[day, day, day, day, day]} />),
    ).toThrow(RangeError);
    expect(() =>
      render(<FigureStrip columns={[{ label: 'Day', value: '' }]} />),
    ).toThrow('FigureStrip column label and value must not be empty');
    expect(() =>
      render(
        <FigureStrip
          columns={[
            { ...day, secondary: { label: 'M', values: ['1', '2', '3'] } },
          ]}
        />,
      ),
    ).toThrow('FigureStrip secondary values must number at most 2');
    expect(() =>
      render(
        <FigureStrip
          columns={[{ ...day, change: { value: '+1', tone: 'loud' as never } }]}
        />,
      ),
    ).toThrow(RangeError);
  });

  it('lines every column up by subgrid, and stacks columns as rows below md', () => {
    expect(css).toMatch(
      /\.sw-figure-strip-column \{[^}]*grid-row: span 4;\n {2}grid-template-rows: subgrid;/,
    );
    expect(css).toContain(
      '.sw-figure-strip-column + .sw-figure-strip-column {\n  border-inline-start: 1px solid var(--sw-color-border);\n}',
    );
    expect(css).toContain(
      '@media not all and (min-width: 48rem) {\n  .sw-figure-strip-columns { display: block; }',
    );
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining(['sw-figure-strip', 'sw-figure-strip-single']),
    );
  });
});
