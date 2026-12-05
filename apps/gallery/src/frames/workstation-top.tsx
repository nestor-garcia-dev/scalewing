import {
  AppHeader,
  Badge,
  Button,
  Field,
  Inline,
  RadioGroup,
  Stack,
  Text,
  ThemeProvider,
  WorkstationFrame,
} from '@scalewing/react';
import { useState } from 'react';

import { readPalettePreference } from '../palette-preference.js';
import { readThemePreference } from '../theme-preference.js';

/** The query that renders this frame alone, for the WorkstationFrame section. */
export const workstationTopQuery = 'frame=workstation-top';

const places = [
  { value: 'reeds', label: 'North reed bed' },
  { value: 'lagoon', label: 'Lagoon' },
  { value: 'shore', label: 'Open shore' },
];

/**
 * A counting station logging one count, rendered alone
 * (`?frame=workstation-top`): the step is a 35rem column anchored at the
 * main column's top, its heading level with the side's.
 */
export function WorkstationTopExample() {
  const [count, setCount] = useState('12');
  const [place, setPlace] = useState('reeds');
  return (
    <ThemeProvider
      canvas="grouped"
      colorScheme={readThemePreference()}
      palette={readPalettePreference()}
    >
      <WorkstationFrame
        header={
          <AppHeader appearance="bar" padding={2} paddingX={4} sticky={false}>
            <Inline gap={3} justify="between">
              <Text variant="label">Heron Marsh · Hide 2</Text>
              <Badge tone="success">Online</Badge>
            </Inline>
          </AppHeader>
        }
        mainAlign="top"
        side={
          <Stack gap={2}>
            <Text as="h2" data-testid="side-heading" variant="heading">
              This watch
            </Text>
            <Text color="muted">Grey heron, 41 so far.</Text>
          </Stack>
        }
        sideFoot={<Text variant="figure">41</Text>}
        sideLabel="This watch"
      >
        <Stack data-testid="top-column" gap={4}>
          <Text as="h1" data-testid="top-heading" variant="heading">
            Log a count
          </Text>
          <Field label="Birds counted" numeric size="lg">
            <input
              inputMode="numeric"
              onChange={(event) => setCount(event.target.value)}
              value={count}
            />
          </Field>
          <RadioGroup
            density="compact"
            legend="Where"
            onChange={setPlace}
            options={places}
            value={place}
          />
          <Inline>
            <Button onPress={() => setCount('')}>Add to the watch</Button>
          </Inline>
        </Stack>
      </WorkstationFrame>
    </ThemeProvider>
  );
}
