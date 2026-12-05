import {
  Card,
  DataTable,
  type DataTableColumn,
  Grid,
  PickList,
  type PickListItem,
  Stack,
  Text,
} from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';
import { sampleCensusRows } from '../sample-copy.js';

type CensusRow = (typeof sampleCensusRows)[number];

const species: PickListItem[] = sampleCensusRows.map((row) => ({
  id: row.species,
  label: row.species,
  description: row.habitat,
  end: String(row.sightings),
}));

const columns: DataTableColumn<CensusRow>[] = [
  { id: 'species', header: 'Species', cell: (row) => row.species },
  { id: 'habitat', header: 'Habitat', cell: (row) => row.habitat },
  {
    id: 'sightings',
    header: 'Sightings',
    numeric: true,
    width: 'min',
    cell: (row) => String(row.sightings),
  },
];

export function CurrentRowMarksSection() {
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState<string>();
  const items = species.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  return (
    <Section
      id="current-row-marks"
      purpose="One quiet accent tint says “this row” wherever a screen has one: a Table's current row, a PickList's active row (the row Enter picks) and a focused RadioGroup or Checkbox row. DataTable currentRowKey marks one row current by its rowKey on a wide screen, drawn as TableRow current (the tint across the row, aria-current, kept in view in a bounded table); a phone's list draws none. Move through the list with the arrow keys: the table's current row follows the list's active one, in the same tint."
      title="Current rows: one tint"
      usage={`<PickList items={items} onActiveChange={setActiveId} … />

<DataTable
  aria-label="Census"
  columns={columns}
  rows={rows}
  rowKey={(row) => row.species}
  currentRowKey={activeId}
  empty="No species yet."
/>`}
    >
      <Grid columns={2} columnsBelow={{ md: 1 }} gap={4}>
        <Card data-testid="current-pick-list" padding={4}>
          <PickList
            countText={(count) => `${count} species`}
            emptyText="No species matches"
            items={items}
            label="Find a species"
            onActiveChange={setActiveId}
            onPick={setActiveId}
            onQueryChange={setQuery}
            query={query}
            rows={3}
          />
        </Card>
        <Card data-testid="current-data-table" padding={4}>
          <Stack gap={2}>
            <DataTable
              aria-label="Census by species"
              columns={columns}
              currentRowKey={activeId}
              empty="No species yet."
              inCard
              listRow={(row) => ({
                title: row.species,
                value: String(row.sightings),
              })}
              rowKey={(row) => row.species}
              rows={sampleCensusRows}
            />
            <Text color="muted" variant="caption">
              currentRowKey is the list's active row.
            </Text>
          </Stack>
        </Card>
      </Grid>
    </Section>
  );
}
