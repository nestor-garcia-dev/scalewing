import { vi } from 'vitest';

import {
  type DataTableColumn,
  type DataTablePagedProps,
  type DataTablePages,
} from './components/DataTable.js';
import { breakpointQuery } from './css/breakpoints.js';

export type Sighting = { species: string; count: number; site: string };

export const sightings: Sighting[] = [
  { species: 'Grey heron', count: 12, site: 'Reed bed' },
  { species: 'Avocet', count: -3, site: 'Lagoon' },
];

export const columns: DataTableColumn<Sighting>[] = [
  {
    id: 'species',
    header: 'Species',
    cell: (row) => row.species,
    total: 'Total',
  },
  {
    id: 'count',
    header: 'Count',
    numeric: true,
    width: 'min',
    cell: (row) => String(row.count),
    tone: (row) => (row.count < 0 ? 'danger' : undefined),
    total: '9',
    totalTone: 'success',
  },
];

export const base = {
  'aria-label': 'Sightings',
  columns,
  rowKey: (row: Sighting) => row.species,
  listRow: (row: Sighting) => ({
    title: row.species,
    value: String(row.count),
  }),
  empty: 'No sightings yet.',
} as const;

export const labels: DataTablePagedProps<Sighting>['labels'] = {
  previous: 'Previous page',
  next: 'Next page',
  showMore: 'Show 25 more',
  tryAgain: 'Try again',
  moreFailed: 'Could not read more.',
};

export function pages(
  overrides: Partial<DataTablePages<Sighting>> = {},
): DataTablePages<Sighting> {
  return {
    status: 'ready',
    rows: sightings,
    listed: sightings,
    page: 1,
    pageCount: 3,
    first: 1,
    last: 2,
    total: 60,
    hasMore: true,
    more: 'idle',
    goTo: vi.fn(),
    showMore: vi.fn(),
    ...overrides,
  };
}

/** A phone's width (below `md`) or a wide screen's, for the hook's query. */
export function stubWidth(phone: boolean): void {
  vi.stubGlobal('matchMedia', (query: string) => ({
    matches: query === breakpointQuery('below', 'md') ? phone : false,
    media: query,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
  }));
}
