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
    const first =
      '.sw-table-flush :is(th, td):first-child {\n  padding-inline-start: 0;\n}';
    const last =
      '.sw-table-flush :is(th, td):last-child {\n  padding-inline-end: 0;\n}';
    expect(css.indexOf(first)).toBeGreaterThan(
      css.indexOf('.sw-table-compact th,'),
    );
    expect(css).toContain(last);
  });

  it('wraps text cells, a min column too, and keeps only figures on one line', () => {
    const figures =
      '.sw-table-flush .sw-table-numeric {\n  white-space: nowrap;\n}';
    const text =
      '.sw-table-flush .sw-table-col-min:not(.sw-table-numeric) {\n  white-space: normal;\n  width: auto;\n}';
    expect(css).toContain(figures);
    // After the min column's own one-line rule, which it outranks.
    expect(css.indexOf(text)).toBeGreaterThan(
      css.indexOf('.sw-table .sw-table-col-min {'),
    );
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
