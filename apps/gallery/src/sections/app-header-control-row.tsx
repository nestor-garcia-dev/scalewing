import {
  AppHeader,
  Badge,
  Button,
  Inline,
  Stack,
  Text,
  type AppHeaderControlRow,
} from '@scalewing/react';
import { type ReactNode } from 'react';

import { Section } from '../layout/Section.js';

/** One bar of the demo: the station's name, then whatever its end holds. */
function StationBar({
  end,
  size = 'xs',
  state,
}: {
  end?: ReactNode;
  size?: AppHeaderControlRow;
  state: string;
}) {
  return (
    <AppHeader
      appearance="bar"
      controlRow={size}
      data-state={state}
      paddingX={4}
      paddingY={1}
      sticky={false}
    >
      <Inline align="center" gap={3} justify="between">
        <Text as="strong" variant="label">
          Station
        </Text>
        {end ? (
          <Inline align="center" gap={3}>
            {end}
          </Inline>
        ) : null}
      </Inline>
    </AppHeader>
  );
}

export function AppHeaderControlRowSection() {
  return (
    <Section
      id="app-header-control-row"
      purpose="AppHeader controlRow holds one row of controls of a size at one height, so a bar does not move as a Badge or a Button comes and goes (xs bars, then md bars): the content box is at least that control height on a fine pointer and the 44 px touch target on a coarse one, where every Button grows to it. Put the gutter on the header's own padding."
      title="AppHeader control row"
      usage={`<AppHeader appearance="bar" controlRow="xs" paddingX={4} paddingY={1}>
  <Inline align="center" justify="between" gap={3}>
    <Text as="strong" variant="label">Station</Text>
    <Badge tone="success">On patrol</Badge>
  </Inline>
</AppHeader>`}
    >
      <Stack gap={3}>
        <StationBar state="empty" />
        <StationBar
          end={<Badge tone="success">On patrol</Badge>}
          state="badge"
        />
        <StationBar
          end={
            <>
              <Button onPress={() => undefined} size="xs" variant="neutral">
                Switch ranger
              </Button>
              <Badge tone="success">On patrol</Badge>
            </>
          }
          state="button"
        />
        <StationBar size="md" state="md-empty" />
        <StationBar
          end={
            <Button onPress={() => undefined} variant="secondary">
              Log sighting
            </Button>
          }
          size="md"
          state="md-button"
        />
      </Stack>
    </Section>
  );
}
