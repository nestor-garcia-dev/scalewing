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
import { DawnCountBaseline } from './data-table-baseline.js';
import { SortedCensusCard } from './data-table-sorted.js';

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
    phone: 'title',
    cell: (row) => row.species,
    total: 'All colonies',
  },
  {
    id: 'site',
    header: 'Site',
    phone: 'subtitle',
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
    phone: 'figure',
    cell: (row) => `${row.fledged}%`,
    tone: (row) => (row.fledged < 65 ? 'danger' : undefined),
  },
];

const shared = {
  columns,
  rowKey: (row: Colony) => row.species,
  rowNote: (row: Colony) =>
    row.fledged < 65
      ? 'Under two in three fledged: count the nests again this week.'
      : undefined,
  empty: 'No colonies counted yet.',
};

const weeks = ['Jun 2', 'Jun 9', 'Jun 16'];

/** Nests by week under one group header, and a phone's number grid. */
const weekColumns: DataTableColumn<Colony>[] = [
  {
    id: 'species',
    header: 'Species',
    phone: 'title',
    cell: (row) => row.species,
  },
  {
    id: 'habitat',
    header: 'Habitat',
    width: 'min',
    phone: 'subtitle',
    cell: (row) => `${row.site}, by the old sluice gate`,
  },
  ...weeks.map((week, index): DataTableColumn<Colony> => ({
    id: `week-${week}`,
    header: `Nests, week of ${week}`,
    phoneLabel: week,
    numeric: true,
    group: { label: 'Nests, week of', header: week },
    cell: (row) => String(row.nests - index * 3),
  })),
  {
    id: 'fledged',
    header: 'Fledged',
    numeric: true,
    phoneLabel: 'Fledged',
    cell: (row) => `${row.fledged}%`,
    tone: (row) => (row.fledged < 65 ? 'danger' : undefined),
  },
];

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
      purpose="DataTable draws a list's rows as a Table on a wide screen and as ListRows below md, every word the consumer's. With rows, every row shows, bounded to 12 that scroll inside with the header and the total pinned, and a quiet line says so once it scrolls. With pages, a page at a time: Pagination steps on a wide screen, a button that lists the next page on a phone. inCard sets the wide table level with its card's padding (its text wraps) and draws a phone's rows with no panel; flush, when given, decides the wide table's flush on its own. A column's sort and onSort make its header a button that sorts; at a flush table's edge its focus ring stays inside the table. A column's group puts a group header over it and its neighbours. A column's phone role places it in a phone's row: the title, the subtitle under it, the one figure at its end, up to three labelled facts, or hidden; the total row follows the same roles. phoneLayout grid makes every column without a role a cell under a pinned header, for a grid of numbers. Without roles, listRow is the whole row. rowNote is a line under a row on both widths, read as its description; its words carry the meaning. Narrow the window to see the phone rows. verticalAlign is Table's, for the wide table alone: middle by default, top, or baseline, which keeps a row's name, its figures and a field's typed value on one line when a cell has lines under it."
      title="DataTable"
      usage={`<DataTable
  aria-label="Colonies"
  columns={[
    { id: 'species', header: 'Species', phone: 'title', cell: (row) => row.species, total: 'All colonies' },
    { id: 'site', header: 'Site', phone: 'subtitle', cell: (row) => row.site },
    { id: 'nests', header: 'Nests', numeric: true, phone: 'fact', cell: (row) => String(row.nests), total: '362' },
    { id: 'jun-2', header: 'Nests, week of Jun 2', group: { label: 'Nests, week of', header: 'Jun 2' }, numeric: true, phone: 'hidden', cell: (row) => String(row.june2) },
  ]}
  rowKey={(row) => row.species}
  rowNote={(row) => (row.fledged < 65 ? 'Count the nests again this week.' : undefined)}
  rows={colonies}
  total={{}}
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
              total={{}}
            />
          </Stack>
        </Card>
        <Card padding={5}>
          <Stack gap={3}>
            <Text as="h3" variant="title">
              Nests by week
            </Text>
            <DataTable
              {...shared}
              aria-label="Nests by week"
              columns={weekColumns}
              inCard
              phoneLayout="grid"
              rows={colonies.slice(0, 6)}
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
        <SortedCensusCard />
        <Text variant="label">
          Names, figures and a field on one line (verticalAlign baseline)
        </Text>
        <DawnCountBaseline />
        <DataTable {...shared} aria-label="Colonies at dawn" rows={[]} />
      </Stack>
    </Section>
  );
}
