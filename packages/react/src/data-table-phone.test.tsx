import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { DataTable, type DataTableColumn } from './components/DataTable.js';
import { phonePlan } from './components/data-table/phone-plan.js';
import { generateStylesheet } from './css/stylesheet.js';
import {
  base,
  columns,
  labels,
  pages,
  type Sighting,
  sightings,
  stubWidth,
} from './data-table.test-support.js';

beforeEach(() => stubWidth(true));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const factColumns: DataTableColumn<Sighting>[] = [
  columns[0]!,
  { ...columns[1]!, phone: 'fact' },
  { id: 'site', header: 'Site', phone: 'fact', cell: (row) => row.site },
];

/** A grid's cells: every column without a role. */
const cellColumns: DataTableColumn<Sighting>[] = [
  { ...columns[0]!, phone: 'hidden' },
  columns[1]!,
  {
    id: 'site',
    header: 'Site',
    cell: (row) => row.site,
    total: 'All sites',
  },
];

describe('DataTable on a phone', () => {
  it('lists the rows as ListRows named by the label, no table', () => {
    render(<DataTable {...base} rows={sightings} />);
    expect(screen.queryByRole('table')).toBeNull();
    const list = screen.getByRole('list', { name: 'Sightings' });
    expect(list.querySelectorAll('.sw-list-row')).toHaveLength(2);
    expect(list.closest('.sw-list-group')!.className).toContain(
      'sw-list-group-panel',
    );
  });

  it('turns the columns marked as facts into each row labelled facts, toned, a blank one left out', () => {
    render(
      <DataTable
        {...base}
        columns={factColumns}
        rows={[...sightings, { species: 'Dunlin', count: 4, site: ' ' }]}
      />,
    );
    const avocet = screen.getByText('Avocet').closest('.sw-list-row')!;
    const facts = avocet.querySelectorAll('.sw-list-row-fact');
    expect([...facts].map((fact) => fact.textContent)).toEqual([
      'Count -3',
      'Site Lagoon',
    ]);
    expect(avocet.querySelector('.sw-list-row-value-danger')!.textContent).toBe(
      '-3',
    );
    const dunlin = screen.getByText('Dunlin').closest('.sw-list-row')!;
    expect(dunlin.querySelectorAll('.sw-list-row-fact')).toHaveLength(1);
  });

  it('takes the facts a row gives itself when no column is marked', () => {
    render(
      <DataTable
        {...base}
        listRow={(row) => ({
          title: row.species,
          facts: [{ label: 'Where', value: row.site }],
        })}
        rows={sightings}
      />,
    );
    expect(screen.getByText('Reed bed').className).toBe(
      'sw-list-row-fact-value',
    );
  });

  it('refuses a row own facts beside phone roles', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() =>
      render(
        <DataTable
          {...base}
          columns={factColumns}
          listRow={(row) => ({
            title: row.species,
            facts: [{ label: 'Where', value: row.site }],
          })}
          rows={sightings}
        />,
      ),
    ).toThrow(RangeError);
  });

  it('puts a grid table columns as cells under a pinned header, the total in them too', () => {
    render(
      <DataTable
        {...base}
        columns={cellColumns}
        phoneLayout="grid"
        rows={sightings}
        total={{ title: 'Total' }}
      />,
    );
    const head = document.querySelector('.sw-list-columns-head')!;
    expect(head.textContent).toBe('CountSite');
    expect(head.querySelectorAll('.sw-list-cell-start')).toHaveLength(1);
    const footer = document.querySelector('.sw-list-group-footer')!;
    expect(footer.querySelector('.sw-list-row-cells')!.textContent).toBe(
      'Count 9Site All sites',
    );
  });

  it('bounds a list with a total, pins the total and says the list scrolls', () => {
    render(
      <DataTable
        {...base}
        maxRows={1}
        rows={sightings}
        scrollNote={{
          table: () => 'the table scrolls',
          list: (count) => `${count} sightings · the list scrolls`,
        }}
        total={{ title: 'Total', value: '9' }}
      />,
    );
    expect(document.querySelector('.sw-list-group-scroll')).not.toBeNull();
    expect(
      document.querySelector('.sw-list-group-footer')!.textContent,
    ).toContain('Total');
    expect(screen.getByText('2 sightings · the list scrolls')).toBeTruthy();
  });

  it('draws rows without a panel with inCard, whatever flush says', () => {
    const group = () => document.querySelector('.sw-list-group')!.className;
    const { rerender } = render(
      <DataTable {...base} inCard rows={sightings} />,
    );
    expect(group()).toContain('sw-list-group-plain');
    rerender(<DataTable {...base} flush={false} inCard rows={sightings} />);
    expect(group()).toContain('sw-list-group-plain');
    rerender(<DataTable {...base} flush rows={sightings} />);
    expect(group()).toContain('sw-list-group-panel');
  });

  it('draws an inCard phone list with hairlines between rows only, none above the first', () => {
    render(<DataTable {...base} inCard rows={sightings} />);
    const items = document.querySelectorAll(
      '.sw-list-group-plain .sw-list > .sw-list-item',
    );
    expect(items.length).toBeGreaterThan(1);
    const css = generateStylesheet();
    // The plain list's only hairlines: between rows and over the footer.
    expect(css).toContain(
      '.sw-list > .sw-list-item + .sw-list-item,\n.sw-list-group-footer {\n  border-top: 1px solid var(--sw-color-border);\n}',
    );
    expect(css).not.toMatch(/\.sw-list-group-plain[^{]*:first-child/);
  });

  it('presses a row with onOpen, or with its own onPress without one', () => {
    const onOpen = vi.fn();
    const onPress = vi.fn();
    const { rerender } = render(
      <DataTable {...base} onOpen={onOpen} rows={sightings} />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Avocet -3' }));
    expect(onOpen).toHaveBeenCalledWith(sightings[1]);
    rerender(
      <DataTable
        {...base}
        listRow={(row) => ({ title: row.species, onPress })}
        rows={sightings}
      />,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Grey heron' }));
    expect(onPress).toHaveBeenCalled();
  });

  it('bounds a list without a total to maxRows', () => {
    render(<DataTable {...base} maxRows={1} rows={sightings} />);
    expect(document.querySelector('.sw-list-group-scroll')).not.toBeNull();
    expect(document.querySelector('.sw-list-group-footer')).toBeNull();
  });

  it('reads a null or undefined fact or cell as blank', () => {
    const { rerender } = render(
      <DataTable
        {...base}
        columns={[
          columns[0]!,
          { ...columns[1]!, phone: 'fact' },
          {
            id: 'site',
            header: 'Site',
            phone: 'fact',
            cell: (row) => (row.count < 0 ? null : undefined),
          },
        ]}
        rows={sightings}
      />,
    );
    const avocet = screen.getByText('Avocet').closest('.sw-list-row')!;
    expect(avocet.querySelectorAll('.sw-list-row-fact')).toHaveLength(1);
    rerender(
      <DataTable
        {...base}
        columns={[
          { ...columns[0]!, phone: 'hidden' },
          columns[1]!,
          { id: 'site', header: 'Site', cell: () => null },
        ]}
        phoneLayout="grid"
        rows={sightings}
      />,
    );
    const cells = screen
      .getByText('Avocet')
      .closest('.sw-list-row')!
      .querySelectorAll('.sw-list-row-cell');
    expect(cells[1]!.getAttribute('aria-hidden')).toBe('true');
  });

  it('draws a row note inside the row, describing a pressable row', () => {
    render(
      <DataTable
        {...base}
        onOpen={() => undefined}
        rowNote={(row) => (row.count < 0 ? 'Count again before dusk.' : null)}
        rows={sightings}
      />,
    );
    const note = screen.getByText('Count again before dusk.');
    expect(note.className).toBe('sw-list-row-note');
    const row = screen.getByRole('button', { name: 'Avocet -3' });
    expect(row.contains(note)).toBe(true);
    expect(row.getAttribute('aria-describedby')).toContain(note.id);
    expect(row.className).toContain('sw-list-row-lined');
  });
});

describe('DataTable phone columns', () => {
  it('refuses a marked column whose cell is not text', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    expect(() =>
      render(
        <DataTable
          {...base}
          columns={[
            columns[0]!,
            {
              ...columns[1]!,
              phone: 'fact',
              cell: (row) => <b>{row.count}</b>,
            },
          ]}
          rows={sightings}
        />,
      ),
    ).toThrow("A DataTable phone column's cell and total must be text: count");
  });
});

