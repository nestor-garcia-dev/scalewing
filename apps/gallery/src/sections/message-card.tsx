import { Button, Inline, MessageCard, Stack, Text } from '@scalewing/react';
import { useState } from 'react';

import { Glyph } from '../glyph.js';
import { Section } from '../layout/Section.js';

/** A pause mark, standing in for a consumer's Lucide glyph. */
const pause = 'M8 1a7 7 0 1 0 0 14A7 7 0 0 0 8 1M6.5 5.5v5M9.5 5.5v5';
/** A bird, standing in for a consumer's Lucide glyph. */
const bird = 'M2 10c3 0 4-3 6-3s3 2 6 1c-1 3-3 5-7 5-2 0-4-1-5-3m9-6 2-2';
/** Arrows going round, the retry glyph inside the button. */
const retry = 'M2 8a6 6 0 0 1 10.5-4M14 2v3h-3M14 8a6 6 0 0 1-10.5 4M2 14v-3h3';

/** A refusal shown on demand, so its button takes the focus when it appears. */
function CountFailed() {
  const [shown, setShown] = useState(false);
  const [tries, setTries] = useState(0);
  if (!shown)
    return (
      <Inline>
        <Button onPress={() => setShown(true)} variant="neutral">
          Load the heron count
        </Button>
      </Inline>
    );
  return (
    <Stack gap={2}>
      <MessageCard
        action={{
          label: 'Try again',
          onPress: () => setTries((count) => count + 1),
          icon: <Glyph path={retry} />,
        }}
        icon={<Glyph path={pause} size={24} />}
        lines={['The heron count could not load. Check the connection.']}
        title="The count could not load"
      />
      <Text color="muted" role="status" variant="caption">
        {tries === 0
          ? ''
          : `Tried again ${tries === 1 ? 'once' : 'more than once'}`}
      </Text>
    </Stack>
  );
}

export function MessageCardSection() {
  return (
    <Section
      id="message-card"
      purpose="MessageCard is a centred message on an outlined card where a screen cannot go on, or has nothing to show yet: a muted glyph, a title (h2, or h1 where the card is the page), at most two muted lines and one button (neutral, or primary where it is the page's one way on). By default it is an alert, read when it appears, and its button takes the focus; alert={false} is a plain statement with nothing announced or focused. EmptyState is the dashed panel for an empty list inside a page; Notice is a tinted note in a page's flow."
      title="MessageCard"
      usage={`<MessageCard
  icon={<CirclePause size={24} strokeWidth={1.75} aria-hidden />}
  title="The count could not load"
  lines={['The heron count could not load. Check the connection.']}
  action={{
    label: 'Try again',
    onPress: retry,
    icon: <RefreshCw size={16} strokeWidth={1.75} aria-hidden />,
  }}
/>

<MessageCard
  alert={false}
  icon={<Bird size={24} strokeWidth={1.75} aria-hidden />}
  title="No sightings yet"
  lines={['The marsh survey starts with its first sighting.']}
  action={{ label: 'Log a sighting', onPress: logSighting }}
/>`}
    >
      <Stack gap={5}>
        <div data-testid="message-card-alert">
          <CountFailed />
        </div>
        <div data-testid="message-card-plain">
          <MessageCard
            action={{ label: 'Log a sighting', onPress: () => {} }}
            alert={false}
            icon={<Glyph path={bird} size={24} />}
            lines={['The marsh survey starts with its first sighting.']}
            title="No sightings yet"
          />
        </div>
        <div data-testid="message-card-page">
          <MessageCard
            action={{
              label: 'Go to the south hide',
              onPress: () => {},
              variant: 'primary',
            }}
            alert={false}
            headingAs="h2"
            lines={[
              'The herons have left the north marsh until spring.',
              'The south hide is open for the winter count.',
            ]}
            title="This hide is closed for the season"
          />
        </div>
      </Stack>
    </Section>
  );
}
