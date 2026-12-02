import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { DataTable, type DataTableColumn } from './components/DataTable.js';
import {
  base,
  type Sighting,
  sightings,
  stubWidth,
} from './data-table.test-support.js';

beforeEach(() => stubWidth(true));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const species: DataTableColumn<Sighting> = {
  id: 'species',
  header: 'Species',
  phone: 'title',
  cell: (row) => row.species,
  total: 'All sightings',
};
const site: DataTableColumn<Sighting> = {
  id: 'site',
  header: 'Site',
  phone: 'subtitle',
  cell: (row) => row.site,
};
const count: DataTableColumn<Sighting> = {
  id: 'count',
  header: 'Count',
  numeric: true,
  phone: 'figure',
  cell: (row) => String(row.count),
  tone: (row) => (row.count < 0 ? 'danger' : undefined),
  total: '9',
  totalTone: 'success',
};
const twice: DataTableColumn<Sighting> = {
  id: 'twice',
  header: 'Counted twice',
  phoneLabel: 'Twice',
  numeric: true,
  phone: 'fact',
  cell: (row) => String(row.count * 2),
  total: '18',
};
const roleColumns = [species, site, count, twice];
/** The table's name, rows' key and empty words, with no columns or listRow. */
const named = {
  'aria-label': base['aria-label'],
  rowKey: base.rowKey,
  empty: base.empty,
};

function rowOf(title: string): Element {
  return screen.getByText(title).closest('.sw-list-row')!;
}

