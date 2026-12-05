import { Button, Dialog, RadioGroup, Stack, Text } from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';

const reasons = [
  { value: 'weather', label: 'Weather closed the hide' },
  { value: 'flooded', label: 'Path flooded' },
  { value: 'disturbed', label: 'Roost disturbed' },
  { value: 'other', label: 'Another reason' },
];

export function DialogTopSection() {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState('flooded');
  const [tries, setTries] = useState(0);
  const close = () => {
    setOpen(false);
    setTries(0);
  };

  return (
    <Section
      id="dialog-top"
      purpose="Dialog placement top anchors the dialog, from md up, a fixed step under the window's top edge at its size's one width, so a line that comes and goes never moves its title or fields; while a WorkstationFrame with a side column is on the page it is centred over the main column (the WorkstationFrame section's Find bird). footerStart is one more action at the footer's start, apart from Cancel and the primary at its end. The footer's parts stand on one baseline: a summary's label and its large value, the status line and the buttons' words (the Dialog section's sheets show a figure). status is the place for a line such as too many tries, instead of a second dialog: press Record twice. With appearance banded the title row stays while the content scrolls."
      title="Dialog: top placement and footer start"
      usage={`<Dialog
  appearance="banded"
  placement="top"
  title="Stop the count"
  footerStart={<Button variant="ghost" onPress={skip}>Skip the reason</Button>}
  status={tooMany ? 'Too many tries. Ask the warden.' : undefined}
  footer={<>
    <Button variant="secondary" onPress={close}>Cancel</Button>
    <Button onPress={record}>Record</Button>
  </>}
  open={open}
  onClose={close}
>
  <RadioGroup density="compact" legend="Why the count stopped" … />
</Dialog>`}
    >
      <Stack gap={3}>
        <Button onPress={() => setOpen(true)} variant="secondary">
          Stop the count
        </Button>
        <Text color="muted" variant="caption">
          Reason: {reason}.
        </Text>
      </Stack>
      <Dialog
        appearance="banded"
        closeLabel="Close"
        footer={
          <>
            <Button onPress={close} variant="secondary">
              Cancel
            </Button>
            <Button onPress={() => setTries(tries + 1)}>Record</Button>
          </>
        }
        footerStart={
          <Button onPress={close} variant="ghost">
            Skip the reason
          </Button>
        }
        onClose={close}
        open={open}
        placement="top"
        sheetBelow="md"
        status={
          tries >= 2 ? (
            <Text color="danger" variant="caption">
              Too many tries. Ask the warden.
            </Text>
          ) : undefined
        }
        title="Stop the count"
      >
        {open ? (
          <RadioGroup
            density="compact"
            legend="Why the count stopped"
            onChange={setReason}
            options={reasons}
            value={reason}
          />
        ) : null}
      </Dialog>
    </Section>
  );
}
