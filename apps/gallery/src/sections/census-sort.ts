import type { TableSort } from '@scalewing/react';
import { useState } from 'react';

import { sampleCensusRows } from '../sample-copy.js';

export type CensusColumn = 'species' | 'sightings';
export type CensusRow = (typeof sampleCensusRows)[number];

const compare: Record<CensusColumn, (a: CensusRow, b: CensusRow) => number> = {
  species: (a, b) => a.species.localeCompare(b.species),
  sightings: (a, b) => a.sightings - b.sightings,
};

/**
 * The census sortable by species or sightings, most sightings first: a
 * header press sorts by that column, and a second press on it turns the
 * order round. The gallery's stand-in for a consumer's sort state.
 */
export function useCensusSort() {
  const [sort, setSort] = useState<{
    column: CensusColumn;
    direction: Exclude<TableSort, 'none'>;
  }>({ column: 'sightings', direction: 'descending' });
  const rows = [...sampleCensusRows].sort((a, b) => {
    const order = compare[sort.column](a, b);
    return sort.direction === 'ascending' ? order : -order;
  });
  const sortOf = (column: CensusColumn): TableSort =>
    sort.column === column ? sort.direction : 'none';
  const sortBy = (column: CensusColumn) =>
    setSort((current) => ({
      column,
      direction:
        current.column === column && current.direction === 'ascending'
          ? 'descending'
          : 'ascending',
    }));
  return { rows, sortOf, sortBy };
}
