import {
  Box,
  PersonPicker,
  type PersonPickerPerson,
  Stack,
  Text,
  ThemeProvider,
} from '@scalewing/react';
import { useState } from 'react';

import { readPalettePreference } from '../palette-preference.js';
import { readThemePreference } from '../theme-preference.js';

/** The query that renders this frame alone, for the PersonPicker section's frame. */
export const personPickerFrameQuery = 'frame=person-picker';

/** Adds `count=<n>` to choose how many species the frame lists (30 by default). */
function readCount(): number {
  const count = Number(
    new URLSearchParams(window.location.search).get('count'),
  );
  return Number.isInteger(count) && count > 0 ? count : 30;
}

const species = [
  'Avocet',
  'Bittern',
  'Coot',
  'Dunlin',
  'Egret',
  'Eider',
  'Gadwall',
  'Garganey',
  'Godwit',
  'Grebe',
  'Heron',
  'Ibis',
  'Kingfisher',
  'Knot',
  'Lapwing',
  'Mallard',
  'Merganser',
  'Moorhen',
  'Night heron',
  'Osprey',
  'Pintail',
  'Plover',
  'Redshank',
  'Ruff',
  'Sanderling',
  'Shoveler',
  'Snipe',
  'Spoonbill',
  'Stilt',
  'Teal',
  'Turnstone',
  'Wigeon',
  'Whimbrel',
  'Yellowlegs',
];

/**
 * A marsh tally's species board, alone in the window: the species as a
 * PersonPicker whose tiles fit the room the window leaves (`scrollRows`
 * `'fit'`), with a line under them. The section shows it in an iframe.
 */
export function PersonPickerFrame() {
  const [chosen, setChosen] = useState<string | null>(null);
  const people: PersonPickerPerson[] = species
    .slice(0, readCount())
    .map((name) => ({ id: name, name }));
  return (
    <ThemeProvider
      colorScheme={readThemePreference()}
      palette={readPalettePreference()}
    >
      <Box as="main" padding={6}>
        <Stack gap={4}>
          <Stack gap={2}>
            <Text as="h1" variant="heading">
              Which bird are you tallying?
            </Text>
            <Text color="muted">Choose a species to start its count.</Text>
          </Stack>
          <PersonPicker
            autoFocus={false}
            labels={{
              list: 'Species on the marsh',
              find: 'Find a species',
              noMatch: 'No species starts with that.',
            }}
            onChoose={setChosen}
            people={people}
            scrollRows="fit"
          />
          <Text color="muted" role="status" variant="caption">
            {chosen ? `Tallying: ${chosen}` : 'Tallies close at dusk.'}
          </Text>
        </Stack>
      </Box>
    </ThemeProvider>
  );
}
