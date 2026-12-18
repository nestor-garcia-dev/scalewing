import { Stack, Text } from '@scalewing/react';

import { stepPageQuery } from '../frames/step-page.js';
import { Section } from '../layout/Section.js';

const frames = [
  {
    title: 'The first page: a name, a place and twenty answers',
    caption: 'Everything in one window, 1366 × 680',
    src: `?${stepPageQuery}&density=compact`,
  },
  {
    title: 'The last page: Back and a quiet choice under the action',
    caption: 'From the second page on, Back stands at the line’s start',
    src: `?${stepPageQuery}&page=4&density=compact`,
  },
] as const;

export function StepPageSection() {
  return (
    <Section
      id="step-page"
      purpose="StepPage is one full page of a stepped task, the web twin of native's: a progress row with a close mark, the title as the page's h1, the questions, and one solid action with at most one quiet choice under it. It is the page's main in one centred column, so put it alone on the page. The document scrolls; the foot rests at a phone's bottom edge, follows the questions on a wide window, and sticks to the window's edge only while the page is longer. A window under 30rem tall gives the foot back to the page. back draws a quiet button where a phone app would swipe. Your router moves between pages and places the focus. Ask the questions with RadioGroup variant grid, and the name with Field variant title. Choosing an answer should not turn the page, since arrow keys choose as they move."
      title="StepPage"
      usage={`<StepPage
  progress={{ step: 2, steps: 4, label: 'Page 2 of 4' }}
  close={{ label: 'Close', onPress: close }}
  back={{ label: 'Back', onPress: back }}
  title="Your season"
  action={<Button size="lg" onPress={next}>Next: your hides</Button>}
  quietAction={<Button variant="quiet" onPress={add}>Add a hide</Button>}
>
  <RadioGroup variant="grid" columns={5} legend="Groups" {...groups} />
  <RadioGroup variant="grid" legend="Day" {...days} />
</StepPage>`}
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
          Open the gallery with ?{stepPageQuery} after its address to see the
          page full size; add lang=es, page=4 or density=compact.
        </Text>
      </Stack>
    </Section>
  );
}
