import { Stack, Text } from '@scalewing/react';

import { pageFrameQuery } from '../frames/page-frame.js';
import { Section } from '../layout/Section.js';

const frames = [
  {
    title: 'A count of two hides, its actions at the window’s bottom',
    caption: 'A short page: the foot is still at the bottom edge, 1366 × 680',
    src: `?${pageFrameQuery}`,
  },
  {
    title: 'A count of thirty hides, its actions over the page',
    caption: 'A long page scrolls under the foot, 1366 × 680',
    src: `?${pageFrameQuery}&rows=30`,
  },
] as const;

export function PageFrameSection() {
  return (
    <Section
      id="page-frame"
      purpose="PageFrame is a page's frame with a pinned foot, for a page of forms and tables that is not a WorkstationFrame: a bar across the top (header), the page in main, and a foot that stays at the window's bottom edge. An ActionBar at the end of a short page rests under its last row, halfway up the window; in the frame's foot it is at the bottom whatever the page's height, and a long page scrolls under it. The document scrolls, not the frame. The page that knows its actions gives them to the foot from anywhere inside the frame with PageFrameFoot, where it would have put the bar; the foot follows main in the document, so the actions are still the page's last stop. contentMaxWidth container centres the page and the foot at the container width. Put it alone on the page, not inside an AppShell."
      title="PageFrame"
      usage={`<PageFrame
  contentMaxWidth="container"
  header={<AppHeader appearance="bar" sticky={false}>{office}</AppHeader>}
>
  <Stack gap={5}>
    <PageHeader title="Evening count" />
    {hides}
    <PageFrameFoot>
      <ActionBar status={status}>
        <Button variant="neutral" onPress={cancel}>Cancel</Button>
        <Button onPress={save}>Save the count</Button>
      </ActionBar>
    </PageFrameFoot>
  </Stack>
</PageFrame>`}
    >
      <Stack gap={3}>
        <div className="gallery-shell-frames">
          {frames.map((frame) => (
            <Stack gap={2} key={frame.title}>
              <div className="gallery-shell-frame gallery-shell-frame-laptop">
                <iframe loading="lazy" src={frame.src} title={frame.title} />
              </div>
              <Text color="muted" variant="caption">
                {frame.caption}
              </Text>
            </Stack>
          ))}
        </div>
        <Text color="muted" variant="caption">
          Open the gallery with ?{pageFrameQuery} after its address to see the
          page full size, and resize the window.
        </Text>
      </Stack>
    </Section>
  );
}
