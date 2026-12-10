import {
  Badge,
  Card,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
  Text,
} from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';

type Line = {
  id: string;
  name: string;
  count: string;
  note?: string;
  noteTone?: 'success' | 'muted' | 'warning';
  nested?: boolean;
};

const lines: Line[] = [
  {
    id: 'fox',
    name: 'Red fox',
    count: '6',
    note: 'Pair seen · 2 more than last week',
    noteTone: 'success',
  },
  { id: 'fox-ring', name: 'Ring F-071', count: '1', nested: true },
  {
    id: 'otter',
    name: 'Otter',
    count: '2',
    note: 'Camera only',
    noteTone: 'muted',
  },
  {
    id: 'curlew',
    name: 'Curlew',
    count: '1',
    note: 'Under the reserve’s target',
    noteTone: 'warning',
  },
  {
    id: 'curlew-ring',
    name: 'Ring C-114',
    count: '1',
    nested: true,
    note: 'Waiting for its bird',
  },
];

export function TableRowNotesSection() {
  const [currentId, setCurrentId] = useState('fox-ring');

  return (
    <Section
      id="table-row-notes"
      purpose="TableRow note is one quiet line under a row's first cell (the first after a select column), inside that cell, so a press, a choice or a removal takes the row with its line and it is read with the cell. noteTone is muted (the default), success or warning; the words carry the meaning. TableRow nested is a row that belongs to the row above, such as a ring under its bird: its first cell is indented a step, and it is chosen, pressed and made current as any row is. Press a row to make it current."
      title="Table: row notes and nested rows"
      usage={`<TableRow note="Pair seen · 2 more than last week" noteTone="success" pressable>
  <TableCell onPress={() => choose('fox')}>Red fox</TableCell>
  <TableCell numeric>6</TableCell>
</TableRow>
<TableRow nested pressable current>
  <TableCell onPress={() => choose('fox-ring')}>Ring F-071</TableCell>
  <TableCell numeric>1</TableCell>
</TableRow>`}
    >
      <Card data-testid="table-row-notes" padding={4}>
        <Stack gap={2}>
          <Table aria-label="Tonight's count" flush>
            <TableHeader>
              <TableRow>
                <TableCell as="th">Seen</TableCell>
                <TableCell as="th" numeric>
                  Count
                </TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {lines.map((line) => (
                <TableRow
                  current={line.id === currentId}
                  key={line.id}
                  nested={line.nested}
                  note={line.note}
                  noteTone={line.noteTone}
                  pressable
                >
                  <TableCell onPress={() => setCurrentId(line.id)}>
                    {line.name}
                    {line.nested ? null : (
                      <>
                        {' '}
                        <Badge appearance="soft" size="sm">
                          Adult
                        </Badge>
                      </>
                    )}
                  </TableCell>
                  <TableCell numeric>{line.count}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          <Text color="muted" variant="caption">
            The current row is the one you pressed last.
          </Text>
        </Stack>
      </Card>
    </Section>
  );
}
