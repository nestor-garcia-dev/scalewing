import {
  Card,
  Checkbox,
  Grid,
  RadioGroup,
  Stack,
  Text,
} from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';

const reasons = [
  { value: 'weather', label: 'Weather closed the hide' },
  { value: 'flooded', label: 'Path flooded' },
  { value: 'disturbed', label: 'Roost disturbed' },
  { value: 'light', label: 'Light went early' },
  { value: 'other', label: 'Another reason' },
];

const marks = ['Ringed', 'Juvenile', 'Carrying food', 'In moult'];

export function ChoiceDensitySection() {
  const [reason, setReason] = useState('flooded');
  const [compactReason, setCompactReason] = useState('flooded');
  const [seen, setSeen] = useState<readonly string[]>(['Ringed']);
  const toggle = (mark: string, checked: boolean) =>
    setSeen(checked ? [...seen, mark] : seen.filter((one) => one !== mark));

  return (
    <Section
      id="choice-rows"
      purpose="A chosen radio or checkbox is its filled mark alone. Keyboard focus is a quiet accent tint behind the whole row, the control and its words together (a Table's current row's tint), with a bar in the accent down its start edge: no ring round the row, the dot or the box, so a sheet that opens with focus on the chosen option does not draw a box on itself. The bar is the mark that keeps 3:1; the tint says which words it belongs to. A drawn legend stands a step above the first option, clear of its tint. Tab into each list to see it. density compact draws RadioGroup and Checkbox rows 36 px tall on a fine pointer for a list of options in a sheet; a touch screen keeps the 44 px target."
      title="Choice rows: focus and density"
      usage={`<RadioGroup
  density="compact"
  legend="Why the count stopped"
  value={reason}
  onChange={setReason}
  options={reasons}
/>

<Checkbox density="compact" label="Ringed" checked={ringed} onCheckedChange={setRinged} />`}
    >
      <Grid columns={2} data-testid="choice-rows-example" gap={4}>
        <Card padding={4}>
          <Stack gap={3}>
            <Text color="muted" variant="caption">
              Comfortable (default)
            </Text>
            <RadioGroup
              legend="Why the count stopped"
              onChange={setReason}
              options={reasons}
              value={reason}
            />
          </Stack>
        </Card>
        <Card padding={4}>
          <Stack gap={3}>
            <Text color="muted" variant="caption">
              Compact
            </Text>
            <RadioGroup
              density="compact"
              legend="Why the tally stopped"
              onChange={setCompactReason}
              options={reasons}
              value={compactReason}
            />
            <Stack gap={0}>
              {marks.map((mark) => (
                <Checkbox
                  checked={seen.includes(mark)}
                  density="compact"
                  key={mark}
                  label={mark}
                  onCheckedChange={(checked) => toggle(mark, checked)}
                />
              ))}
            </Stack>
          </Stack>
        </Card>
      </Grid>
    </Section>
  );
}
