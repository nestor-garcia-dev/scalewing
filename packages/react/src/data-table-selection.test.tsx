import { cleanup, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import {
  DataTable,
  type DataTableColumn,
  type DataTableSelection,
} from './components/DataTable.js';
import { selectionParts } from './components/data-table/selection.js';
import {
  base,
  columns,
  labels,
  pages,
  type Sighting,
  sightings,
  stubWidth,
} from './data-table.test-support.js';

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

function selectionOf(
  selected: Iterable<string>,
  onSelectedChange = vi.fn(),
  keys?: readonly string[],
): DataTableSelection<Sighting> {
  return {
    selected: new Set(selected),
    onSelectedChange,
    rowLabel: (row) => `Select ${row.species}`,
    allLabel: 'Check all',
    keys,
  };
}

/** A table whose chosen keys the test reads from the count line. */
function Chosen({
  phone = false,
  start = [] as string[],
  rowColumns = columns,
}: {
  phone?: boolean;
  start?: string[];
  rowColumns?: DataTableColumn<Sighting>[];
}) {
  const [selected, setSelected] = useState<ReadonlySet<string>>(
    () => new Set(start),
  );
  stubWidth(phone);
  return (
    <>
      <DataTable
        {...base}
        columns={rowColumns}
        rows={sightings}
        selection={{
          selected,
          onSelectedChange: setSelected,
          rowLabel: (row) => `Select ${row.species}`,
          allLabel: 'Check all',
        }}
      />
      <p data-testid="count">{selected.size}</p>
    </>
  );
}

describe('selectionParts', () => {
  it('is chosen when every key is, mixed when some are, and neither for none', () => {
    const keys = ['a', 'b', 'c'];
    expect(
      selectionParts(selectionOf(['a', 'b', 'c']), keys).all,
    ).toMatchObject({
      checked: true,
      indeterminate: false,
      label: 'Check all',
    });
    expect(selectionParts(selectionOf(['b']), keys).all).toMatchObject({
      checked: false,
      indeterminate: true,
    });
    expect(selectionParts(selectionOf([]), keys).all).toMatchObject({
      checked: false,
      indeterminate: false,
    });
    // An empty list is never chosen.
    expect(selectionParts(selectionOf([]), []).all.checked).toBe(false);
  });

  it('chooses every key of the list from the header, keeping keys outside it', () => {
    const change = vi.fn();
    const parts = selectionParts(selectionOf(['z', 'b'], change), ['a', 'b']);
    parts.all.onCheckedChange(true);
    expect([...change.mock.lastCall![0]].sort()).toEqual(['a', 'b', 'z']);
    parts.all.onCheckedChange(false);
    expect([...change.mock.lastCall![0]]).toEqual(['z']);
    parts.toggle('a', true);
    expect([...change.mock.lastCall![0]].sort()).toEqual(['a', 'b', 'z']);
    parts.toggle('b', false);
    expect([...change.mock.lastCall![0]]).toEqual(['z']);
  });

  it('refuses a blank name for the header box', () => {
    expect(() =>
      selectionParts({ ...selectionOf([]), allLabel: ' ' }, ['a']),
    ).toThrow(RangeError);
  });
});

describe('DataTable selection on a wide screen', () => {
  beforeEach(() => stubWidth(false));

  it('draws a check column: the header box named by the consumer, a box a row', () => {
    render(<Chosen start={['Avocet']} />);
    const table = screen.getByRole('table', { name: 'Sightings' });
    const header = within(table).getAllByRole('columnheader');
    expect(header).toHaveLength(3);
    const all = within(header[0]!).getByRole('checkbox', { name: 'Check all' });
    expect(all.getAttribute('aria-checked')).toBe('mixed');
    expect((all as HTMLInputElement).indeterminate).toBe(true);
    const avocet = screen.getByRole('checkbox', { name: 'Select Avocet' });
    expect((avocet as HTMLInputElement).checked).toBe(true);
    expect(
      avocet.closest('tr').classList.contains('sw-table-row-selected'),
    ).toBe(true);
    expect(avocet.closest('tr').getAttribute('aria-selected')).toBe('true');
    // The first column is still the row's header.
    expect(
      within(avocet.closest('tr')!).getByRole('rowheader').textContent,
    ).toContain('Avocet');
  });

  it('toggles a row with Space and every row from the header, telling the count', async () => {
    const user = userEvent.setup();
    render(<Chosen />);
    const heron = screen.getByRole('checkbox', { name: 'Select Grey heron' });
    heron.focus();
    await user.keyboard(' ');
    expect((heron as HTMLInputElement).checked).toBe(true);
    expect(screen.getByTestId('count').textContent).toContain('1');
    const all = screen.getByRole('checkbox', { name: 'Check all' });
    expect(all.getAttribute('aria-checked')).toBe('mixed');
    await user.click(all);
    expect(screen.getByTestId('count').textContent).toContain('2');
    expect((all as HTMLInputElement).checked).toBe(true);
    expect(all.getAttribute('aria-checked')).not.toBe('mixed');
    await user.click(all);
    expect(screen.getByTestId('count').textContent).toContain('0');
  });

  it('spans a grouped header across the check column, and leaves it empty in the total and note rows', () => {
    const grouped: DataTableColumn<Sighting>[] = [
      columns[0]!,
      {
        ...columns[1]!,
        group: { label: 'This week', header: 'Count' },
      },
    ];
    render(
      <DataTable
        {...base}
        columns={grouped}
        rowNote={(row) => (row.count < 0 ? 'Count again' : null)}
        rows={sightings}
        selection={selectionOf([])}
        total={{}}
      />,
    );
    const all = screen.getByRole('checkbox', { name: 'Check all' });
    expect(all.closest('th').getAttribute('rowspan')).toBe('2');
    const note = screen.getByText('Count again').closest('td')!;
    // The note starts under the row's own words, past its box.
    expect(note.getAttribute('colspan')).toBe('2');
    expect(note.previousElementSibling?.tagName).toBe('TD');
    expect(note.previousElementSibling?.textContent).toBe('');
    const footer = screen.getByRole('table').querySelector('tfoot tr')!;
    expect(footer.children).toHaveLength(3);
    expect(footer.children[0]!.tagName).toBe('TD');
    expect(footer.children[1].textContent).toContain('Total');
  });

  it('leaves a press on a box to the box in a table whose rows open', async () => {
    const user = userEvent.setup();
    const onOpen = vi.fn();
    const change = vi.fn();
    render(
      <DataTable
        {...base}
        onOpen={onOpen}
        rows={sightings}
        selection={selectionOf([], change)}
      />,
    );
    await user.click(screen.getByRole('checkbox', { name: 'Select Avocet' }));
    expect(onOpen).not.toHaveBeenCalled();
    expect([...change.mock.lastCall![0]]).toEqual(['Avocet']);
    await user.click(screen.getByRole('button', { name: 'Avocet' }));
    expect(onOpen).toHaveBeenCalledWith(sightings[1]);
  });

  it('chooses every key a paged list holds, not only the page', async () => {
    const user = userEvent.setup();
    const change = vi.fn();
    const keys = ['Grey heron', 'Avocet', 'Dunlin', 'Teal'];
    render(
      <DataTable
        {...base}
        error="Could not read."
        labels={labels}
        loading="Reading"
        pages={pages()}
        rangeLabel={(first, last, total) => `${first}–${last} of ${total}`}
        selection={selectionOf(['Grey heron', 'Avocet'], change, keys)}
      />,
    );
    const all = screen.getByRole('checkbox', { name: 'Check all' });
    // Both rows of the page are chosen, but the list holds two more.
    expect(all.getAttribute('aria-checked')).toBe('mixed');
    await user.click(all);
    expect([...change.mock.lastCall![0]].sort()).toEqual([...keys].sort());
  });

  it('needs every key on a paged table', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const noKeys = selectionOf([]);
    expect(() =>
      render(
        <DataTable
          {...base}
          error="Could not read."
          labels={labels}
          loading="Reading"
          pages={pages()}
          rangeLabel={(first, last, total) => `${first}–${last} of ${total}`}
          // @ts-expect-error a paged table's selection names every key
          selection={noKeys}
        />,
      ),
    ).toThrow(/needs keys on a paged table/);
  });

  it('marks a chosen row by its box alone in a flush table, whose check cell has no room for the bar', () => {
    render(
      <DataTable
        {...base}
        inCard
        rows={sightings}
        selection={selectionOf(['Avocet'])}
      />,
    );
    const table = screen.getByRole('table');
    expect(table.className).toContain('sw-table-flush');
    const avocet = screen.getByRole('checkbox', { name: 'Select Avocet' });
    expect((avocet as HTMLInputElement).checked).toBe(true);
    const row = avocet.closest('tr')!;
    expect(row.classList.contains('sw-table-row-selected')).toBe(false);
    expect(row.hasAttribute('aria-selected')).toBe(false);
    cleanup();
    // flush={false} in a card keeps the bar.
    render(
      <DataTable
        {...base}
        flush={false}
        inCard
        rows={sightings}
        selection={selectionOf(['Avocet'])}
      />,
    );
    expect(
      screen
        .getByRole('checkbox', { name: 'Select Avocet' })
        .closest('tr')!
        .classList.contains('sw-table-row-selected'),
    ).toBe(true);
  });

  it('draws no check column without a selection', () => {
    render(<DataTable {...base} rows={sightings} />);
    expect(screen.queryByRole('checkbox')).toBeNull();
  });
});

