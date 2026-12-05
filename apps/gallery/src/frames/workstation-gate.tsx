import {
  AppHeader,
  Badge,
  Button,
  Inline,
  PersonPicker,
  Stack,
  Text,
  ThemeProvider,
  WorkstationFrame,
} from '@scalewing/react';
import { useState } from 'react';

import { readPalettePreference } from '../palette-preference.js';
import { readThemePreference } from '../theme-preference.js';

/** The query that renders this frame alone, for the WorkstationFrame section. */
export const workstationGateQuery = 'frame=workstation-gate';

const species = [
  'Avocet',
  'Bittern',
  'Egret',
  'Heron',
  'Lapwing',
  'Spoonbill',
].map((name) => ({ id: name, name }));

/**
 * A counting station's gate, rendered alone (`?frame=workstation-gate`):
 * before a count starts the screen asks one thing, what is counted, as a
 * title, a hint, the species' tiles and one control under them, centred
 * in the window.
 */
export function WorkstationGateExample() {
  const [counter, setCounter] = useState<string | null>(null);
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
        mainAlign="center"
      >
        <Stack align="center" data-testid="gate" gap={4}>
          <Stack align="center" gap={1}>
            <Text as="h1" variant="heading">
              What are you counting?
            </Text>
            <Text color="muted" role="status">
              {counter ? `Counting: ${counter}.` : 'Pick a species to start.'}
            </Text>
          </Stack>
          <PersonPicker
            autoFocus={false}
            labels={{
              list: 'Species on the marsh',
              find: 'Find a species',
              noMatch: 'No species starts with that.',
            }}
            onChoose={setCounter}
            people={species}
          />
          <Button onPress={() => setCounter(null)} variant="ghost">
            Close the hide
          </Button>
        </Stack>
      </WorkstationFrame>
    </ThemeProvider>
  );
}
