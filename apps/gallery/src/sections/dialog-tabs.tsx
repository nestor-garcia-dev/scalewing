import {
  Button,
  Dialog,
  Field,
  Inline,
  Stack,
  TabPanel,
  Tabs,
  Text,
} from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';

const sections = [
  { id: 'nest', label: 'Nest' },
  { id: 'counts', label: 'Counts' },
  { id: 'history', label: 'History' },
];

const fields = [
  'Site',
  'Box number',
  'Habitat',
  'Nearest path',
  'Height above water',
  'Facing',
  'Material',
  'Fitted by',
];

export function DialogTabsSection() {
  const [open, setOpen] = useState(false);
  const [noteOpen, setNoteOpen] = useState(false);
  const [tab, setTab] = useState('nest');
  const close = () => setOpen(false);
  const closeNote = () => setNoteOpen(false);
  return (
    <Section
      id="dialog-tabs"
      purpose="Dialog tabs is a row under the title, such as Tabs, that switches what the dialog shows: the title, that row and the footer stay put and only the content between them scrolls. fillHeight gives the dialog its tallest height whatever its content, so it keeps one height from a long tab to a short one, its footer on its bottom edge with or without tabs, and with placement top its top edge never moves either. scrollKey (the tab shown) scrolls the content back to its top when it changes."
      title="Dialog: tabs and fill height"
      usage={`<Dialog
  open={open}
  appearance="banded"
  placement="top"
  size="lg"
  fillHeight
  scrollKey={tab}
  title="Grey heron nest"
  tabs={<Tabs id="heron" aria-label="Nest sections" items={sections} value={tab} onChange={setTab} />}
  footer={<><Button variant="secondary" onPress={close}>Cancel</Button><Button onPress={save}>Save</Button></>}
  onClose={close}
>
  <TabPanel tabsId="heron" id="nest" value={tab}>{fields}</TabPanel>
  <TabPanel tabsId="heron" id="counts" value={tab}>{counts}</TabPanel>
</Dialog>`}
    >
      <Inline gap={2}>
        <Button onPress={() => setOpen(true)} variant="secondary">
          Open the nest
        </Button>
        <Button onPress={() => setNoteOpen(true)} variant="secondary">
          Note a sighting
        </Button>
      </Inline>
      <Dialog
        appearance="banded"
        data-testid="dialog-fill"
        fillHeight
        footer={<Button onPress={closeNote}>Done</Button>}
        onClose={closeNote}
        open={noteOpen}
        placement="top"
        title="Sighting noted"
      >
        <Text>One grey heron at the reed bed.</Text>
      </Dialog>
      <Dialog
        appearance="banded"
        closeLabel="Close"
        data-testid="dialog-tabs"
        fillHeight
        footer={
          <>
            <Button onPress={close} variant="secondary">
              Cancel
            </Button>
            <Button onPress={close}>Save</Button>
          </>
        }
        onClose={close}
        open={open}
        placement="top"
        scrollKey={tab}
        sheetBelow="md"
        size="lg"
        tabs={
          <Tabs
            aria-label="Nest sections"
            id="heron-nest"
            items={sections}
            onChange={setTab}
            value={tab}
          />
        }
        title="Grey heron nest"
      >
        <TabPanel id="nest" tabsId="heron-nest" value={tab}>
          <Stack gap={4}>
            {fields.map((label) => (
              <Field key={label} label={label}>
                <input />
              </Field>
            ))}
          </Stack>
        </TabPanel>
        <TabPanel id="counts" tabsId="heron-nest" value={tab}>
          <Text>Four eggs on May 3, three chicks on May 28.</Text>
        </TabPanel>
        <TabPanel id="history" tabsId="heron-nest" value={tab}>
          <Text>Fitted in March 2024.</Text>
        </TabPanel>
      </Dialog>
    </Section>
  );
}
