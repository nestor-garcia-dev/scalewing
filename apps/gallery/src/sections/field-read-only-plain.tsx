import { Card, Field, Grid, Stack, Text } from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';

/** The share of eggs that fledged, from the typed counts. */
function fledgedShare(eggs: string, fledged: string): number {
  const laid = Number(eggs);
  const flown = Number(fledged);
  if (!Number.isFinite(laid) || !Number.isFinite(flown) || laid <= 0) return 0;
  return Math.round((flown / laid) * 100);
}

export function FieldReadOnlyPlainSection() {
  const [eggs, setEggs] = useState('25');
  const [fledged, setFledged] = useState('12');
  const goal = 60;
  const share = fledgedShare(eggs, fledged);
  const under = share < goal;

  return (
    <Section
      id="field-read-only-plain"
      purpose="A read-only Field with plain draws its value as plain text: no fill and no edge, starting under its label in the label's weight, on the text line of the inputs beside it. It is for a figure worked out from the fields around it, where a box would read as one more field. valueTone warning draws a read-only value (plain or filled) in the warning ink, at 4.5:1 or more in every palette, for a figure that needs a look but is not wrong; it needs a description that says why, and forced colours draw it as text."
      title="Field: plain read-only value and tone"
      usage={`<Field label="Goal" plain variant="read-only">
  <input readOnly value="60%" />
</Field>

<Field
  description="Under the 60% goal"
  descriptionTone="warning"
  label="Fledged"
  plain
  valueTone="warning"
  variant="read-only"
>
  <input readOnly value="48%" />
</Field>`}
    >
      <Stack gap={4}>
        <Card data-testid="field-read-only-plain-example" padding={5}>
          <Grid align="start" columns={4} columnsBelow={{ md: 2 }} gap={4}>
            <Field description="Counted at the nest" label="Eggs laid">
              <input
                inputMode="numeric"
                value={eggs}
                onChange={(event) => setEggs(event.target.value)}
              />
            </Field>
            <Field label="Fledged">
              <input
                inputMode="numeric"
                value={fledged}
                onChange={(event) => setFledged(event.target.value)}
              />
            </Field>
            <Field
              description="The reserve's goal"
              label="Goal"
              plain
              variant="read-only"
            >
              <input readOnly value={`${goal}%`} />
            </Field>
            <Field
              description={
                under
                  ? `Under the ${goal}% goal`
                  : `At or over the ${goal}% goal`
              }
              descriptionTone={under ? 'warning' : undefined}
              label="Fledged share"
              plain
              valueTone={under ? 'warning' : undefined}
              variant="read-only"
            >
              <input readOnly value={`${share}%`} />
            </Field>
          </Grid>
        </Card>
        <Field
          description="Under the colony's average of 2"
          descriptionTone="warning"
          label="Chicks a nest"
          valueTone="warning"
          variant="read-only"
        >
          <input readOnly value="1.4" />
        </Field>
        <Text color="muted" variant="caption">
          Type a fledged count of 15 or more to bring the share to the goal: its
          value and its line go back to the text colour. The last field keeps
          the read-only fill with the warning tone.
        </Text>
      </Stack>
    </Section>
  );
}
