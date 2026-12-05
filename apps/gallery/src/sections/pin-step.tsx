import { Button, Card, Inline, PinStep, Stack, Text } from '@scalewing/react';
import { useEffect, useRef, useState } from 'react';

import { Section } from '../layout/Section.js';

const labels = {
  count: '{count} of {length} digits entered',
  delete: 'Delete the last digit',
  pad: 'Number pad',
};

/**
 * A hide door's code checked at its last digit: a moment of checking, then
 * every code but 246810 refused, the dots emptied and the focus put back.
 */
function HideDoor() {
  const [open, setOpen] = useState(false);
  const [code, setCode] = useState('');
  const [checking, setChecking] = useState(false);
  const [refused, setRefused] = useState(false);
  const [left, setLeft] = useState<string | null>(null);
  const field = useRef<HTMLInputElement>(null);
  const timer = useRef(0);

  // A check still running is dropped when the step is left or unmounted.
  useEffect(() => () => window.clearTimeout(timer.current), []);

  // After a refusal the field is enabled again: put the focus back in it.
  useEffect(() => {
    if (refused) field.current?.focus();
  }, [refused]);

  function check(value: string) {
    setChecking(true);
    timer.current = window.setTimeout(() => {
      setChecking(false);
      setCode('');
      if (value === '246810') {
        setLeft('The hide door is open.');
        setOpen(false);
        return;
      }
      setRefused(true);
    }, 600);
  }

  if (!open)
    return (
      <Stack gap={3}>
        <Inline>
          <Button onPress={() => setOpen(true)} variant="neutral">
            Open the heron hide door
          </Button>
        </Inline>
        <Text color="muted" role="status" variant="caption">
          {left ?? ''}
        </Text>
      </Stack>
    );

  return (
    <PinStep
      back={{
        label: 'Back',
        onPress: () => {
          window.clearTimeout(timer.current);
          setChecking(false);
          setOpen(false);
          setCode('');
          setRefused(false);
        },
      }}
      busy={checking ? 'Checking the code…' : undefined}
      description="Six digits, the code on the hide's map."
      disabled={checking}
      error={refused ? 'That code is not right. Try again.' : undefined}
      eyebrow="North heron hide"
      heading="Enter the door code"
      headingAs="h2"
      label="Door code for the north heron hide"
      labelVisuallyHidden
      labels={labels}
      onChange={(value) => {
        setCode(value);
        setRefused(false);
      }}
      onComplete={check}
      ref={field}
      secondaryAction={{
        label: 'Forgot the code?',
        onPress: () => {
          window.clearTimeout(timer.current);
          setChecking(false);
          setLeft('Ask the warden at the boardwalk gate.');
          setOpen(false);
        },
      }}
      value={code}
    />
  );
}

export function PinStepSection() {
  return (
    <Section
      id="pin-step"
      purpose="PinStep is the step where someone enters a PIN on a shared screen: an optional ghost Back at the top, a short eyebrow (a name) over the heading (h1, or h2 with headingAs), PinField with its pad and the focus, a decorative spinner and a status line while busy, and an optional ghost action under it. The step is one column the pad's width, centred in a wider one (the card here, a gate), so Back, the eyebrow and the heading start on the pad's edge, not the card's. It takes PinField's props and forwards its ref to the input, to put the focus back after a refusal. Every word is yours."
      title="PinStep"
      usage={`<PinStep
  ref={field}
  back={{ label: 'Back', onPress: back }}
  eyebrow="North heron hide"
  heading="Enter the door code"
  label="Door code for the north heron hide"
  labelVisuallyHidden
  value={code}
  onChange={setCode}
  onComplete={check}
  disabled={checking}
  busy={checking ? 'Checking the code…' : undefined}
  description="Six digits."
  error={refused ? 'That code is not right. Try again.' : undefined}
  secondaryAction={{ label: 'Forgot the code?', onPress: forgot }}
/>`}
    >
      <Card data-testid="pin-step">
        <HideDoor />
      </Card>
    </Section>
  );
}
