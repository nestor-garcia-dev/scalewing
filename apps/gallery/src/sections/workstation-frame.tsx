import { Stack, Text } from '@scalewing/react';

import { workstationFrameQuery } from '../frames/workstation-frame.js';
import { Section } from '../layout/Section.js';

const frames = [
  {
    id: 'laptop',
    title: 'A counting station with forty birds, 1366 by 680',
    caption: 'Two columns, exactly the window, 1366 × 680',
    query: '&rows=40',
  },
  {
    id: 'laptop',
    title: 'A counting station with one bird, in Spanish',
    caption: 'One row fills the column as forty do; longer words, 1366 × 680',
    query: '&rows=1&lang=es',
  },
  {
    id: 'portrait',
    title: 'A counting station on an upright tablet',
    caption: 'The side gives way on an upright tablet, 820 × 1180',
    query: '&rows=40',
  },
] as const;

export function WorkstationFrameSection() {
  const src = `?${workstationFrameQuery}`;
  return (
    <Section
      id="workstation-frame"
      purpose="WorkstationFrame is a screen worked at all day, such as a counting station: a header over a main column (main) and a side column (a named aside) on the surface, flush to the window's edge with a hairline on its inner side. From md, in a window at least 30rem tall, it is exactly the window's height and the page never scrolls: only the main content and the side's content do, each over its own pinned foot (the keys; the total and its action), and a column is a keyboard stop only while it scrolls. Elsewhere it is one column that scrolls with the page. The main content's one child fills the column, so a centred Stack or a Card around a Table with maxHeight fill takes all of it. Each frame below is the station alone in an iframe, drawn at two fifths: Button keyHint draws each key, the list's headings are visually hidden, its current row is tinted and kept in view as birds are added, and the total is Text figure (figureLg once finished)."
      title="WorkstationFrame"
      usage={`<WorkstationFrame
  header={<AppHeader appearance="bar" padding={2} sticky={false}>{station}</AppHeader>}
  mainFoot={
    <Inline gap={2} wrap>
      <Button keyHint="F2" onPress={find} variant="neutral" width="full">Find bird</Button>
    </Inline>
  }
  side={<LastBird />}
  sideFoot={<Text variant="figure">{total}</Text>}
  sideLabel="Total"
>
  <Card padding={0} variant="outlined">
    <Table aria-label="Birds counted" maxHeight="fill">{rows}</Table>
  </Card>
</WorkstationFrame>`}
    >
      <Stack gap={3}>
        <div className="gallery-shell-frames">
          {frames.map((frame) => (
            <Stack gap={2} key={frame.title}>
              <div
                className={`gallery-shell-frame gallery-shell-frame-${frame.id}`}
              >
                <iframe
                  loading="lazy"
                  src={`${src}${frame.query}`}
                  title={frame.title}
                />
              </div>
              <Text color="muted" variant="caption">
                {frame.caption}
              </Text>
            </Stack>
          ))}
        </div>
        <Text color="muted" variant="caption">
          Open the gallery with {src} after its address to see the station full
          size, and resize the window.
        </Text>
      </Stack>
    </Section>
  );
}
