import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';

import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from './components/Table.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';

afterEach(() => cleanup());

const css = generateStylesheet();

type CssRule = {
  index: number;
  selector: string;
  declarations: Record<string, string>;
};

/** The stylesheet's innermost rules in order, comments dropped, a media block's rules among them. */
const rules: CssRule[] = [
  ...css.replaceAll(/\/\*[\s\S]*?\*\//g, '').matchAll(/([^{}]+)\{([^{}]*)\}/g),
].map(([, selector, body], index) => ({
  index,
  selector: selector!.trim(),
  declarations: Object.fromEntries(
    body!
      .split(';')
      .map((declaration) => declaration.trim())
      .filter(Boolean)
      .map((declaration) => {
        const colon = declaration.indexOf(':');
        return [
          declaration.slice(0, colon).trim(),
          declaration.slice(colon + 1).trim(),
        ];
      }),
  ),
}));

/** The first rule whose selector is exactly `selector`. */
function ruleOf(selector: string): CssRule {
  const rule = rules.find((candidate) => candidate.selector === selector);
  if (!rule) throw new Error(`No rule for ${selector}`);
  return rule;
}

function WeeksTable({ flush }: { flush?: boolean }) {
  return (
    <Table aria-label="Sightings by week" flush={flush}>
      <TableHeader>
        <TableRow>
          <TableCell as="th" rowSpan={2} scope="col">
            Species
          </TableCell>
          <TableCell as="th" colSpan={2} scope="colgroup">
            Week of
          </TableCell>
        </TableRow>
        <TableRow>
          <TableCell as="th" numeric scope="col">
            Sep 1
          </TableCell>
          <TableCell as="th" numeric scope="col">
            Sep 8
          </TableCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableCell>Grey heron</TableCell>
          <TableCell numeric>4</TableCell>
          <TableCell numeric>6</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

describe('Table flush', () => {
  it('adds no class by default and its class when set', () => {
    render(<WeeksTable />);
    expect(screen.getByRole('table').className).not.toContain('sw-table-flush');
    cleanup();
    render(<WeeksTable flush />);
    expect(screen.getByRole('table').className).toContain('sw-table-flush');
    expect(utilityClassCatalog()).toContain('sw-table-flush');
  });

  it('drops the first and last cells inline padding after the density rules', () => {
    const first = ruleOf('.sw-table-flush :is(th, td):first-child');
    expect(first.declarations).toEqual({ 'padding-inline-start': '0' });
    expect(first.index).toBeGreaterThan(
      rules.findIndex((rule) =>
        rule.selector.startsWith('.sw-table-compact th,'),
      ),
    );
    expect(
      ruleOf('.sw-table-flush :is(th, td):last-child').declarations,
    ).toEqual({ 'padding-inline-end': '0' });
  });

  it('wraps text cells, a min column too, and leaves figures as in any table', () => {
    const text = ruleOf(
      '.sw-table-flush .sw-table-col-min:not(.sw-table-numeric)',
    );
    expect(text.declarations).toEqual({
      'white-space': 'normal',
      width: 'auto',
    });
    // After the min column's own one-line rule, which it outranks.
    expect(text.index).toBeGreaterThan(
      ruleOf('.sw-table .sw-table-col-min').index,
    );
    // 2.0.0 kept every figure on one line in a flush table, which widened
    // tables whose figures or headers need two lines; none does now.
    const flushNowrap = rules.filter(
      (rule) =>
        rule.selector.includes('.sw-table-flush') &&
        rule.declarations['white-space'] === 'nowrap',
    );
    expect(flushNowrap).toEqual([]);
  });

  it('keeps a sort button inside the cell at a flush edge, so it never widens the table', () => {
    expect(
      ruleOf('.sw-table-flush th:first-child .sw-table-sort').declarations,
    ).toEqual({
      'margin-inline-start': '0',
      'padding-inline-start': '0',
    });
    expect(
      ruleOf('.sw-table-flush th:last-child .sw-table-sort').declarations,
    ).toEqual({
      'margin-inline-end': '0',
      'padding-inline-end': '0',
    });
    // The button reaches into the padding of every other cell.
    expect(ruleOf('.sw-table-sort').declarations['margin-inline']).toBe(
      'calc(-1 * var(--sw-space-1))',
    );
  });

  it('draws an edge sort button focus ring inside it, where the scroll region cannot clip it', () => {
    // It outranks the button's own outside ring on specificity.
    expect(ruleOf('.sw-table-sort:focus-visible').declarations).toMatchObject({
      outline: 'var(--sw-focus-ring-width) solid var(--sw-color-accent)',
      'outline-offset': 'var(--sw-focus-ring-offset)',
    });
    expect(
      ruleOf(
        '.sw-table-flush :is(th:first-child, th:last-child) .sw-table-sort:focus-visible',
      ).declarations,
    ).toEqual({ 'outline-offset': 'calc(-1 * var(--sw-focus-ring-width))' });
  });
});

describe('Table group headers', () => {
  it('names a group of columns with a colgroup header over them', () => {
    render(<WeeksTable />);
    const group = screen.getByRole('columnheader', { name: 'Week of' });
    expect(group.getAttribute('scope')).toBe('colgroup');
    expect(group.getAttribute('colspan')).toBe('2');
    expect(
      screen
        .getByRole('columnheader', { name: 'Species' })
        .getAttribute('rowspan'),
    ).toBe('2');
  });

  it('centres a group header and sets a two-row header on the lower line', () => {
    expect(css).toContain(
      ".sw-table th[scope='colgroup'] {\n  text-align: center;\n}",
    );
    expect(css).toContain(
      '.sw-table thead th[rowspan] {\n  vertical-align: bottom;\n}',
    );
  });
});

describe('Table sort marks', () => {
  it('shows an unsorted column pair only on hover or focus where a pointer hovers', () => {
    expect(css).toContain(
      '@media (hover: hover) {\n  .sw-table-sort-none { opacity: 0; }\n  .sw-table-sort:is(:hover, :focus-visible) .sw-table-sort-none { opacity: var(--sw-quiet-opacity); }\n}',
    );
    // Forced colours keep the pair, after the hover rule.
    expect(css.indexOf('.sw-table-sort-none { opacity: 1; }')).toBeGreaterThan(
      css.indexOf('.sw-table-sort-none { opacity: 0; }'),
    );
  });
});
