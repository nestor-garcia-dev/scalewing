import {
  Field,
  Select,
  Stack,
  Stepper,
  Table,
  TableBody,
  TableCell,
  TableHeader,
  TableRow,
  TableSelectCell,
} from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';

const feeders = [
  {
    value: 'marsh',
    label: 'Marsh Mills',
    description: 'Sack of 40 kg',
    end: '0.86 /kg',
    badge: { label: 'Cheapest', tone: 'success' },
  },
  {
    value: 'reed',
    label: 'Reed & Sons',
    description: 'Sack of 50 kg',
    end: '1.00 /kg',
  },
  {
    value: 'north',
    label: 'North Shore Feeds',
    description: 'Sack of 45 kg · Oct 2',
    end: '0.80 /kg',
    muted: true,
  },
] as const;

const units = [
  { value: 'sack', label: '/sack' },
  { value: 'kg', label: '/kg' },
];

const feeds: ReadonlyArray<{
  name: string;
  feeder: string;
  sacks: number;
  size: string;
  /** What looks wrong with the size. */
  doubt?: string;
  cost: string;
}> = [
  { name: 'Millet', feeder: 'marsh', sacks: 3, size: '40', cost: '34.25' },
  {
    name: 'Sunflower',
    feeder: 'reed',
    sacks: 1.5,
    size: '500',
    doubt: '10 times the last',
    cost: '50.00',
  },
  { name: 'Niger seed', feeder: 'reed', sacks: 1, size: '', cost: '' },
];

function FeedRow({ feed }: { feed: (typeof feeds)[number] }) {
  const [feeder, setFeeder] = useState(feed.feeder);
  const [sacks, setSacks] = useState<number | null>(feed.sacks);
  const [unit, setUnit] = useState('sack');
  const [came, setCame] = useState(true);
  const unsized = feed.size === '';
  return (
    <TableRow>
      <TableSelectCell
        checked={came}
        label={`${feed.name}: came`}
        onCheckedChange={setCame}
      />
      <TableCell as="th" scope="row">
        {feed.name}
      </TableCell>
      <TableCell>
        <Select
          action={{ label: 'Another supplier', onPress: () => undefined }}
          label={`${feed.name}: supplier`}
          labelVisuallyHidden
          onChange={setFeeder}
          options={feeders}
          value={feeder}
          variant="quiet"
          width="full"
        />
      </TableCell>
      <TableCell numeric>
        <Stepper
          decrementLabel={`${feed.name}: one less`}
          incrementLabel={`${feed.name}: one more`}
          label={`${feed.name}: sacks`}
          labelVisuallyHidden
          onChange={setSacks}
          precision={0.5}
          unit={sacks !== null && sacks <= 1 ? 'sack' : 'sacks'}
          value={sacks}
        />
      </TableCell>
      <TableCell numeric>
        <Field
          description={feed.doubt}
          descriptionTone="warning"
          invalid={unsized}
          label={`${feed.name}: sack size`}
          labelVisuallyHidden
          numeric
          suffix="kg"
          variant="quiet"
          warning={feed.doubt !== undefined}
          width="sm"
        >
          <input defaultValue={feed.size} inputMode="decimal" />
        </Field>
      </TableCell>
      <TableCell numeric>
        <Field
          label={`${feed.name}: cost`}
          labelVisuallyHidden
          numeric
          trailing={
            <Select
              label={`${feed.name}: cost unit`}
              labelVisuallyHidden
              onChange={setUnit}
              options={units}
              value={unit}
            />
          }
          variant="quiet"
          width="lg"
        >
          <input defaultValue={feed.cost} inputMode="decimal" />
        </Field>
      </TableCell>
    </TableRow>
  );
}

export function QuietControlsSection() {
  const [trays, setTrays] = useState<number | null>(2);
  const [all, setAll] = useState(true);
  return (
    <Section
      id="quiet-controls"
      purpose={
        'For a page of lines that are already filled, where one figure a line is changed and the rest rarely are. Field variant="quiet" is a soft fill with no edge at rest, and the usual field under the pointer, with focus, or marked; warning marks a value that may be a mistake and is still taken; trailing holds one control at the end of its frame, such as the unit a cost is typed in. Select variant="quiet" shows its words and chevron alone at rest, on the column\'s line. A Select\'s options may carry a description, a figure at the end, a badge, and a muted look for a choice that counts for less. Stepper precision={0.5} takes a typed half; − and + still step by one.'
      }
      title="Quiet controls and options with figures"
      usage={`<Select
  label="Supplier"
  variant="quiet"
  options={[
    {
      value: 'marsh',
      label: 'Marsh Mills',
      description: 'Sack of 40 kg',
      end: '0.86 /kg',
      badge: { label: 'Cheapest', tone: 'success' },
    },
  ]}
  value={supplier}
  onChange={setSupplier}
/>

<Stepper label="Sacks" precision={0.5} … />

<Field
  label="Cost"
  numeric
  variant="quiet"
  trailing={<Select label="Cost unit" labelVisuallyHidden … />}
>
  <input inputMode="decimal" value={cost} onChange={onCost} />
</Field>`}
    >
      <Stack gap={4}>
        <Table aria-label="Feed order" flush verticalAlign="baseline">
          <TableHeader>
            <TableRow>
              <TableSelectCell
                as="th"
                checked={all}
                label="All came"
                onCheckedChange={setAll}
              />
              <TableCell as="th" scope="col">
                Feed
              </TableCell>
              <TableCell as="th" scope="col" width="xl">
                Supplier
              </TableCell>
              <TableCell as="th" numeric scope="col" width="lg">
                Sacks
              </TableCell>
              <TableCell as="th" numeric scope="col" width="sm">
                Size
              </TableCell>
              <TableCell as="th" numeric scope="col" width="lg">
                Cost
              </TableCell>
            </TableRow>
          </TableHeader>
          <TableBody>
            {feeds.map((feed) => (
              <FeedRow feed={feed} key={feed.name} />
            ))}
          </TableBody>
        </Table>
        <Field
          changed
          description="Was 16"
          label="Nest boxes in a crate"
          variant="quiet"
          width="md"
        >
          <input defaultValue="14" inputMode="numeric" />
        </Field>
        <Field
          error="Say how many fit."
          label="Nest boxes in a tray"
          variant="quiet"
          width="md"
        >
          <input inputMode="numeric" />
        </Field>
        <Stepper
          decrementLabel="One tray less"
          incrementLabel="One tray more"
          label="Trays, filling its row"
          onChange={setTrays}
          precision={0.5}
          unit="trays"
          value={trays}
          width="full"
        />
        <Field label="Crates, locked" variant="quiet" width="md">
          <input defaultValue="6" disabled />
        </Field>
      </Stack>
    </Section>
  );
}
