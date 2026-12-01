import {
  Card,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
  Text,
} from '@scalewing/react';

import { Section } from '../layout/Section.js';

const weeks = ['Sep 1', 'Sep 8', 'Sep 15', 'Sep 22'];
const tallies = [
  { species: 'Grey heron', average: 4.3, counts: [4, 6, 3, 4] },
  { species: 'Little egret', average: 2.8, counts: [2, 3, 3, 3] },
  { species: 'Kingfisher', average: 1.5, counts: [1, 2, 1, 2] },
];

export function TableFlushSection() {
  return (
    <Section
      id="table-flush"
      purpose="flush sets a table level with its Card's padding: every row's first cell loses its inline-start padding and its last cell its inline-end padding, so the columns share the card title's edges (not with selected rows, whose bar is drawn in that padding). A group header is a header cell with scope colgroup and a colSpan, centred over the columns it names; a header beside it that spans both header rows (rowSpan 2) sits on the lower row's line. Where a pointer can hover, a column that can be sorted but is not shows its quiet pair only while hovered or focused."
      title="Table flush and group headers"
      usage={`<Table aria-label="Tallies" flush>
  <TableHeader>
    <TableRow>
      <TableCell as="th" rowSpan={2} scope="col">Species</TableCell>
      <TableCell as="th" colSpan={4} scope="colgroup">Week of</TableCell>
    </TableRow>
    <TableRow>{weeks.map((week) => <TableCell as="th" numeric scope="col">{week}</TableCell>)}</TableRow>
  </TableHeader>
  …
</Table>`}
    >
      <Card padding={5}>
        <Stack gap={3}>
          <Text as="h3" variant="title">
            Waders at the scrape
          </Text>
          <Table aria-label="Waders at the scrape" flush>
            <TableHeader>
              <TableRow>
                <TableCell as="th" rowSpan={2} scope="col">
                  Species
                </TableCell>
                <TableCell as="th" numeric rowSpan={2} scope="col">
                  Average
                </TableCell>
                <TableCell as="th" colSpan={weeks.length} scope="colgroup">
                  Week of
                </TableCell>
              </TableRow>
              <TableRow>
                {weeks.map((week) => (
                  <TableCell as="th" key={week} numeric scope="col">
                    {week}
                  </TableCell>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {tallies.map((tally) => (
                <TableRow key={tally.species}>
                  <TableCell>{tally.species}</TableCell>
                  <TableCell numeric>{tally.average.toFixed(1)}</TableCell>
                  {tally.counts.map((count, index) => (
                    <TableCell key={weeks[index]} numeric>
                      {count}
                    </TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Stack>
      </Card>
    </Section>
  );
}
