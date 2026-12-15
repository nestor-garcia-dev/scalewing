'use client';

import { type ReactNode } from 'react';

import { breakpointQuery } from '../css/breakpoints.js';
import { Button } from './Button.js';
import { ButtonGroup } from './ButtonGroup.js';
import { DataTablePhone } from './data-table/DataTablePhone.js';
import { DataTableWide } from './data-table/DataTableWide.js';
import {
  type DataTableListRow,
  type DataTablePagedProps,
  type DataTableProps,
  type DataTableTotalProps,
} from './data-table/data-table-types.js';
import {
  isPaged,
  nameOf,
  rowParts,
  selectionOf,
  wideFlush,
} from './data-table/data-table-parts.js';
import { assertColumnGroups } from './data-table/header-runs.js';
import { totalItem } from './data-table/phone-line.js';
import { type DataTablePhonePlan, phonePlan } from './data-table/phone-plan.js';
import { type DataTableSelectionParts } from './data-table/selection.js';
import { Pagination } from './Pagination.js';
import { Stack } from './Stack.js';
import { Text } from './Text.js';
import { useMediaQuery } from './use-media-query.js';

export type {
  DataTableColumn,
  DataTableColumnGroup,
  DataTableListRow,
  DataTablePagedLabels,
  DataTablePagedProps,
  DataTablePages,
  DataTablePhoneLayout,
  DataTablePhoneRole,
  DataTableProps,
  DataTableScrollNote,
  DataTableTotalProps,
} from './data-table/data-table-types.js';
export type { DataTableSelection } from './data-table/selection.js';

/** How many rows a table with a total shows before the rest scroll in it. */
export const dataTableMaxRows = 12;

const belowMd = breakpointQuery('below', 'md');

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
  plan,
  total,
  props,
  selection,
}: {
  phone: boolean;
  plan: DataTablePhonePlan<Row>;
  selection: DataTableSelectionParts<Row> | undefined;
  /** The total's slots and title (`totalItem`); none draws no total. */
  total: DataTableListRow | undefined;
  props: DataTableTotalProps<Row>;
}) {
  const { rows, maxRows = dataTableMaxRows, scrollNote } = props;
  const note =
    scrollNote && rows.length > maxRows ? (
      <Text color="muted" variant="caption">
        {(phone ? scrollNote.list : scrollNote.table)(rows.length)}
      </Text>
    ) : null;
  const shared = { ...rowParts(props), rows, maxRows, selection };
  return withLine(
    phone ? (
      <DataTablePhone
        {...shared}
        inCard={props.inCard}
        listRow={props.listRow}
        plan={plan}
        total={total}
      />
    ) : (
      <DataTableWide
        {...shared}
        currentRowKey={props.currentRowKey}
        columnRules={props.columnRules}
        verticalAlign={props.verticalAlign}
        columns={props.columns}
        flush={wideFlush(props)}
        totalRow={total !== undefined}
        totalTitle={total?.title}
      />
    ),
    note,
  );
}

function PagedTable<Row>({
  phone,
  plan,
  props,
  selection,
}: {
  phone: boolean;
  plan: DataTablePhonePlan<Row>;
  props: DataTablePagedProps<Row>;
  selection: DataTableSelectionParts<Row> | undefined;
}) {
  const { pages, labels, rangeLabel, listedLabel } = props;
  const failed =
    pages.more === 'failed' ? (
      <Text color="danger" role="alert">
        {labels.moreFailed}
      </Text>
    ) : null;
  const shared = { ...rowParts(props), selection };
  // A list that fits one page shows no paging: it ends at its last row.
  const onePage = pages.pageCount <= 1;
  if (phone)
    return (
      <Stack gap={3}>
        <DataTablePhone
          {...shared}
          inCard={props.inCard}
          listRow={props.listRow}
          plan={plan}
          rows={pages.listed}
        />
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
        {listedLabel && !onePage ? (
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
        currentRowKey={props.currentRowKey}
        columnRules={props.columnRules}
        verticalAlign={props.verticalAlign}
        columns={props.columns}
        flush={wideFlush(props)}
        rows={pages.rows}
        totalRow={false}
      />
      {onePage ? null : (
        <Pagination
          {...nameOf(props)}
          labels={{ previous: labels.previous, next: labels.next }}
          onPageChange={pages.goTo}
          page={pages.page}
          pageCount={pages.pageCount}
          rangeLabel={rangeLabel(pages.first, pages.last, pages.total)}
        />
      )}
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
 * phone, and the consumer's `loading` and `error` for the first page; a
 * list that fits one page (`pageCount` 1) shows neither the steps nor the
 * phone's listed line, so it ends at its last row.
 * A column's `group` draws a group header over it and its neighbours on a
 * wide screen. A column's `phone` role places it in a phone's row (title,
 * subtitle, figure, a labelled fact, or hidden), `phoneLayout="grid"`
 * makes the row's columns cells under a pinned header, and without roles
 * `listRow` is the whole row; `rowNote` adds a line under a row on both
 * widths; `currentRowKey` marks one row current on a wide screen. `inCard`
 * sets the wide table flush with a card's padding and a phone's rows with no
 * panel; `flush`, when given, decides the wide table's flush on its own.
 * `selection` adds a check column on a wide screen (the header's box
 * chooses every key the list holds, across its pages, and is mixed while
 * only some are) and a box at each row's end on a phone, under the
 * header's box; the consumer holds the chosen keys and their count.
 * Roles a phone cannot draw, a blank group label and a total row's title
 * given twice or not at all throw a `RangeError` on every render; a row's
 * values that break its roles throw when a phone draws the row.
 */
export function DataTable<Row>(props: DataTableProps<Row>) {
  assertColumnGroups(props.columns);
  const plan = phonePlan(props);
  const selection = selectionOf(props);
  const phone = useMediaQuery(belowMd, false);
  if (!isPaged(props)) {
    const total =
      props.total === undefined
        ? undefined
        : totalItem(props.columns, plan, props.total);
    if (props.rows.length === 0) return <Empty words={props.empty} />;
    return (
      <TotalTable
        phone={phone}
        plan={plan}
        props={props}
        selection={selection}
        total={total}
      />
    );
  }
  const { pages } = props;
  if (pages.status === 'loading') return <>{props.loading}</>;
  if (pages.status === 'error') return <>{props.error}</>;
  if ((phone ? pages.listed : pages.rows).length === 0)
    return <Empty words={props.empty} />;
  return (
    <PagedTable phone={phone} plan={plan} props={props} selection={selection} />
  );
}
