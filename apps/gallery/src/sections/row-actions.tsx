import {
  Badge,
  type BadgeTone,
  Button,
  Card,
  DataTable,
  type DataTableColumn,
  type DataTablePages,
  Stack,
  Text,
} from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';

type Nest = {
  site: string;
  eggs: number;
  status: 'Checked' | 'Waiting' | 'Empty';
};

const nests: Nest[] = [
  { site: 'Reed bed, box 3', eggs: 4, status: 'Checked' },
  { site: 'North marsh, box 7', eggs: 2, status: 'Waiting' },
  { site: 'Lagoon, box 1', eggs: 0, status: 'Empty' },
];

const statusTone: Record<Nest['status'], BadgeTone> = {
  Checked: 'success',
  Waiting: 'warning',
  Empty: 'neutral',
};

function status(nest: Nest) {
  return (
    <Badge appearance="soft" size="sm" tone={statusTone[nest.status]}>
      {nest.status}
    </Badge>
  );
}

/** Three nests, all on one page: the list ends at its last row. */
function onePage(rows: readonly Nest[]): DataTablePages<Nest> {
  return {
    status: 'ready',
    rows,
    listed: rows,
    page: 1,
    pageCount: 1,
    first: 1,
    last: rows.length,
    total: rows.length,
    hasMore: false,
    more: 'idle',
    goTo: () => undefined,
    showMore: () => undefined,
  };
}

export function RowActionsSection() {
  const [rows, setRows] = useState(nests);
  const columns: DataTableColumn<Nest>[] = [
    {
      id: 'site',
      header: 'Nest box',
      // A badge under the name in a column stays a compact pill.
      cell: (row) => (
        <Stack gap={1}>
          <span>{row.site}</span>
          {row.eggs === 0 ? (
            <Badge appearance="soft" size="sm" tone="accent">
              Look again
            </Badge>
          ) : null}
        </Stack>
      ),
    },
    {
      id: 'eggs',
      header: 'Eggs',
      numeric: true,
      cell: (row) => String(row.eggs),
    },
    {
      id: 'status',
      header: 'Status',
      width: 'min',
      cell: status,
    },
    {
      id: 'remove',
      header: 'Remove',
      headerHidden: true,
      width: 'min',
      cell: (row) => (
        <Button
          aria-label={`Remove ${row.site}`}
          onPress={() =>
            setRows((before) => before.filter((each) => each !== row))
          }
          size="sm"
          variant="outline"
        >
          Remove
        </Button>
      ),
    },
  ];
  return (
    <Section
      id="row-actions"
      purpose="An action inside a table row or a list row (Remove, Edit, Correct) is Button variant outline at size sm: a hairline pill with no fill in the text colour, the same in every palette and over a tinted row. A row's status is a Badge in its own column; a Badge keeps one height and its words' width wherever it sits, so under a name in a Stack it is still a compact pill, never a bar across the cell. A paged DataTable whose list fits one page draws no Pagination and no listed line: the list ends at its last row."
      title="Row actions and status"
      usage={`<Button variant="outline" size="sm" aria-label={\`Remove \${row.site}\`} onPress={remove}>
  Remove
</Button>

<Badge appearance="soft" size="sm" tone="warning">Waiting</Badge>

<DataTable pages={{ ...pages, pageCount: 1 }} … />`}
    >
      <Card data-testid="row-actions" padding={5}>
        <Stack gap={3}>
          <Text as="h3" variant="title">
            Nest boxes to check
          </Text>
          <DataTable
            aria-label="Nest boxes to check"
            columns={columns}
            empty="Every nest box is checked."
            inCard
            labels={{
              previous: 'Previous page',
              next: 'Next page',
              showMore: 'Show 25 more',
              tryAgain: 'Try again',
              moreFailed: 'The next nest boxes could not be read.',
            }}
            listRow={(row) => ({
              title: row.site,
              value: String(row.eggs),
              tag: status(row),
            })}
            listedLabel={(shown, total) => `${shown} of ${total} shown`}
            loading={null}
            error={null}
            pages={onePage(rows)}
            rangeLabel={(first, last, total) =>
              `${first}–${last} of ${total} nest boxes`
            }
            rowKey={(row) => row.site}
          />
        </Stack>
      </Card>
    </Section>
  );
}
