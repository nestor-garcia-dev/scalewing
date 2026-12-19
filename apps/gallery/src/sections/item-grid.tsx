import {
  Button,
  Dialog,
  Inline,
  ItemGrid,
  Stack,
  Text,
} from '@scalewing/react';
import { useCallback, useRef, useState } from 'react';

import { Section } from '../layout/Section.js';

type Hide = { id: string; name: string; group: 1 | 2 };

const startingHides: readonly Hide[] = [
  { id: 'north', name: 'North blind', group: 1 },
  { id: 'reed', name: 'Reed bed', group: 1 },
  { id: 'marsh', name: 'Marsh', group: 1 },
  {
    id: 'estuary',
    name: 'Observatorio del estuario de la Reserva Natural del Sur',
    group: 1,
  },
  { id: 'dune', name: 'Dune', group: 2 },
];

const tones = ['purple', 'green', 'orange', 'blue', 'teal', 'rose'] as const;

/** Stable for each group, so a cell is drawn again only when it changes. */
const commandsOf = (other: number) => {
  const commands = [
    { name: 'move', label: `Move to group ${other}` },
    { name: 'close', label: 'Close for the season' },
    { name: 'remove', label: 'Remove', destructive: true },
  ];
  return () => commands;
};
const actionsOf = { 1: commandsOf(2), 2: commandsOf(1) } as const;

/** A hide's tone follows its name, so it keeps it wherever it moves. */
const toneOf = (name: string) => tones[name.length % tones.length]!;

export function ItemGridSection() {
  const [hides, setHides] = useState(startingHides);
  const [last, setLast] = useState('None yet');
  const [closing, setClosing] = useState<Hide['id'] | null>(null);
  const add = useRef<HTMLButtonElement>(null);

  const onAction = useCallback((id: string, action: string) => {
    setLast(`${action} ${id}`);
    if (action === 'close') {
      setClosing(id);
      return;
    }
    setHides((current) => {
      if (action === 'remove') return current.filter((hide) => hide.id !== id);
      if (action === 'move')
        return current.map((hide) =>
          hide.id === id ? { ...hide, group: hide.group === 1 ? 2 : 1 } : hide,
        );
      return current;
    });
  }, []);

  return (
    <Section
      id="item-grid"
      purpose="ItemGrid is a list of things to open, two to a row and one where the grid itself is narrow: a round mark and a name on a quiet fill, each a button that opens the menu of what can be done with it. Use it for a list the person edits, such as the hides of a survey; answers to choose from are a RadioGroup grid, which is outlined. It shares the ActionMenu's keyboard, Escape and placement. When a command takes the focused cell away, at once or after a dialog that asked, the focus moves to the cell now in its place, or the last one; with none left, onEmptied places it. Keep actions and onAction stable, so a long list draws again only the cells that changed. The mark is a GlyphTile with shape round."
      title="ItemGrid"
      usage={`<ItemGrid
  label="Group 1 hides"
  items={[{ id: 'reed', label: 'Reed bed',
    accessibilityLabel: 'Reed bed, Group 1',
    mark: { initials: 'R', tone: 'green' } }]}
  actions={(id) => [
    { name: 'move', label: 'Move to group 2' },
    { name: 'remove', label: 'Remove', destructive: true },
  ]}
  onAction={(id, action) => run(id, action)}
  onEmptied={() => addButton.current?.focus()}
/>`}
    >
      <Stack gap={4}>
        {([1, 2] as const).map((group) => (
          <Stack gap={2} key={group}>
            <Text color="muted" variant="eyebrow">
              Group {group}
            </Text>
            <ItemGrid
              actions={actionsOf[group]}
              items={hides
                .filter((hide) => hide.group === group)
                .map((hide) => ({
                  id: hide.id,
                  label: hide.name,
                  accessibilityLabel: `${hide.name}, Group ${group}`,
                  mark: {
                    initials: hide.name.charAt(0),
                    tone: toneOf(hide.name),
                  },
                }))}
              label={`Group ${group} hides`}
              onAction={onAction}
              onEmptied={() => add.current?.focus()}
            />
          </Stack>
        ))}
        <Button
          onPress={() => setHides(startingHides)}
          ref={add}
          variant="neutral"
        >
          Put every hide back
        </Button>
        <Dialog
          onClose={() => setClosing(null)}
          open={closing !== null}
          title="Close this hide for the season?"
        >
          <Inline gap={2} justify="end">
            <Button onPress={() => setClosing(null)} variant="neutral">
              Keep it
            </Button>
            <Button
              onPress={() => {
                setHides((current) =>
                  current.filter((hide) => hide.id !== closing),
                );
                setClosing(null);
              }}
            >
              Close it
            </Button>
          </Inline>
        </Dialog>
        <Text color="muted" variant="caption">
          Last command: {last}
        </Text>
      </Stack>
    </Section>
  );
}
