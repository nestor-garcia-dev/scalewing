import {
  Card,
  Field,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHeader,
  TableRow,
  Text,
} from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';

const hides = ['North reed bed', 'East shore', 'Tern raft'] as const;

function wholeNumber(text: string): number {
  const value = Number(text);
  return Number.isInteger(value) && value > 0 ? value : 0;
}

export function FieldNumericSection() {
  const [counts, setCounts] = useState<Record<string, string>>({
    'North reed bed': '12',
    'East shore': '148',
    'Tern raft': '',
  });
  const [weight, setWeight] = useState('1,480.50');
  const total = hides.reduce(
    (sum, hide) => sum + wholeNumber(counts[hide]!),
    0,
  );

  return (
    <Section
      id="field-numeric"
      purpose="Field numeric draws a figure as a numeric table cell draws its own: tabular figures ending at the control's inline end. In a TableCell numeric, a field with a width also sits at the column's end, so the box's edge is the line the column's header and the total under it end on; an empty value's cell beside it is a muted dash (TableCell tone muted). size lg is the one value a screen is entered for: the input a step taller with its value in title type, the label and messages unchanged."
      title="Field: numeric and lg"
      usage={`<TableCell numeric>
  <Field label={\`Counted at \${hide}\`} labelVisuallyHidden numeric width="sm">
    <input inputMode="numeric" value={count} onChange={change} />
  </Field>
</TableCell>

<Field label="Weight" numeric size="lg" suffix="g" width="xl">
  <input inputMode="decimal" value={weight} onChange={change} />
</Field>`}
    >
      <Stack data-testid="field-numeric-example" gap={4}>
        <Card padding={0} variant="outlined">
          <Table aria-label="Count by hide">
            <TableHeader>
              <TableRow>
                <TableCell as="th">Hide</TableCell>
                <TableCell as="th" numeric>
                  Last week
                </TableCell>
                <TableCell as="th" numeric>
                  Counted
                </TableCell>
              </TableRow>
            </TableHeader>
            <TableBody>
              {hides.map((hide, index) => (
                <TableRow key={hide}>
                  <TableCell>{hide}</TableCell>
                  {index === 2 ? (
                    <TableCell numeric tone="muted">
                      —
                    </TableCell>
                  ) : (
                    <TableCell numeric>{index === 0 ? 9 : 131}</TableCell>
                  )}
                  <TableCell numeric>
                    <Field
                      label={`Counted at ${hide}`}
                      labelVisuallyHidden
                      numeric
                      width="sm"
                    >
                      <input
                        inputMode="numeric"
                        onChange={(event) =>
                          setCounts({ ...counts, [hide]: event.target.value })
                        }
                        value={counts[hide]}
                      />
                    </Field>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableCell as="th" scope="row">
                  Total
                </TableCell>
                <TableCell numeric>140</TableCell>
                <TableCell numeric>{total}</TableCell>
              </TableRow>
            </TableFooter>
          </Table>
        </Card>
        <Card padding={4}>
          <Stack gap={2}>
            <Field label="Weight" numeric size="lg" suffix="g" width="xl">
              <input
                inputMode="decimal"
                onChange={(event) => setWeight(event.target.value)}
                value={weight}
              />
            </Field>
            <Text color="muted" variant="caption">
              The heaviest heron of the morning.
            </Text>
          </Stack>
        </Card>
      </Stack>
    </Section>
  );
}
