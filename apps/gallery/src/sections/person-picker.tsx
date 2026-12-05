import {
  Badge,
  Button,
  Card,
  Inline,
  PersonPicker,
  type PersonPickerPerson,
  Stack,
  Text,
} from '@scalewing/react';
import { useState } from 'react';

import { personPickerFrameQuery } from '../frames/person-picker-frame.js';
import { Section } from '../layout/Section.js';

const labels = {
  list: 'Counters at the heron colony',
  find: 'Find your name',
  noMatch: 'No counter’s name starts with that.',
};

const crew: PersonPickerPerson[] = [
  { id: 'amara', name: 'Amara K.' },
  { id: 'bruno', name: 'Bruno D.' },
  {
    id: 'chioma',
    name: 'Chioma E.',
    'aria-label': 'Chioma E., out on the marsh',
    tag: (
      <Badge size="sm" tone="warning">
        Out on the marsh
      </Badge>
    ),
  },
  { id: 'dagny', name: 'Dagny L.' },
  { id: 'emeka', name: 'Emeka O.' },
];

const fullRoster: PersonPickerPerson[] = [
  'Ana',
  'Ángel',
  'Bea',
  'Carla',
  'Diego',
  'Elena',
  'Félix',
  'Gabi',
  'Hugo',
  'Inés',
  'Juan',
  'Lucía',
  'Marta',
  'Nico',
  'Óscar',
  'Pilar',
].map((name) => ({ id: name, name: `${name} R.` }));

/** The colony's counters, opened on demand so its first name takes the focus. */
function ShortCrew() {
  const [open, setOpen] = useState(false);
  const [chosen, setChosen] = useState<string | null>(null);
  const who = crew.find((person) => person.id === chosen)?.name;
  return (
    <Stack gap={3}>
      {open ? (
        <PersonPicker
          labels={labels}
          onChoose={(id) => setChosen(id)}
          people={crew}
        />
      ) : (
        <Inline>
          <Button onPress={() => setOpen(true)} variant="neutral">
            Open the colony count
          </Button>
        </Inline>
      )}
      <Text color="muted" role="status" variant="caption">
        {who ? `Chosen: ${who}` : 'Nobody chosen yet'}
      </Text>
    </Stack>
  );
}

export function PersonPickerSection() {
  return (
    <Section
      id="person-picker"
      purpose="PersonPicker is people to choose from as large tiles (a ListGroup of lg tiles, three across from md, or tileColumns 2 or 4, and one a row on a phone), each a button named by the person, with an optional status tag and a fuller name. From searchFrom people (13 by default) a search field narrows them to names starting with what was typed, ignoring capitals and accents, and the tiles scroll inside a named region, four rows at a time or (scrollRows fit) as many whole rows as the window has room for, so the page fits the window and the tiles scroll only when they do not all fit; at an edge with more past it the tiles fade into the page. Nobody left is a muted status line. The first tile takes the focus when it mounts (autoFocus, on by default). Every word is yours."
      title="PersonPicker"
      usage={`<PersonPicker
  people={[
    { id: 'amara', name: 'Amara K.' },
    {
      id: 'chioma',
      name: 'Chioma E.',
      'aria-label': 'Chioma E., out on the marsh',
      tag: <Badge size="sm" tone="warning">Out on the marsh</Badge>,
    },
  ]}
  onChoose={(id) => open(id)}
  scrollRows="fit"
  labels={{
    list: 'Counters at the heron colony',
    find: 'Find your name',
    noMatch: 'No counter’s name starts with that.',
  }}
/>`}
    >
      <Stack gap={5}>
        <Card data-testid="person-picker-short">
          <ShortCrew />
        </Card>
        <Card data-testid="person-picker-two">
          <Stack gap={2}>
            <PersonPicker
              autoFocus={false}
              labels={{ ...labels, list: 'Counters on the evening watch' }}
              onChoose={() => {}}
              people={crew.slice(0, 4)}
              tileColumns={2}
            />
            <Text color="muted" variant="caption">
              tileColumns 2: a handful of names as a block, two across.
            </Text>
          </Stack>
        </Card>
        <Card data-testid="person-picker-search">
          <PersonPicker
            autoFocus={false}
            labels={{
              ...labels,
              list: 'Every counter at the marsh this season',
            }}
            onChoose={() => {}}
            people={fullRoster}
          />
        </Card>
        <Stack gap={2}>
          <div className="gallery-picker-frame">
            <iframe
              loading="lazy"
              src={`?${personPickerFrameQuery}`}
              title="A marsh tally’s species board, its tiles fitting the window"
            />
          </div>
          <Text color="muted" variant="caption">
            scrollRows fit in a window 30rem tall: the whole rows that fit above
            the line under them. Open the gallery with ?{personPickerFrameQuery}{' '}
            after its address and resize the window.
          </Text>
        </Stack>
      </Stack>
    </Section>
  );
}
