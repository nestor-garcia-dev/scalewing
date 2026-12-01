'use client';

import { type ReactNode } from 'react';

import { type AccessibleName } from '../accessible-name.js';
import { breakpointQuery } from '../css/breakpoints.js';
import { Button } from './Button.js';
import { ButtonGroup } from './ButtonGroup.js';
import { DataTablePhone } from './data-table/DataTablePhone.js';
import { DataTableWide } from './data-table/DataTableWide.js';
import {
  type DataTablePagedProps,
  type DataTableProps,
  type DataTableTotalProps,
} from './data-table/data-table-types.js';
import { assertDataTableColumns } from './data-table/assert-columns.js';
import { Pagination } from './Pagination.js';
import { Stack } from './Stack.js';
import { Text } from './Text.js';
import { useMediaQuery } from './use-media-query.js';

export type {
  DataTableColumn,
  DataTableListRow,
  DataTablePagedLabels,
  DataTablePagedProps,
  DataTablePages,
  DataTablePhoneShape,
  DataTableProps,
  DataTableScrollNote,
  DataTableTotalProps,
} from './data-table/data-table-types.js';

/** How many rows a table with a total shows before the rest scroll in it. */
export const dataTableMaxRows = 12;

const belowMd = breakpointQuery('below', 'md');

/** The table's name, given one way, as `Pagination` and the list take it. */
function nameOf<Row>(props: DataTableProps<Row>): AccessibleName {
  return props['aria-labelledby'] === undefined
    ? { 'aria-label': props['aria-label']! }
    : { 'aria-labelledby': props['aria-labelledby'] };
}

/** What both widths draw the rows from. */
function rowParts<Row>(props: DataTableProps<Row>) {
  return {
    ...nameOf(props),
    columns: props.columns,
    rowKey: props.rowKey,
    listRow: props.listRow,
    onOpen: props.onOpen,
    rowNote: props.rowNote,
    inCard: props.inCard,
  };
}

function isPaged<Row>(
  props: DataTableProps<Row>,
): props is DataTablePagedProps<Row> {
  return props.pages !== undefined;
}

function Empty({ words }: { words: string }) {
  return <Text color="muted">{words}</Text>;
}

/** Content with a quiet line under it, when there is one. */
function withLine(content: ReactNode, line: ReactNode): ReactNode {
  return line ? (
    <Stack gap={2}>
      {content}
      {line}
    </Stack>
  ) : (
    content
  );
}

function TotalTable<Row>({
  phone,
  props,
}: {
  phone: boolean;
  props: DataTableTotalProps<Row>;
}) {
  const { rows, total, maxRows = dataTableMaxRows, scrollNote } = props;
  const note =
    scrollNote && rows.length > maxRows ? (
      <Text color="muted" variant="caption">
        {(phone ? scrollNote.list : scrollNote.table)(rows.length)}
      </Text>
    ) : null;
  const shared = { ...rowParts(props), rows, maxRows };
  return withLine(
    phone ? (
      <DataTablePhone {...shared} total={total} />
    ) : (
      <DataTableWide
        {...shared}
        columnRules={props.columnRules}
        totalRow={total !== undefined}
      />
    ),
    note,
  );
}

function PagedTable<Row>({
  phone,
  props,
}: {
  phone: boolean;
  props: DataTablePagedProps<Row>;
}) {
  const { pages, labels, rangeLabel, listedLabel } = props;
  const failed =
    pages.more === 'failed' ? (
      <Text color="danger" role="alert">
        {labels.moreFailed}
      </Text>
    ) : null;
  const shared = rowParts(props);
  if (phone)
    return (
      <Stack gap={3}>
        <DataTablePhone {...shared} rows={pages.listed} />
        {pages.hasMore ? (
          <ButtonGroup justify="start">
            <Button
              disabled={pages.more === 'loading'}
              onPress={pages.showMore}
              variant="neutral"
            >
              {pages.more === 'failed' ? labels.tryAgain : labels.showMore}
            </Button>
          </ButtonGroup>
        ) : null}
        {failed}
        {listedLabel ? (
          <Text align="center" color="muted" variant="caption">
            {listedLabel(pages.listed.length, pages.total)}
          </Text>
        ) : null}
      </Stack>
    );
  return (
    <Stack gap={3}>
      <DataTableWide
        {...shared}
        columnRules={props.columnRules}
        rows={pages.rows}
        totalRow={false}
      />
      <Pagination
        {...nameOf(props)}
        labels={{ previous: labels.previous, next: labels.next }}
        onPageChange={pages.goTo}
        page={pages.page}
        pageCount={pages.pageCount}
        rangeLabel={rangeLabel(pages.first, pages.last, pages.total)}
      />
      {failed}
    </Stack>
  );
}

/**
 * Rows of a list as a table on a wide screen and as `ListRow`s on a phone
 * (below `md`, `breakpointQuery`), every word the consumer's. With `rows`
 * every row shows at once, bounded to `maxRows` that scroll in the table
 * with its header and total pinned, and a quiet line says so once it
 * scrolls. With `pages` it shows a page at a time: `Pagination` steps on a
 * wide screen, a button that lists the next page under the others on a
 * phone, and the consumer's `loading` and `error` for the first page.
 * Columns marked `phone` become each phone row's labelled facts or its
 * cells under a pinned header; `rowNote` adds a line under a row on both
 * widths. Invalid phone columns throw a `RangeError`.
 */
export function DataTable<Row>(props: DataTableProps<Row>) {
  assertDataTableColumns(props.columns);
  const phone = useMediaQuery(belowMd, false);
  if (!isPaged(props)) {
    if (props.rows.length === 0) return <Empty words={props.empty} />;
    return <TotalTable phone={phone} props={props} />;
  }
  const { pages } = props;
  if (pages.status === 'loading') return <>{props.loading}</>;
  if (pages.status === 'error') return <>{props.error}</>;
  if ((phone ? pages.listed : pages.rows).length === 0)
    return <Empty words={props.empty} />;
  return <PagedTable phone={phone} props={props} />;
}
