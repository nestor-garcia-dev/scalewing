import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import {
  FigureChange,
  type FigureChangeProps,
  Table,
  TableBody,
  TableCell,
  TableRow,
  figureChangeDirections,
  figureChangeVariants,
} from './index.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => cleanup());

function draw(props: FigureChangeProps) {
  const { container } = render(<FigureChange {...props} />);
  return container.firstElementChild as HTMLElement;
}

/** The words a screen reader gets: every text but the decorative arrows. */
function spoken(element: HTMLElement): string {
  const copy = element.cloneNode(true) as HTMLElement;
  copy
    .querySelectorAll('[aria-hidden="true"]')
    .forEach((node) => node.remove());
  return copy.textContent!.replace(/\s+/g, ' ').trim();
}

/** The words drawn: every text but the visually hidden ones. */
function drawn(element: HTMLElement): string {
  const copy = element.cloneNode(true) as HTMLElement;
  copy.querySelectorAll('.sw-sr-only').forEach((node) => node.remove());
  return copy.textContent!.replace(/\s+/g, ' ').trim();
}

describe('FigureChange arrow', () => {
  it('draws the old figure, an arrow and the new one, and says the direction', () => {
    const change = draw({
      from: '14.40',
      to: '13.20',
      direction: 'down',
      directionLabel: 'Down',
      fromLabel: 'from',
      toLabel: 'to',
    });
    expect(change.className).toBe(
      'sw-figure-change sw-figure-change-arrow sw-figure-change-down',
    );
    expect(drawn(change)).toBe('14.40 → 13.20');
    expect(spoken(change)).toBe('Down from 14.40 to 13.20');
    expect(change.querySelector('.sw-figure-change-to')!.textContent).toBe(
      '13.20',
    );
    expect(change.querySelector('s')).toBeNull();
  });

  it('draws a change with no direction without a tone, its figures said with their words', () => {
    const change = draw({
      from: '25%',
      to: '18%',
      fromLabel: 'from',
      toLabel: 'to',
    });
    expect(change.className).toBe('sw-figure-change sw-figure-change-arrow');
    expect(spoken(change)).toBe('from 25% to 18%');
  });
});

describe('FigureChange was', () => {
  it('is one line: an up arrow, the word and the old figure, the direction said', () => {
    const change = draw({
      variant: 'was',
      from: '18.00',
      wasLabel: 'was',
      direction: 'up',
      directionLabel: 'Went up',
      id: 'cost-was',
    });
    expect(change.id).toBe('cost-was');
    expect(change.className).toBe(
      'sw-figure-change sw-figure-change-was sw-figure-change-up',
    );
    expect(drawn(change)).toBe('↑ was 18.00');
    expect(spoken(change)).toBe('Went up was 18.00');
  });

  it('draws a down arrow, and none with no direction', () => {
    expect(
      drawn(
        draw({
          variant: 'was',
          from: '1.09',
          wasLabel: 'was',
          direction: 'down',
          directionLabel: 'Down',
        }),
      ),
    ).toBe('↓ was 1.09');
    cleanup();
    expect(drawn(draw({ variant: 'was', from: '1.09', wasLabel: 'era' }))).toBe(
      'era 1.09',
    );
  });
});

describe('FigureChange struck', () => {
  it('strikes the old figure in an s and draws the new one in bold', () => {
    const change = draw({
      variant: 'struck',
      from: '5.49',
      to: '4.49',
      fromLabel: 'Regular',
      toLabel: 'now',
    });
    expect(change.querySelector('s.sw-figure-change-from')!.textContent).toBe(
      '5.49',
    );
    expect(change.querySelector('.sw-figure-change-sign')).toBeNull();
    expect(drawn(change)).toBe('5.49 4.49');
    expect(spoken(change)).toBe('Regular 5.49 now 4.49');
  });
});

describe('FigureChange in a table', () => {
  it('sits inline in a numeric cell', () => {
    render(
      <Table aria-label="Price changes">
        <TableBody>
          <TableRow>
            <TableCell>Grey heron</TableCell>
            <TableCell numeric>
              <FigureChange
                direction="down"
                directionLabel="Down"
                from="14.40"
                fromLabel="from"
                to="13.20"
                toLabel="to"
              />
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>,
    );
    const cell = document.querySelector('td.sw-table-numeric')!;
    expect(cell.firstElementChild!.tagName).toBe('SPAN');
    expect(cell.querySelector('div, p')).toBeNull();
  });
});

