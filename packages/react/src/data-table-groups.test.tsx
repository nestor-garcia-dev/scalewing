import { cleanup, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { DataTable, type DataTableColumn } from './components/DataTable.js';
import {
  base,
  type Sighting,
  sightings,
  stubWidth,
} from './data-table.test-support.js';

beforeEach(() => stubWidth(false));

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

const week = (day: string, label = 'Week of'): DataTableColumn<Sighting> => ({
  id: `week-${day}`,
  header: `Week of ${day}`,
  numeric: true,
  group: { label, header: day },
  cell: (row) => String(row.count),
});

const species: DataTableColumn<Sighting> = {
  id: 'species',
  header: 'Species',
  cell: (row) => row.species,
};

function headerRows(): string[][] {
  return [...document.querySelectorAll('thead tr')].map((row) =>
    [...row.children].map((cell) => cell.textContent ?? ''),
  );
}

describe('DataTable column groups', () => {
  it('draws a group header over adjacent columns and their short headers under it', () => {
    render(
      <DataTable
        {...base}
        columns={[species, week('Sep 1'), week('Sep 8'), base.columns[1]!]}
        rows={sightings}
      />,
    );
    expect(headerRows()).toEqual([
      ['Species', 'Week of', 'Count'],
      ['Sep 1', 'Sep 8'],
    ]);
    const group = screen.getByRole('columnheader', { name: 'Week of' });
    expect(group.getAttribute('scope')).toBe('colgroup');
    expect(group.getAttribute('colspan')).toBe('2');
    expect(group.className).toContain('sw-table-numeric');
    for (const name of ['Species', 'Count'])
      expect(
        screen.getByRole('columnheader', { name }).getAttribute('rowspan'),
      ).toBe('2');
    expect(
      screen.getByRole('columnheader', { name: 'Sep 1' }).getAttribute('scope'),
    ).toBe('col');
  });

  it('starts a new group header where the label changes or a column breaks the run', () => {
    render(
      <DataTable
        {...base}
        columns={[
          week('Sep 1'),
          week('Sep 8', 'Last year'),
          species,
          week('Sep 15'),
        ]}
        rows={sightings}
      />,
    );
    expect(headerRows()[0]).toEqual([
      'Week of',
      'Last year',
      'Species',
      'Week of',
    ]);
  });

  it('keeps one header row without groups, and a grouped column sortable', () => {
    const { rerender } = render(<DataTable {...base} rows={sightings} />);
    expect(headerRows()).toHaveLength(1);
    rerender(
      <DataTable
        {...base}
        columns={[
          species,
          { ...week('Sep 1'), sort: 'none', onSort: () => undefined },
        ]}
        rows={sightings}
      />,
    );
    expect(screen.getByRole('button', { name: /Sep 1/ })).toBeTruthy();
  });

  it('refuses a blank group label on both widths, with rows or none', () => {
    vi.spyOn(console, 'error').mockImplementation(() => undefined);
    stubWidth(true);
    expect(() =>
      render(
        <DataTable
          {...base}
          columns={[species, week('Sep 1', ' ')]}
          rows={[]}
        />,
      ),
    ).toThrow(
      'A DataTable column group label must be non-empty text: week-Sep 1',
    );
    stubWidth(false);
    expect(() =>
      render(
        <DataTable
          {...base}
          columns={[species, week('Sep 1', ' ')]}
          rows={sightings}
        />,
      ),
    ).toThrow(
      'A DataTable column group label must be non-empty text: week-Sep 1',
    );
  });

  it('draws no group on a phone', () => {
    stubWidth(true);
    render(
      <DataTable
        {...base}
        columns={[species, week('Sep 1')]}
        rows={sightings}
      />,
    );
    expect(screen.queryByText('Week of')).toBeNull();
  });
});