describe('DataTable selection on a phone', () => {
  it("draws the header's box with its name over the list and a box at each row's end", async () => {
    const user = userEvent.setup();
    render(<Chosen phone />);
    expect(screen.queryByRole('table')).toBeNull();
    const all = screen.getByRole('checkbox', { name: 'Check all' });
    expect(screen.getByText('Check all').classList.contains('sw-sr-only')).toBe(
      false,
    );
    const heron = screen.getByRole('checkbox', { name: 'Select Grey heron' });
    expect(heron.closest('.sw-list-row-action')).not.toBeNull();
    await user.click(heron);
    expect(all.getAttribute('aria-checked')).toBe('mixed');
    await user.click(all);
    expect(screen.getByTestId('count').textContent).toContain('2');
  });

  it('keeps the total pinned under a bounded list, with no box of its own', async () => {
    stubWidth(true);
    const user = userEvent.setup();
    const change = vi.fn();
    render(
      <DataTable
        {...base}
        maxRows={1}
        rows={sightings}
        selection={selectionOf([], change)}
        total={{ title: 'Total' }}
      />,
    );
    const list = screen.getByRole('list', { name: 'Sightings' });
    const group = list.closest('.sw-list-group')!;
    // Two rows, each with its box; the total has none.
    expect(list.querySelectorAll('input[type="checkbox"]')).toHaveLength(2);
    const footer = group.querySelector('.sw-list-group-footer');
    expect(footer).not.toBeNull();
    expect(footer!.querySelector('input')).toBeNull();
    expect(footer!.textContent).toContain('Total');
    await user.click(screen.getByRole('checkbox', { name: 'Check all' }));
    expect([...change.mock.lastCall![0]].sort()).toEqual([
      'Avocet',
      'Grey heron',
    ]);
  });

  it('chooses every key of a paged list from the phone’s header box, the rows read so far each with a box', async () => {
    stubWidth(true);
    const user = userEvent.setup();
    const change = vi.fn();
    const keys = ['Grey heron', 'Avocet', 'Dunlin', 'Teal'];
    render(
      <DataTable
        {...base}
        error="Could not read."
        labels={labels}
        loading="Reading"
        pages={pages()}
        rangeLabel={(first, last, total) => `${first}–${last} of ${total}`}
        selection={selectionOf(['Avocet'], change, keys)}
      />,
    );
    expect(screen.queryByRole('table')).toBeNull();
    const list = screen.getByRole('list', { name: 'Sightings' });
    expect(list.querySelectorAll('input[type="checkbox"]')).toHaveLength(2);
    expect(
      (
        screen.getByRole('checkbox', {
          name: 'Select Avocet',
        }) as HTMLInputElement
      ).checked,
    ).toBe(true);
    // The more button still lists the next page.
    expect(screen.getByRole('button', { name: 'Show 25 more' })).toBeTruthy();
    const all = screen.getByRole('checkbox', { name: 'Check all' });
    expect(all.getAttribute('aria-checked')).toBe('mixed');
    await user.click(all);
    expect([...change.mock.lastCall![0]].sort()).toEqual([...keys].sort());
  });

  it("refuses a row's own action beside its box", () => {
    stubWidth(true);
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() =>
      render(
        <DataTable
          {...base}
          listRow={(row) => ({
            title: row.species,
            action: <button>More</button>,
          })}
          rows={sightings}
          selection={selectionOf([])}
        />,
      ),
    ).toThrow(/listRow gives no action/);
  });
});
