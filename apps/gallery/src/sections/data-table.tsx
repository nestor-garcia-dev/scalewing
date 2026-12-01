import {
  Card,
  DataTable,
  type DataTableColumn,
  type DataTablePages,
  Stack,
  Text,
} from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';

type Colony = { species: string; nests: number; fledged: number; site: string };

const sites = ['North marsh', 'Reed bed', 'Lagoon', 'Shingle spit'];
const birds = [
  'Grey heron',
  'Little egret',
  'Avocet',
  'Redshank',
  'Lapwing',
  'Common tern',
  'Sandwich tern',
  'Oystercatcher',
  'Ringed plover',
  'Black-headed gull',
  'Mute swan',
  'Shelduck',
  'Reed warbler',
  'Bearded tit',
];
const colonies: Colony[] = birds.map((species, index) => ({
  species,
  nests: 40 - index * 2,
  fledged: 60 + ((index * 7) % 35),
  site: sites[index % sites.length]!,
}));

const columns: DataTableColumn<Colony>[] = [
  {
    id: 'species',
    header: 'Species',
    cell: (row) => row.species,
    total: 'All colonies',
  },
  {
    id: 'site',
    header: 'Site',
    phone: 'fact',
    cell: (row) => row.site,
  },
  {
    id: 'nests',
    header: 'Nests',
    numeric: true,
    phone: 'fact',
    cell: (row) => String(row.nests),
    total: String(colonies.reduce((sum, row) => sum + row.nests, 0)),
  },
  {
    id: 'fledged',
    header: 'Fledged',
    numeric: true,
    width: 'min',
    phone: 'fact',
    cell: (row) => `${row.fledged}%`,
    tone: (row) => (row.fledged < 65 ? 'danger' : undefined),
  },
];

const shared = {
  columns,
  rowKey: (row: Colony) => row.species,
  listRow: (row: Colony) => ({ title: row.species }),
  rowNote: (row: Colony) =>
    row.fledged < 65
      ? 'Under two in three fledged: count the nests again this week.'
      : undefined,
  empty: 'No colonies counted yet.',
};

const pageSize = 5;

/** A gallery stand-in for a consumer's paging state: every page already read. */
function usePages(rows: readonly Colony[]): DataTablePages<Colony> {
  const [page, setPage] = useState(1);
  const [listed, setListed] = useState(1);
  const pageCount = Math.ceil(rows.length / pageSize);
  const first = (page - 1) * pageSize;
  const shown = rows.slice(first, first + pageSize);
  return {
    status: 'ready',
    rows: shown,
    listed: rows.slice(0, listed * pageSize),
    page,
    pageCount,
    first: first + 1,
    last: first + shown.length,
    total: rows.length,
    hasMore: listed < pageCount,
    more: 'idle',
    goTo: setPage,
    showMore: () => setListed((count) => count + 1),
  };
}

export function DataTableSection() {
  const pages = usePages(colonies);
  return (
    <Section
      id="data-table"
      purpose="DataTable draws a list's rows as a Table on a wide screen and as ListRows below md, every word the consumer's. With rows, every row shows, bounded to 12 that scroll inside with the header and the total pinned, and a quiet line says so once it scrolls. With pages, a page at a time: Pagination steps on a wide screen, a button that lists the next page on a phone. inCard sets the wide table level with its card's padding and draws a phone's rows with no panel; flush, when given, decides the wide table's flush on its own (inCard with flush={false} keeps the table's own padding). Columns marked phone 'fact' are each phone row's labelled facts (phone 'cell' columns sit under a pinned header instead). rowNote is a line under a row on both widths, read as its description; its words carry the meaning. Narrow the window to see the phone rows."
      title="DataTable"
      usage={`<DataTable
  aria-label="Colonies"
  columns={[
    { id: 'species', header: 'Species', cell: (row) => row.species, total: 'All colonies' },
    { id: 'nests', header: 'Nests', numeric: true, phone: 'fact', cell: (row) => String(row.nests), total: '362' },
  ]}
  rowKey={(row) => row.species}
  listRow={(row) => ({ title: row.species })}
  rowNote={(row) => (row.fledged < 65 ? 'Count the nests again this week.' : undefined)}
  rows={colonies}
  total={{ title: 'All colonies' }}
  scrollNote={{ table: (n) => \`\${n} colonies · the table scrolls\`, list: (n) => \`\${n} colonies · the list scrolls\` }}
  empty="No colonies counted yet."
/>`}
    >
      <Stack gap={4}>
        <Card padding={5}>
          <Stack gap={3}>
            <Text as="h3" variant="title">
              Colonies this season
            </Text>
            <DataTable
              {...shared}
              aria-label="Colonies this season"
              inCard
              rows={colonies}
              scrollNote={{
                table: (count) =>
                  `${count} colonies · the table scrolls · the total is all ${count}`,
                list: (count) =>
                  `${count} colonies · the list scrolls · the total is all ${count}`,
              }}
              total={{ title: 'All colonies' }}
            />
          </Stack>
        </Card>
        <Card padding={5}>
          <Stack gap={3}>
            <Text as="h3" variant="title">
              Colonies, five at a time
            </Text>
            <DataTable
              {...shared}
              aria-label="Colonies, five at a time"
              flush={false}
              inCard
              error={
                <Text color="danger">The colonies could not be read.</Text>
              }
              labels={{
                previous: 'Previous page',
                next: 'Next page',
                showMore: 'Show 5 more',
                tryAgain: 'Try again',
                moreFailed: 'The next colonies could not be read.',
              }}
              listedLabel={(shown, total) =>
                `${shown} of ${total} colonies shown`
              }
              loading={<Text>Reading the colonies…</Text>}
              pages={pages}
              rangeLabel={(first, last, total) =>
                `${first}–${last} of ${total} colonies`
              }
            />
          </Stack>
        </Card>
        <DataTable {...shared} aria-label="Colonies at dawn" rows={[]} />
      </Stack>
    </Section>
  );
}
