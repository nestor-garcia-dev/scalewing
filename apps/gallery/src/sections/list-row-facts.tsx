import { Card, ListGroup, ListRow, Stack, Text } from '@scalewing/react';

import { Section } from '../layout/Section.js';

const species = [
  {
    title: 'Grey heron',
    value: '1,240',
    facts: [
      { label: 'Nests', value: '26' },
      { label: 'vs last year', value: '+5.1%', tone: 'success' },
      { label: 'Fledged', value: '81%' },
    ],
  },
  {
    title: 'Little egret',
    value: '860',
    facts: [
      { label: 'Nests', value: '14' },
      { label: 'vs last year', value: '−2.4%', tone: 'danger' },
      { label: 'Fledged', value: '74%' },
    ],
  },
] as const;

const weekColumns = [
  { label: 'Avg' },
  { label: 'Sep 1' },
  { label: 'Sep 8' },
  { label: 'Sep 15' },
] as const;

const tallies = [
  { title: 'Kingfisher', cells: ['4.3', '4', '6', '3'] },
  { title: 'Avocet', cells: ['12.5', '11', '14', '13'] },
  { title: 'Redshank', cells: ['8.0', '9', '7', '8'] },
];

export function ListRowFactsSection() {
  return (
    <Section
      id="list-row-facts"
      purpose="facts puts up to three labelled facts on a line under a row's title and value, across the row, in three fixed columns so they line up from row to row (a muted label over its value, the third at the end), each with an optional tone; a pressable row is described by them. A ListGroup's columns (2 to 8 labels) pin a header over number rows, to the page's top or to the group's own region with maxHeight, and each ListRow's cells sit in the same columns under its title, each read after its column's label; the header itself is hidden from assistive technology. A row shows facts or cells, not both."
      title="ListRow facts and columns"
      usage={`<ListRow title="Grey heron" value="1,240" facts={[{ label: 'Nests', value: '26' }, { label: 'vs last year', value: '+5.1%', tone: 'success' }]} />

<ListGroup aria-label="Tallies" columns={[{ label: 'Avg' }, { label: 'Sep 1' }]}>
  <ListRow title="Kingfisher" cells={[{ value: '4.3' }, { value: '4' }]} />
</ListGroup>`}
    >
      <Stack gap={4}>
        <Card padding={5}>
          <Stack gap={3}>
            <Text as="h3" variant="title">
              Colonies this season
            </Text>
            <ListGroup aria-label="Colonies this season" variant="plain">
              {species.map((row) => (
                <ListRow
                  facts={row.facts}
                  key={row.title}
                  onPress={() => undefined}
                  title={row.title}
                  value={row.value}
                />
              ))}
            </ListGroup>
          </Stack>
        </Card>
        <Card padding={5}>
          <Stack gap={3}>
            <Text as="h3" variant="title">
              Waders at the scrape
            </Text>
            <ListGroup
              aria-label="Waders at the scrape"
              columns={weekColumns}
              variant="plain"
            >
              {tallies.map((row) => (
                <ListRow
                  cells={row.cells.map((value) => ({ value }))}
                  detail="Scrape"
                  key={row.title}
                  title={row.title}
                />
              ))}
            </ListGroup>
          </Stack>
        </Card>
      </Stack>
    </Section>
  );
}