describe('DataTable a page at a time on a phone', () => {
  const paged = {
    ...base,
    labels,
    rangeLabel: () => 'range',
    listedLabel: (shown: number, all: number) => `${shown} of ${all} shown`,
    loading: null,
    error: null,
  };

  it('lists every page read, with a button for the next one and the listed line', () => {
    const list = pages();
    render(<DataTable {...paged} pages={list} />);
    expect(screen.queryByRole('navigation')).toBeNull();
    fireEvent.click(screen.getByRole('button', { name: 'Show 25 more' }));
    expect(list.showMore).toHaveBeenCalled();
    expect(screen.getByText('2 of 60 shown')).toBeTruthy();
  });

  it('turns the button to Try again with an alert when the next page failed, and holds it while it reads', () => {
    const { rerender } = render(
      <DataTable {...paged} pages={pages({ more: 'failed' })} />,
    );
    expect(screen.getByRole('button', { name: 'Try again' })).toBeTruthy();
    expect(screen.getByRole('alert').textContent).toBe('Could not read more.');
    rerender(<DataTable {...paged} pages={pages({ more: 'loading' })} />);
    expect(
      (
        screen.getByRole('button', {
          name: 'Show 25 more',
        }) as HTMLButtonElement
      ).disabled,
    ).toBe(true);
  });

  it('draws no button once every page is read', () => {
    render(<DataTable {...paged} pages={pages({ hasMore: false })} />);
    expect(screen.queryByRole('button')).toBeNull();
  });

  it('draws no listed line when the list fits one page', () => {
    render(
      <DataTable
        {...paged}
        pages={pages({ pageCount: 1, hasMore: false, total: 2 })}
      />,
    );
    expect(screen.queryByRole('button')).toBeNull();
    expect(screen.queryByText('2 of 2 shown')).toBeNull();
  });
});