describe('DataTable phone roles', () => {
  it('builds each row from its columns: title, subtitle, a toned figure, labelled facts', () => {
    render(<DataTable {...named} columns={roleColumns} rows={sightings} />);
    const avocet = rowOf('Avocet');
    expect(avocet.querySelector('.sw-list-row-detail')!.textContent).toBe(
      'Lagoon',
    );
    expect(avocet.querySelector('.sw-list-row-value-danger')!.textContent).toBe(
      '-3',
    );
    expect(avocet.querySelector('.sw-list-row-fact')!.textContent).toBe(
      'Twice -6',
    );
  });

  it('draws the total row by the same roles, from the columns totals', () => {
    render(
      <DataTable
        {...named}
        columns={roleColumns}
        rows={sightings}
        total={{}}
      />,
    );
    const footer = document.querySelector('.sw-list-group-footer')!;
    expect(footer.querySelector('.sw-list-row-title')!.textContent).toBe(
      'All sightings',
    );
    expect(
      footer.querySelector('.sw-list-row-value-success')!.textContent,
    ).toBe('9');
    expect(footer.querySelector('.sw-list-row-fact')!.textContent).toBe(
      'Twice 18',
    );
  });

  it('names a total row whose title column has no total by total or the first column total', () => {
    const footerTitle = () =>
      document
        .querySelector('.sw-list-group-footer')!
        .querySelector('.sw-list-row-title')!.textContent;
    const { rerender } = render(
      <DataTable
        {...named}
        columns={[{ ...species, total: undefined }, count]}
        rows={sightings}
        total={{ title: 'Every bird' }}
      />,
    );
    expect(footerTitle()).toBe('Every bird');
    rerender(
      <DataTable
        {...named}
        columns={[
          { ...site, phone: 'hidden', total: 'All sites' },
          { ...species, total: undefined },
          count,
        ]}
        rows={sightings}
        total={{}}
      />,
    );
    expect(footerTitle()).toBe('All sites');
  });

  it('takes a total title from total when the title column has no total, drawn on both widths', () => {
    for (const phone of [true, false]) {
      stubWidth(phone);
      render(
        <DataTable
          {...named}
          columns={[{ ...species, total: undefined }, count]}
          rows={sightings}
          total={{ title: 'Every bird' }}
        />,
      );
      expect(screen.getByText('Every bird')).toBeTruthy();
      if (!phone)
        expect(document.querySelector('tfoot th')!.textContent).toBe(
          'Every bird',
        );
      cleanup();
    }
  });

  it('draws a non-text first total as is on a wide screen, the total title on a phone', () => {
    for (const first of [0, <b key="mark">All</b>]) {
      const columns = [{ ...base.columns[0]!, total: first }, base.columns[1]!];
      stubWidth(false);
      render(
        <DataTable
          {...base}
          columns={columns}
          rows={sightings}
          total={{ title: 'Every bird' }}
        />,
      );
      const cell = document.querySelector('tfoot th')!;
      expect(cell.textContent).toBe(first === 0 ? '0' : 'All');
      expect(screen.queryByText('Every bird')).toBeNull();
      cleanup();
      stubWidth(true);
      render(
        <DataTable
          {...base}
          columns={columns}
          rows={sightings}
          total={{ title: 'Every bird' }}
        />,
      );
      expect(screen.getByText('Every bird')).toBeTruthy();
      cleanup();
    }
  });

  it('refuses a total whose only name is a non-text first total, on both widths', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    for (const first of [0, <b key="mark">All</b>])
      for (const phone of [true, false]) {
        stubWidth(phone);
        expect(() =>
          render(
            <DataTable
              {...base}
              columns={[
                { ...base.columns[0]!, total: first },
                base.columns[1]!,
              ]}
              rows={sightings}
              total={{}}
            />,
          ),
        ).toThrow("or the first column's total (species)");
        cleanup();
      }
  });

  it('treats a blank total title as none, on both widths', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    for (const phone of [true, false]) {
      stubWidth(phone);
      render(
        <DataTable
          {...named}
          columns={[
            { ...site, phone: 'hidden', total: 'All sites' },
            { ...species, total: undefined },
            count,
          ]}
          rows={sightings}
          total={{ title: ' ' }}
        />,
      );
      expect(screen.getByText('All sites')).toBeTruthy();
      cleanup();
      expect(() =>
        render(
          <DataTable
            {...named}
            columns={[{ ...species, total: undefined }, count]}
            rows={sightings}
            total={{ title: '' }}
          />,
        ),
      ).toThrow("or the first column's total (species)");
      cleanup();
    }
  });

  it('refuses a total title given by total and by the title column, on both widths', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    for (const phone of [true, false]) {
      stubWidth(phone);
      expect(() =>
        render(
          <DataTable
            {...named}
            columns={roleColumns}
            rows={sightings}
            total={{ title: 'Every bird' }}
          />,
        ),
      ).toThrow(
        "A DataTable total gives its own title beside the phone title column species's total",
      );
      cleanup();
    }
  });

  it('refuses a total row nothing names, on both widths', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    for (const phone of [true, false]) {
      stubWidth(phone);
      expect(() =>
        render(
          <DataTable
            {...named}
            columns={[{ ...species, total: undefined }, count]}
            rows={sightings}
            total={{}}
          />,
        ),
      ).toThrow(
        "A DataTable total row needs a title: total's title, the phone title column's total, or the first column's total (species)",
      );
      cleanup();
    }
  });

  it('keeps a column without a role wide-only once one column has a role', () => {
    render(
      <DataTable
        {...named}
        columns={[species, { ...site, phone: undefined }]}
        rows={sightings}
      />,
    );
    expect(screen.queryByText('Lagoon')).toBeNull();
    expect(rowOf('Avocet').querySelector('.sw-list-row-fact')).toBeNull();
  });

  it('takes from listRow what no role fills, and presses with it', () => {
    const onPress = vi.fn();
    render(
      <DataTable
        {...named}
        columns={roleColumns}
        listRow={() => ({ tag: <span>New</span>, onPress })}
        rows={sightings}
      />,
    );
    expect(screen.getAllByText('New')).toHaveLength(2);
    fireEvent.click(screen.getByRole('button', { name: /^Grey heron/ }));
    expect(onPress).toHaveBeenCalled();
  });

  it('takes a role slot from listRow when the column has no words for it', () => {
    render(
      <DataTable
        {...named}
        columns={[species, { ...site, cell: () => null }]}
        listRow={(row) => ({ detail: `${row.count} counted` })}
        rows={sightings}
      />,
    );
    expect(
      rowOf('Avocet').querySelector('.sw-list-row-detail')!.textContent,
    ).toBe('-3 counted');
  });
});

