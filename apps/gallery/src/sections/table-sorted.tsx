import {
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from '@scalewing/react';

import { useCensusSort } from './census-sort.js';

/** The census in a plain table, sortable by species or sightings. */
export function SortedCensus() {
  const { rows, sortOf, sortBy } = useCensusSort();

  return (
    <Table aria-label="Sorted census">
      <TableHeader>
        <TableRow>
          <TableCell
            as="th"
            onSort={() => sortBy('species')}
            sort={sortOf('species')}
          >
            Species
          </TableCell>
          <TableCell as="th">Habitat</TableCell>
          <TableCell
            as="th"
            numeric
            onSort={() => sortBy('sightings')}
            sort={sortOf('sightings')}
          >
            Sightings
          </TableCell>
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row) => (
          <TableRow key={row.species}>
            <TableCell>{row.species}</TableCell>
            <TableCell>{row.habitat}</TableCell>
            <TableCell numeric>{row.sightings}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
