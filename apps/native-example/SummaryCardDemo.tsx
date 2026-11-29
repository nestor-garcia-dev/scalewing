import {
  Stack,
  SummaryCard,
  SummaryGrid,
  Text,
  useTheme,
  type SummaryCardTone,
} from '@scalewing/react-native';
import { useState } from 'react';
import { View } from 'react-native';

/**
 * A token-sized placeholder for a consumer's Lucide glyph: spacing step 4
 * in the card's tone, as ADR 0008 asks of a real icon.
 */
function GlyphMark({ tone }: { tone: SummaryCardTone }) {
  const theme = useTheme();

  return (
    <View
      style={{
        borderColor: theme.colors[tone],
        borderRadius: theme.radius.sm,
        borderWidth: theme.focusRing.width,
        height: theme.space[4],
        width: theme.space[4],
      }}
    />
  );
}

/** A habitat summary: a count that needs you, one all caught up, a wide card. */
export function SummaryCardDemo() {
  const [opened, setOpened] = useState('None yet');

  return (
    <Stack gap={3}>
      <Text variant="title">Summary cards</Text>
      <SummaryGrid accessibilityLabel="Habitat summary">
        <SummaryCard
          detail="Two nests and a fence to check"
          icon={<GlyphMark tone="warning" />}
          label="Needs you"
          onPress={() => setOpened('Needs you')}
          tone="warning"
          value="3"
        />
        <SummaryCard
          detail="Nothing to do"
          icon={<GlyphMark tone="success" />}
          label="Feeding"
          onPress={() => setOpened('Feeding')}
          tone="success"
          value="All caught up"
        />
        <SummaryCard
          crests={[
            { name: 'Heron' },
            { name: 'Otter Creek' },
            { name: 'Lynx' },
            { name: 'Badger' },
            { name: 'Fox' },
          ]}
          detail="Heron, Otter Creek, Lynx and 2 more"
          icon={<GlyphMark tone="accent" />}
          label="Your habitats"
          onPress={() => setOpened('Your habitats')}
          value="5"
          wide
        />
        <SummaryCard
          detail="Join a habitat"
          icon={<GlyphMark tone="accent" />}
          label="Enter a code"
          onPress={() => setOpened('Enter a code')}
        />
      </SummaryGrid>
      <Text color="muted" variant="caption">
        Last opened: {opened}
      </Text>
    </Stack>
  );
}