describe('FigureChange refuses what it cannot draw', () => {
  const base = { from: '1.00', to: '2.00', fromLabel: 'from', toLabel: 'to' };
  it.each<[string, unknown]>([
    ['an unknown variant', { ...base, variant: 'bar' }],
    ['a blank from', { ...base, from: ' ' }],
    ['arrow with no to', { from: '1.00', fromLabel: 'from', toLabel: 'to' }],
    [
      'struck with no to',
      { variant: 'struck', from: '1.00', fromLabel: 'a', toLabel: 'b' },
    ],
    [
      'was with a to',
      { variant: 'was', wasLabel: 'was', from: '1.00', to: '2.00' },
    ],
    ['was with no wasLabel', { variant: 'was', from: '1.00' }],
    ['a wasLabel on arrow', { ...base, wasLabel: 'was' }],
    ['a blank wasLabel', { variant: 'was', from: '1.00', wasLabel: ' ' }],
    [
      'a fromLabel on was',
      { variant: 'was', from: '1.00', wasLabel: 'was', fromLabel: 'from' },
    ],
    ['a blank toLabel', { ...base, toLabel: '' }],
    [
      'struck with no words for its figures',
      { variant: 'struck', from: '1.00', to: '2.00' },
    ],
    [
      'struck with one word',
      { variant: 'struck', from: '1.00', to: '2.00', fromLabel: 'Regular' },
    ],
    ['arrow with no direction and no words', { from: '1.00', to: '2.00' }],
    [
      'arrow with a direction and no words for its figures',
      { from: '1.00', to: '2.00', direction: 'down', directionLabel: 'Down' },
    ],
    ['arrow with one word', { from: '1.00', to: '2.00', toLabel: 'to' }],
    ['a direction with no words', { ...base, direction: 'up' }],
    ['words with no direction', { ...base, directionLabel: 'Up' }],
    [
      'an unknown direction',
      { ...base, direction: 'left', directionLabel: 'Left' },
    ],
    [
      'blank direction words',
      { ...base, direction: 'up', directionLabel: ' ' },
    ],
  ])('%s', (_, props) => {
    expect(() =>
      render(<FigureChange {...(props as FigureChangeProps)} />),
    ).toThrow(RangeError);
  });
});

describe('FigureChange CSS', () => {
  const css = generateStylesheet();

  it('lists its classes', () => {
    expect(figureChangeVariants).toEqual(['arrow', 'was', 'struck']);
    expect(figureChangeDirections).toEqual(['up', 'down']);
    expect(utilityClassCatalog()).toEqual(
      expect.arrayContaining([
        'sw-figure-change',
        'sw-figure-change-arrow',
        'sw-figure-change-was',
        'sw-figure-change-struck',
        'sw-figure-change-up',
        'sw-figure-change-down',
        'sw-figure-change-from',
        'sw-figure-change-to',
        'sw-figure-change-sign',
      ]),
    );
  });

  it('draws up in amber and down in green, on the new figure and the was line', () => {
    expect(css).toContain(
      '.sw-figure-change-up .sw-figure-change-to,\n.sw-figure-change-up.sw-figure-change-was {\n  color: var(--sw-color-warning);\n}',
    );
    expect(css).toContain(
      '.sw-figure-change-down .sw-figure-change-to,\n.sw-figure-change-down.sw-figure-change-was {\n  color: var(--sw-color-success);\n}',
    );
  });

  it('strikes the old figure, keeps one line and mirrors the arrow right to left', () => {
    expect(css).toContain(
      '.sw-figure-change-struck .sw-figure-change-from {\n  text-decoration: line-through;',
    );
    expect(css).toContain(
      '.sw-figure-change {\n  font-variant-numeric: tabular-nums;\n  white-space: nowrap;',
    );
    expect(css).toContain(
      "[dir='rtl'] .sw-figure-change-arrow .sw-figure-change-sign {\n  transform: scaleX(-1);",
    );
  });
});
