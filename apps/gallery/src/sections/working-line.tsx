import {
  Card,
  DataTable,
  type DataTableColumn,
  Field,
  Inline,
  Select,
  Stack,
  Stepper,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
  Text,
} from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';

type Seed = {
  name: string;
  /** One mill: its name is a label; several: a quiet Select. */
  mills: readonly { value: string; label: string; end: string }[];
  units: readonly { value: string; label: string }[];
  cost: string;
};

const marsh = { value: 'marsh', label: 'Marsh Mills', end: '0.86 /kg' };
const reed = { value: 'reed', label: 'Reed & Sons', end: '1.00 /kg' };
const sack = { value: 'sack', label: '/sack' };

const seeds: readonly Seed[] = [
  {
    name: 'Millet',
    mills: [marsh],
    units: [sack, { value: 'kg', label: '/kg' }],
    cost: '34.25',
  },
  {
    name: 'Sunflower',
    mills: [marsh, reed],
    units: [sack, { value: 'each', label: 'each' }],
    cost: '50.00',
  },
  {
    name: 'Semillas de níger',
    mills: [marsh, reed],
    units: [
      { value: 'caja', label: '/caja' },
      { value: 'unidad', label: '/unidad' },
    ],
    cost: '8.40',
  },
  {
    name: 'Pipas',
    mills: [reed],
    units: [{ value: 'cu', label: 'c/u' }],
    cost: '112.00',
  },
];

function Mill({ seed }: { seed: Seed }) {
  const [mill, setMill] = useState(seed.mills[0]!.value);
  if (seed.mills.length === 1)
    return (
      <Inline gap={2}>
        <Text as="span" variant="label">
          {seed.mills[0]!.label}
        </Text>
        <Text as="span" color="muted">
          {seed.mills[0]!.end}
        </Text>
      </Inline>
    );
  return (
    <Select
      label={`${seed.name}: mill`}
      labelVisuallyHidden
      onChange={setMill}
      options={seed.mills}
      value={mill}
      variant="quiet"
    />
  );
}

function Sacks({
  initial = 2,
  inColumn = false,
  purpose,
  seed,
}: {
  initial?: number;
  /** Fills its column, its count in cases. */
  inColumn?: boolean;
  purpose: string;
  seed: Seed;
}) {
  const [sacks, setSacks] = useState<number | null>(initial);
  return (
    <Stepper
      decrementLabel={`${seed.name}: one less ${purpose}`}
      incrementLabel={`${seed.name}: one more ${purpose}`}
      label={`${seed.name}: sacks ${purpose}`}
      labelVisuallyHidden
      onChange={setSacks}
      precision={0.5}
      unit={inColumn ? 'cases' : undefined}
      value={sacks}
      width={inColumn ? 'full' : undefined}
    />
  );
}

function Cost({ seed }: { seed: Seed }) {
  const [unit, setUnit] = useState(seed.units[0]!.value);
  return (
    <Field
      label={`${seed.name}: cost`}
      labelVisuallyHidden
      numeric
      trailing={
        <Select
          label={`${seed.name}: cost unit`}
          labelVisuallyHidden
          onChange={setUnit}
          options={seed.units}
          value={unit}
        />
      }
      width="lg"
    >
      <input defaultValue={seed.cost} inputMode="decimal" />
    </Field>
  );
}

const columns: DataTableColumn<Seed>[] = [
  { id: 'seed', header: 'Seed', cell: ({ name }) => name },
  { id: 'mill', header: 'Mill', cell: (seed) => <Mill seed={seed} /> },
  {
    id: 'sacks',
    header: 'Order',
    numeric: true,
    cell: (seed) => <Sacks purpose="to order" seed={seed} />,
  },
  {
    id: 'cost',
    header: 'Cost',
    numeric: true,
    cell: (seed) => <Cost seed={seed} />,
  },
  {
    id: 'last',
    header: 'Last',
    numeric: true,
    cell: ({ cost }) => cost,
  },
];

/** A Table draws its current row at every width, a phone's too. */
function SacksLeft() {
  return (
    <Card data-testid="sacks-left-card" padding={4}>
      <Table aria-label="Sacks left" flush layout="fixed">
        <TableHeader>
          <TableRow>
            <TableCell as="th" width="sm">
              Seed
            </TableCell>
            <TableCell as="th" numeric width="lg">
              Use
            </TableCell>
          </TableRow>
        </TableHeader>
        <TableBody>
          {seeds.slice(0, 3).map((seed, index) => (
            <TableRow current={index === 1} key={seed.name}>
              <TableCell as="th" scope="row">
                {seed.name}
              </TableCell>
              <TableCell numeric>
                <Sacks inColumn initial={10.5} purpose="to use" seed={seed} />
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}

export function WorkingLineSection() {
  const [current, setCurrent] = useState('Sunflower');
  return (
    <Section
      id="working-line"
      purpose="The line being worked on, in a table flush with its card: the tint runs past the words toward the card's edges, its note included, and no column moves as it goes from line to line. A Stepper's buttons take the quiet grey on it. A mill's name is one type whether it can be chosen (a quiet Select) or not. The costs end on one edge whatever units a line offers; Field trailingWidth='content' gives a unit only its own room."
      title="The working line"
      usage={`<Card padding={4}>
  <DataTable inCard currentRowKey={working} rowNote={facts} … />
</Card>

<Field
  label="Cost"
  numeric
  trailing={<Select label="Cost unit" labelVisuallyHidden … />}
  width="lg"
>
  <input inputMode="decimal" value={cost} onChange={onCost} />
</Field>`}
    >
      <Stack gap={4}>
        <Card
          data-testid="working-line-card"
          onFocus={(event) => {
            const name = event.target
              .closest('tr')
              ?.querySelector('th')?.textContent;
            if (name) setCurrent(name);
          }}
          padding={4}
        >
          <DataTable
            aria-label="Seed order"
            columns={columns}
            currentRowKey={current}
            empty="Nothing to order."
            inCard
            listRow={(seed) => ({ title: seed.name, value: seed.cost })}
            rowKey={({ name }) => name}
            rowNote={({ name }) =>
              name === current ? (
                <Text color="muted" variant="caption">
                  Fed 40 kg · 1 day left · Last sack 34.25
                </Text>
              ) : null
            }
            rows={seeds}
          />
        </Card>
        <SacksLeft />
      </Stack>
    </Section>
  );
}
