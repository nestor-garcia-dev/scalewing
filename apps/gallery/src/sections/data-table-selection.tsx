import {
  Button,
  Card,
  DataTable,
  type DataTableColumn,
  type DataTablePages,
  Inline,
  Stack,
  type TableSort,
  Text,
} from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';

type NestBox = { id: string; site: string; species: string; eggs: number };

const species = ['Blue tit', 'Great tit', 'Pied flycatcher', 'Nuthatch'];
const sites = [
  'Oak wood',
  'Alder carr',
  'Orchard',
  'Beech hanger',
  'Hazel coppice',
];

/** Twenty nest boxes, a stand-in for a list a consumer reads a page at a time. */
const nestBoxes: NestBox[] = Array.from({ length: 20 }, (_, index) => ({
  id: `Box ${String(index + 1).padStart(2, '0')}`,
  site: sites[index % sites.length]!,
  species: species[(index * 3) % species.length]!,
  eggs: (index * 7) % 9,
}));

const pageSize = 8;

/** The gallery's stand-in for a consumer's paging and sort state. */
function useNestPages() {
  const [page, setPage] = useState(1);
  const [eggSort, setEggSort] = useState<TableSort>('none');
  const sorted =
    eggSort === 'none'
      ? nestBoxes
      : [...nestBoxes].sort((a, b) =>
          eggSort === 'ascending' ? a.eggs - b.eggs : b.eggs - a.eggs,
        );
  const pageCount = Math.ceil(sorted.length / pageSize);
  const first = (page - 1) * pageSize;
  const rows = sorted.slice(first, first + pageSize);
  const pages: DataTablePages<NestBox> = {
    status: 'ready',
    rows,
    listed: sorted.slice(0, page * pageSize),
    page,
    pageCount,
    first: first + 1,
    last: first + rows.length,
    total: sorted.length,
    hasMore: page < pageCount,
    more: 'idle',
    goTo: setPage,
    showMore: () => setPage((current) => current + 1),
  };
  const sortEggs = () =>
    setEggSort((current) =>
      current === 'ascending' ? 'descending' : 'ascending',
    );
  return { pages, eggSort, sortEggs };
}

export function DataTableSelectionSection() {
  const { pages, eggSort, sortEggs } = useNestPages();
  const [selected, setSelected] = useState<ReadonlySet<string>>(
    () => new Set(['Box 02', 'Box 05']),
  );
  const columns: DataTableColumn<NestBox>[] = [
    { id: 'box', header: 'Nest box', phone: 'title', cell: (row) => row.id },
    { id: 'site', header: 'Site', phone: 'subtitle', cell: (row) => row.site },
    {
      id: 'species',
      header: 'Species',
      phone: 'hidden',
      cell: (row) => row.species,
    },
    {
      id: 'eggs',
      header: 'Eggs',
      numeric: true,
      phone: 'figure',
      cell: (row) => String(row.eggs),
      sort: eggSort,
      onSort: sortEggs,
    },
  ];
  const count = selected.size;
  return (
    <Section
      id="data-table-selection"
      purpose="DataTable selection: a check column on a wide screen, the header's box choosing every row the list holds across its pages (mixed while only some are) and named by the consumer, here Check all; a chosen row drawn selected. On a phone each row's box sits at its end and the header's box, its name drawn, over the list. Each box is a native checkbox, so Space toggles it. The consumer holds the chosen keys, so it has their count for its form bar. It works with sorting, paging, onOpen and a total row."
      title="DataTable selection"
      usage={`const [selected, setSelected] = useState<ReadonlySet<string>>(new Set());
<DataTable
  aria-label="Nest boxes"
  columns={columns}
  rowKey={(box) => box.id}
  pages={pages}
  selection={{
    selected,
    onSelectedChange: setSelected,
    rowLabel: (box) => \`Select \${box.id}\`,
    allLabel: 'Check all',
    keys: everyBoxId, // a paged list names every key it holds
  }}
  …
/>
<Text role="status">{selected.size} selected</Text>`}
    >
      <Stack gap={5}>
        <Stack data-testid="data-table-selection" gap={4}>
          <DataTable
            aria-label="Nest boxes"
            columns={columns}
            empty="No nest boxes yet."
            error="Could not read the nest boxes."
            labels={{
              previous: 'Previous page',
              next: 'Next page',
              showMore: `Show ${pageSize} more`,
              tryAgain: 'Try again',
              moreFailed: 'Could not read more nest boxes.',
            }}
            listedLabel={(shown, total) => `${shown} of ${total} shown`}
            loading="Reading the nest boxes"
            pages={pages}
            rangeLabel={(first, last, total) =>
              `${first}–${last} of ${total} nest boxes`
            }
            rowKey={(row) => row.id}
            selection={{
              selected,
              onSelectedChange: setSelected,
              rowLabel: (row) => `Select ${row.id}`,
              allLabel: 'Check all',
              keys: nestBoxes.map((box) => box.id),
            }}
          />
          <Inline align="center" gap={3} wrap>
            <Text color="muted" role="status" variant="caption">
              {count === 1
                ? '1 nest box selected'
                : `${count} nest boxes selected`}
            </Text>
            <Button
              disabled={count === 0}
              onPress={() => setSelected(new Set())}
              size="sm"
              variant="neutral"
            >
              Clear
            </Button>
          </Inline>
        </Stack>
        <InCardSelection />
      </Stack>
    </Section>
  );
}

const orchardBoxes = nestBoxes.filter((box) => box.site === 'Orchard');

/**
 * The same selection on a table in a card (`inCard`, flush with its
 * padding): the boxes line up with the card's title, and a chosen row is
 * marked by its checked box alone, since the flush check cell has no room
 * for the selected bar.
 */
function InCardSelection() {
  const [selected, setSelected] = useState<ReadonlySet<string>>(
    () => new Set([orchardBoxes[0]!.id]),
  );
  return (
    <Card data-testid="data-table-selection-card" padding={5}>
      <Stack gap={3}>
        <Text as="h3" variant="title">
          Orchard boxes
        </Text>
        <DataTable
          aria-label="Orchard boxes"
          columns={[
            {
              id: 'box',
              header: 'Nest box',
              phone: 'title',
              cell: (row) => row.id,
              total: 'All boxes',
            },
            {
              id: 'species',
              header: 'Species',
              phone: 'subtitle',
              cell: (row) => row.species,
            },
            {
              id: 'eggs',
              header: 'Eggs',
              numeric: true,
              phone: 'figure',
              cell: (row) => String(row.eggs),
              total: String(
                orchardBoxes.reduce((sum, box) => sum + box.eggs, 0),
              ),
            },
          ]}
          empty="No orchard boxes."
          inCard
          rowKey={(row) => row.id}
          rows={orchardBoxes}
          selection={{
            selected,
            onSelectedChange: setSelected,
            rowLabel: (row) => `Select ${row.id}`,
            allLabel: 'Select all',
          }}
          total={{}}
        />
        <Text color="muted" role="status" variant="caption">
          {`${selected.size} of ${orchardBoxes.length} selected`}
        </Text>
      </Stack>
    </Card>
  );
}