describe('DataTable phone role refusals', () => {
  beforeEach(() => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
  });

  it('refuses a slot given by a role and by listRow, naming the column', () => {
    expect(() =>
      render(
        <DataTable
          {...named}
          columns={roleColumns}
          listRow={(row) => ({ title: row.species })}
          rows={sightings}
        />,
      ),
    ).toThrow(
      'A DataTable row gives its own title beside the phone title column species',
    );
    cleanup();
    expect(() =>
      render(
        <DataTable
          {...named}
          columns={roleColumns}
          listRow={() => ({ valueTone: 'success' })}
          rows={sightings}
        />,
      ),
    ).toThrow('beside the phone figure column count');
  });

  it('refuses a row own facts beside roles, naming the role columns', () => {
    expect(() =>
      render(
        <DataTable
          {...named}
          columns={roleColumns}
          listRow={() => ({ facts: [{ label: 'Where', value: 'Spit' }] })}
          rows={sightings}
        />,
      ),
    ).toThrow(
      'only when no column has a phone role; these do: species, site, count, twice',
    );
  });

  it('refuses more than three facts, naming them, and a blank phone label', () => {
    const facts = ['a', 'b', 'c', 'd'].map((id): DataTableColumn<Sighting> => ({
      ...twice,
      id,
    }));
    expect(() =>
      render(
        <DataTable {...named} columns={[species, ...facts]} rows={sightings} />,
      ),
    ).toThrow('at most 3 phone fact columns; received 4: a, b, c, d');
    for (const blank of [
      { ...twice, phoneLabel: ' ' },
      { ...twice, phoneLabel: undefined, header: '' },
    ])
      expect(() =>
        render(
          <DataTable {...named} columns={[species, blank]} rows={sightings} />,
        ),
      ).toThrow(
        'A DataTable phone fact or cell needs a label (phoneLabel or header): twice',
      );
  });

  it('refuses a second title, subtitle or figure', () => {
    for (const role of ['title', 'subtitle', 'figure'] as const) {
      expect(() =>
        render(
          <DataTable
            {...named}
            columns={[
              { ...site, phone: role },
              { ...count, id: 'again', phone: role },
            ]}
            listRow={() => ({ title: 'Bird' })}
            rows={sightings}
          />,
        ),
      ).toThrow(`A DataTable has one phone ${role} column; again is a second`);
      cleanup();
    }
  });

  it('refuses a table with no title column and no listRow, and a row with no title', () => {
    expect(() =>
      render(<DataTable {...named} columns={[site]} rows={sightings} />),
    ).toThrow(
      "names a phone's rows with listRow or a column with phone 'title'",
    );
    expect(() =>
      render(
        <DataTable
          {...named}
          columns={[{ ...species, cell: () => ' ' }]}
          rows={sightings}
        />,
      ),
    ).toThrow('A DataTable phone row needs a title');
  });

  it('refuses a title or figure that is not text', () => {
    expect(() =>
      render(
        <DataTable
          {...named}
          columns={[species, { ...count, cell: (row) => <b>{row.count}</b> }]}
          rows={sightings}
        />,
      ),
    ).toThrow("A DataTable phone column's cell and total must be text: count");
  });
});

describe('DataTable phone grid', () => {
  const grid: DataTableColumn<Sighting>[] = [
    species,
    site,
    { ...count, phone: undefined },
    { ...twice, phone: undefined },
    { id: 'note', header: 'Note', phone: 'hidden', cell: () => <i>wide</i> },
  ];

  it('makes every column without a role a cell, labelled by phoneLabel or header', () => {
    render(
      <DataTable
        {...named}
        columns={grid}
        phoneLayout="grid"
        rows={sightings}
        total={{}}
      />,
    );
    expect(document.querySelector('.sw-list-columns-head')!.textContent).toBe(
      'CountTwice',
    );
    const avocet = rowOf('Avocet');
    expect(avocet.querySelector('.sw-list-row-detail')!.textContent).toBe(
      'Lagoon',
    );
    expect(avocet.querySelector('.sw-list-row-cells')!.textContent).toBe(
      'Count -3Twice -6',
    );
    expect(screen.queryByText('wide')).toBeNull();
    const footer = document.querySelector('.sw-list-group-footer')!;
    expect(footer.querySelector('.sw-list-row-cells')!.textContent).toBe(
      'Count 9Twice 18',
    );
  });

  it('refuses a grid with no cell, saying where cells come from', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() =>
      render(
        <DataTable
          {...named}
          columns={[species, site]}
          phoneLayout="grid"
          rows={sightings}
        />,
      ),
    ).toThrow(
      "A grid DataTable's cells are its columns without a role; it has none",
    );
  });

  it('refuses a grid without two to eight cells', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() =>
      render(
        <DataTable
          {...named}
          columns={grid.slice(0, 3)}
          phoneLayout="grid"
          rows={sightings}
        />,
      ),
    ).toThrow('ListGroup columns must number 2 to 8; received 1');
  });
});
