import {
  Button,
  Stack,
  Step,
  Steps,
  type StepStatus,
  Text,
} from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';

const lastStep = 2;

function statusOf(index: number, current: number): StepStatus {
  if (index < current) return 'done';
  return index === current ? 'current' : 'upcoming';
}

/** A nest-box import: the file, the check, and its outcome, open once done. */
export function StepsCompleteSection() {
  const [current, setCurrent] = useState(lastStep);
  const finished = current === lastStep;
  return (
    <Section
      id="steps-complete"
      purpose="Steps complete says the form is finished: the step left current, the last one open on what came of it, keeps its content but draws a done step's check in place of its number, and its done word is read after its title, so every marker of a finished flow is a check."
      title="Steps: complete"
      usage={`<Steps complete={imported !== null}>
  <Step status="done" title="The file" summary="nest-boxes.csv" />
  <Step status="done" title="Check" summary="212 rows" />
  <Step status="current" title="Imported">
    {figures}
  </Step>
</Steps>`}
    >
      <Stack gap={3}>
        <Steps
          aria-label="Nest box import"
          complete={finished}
          data-testid="steps-complete"
        >
          <Step
            editLabel="Change"
            onEdit={() => setCurrent(0)}
            status={statusOf(0, current)}
            summary="nest-boxes.csv"
            title="The file"
          >
            <Button onPress={() => setCurrent(1)}>Check the file</Button>
          </Step>
          <Step status={statusOf(1, current)} summary="212 rows" title="Check">
            <Button onPress={() => setCurrent(lastStep)}>Import</Button>
          </Step>
          <Step status={statusOf(2, current)} title="Imported">
            <Text>212 nest boxes imported, 3 already here.</Text>
          </Step>
        </Steps>
      </Stack>
    </Section>
  );
}
