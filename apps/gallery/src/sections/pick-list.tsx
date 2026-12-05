import {
  Button,
  Dialog,
  Inline,
  KeyCap,
  PickList,
  type PickListItem,
  Stack,
  Text,
} from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';
import { sampleCensusRows } from '../sample-copy.js';

const species: PickListItem[] = sampleCensusRows.map((row) => ({
  id: row.species,
  label: row.species,
  description: row.habitat,
  end: row.sightings,
}));

export function PickListSection() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState<string>();
  const [added, setAdded] = useState('None yet');
  const items = species.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  function add(id: string | undefined) {
    if (id === undefined) return;
    setAdded(id);
    setOpen(false);
  }

  return (
    <Section
      id="pick-list"
      purpose="PickList is a field over an always-open list to pick one row from, in a Dialog or on a page: each row a label, an optional muted description and an end value in tabular figures. The first row is active, drawn in the quiet accent tint of a Table's current row; ↑ and ↓ move it (wrapping) and Enter or a press picks it while the focus stays in the field. Typing starts over at the first match; you filter the items. onActiveChange says which row a footer's own button picks. The list keeps the height of its rows (6 by default) whatever it holds, so a dialog does not move as a person types, and the rows past it scroll. KeyCap draws a key in a line of words."
      title="PickList"
      usage={`<Dialog open={open} onClose={close} title="Find species"
  footer={<Button disabled={!activeId} keyHint="Enter" onPress={() => add(activeId)}>Add</Button>}
>
  <PickList
    autoFocus
    label="Name"
    query={query}
    onQueryChange={setQuery}
    items={matches(query)}
    onActiveChange={setActiveId}
    onPick={add}
    emptyText="No species match"
    countText={(n) => \`\${n} species\`}
  />
</Dialog>`}
    >
      <Stack gap={3}>
        <Inline gap={3} wrap>
          <Button
            onPress={() => {
              setQuery('');
              setOpen(true);
            }}
            variant="neutral"
          >
            Find species
          </Button>
          <Text color="muted" role="status" variant="caption">
            Last added: {added}
          </Text>
        </Inline>
        <Dialog
          footer={
            <>
              <Button onPress={() => setOpen(false)} variant="neutral">
                Cancel
              </Button>
              <Button
                disabled={activeId === undefined}
                keyHint="Enter"
                onPress={() => add(activeId)}
              >
                Add species
              </Button>
            </>
          }
          onClose={() => setOpen(false)}
          open={open}
          title="Find species"
        >
          {open ? (
            <Stack gap={2}>
              <PickList
                autoFocus
                countText={(count) => `${count} species`}
                emptyText="No species match"
                items={items}
                label="Name"
                onActiveChange={setActiveId}
                onPick={add}
                onQueryChange={setQuery}
                query={query}
                rows={4}
              />
              <Text color="muted" variant="caption">
                <KeyCap>↑</KeyCap> <KeyCap>↓</KeyCap> to move,{' '}
                <KeyCap>Enter</KeyCap> to add
              </Text>
            </Stack>
          ) : null}
        </Dialog>
      </Stack>
    </Section>
  );
}