describe('phonePlan', () => {
  const fact = (id: string): DataTableColumn<Sighting> => ({
    id,
    header: id,
    phone: 'fact',
    cell: () => id,
  });
  const plan =
    (
      planColumns: DataTableColumn<Sighting>[],
      phoneLayout?: 'facts' | 'grid',
    ) =>
    () =>
      phonePlan({ columns: planColumns, phoneLayout, listRow: base.listRow });

  it('refuses a fact in a grid, more than three facts, too few cells, an unknown role or layout', () => {
    expect(plan([...cellColumns, fact('x')], 'grid')).toThrow(
      "A grid DataTable's cells are its columns without a role; x is marked fact",
    );
    expect(plan(['a', 'b', 'c', 'd'].map(fact))).toThrow('at most 3');
    expect(plan(cellColumns.slice(0, 2), 'grid')).toThrow(RangeError);
    expect(plan([{ ...fact('a'), phone: 'chip' as never }])).toThrow(
      'Unknown DataTable column phone: chip (a)',
    );
    expect(plan(factColumns, 'list' as never)).toThrow(
      'Unknown DataTable phoneLayout: list',
    );
    expect(plan(factColumns)).not.toThrow();
    expect(plan(cellColumns, 'grid')).not.toThrow();
  });

  it('keeps a table with no role and a facts layout on listRow alone', () => {
    expect(plan(columns)().roles).toBe(false);
    expect(plan(columns, 'facts')().roles).toBe(false);
    expect(plan(factColumns)().roles).toBe(true);
  });
});

describe('DataTable blank phone cells and notes', () => {
  it('draws a cell column without a total, and a blank cell, as empty cells that are not read', () => {
    render(
      <DataTable
        {...base}
        columns={[
          { ...columns[0]!, phone: 'hidden' },
          { ...columns[1]!, total: undefined },
          {
            id: 'site',
            header: 'Site',
            cell: (row) => (row.count < 0 ? '' : row.site),
            total: 'All sites',
          },
        ]}
        phoneLayout="grid"
        rows={sightings}
        total={{ title: 'Total' }}
      />,
    );
    const footer = document.querySelector('.sw-list-group-footer')!;
    const totals = footer.querySelectorAll('.sw-list-row-cell');
    expect(totals[0]!.getAttribute('aria-hidden')).toBe('true');
    expect(totals[0]!.textContent).toBe('');
    expect(totals[1]!.textContent).toBe('Site All sites');
    const avocet = screen.getByText('Avocet').closest('.sw-list-row')!;
    const cells = avocet.querySelectorAll('.sw-list-row-cell');
    expect(cells[1]!.getAttribute('aria-hidden')).toBe('true');
    expect(avocet.querySelector('.sw-list-row-cells')!.textContent).toBe(
      'Count -3',
    );
  });

  it('describes a row that does not press by its note', () => {
    render(
      <DataTable
        {...base}
        rowNote={(row) => (row.count < 0 ? 'Count again before dusk.' : null)}
        rows={sightings}
      />,
    );
    const note = screen.getByText('Count again before dusk.');
    const row = note.closest('.sw-list-row')!;
    expect(row.tagName).toBe('DIV');
    expect(row.getAttribute('aria-describedby')).toBe(note.id);
  });
});
