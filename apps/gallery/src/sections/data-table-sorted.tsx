import {
  Card,
  DataTable,
  type DataTableColumn,
  Stack,
  Text,
} from '@scalewing/react';

import { type CensusRow, useCensusSort } from './census-sort.js';

/**
 * The census in a card, flush with its padding, sortable by its first and
 * its last column: those headers' buttons sit on the table's edges, and
 * their focus rings stay inside it.
 */
export function SortedCensusCard() {
  const { rows, sortOf, sortBy } = useCensusSort();
  const columns: DataTableColumn<CensusRow>[] = [
    {
      id: 'species',
      header: 'Species',
      phone: 'title',
      cell: (row) => row.species,
      sort: sortOf('species'),
      onSort: () => sortBy('species'),
    },
    {
      id: 'habitat',
      header: 'Habitat',
      phone: 'subtitle',
      cell: (row) => row.habitat,
    },
    {
      id: 'sightings',
      header: 'Sightings',
      numeric: true,
      phone: 'figure',
      cell: (row) => String(row.sightings),
      sort: sortOf('sightings'),
      onSort: () => sortBy('sightings'),
    },
  ];

  return (
    <Card padding={5}>
      <Stack gap={3}>
        <Text as="h3" variant="title">
          Census, sorted
        </Text>
        <DataTable
          aria-label="Census, sorted"
          columns={columns}
          empty="No sightings yet."
          inCard
          rowKey={(row) => row.species}
          rows={rows}
        />
      </Stack>
    </Card>
  );
}
