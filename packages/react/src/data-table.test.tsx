import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { DataTable, dataTableMaxRows } from './components/DataTable.js';
import { generateStylesheet, utilityClassCatalog } from './css/stylesheet.js';
import {
  base,
  columns,
  labels,
  pages,
  type Sighting,
  sightings,
  stubWidth,
} from './data-table.test-support.js';

beforeEach(() => stubWidth(false));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const many = (count: number): Sighting[] =>
  Array.from({ length: count }, (_, index) => ({
    species: `Tern ${index + 1}`,
    count: index,
    site: 'Spit',
  }));

const total = { title: 'Total', value: '9' };

describe('DataTable on a wide screen', () => {
  it('draws a table named by its label, the first cell the row header, toned cells', () => {
    render(<DataTable {...base} rows={sightings} />);
    const table = screen.getByRole('table', { name: 'Sightings' });
    expect(table.className).toContain('sw-table');
    expect(screen.getByRole('rowheader', { name: 'Grey heron' }).tagName).toBe(
      'TH',
    );
    expect(screen.getByText('-3').className).toContain('sw-table-tone-danger');
    expect(screen.getByText('Count').closest('th')!.className).toContain(
      'sw-table-numeric',
    );
  });

  it('bounds a table with a total to 12 rows, its total pinned, and says so once it scrolls', () => {
    const { container } = render(
      <DataTable
        {...base}
        rows={many(dataTableMaxRows + 2)}
        scrollNote={{
          table: (count) => `${count} terns · the table scrolls`,
          list: (count) => `${count} terns · the list scrolls`,
        }}
        total={total}
      />,
    );
    expect(dataTableMaxRows).toBe(12);
    expect(container.querySelector('.sw-table-bounded')).not.toBeNull();
    expect(container.querySelector('tfoot')!.className).toBe(
      'sw-table-footer-sticky',
    );
    const totalRow = container.querySelector('tfoot tr')!;
    expect(totalRow.lastElementChild!.className).toContain(
      'sw-table-tone-success',
    );
    expect(screen.getByText('14 terns · the table scrolls')).toBeTruthy();
  });

  it('bounds a table without a total to maxRows too', () => {
    const { container } = render(
      <DataTable {...base} rows={many(dataTableMaxRows + 1)} />,
    );
    expect(container.querySelector('.sw-table-bounded')).not.toBeNull();
    expect(container.querySelector('tfoot')).toBeNull();
  });

  it('tones the first column total and sets it numeric, as the others', () => {
    const { container } = render(
      <DataTable
        {...base}
        columns={[
          { ...columns[0]!, numeric: true, totalTone: 'accent' },
          columns[1]!,
        ]}
        rows={sightings}
        total={total}
      />,
    );
    const first = container.querySelector('tfoot th')!;
    expect(first.getAttribute('scope')).toBe('row');
    expect(first.className).toContain('sw-table-tone-accent');
    expect(first.className).toContain('sw-table-numeric');
  });

  it('draws no total row without a total and no scroll line while the rows fit', () => {
    const { container } = render(
      <DataTable
        {...base}
        maxRows={4}
        rows={sightings}
        scrollNote={{ table: () => 'scrolls', list: () => 'scrolls' }}
      />,
    );
    expect(container.querySelector('tfoot')).toBeNull();
    expect(screen.queryByText('scrolls')).toBeNull();
  });

  it('sits flush with inCard as in 1.78.0, flush deciding on its own when given', () => {
    const table = () => screen.getByRole('table').className;
    const { rerender } = render(
      <DataTable {...base} columnRules inCard rows={sightings} />,
    );
    expect(table()).toContain('sw-table-flush');
    expect(table()).toContain('sw-table-column-rules');
    rerender(<DataTable {...base} flush={false} inCard rows={sightings} />);
    expect(table()).not.toContain('sw-table-flush');
    rerender(<DataTable {...base} flush rows={sightings} />);
    expect(table()).toContain('sw-table-flush');
    rerender(<DataTable {...base} rows={sightings} />);
    expect(table()).not.toContain('sw-table-flush');
  });

  it('aligns the wide table as Table verticalAlign, middle left out, on a total and a page', () => {
    const table = () => screen.getByRole('table').className;
    const { rerender } = render(<DataTable {...base} rows={sightings} />);
    expect(table()).not.toMatch(/sw-table-(top|baseline)/);
    rerender(<DataTable {...base} rows={sightings} verticalAlign="baseline" />);
    expect(table()).toContain('sw-table-baseline');
    rerender(
      <DataTable
        {...base}
        rows={sightings}
        total={total}
        verticalAlign="top"
      />,
    );
    expect(table()).toContain('sw-table-top');
    rerender(
      <DataTable
        {...base}
        error={null}
        labels={labels}
        loading={null}
        pages={pages()}
        rangeLabel={() => 'range'}
        verticalAlign="baseline"
      />,
    );
    expect(table()).toContain('sw-table-baseline');
    // A phone lists its rows: no table, and nothing reads the alignment.
    cleanup();
    stubWidth(true);
    const { container } = render(
      <DataTable {...base} rows={sightings} verticalAlign="baseline" />,
    );
    expect(screen.queryByRole('table')).toBeNull();
    expect(container.innerHTML).not.toContain('sw-table-baseline');
    cleanup();
    stubWidth(false);
    expect(() =>
      render(
        // @ts-expect-error not an alignment.
        <DataTable {...base} rows={sightings} verticalAlign="bottom" />,
      ),
    ).toThrow(RangeError);
  });

  it('puts no row prop on the table element', () => {
    // React drops a function prop on a DOM element with an error, so both count.
    const error = vi
      .spyOn(console, 'error')
      .mockImplementation(() => undefined);
    const onOpen = vi.fn();
    const { rerender } = render(
      <DataTable
        {...base}
        flush
        inCard
        onOpen={onOpen}
        rowNote={() => 'Note'}
        rows={sightings}
        total={total}
      />,
    );
    const names = () =>
      [...screen.getByRole('table').attributes].map((attribute) =>
        attribute.name.toLowerCase(),
      );
    const allowed = ['aria-label', 'class'];
    expect(names().filter((name) => !allowed.includes(name))).toEqual([]);
    rerender(
      <DataTable
        {...base}
        error={null}
        labels={labels}
        loading={null}
        pages={pages()}
        rangeLabel={() => 'range'}
      />,
    );
    expect(names().filter((name) => !allowed.includes(name))).toEqual([]);
    expect(error).not.toHaveBeenCalled();
  });

  it('presses a whole row with onOpen and keeps hidden and sortable headings', () => {
    const onOpen = vi.fn();
    const onSort = vi.fn();
    render(
      <DataTable
        {...base}
        columns={[
          { ...columns[0]!, sort: 'ascending', onSort },
          { ...columns[1]!, headerHidden: true },
        ]}
        onOpen={onOpen}
        rows={sightings}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Grey heron' }));
    expect(onOpen).toHaveBeenCalledWith(sightings[0]);
    fireEvent.click(screen.getByRole('button', { name: /Species/ }));
    expect(onSort).toHaveBeenCalled();
    expect(screen.getByText('Count').className).toBe('sw-sr-only');
  });

  it('draws a row note across the row under it, as the row description', () => {
    render(
      <DataTable
        {...base}
        rowNote={(row) =>
          row.count < 0 ? 'Count again before dusk.' : undefined
        }
        rows={sightings}
      />,
    );
    const note = screen.getByText('Count again before dusk.');
    expect(note.tagName).toBe('TD');
    expect(note.getAttribute('colspan')).toBe('2');
    expect(note.parentElement!.className).toBe('sw-table-note');
    const [, heron, avocet] = screen.getAllByRole('row');
    expect(heron!.hasAttribute('aria-describedby')).toBe(false);
    expect(avocet!.className).toContain('sw-table-row-noted');
    expect(avocet!.getAttribute('aria-describedby')).toBe(note.id);
  });

  it('says it is empty in muted words', () => {
    render(<DataTable {...base} rows={[]} />);
    expect(screen.getByText('No sightings yet.').style.color).toBe(
      'var(--sw-color-muted)',
    );
    expect(screen.queryByRole('table')).toBeNull();
  });
});

describe('DataTable a page at a time on a wide screen', () => {
  const paged = {
    ...base,
    labels,
    rangeLabel: (first: number, last: number, all: number) =>
      `${first}–${last} of ${all} sightings`,
    loading: <p>Reading sightings…</p>,
    error: <p role="alert">Could not read sightings.</p>,
  };

  it('pins the header to the page and steps with Pagination in the consumer words', () => {
    const list = pages();
    render(<DataTable {...paged} pages={list} />);
    expect(screen.getByRole('table').className).toContain(
      'sw-table-sticky-page',
    );
    expect(screen.getByText('1–2 of 60 sightings')).toBeTruthy();
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(list.goTo).toHaveBeenCalledWith(2);
    expect(screen.getByRole('navigation', { name: 'Sightings' })).toBeTruthy();
  });

  it('shows no steps when the list fits one page', () => {
    render(
      <DataTable
        {...paged}
        pages={pages({ pageCount: 1, hasMore: false, total: 2 })}
      />,
    );
    expect(screen.getByRole('table')).toBeTruthy();
    expect(screen.queryByRole('navigation')).toBeNull();
    expect(screen.queryByText('1–2 of 2 sightings')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Next page' })).toBeNull();
  });

  it('shows the consumer loading and error for the first page', () => {
    const { rerender } = render(
      <DataTable {...paged} pages={pages({ status: 'loading' })} />,
    );
    expect(screen.getByText('Reading sightings…')).toBeTruthy();
    rerender(<DataTable {...paged} pages={pages({ status: 'error' })} />);
    expect(screen.getByRole('alert').textContent).toBe(
      'Could not read sightings.',
    );
  });

  it('says a next page failed as an alert', () => {
    render(<DataTable {...paged} pages={pages({ more: 'failed' })} />);
    expect(screen.getByRole('alert').textContent).toBe('Could not read more.');
  });

  it('says an empty page in muted words', () => {
    render(<DataTable {...paged} pages={pages({ rows: [], listed: [] })} />);
    expect(screen.getByText('No sightings yet.')).toBeTruthy();
  });
});

describe('the row note classes', () => {
  it('are generated and in the catalog', () => {
    const css = generateStylesheet();
    expect(css).toContain(
      '.sw-table .sw-table-row-noted > :is(th, td) {\n  border-bottom: 0;',
    );
    expect(css).toContain('.sw-table .sw-table-note > td {');
    expect(css).toContain('.sw-list-row-note {');
    for (const name of [
      'sw-table-row-noted',
      'sw-table-note',
      'sw-list-row-note',
    ])
      expect(utilityClassCatalog()).toContain(name);
  });
});
