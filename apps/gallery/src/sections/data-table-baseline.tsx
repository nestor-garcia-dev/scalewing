import { DataTable, Field, Stack, Text } from '@scalewing/react';
import { useState } from 'react';

type CountLine = {
  id: string;
  species: string;
  habitat: string;
  note?: string;
  lastCount: string;
  expected: number;
  nests: number;
};

const countLines: readonly CountLine[] = [
  {
    id: 'heron',
    species: 'Grey heron',
    habitat: 'Reed bed',
    note: 'Nests in the north alders',
    lastCount: '4',
    expected: 2,
    nests: 3,
  },
  {
    id: 'avocet',
    species: 'Avocet',
    habitat: 'Lagoon',
    lastCount: '11',
    expected: 0,
    nests: 6,
  },
  {
    id: 'kingfisher',
    species: 'Kingfisher',
    habitat: 'River bank',
    lastCount: '1',
    expected: 1,
    nests: 1,
  },
];

/**
 * A dawn count's rows: a name with lines under it, figures and a field, one
 * field with a line under it: `verticalAlign="baseline"` keeps each row's name,
 * figures and typed value on one line.
 */
export function DawnCountBaseline() {
  const [counts, setCounts] = useState<Record<string, string>>({
    heron: '3',
    avocet: '',
    kingfisher: '1',
  });
  const typed = (line: CountLine) => counts[line.id] ?? '';
  return (
    <DataTable
      aria-label="Dawn count"
      columns={[
        {
          id: 'species',
          header: 'Species',
          cell: (line) => (
            <Stack gap={0}>
              <Text variant="label">{line.species}</Text>
              <Text color="muted" variant="caption">
                {line.habitat}
              </Text>
              {line.note ? (
                <Text color="muted" variant="caption">
                  {line.note}
                </Text>
              ) : null}
            </Stack>
          ),
        },
        {
          id: 'last-count',
          header: 'Last count',
          numeric: true,
          cell: (line) => line.lastCount,
        },
        {
          id: 'counted',
          header: 'Counted',
          numeric: true,
          cell: (line) => (
            <Field
              description={
                typed(line) !== '' && Number(typed(line)) !== line.expected
                  ? `Expected ${line.expected}`
                  : undefined
              }
              label={`Counted, ${line.species}`}
              labelVisuallyHidden
              numeric
              suffix="birds"
              width="md"
            >
              <input
                inputMode="numeric"
                onChange={(event) =>
                  setCounts((was) => ({
                    ...was,
                    [line.id]: event.currentTarget.value,
                  }))
                }
                value={typed(line)}
              />
            </Field>
          ),
        },
        {
          id: 'nests',
          header: 'Nests',
          numeric: true,
          cell: (line) => String(line.nests),
        },
      ]}
      empty="No species to count."
      listRow={(line) => ({
        title: line.species,
        detail: line.habitat,
        value: line.lastCount,
      })}
      rowKey={(line) => line.id}
      rows={countLines}
      verticalAlign="baseline"
    />
  );
}
