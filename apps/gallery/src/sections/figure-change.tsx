import {
  Card,
  Field,
  FigureChange,
  Grid,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
} from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';

const feed = [
  { enclosure: 'Otter pool', from: '14.40', to: '13.20', direction: 'down' },
  { enclosure: 'Heron marsh', from: '9.80', to: '11.25', direction: 'up' },
  { enclosure: 'Lynx run', from: '25%', to: '18%', direction: undefined },
] as const;

const directionWords = { up: 'Up', down: 'Down' } as const;

export function FigureChangeSection() {
  const [cost, setCost] = useState('26.50');

  return (
    <Section
      id="figure-change"
      purpose="FigureChange is one before-and-after figure, inline, for a table cell or the line under a field. arrow draws the old figure, an arrow and the new one (“14.40 → 13.20”); was is a caption line under a field that holds the new figure (“↑ was 24.00”); struck draws the old figure struck through and the new one in bold. direction up is amber and down is green, with an up or down arrow on a was line; directionLabel says it in words for assistive technology, so it is never the colour alone. fromLabel and toLabel are words said, not drawn, before each figure, needed on arrow and struck. Every figure and word is yours."
      title="FigureChange"
      usage={`<TableCell numeric>
  <FigureChange from="14.40" to="13.20" direction="down"
    directionLabel="Down" fromLabel="from" toLabel="to" />
</TableCell>

<FigureChange variant="was" from="24.00" wasLabel="was"
  direction="up" directionLabel="Up" />

<FigureChange variant="struck" from="5.49" to="4.49"
  fromLabel="Regular" toLabel="now" />`}
    >
      <Grid columns={2} columnsBelow={{ md: 1 }} gap={4}>
        <Card data-testid="figure-change-table" padding={4}>
          <Table aria-label="Feed per day, kilograms" flush>
            <TableHeader>
              <TableRow>
                <TableCell as="th">Enclosure</TableCell>
                <TableCell as="th" numeric>
                  Feed
                </TableCell>
                <TableCell as="th" numeric>
                  Regular
                </TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {feed.map((row) => (
                <TableRow key={row.enclosure}>
                  <TableCell>{row.enclosure}</TableCell>
                  <TableCell numeric>
                    {row.direction ? (
                      <FigureChange
                        direction={row.direction}
                        directionLabel={directionWords[row.direction]}
                        from={row.from}
                        fromLabel="from"
                        to={row.to}
                        toLabel="to"
                      />
                    ) : (
                      <FigureChange
                        from={row.from}
                        fromLabel="from"
                        to={row.to}
                        toLabel="to"
                      />
                    )}
                  </TableCell>
                  <TableCell numeric>
                    <FigureChange
                      from={row.from}
                      fromLabel="Regular"
                      to={row.to}
                      toLabel="now"
                      variant="struck"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Card>
        <Card data-testid="figure-change-was" padding={4}>
          <Stack gap={1}>
            <Field label="Cost per sack" numeric width="sm">
              <input
                aria-describedby="feed-cost-was"
                inputMode="decimal"
                onChange={(event) => setCost(event.currentTarget.value)}
                value={cost}
              />
            </Field>
            <FigureChange
              direction="up"
              directionLabel="Up"
              from="24.00"
              id="feed-cost-was"
              variant="was"
              wasLabel="was"
            />
          </Stack>
        </Card>
      </Grid>
    </Section>
  );
}
