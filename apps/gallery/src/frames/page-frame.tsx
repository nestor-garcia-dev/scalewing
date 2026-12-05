import {
  ActionBar,
  AppHeader,
  Button,
  Card,
  Field,
  Inline,
  PageFrame,
  PageFrameFoot,
  PageHeader,
  Stack,
  Text,
  ThemeProvider,
} from '@scalewing/react';
import { useState } from 'react';

import { readPalettePreference } from '../palette-preference.js';
import { readThemePreference } from '../theme-preference.js';

/** The query that renders this frame alone, for the PageFrame section. */
export const pageFrameQuery = 'frame=page-frame';

/** Adds `rows=<n>` to choose how many hides the page lists (2 by default). */
function readRows(): number {
  const rows = Number(new URLSearchParams(window.location.search).get('rows'));
  return Number.isInteger(rows) && rows > 0 ? rows : 2;
}

/**
 * The page that knows its actions: it gives its ActionBar to the frame's
 * foot from where it would have put it, under its last card.
 */
function HideCounts({ rows }: { rows: number }) {
  const [saved, setSaved] = useState(false);
  return (
    <Stack gap={5}>
      <PageHeader title="Evening count" subtitle="Heron Marsh, by hide" />
      <Stack gap={3}>
        {Array.from({ length: rows }, (_, index) => (
          <Card key={index} padding={4}>
            <Field label={`Hide ${index + 1}`} numeric width="sm">
              <input defaultValue={String(4 + index)} inputMode="numeric" />
            </Field>
          </Card>
        ))}
      </Stack>
      <PageFrameFoot>
        <ActionBar
          data-testid="page-frame-bar"
          status={
            <Text as="span" color="muted">
              {saved ? 'Saved.' : `${rows} hides counted`}
            </Text>
          }
        >
          <Button onPress={() => setSaved(false)} variant="neutral">
            Cancel
          </Button>
          <Button onPress={() => setSaved(true)}>Save the count</Button>
        </ActionBar>
      </PageFrameFoot>
    </Stack>
  );
}

/**
 * A back-office page in its frame, rendered alone (`?frame=page-frame`):
 * two hides leave the page short, and its actions are still at the
 * window's bottom edge; `rows=30` scrolls the page under them.
 */
export function PageFrameExample() {
  return (
    <ThemeProvider
      canvas="grouped"
      colorScheme={readThemePreference()}
      palette={readPalettePreference()}
    >
      <PageFrame
        contentMaxWidth="container"
        header={
          <AppHeader appearance="bar" padding={2} paddingX={4} sticky={false}>
            <Inline gap={3} justify="between">
              <Text variant="label">Heron Marsh · Office</Text>
            </Inline>
          </AppHeader>
        }
      >
        <HideCounts rows={readRows()} />
      </PageFrame>
    </ThemeProvider>
  );
}
