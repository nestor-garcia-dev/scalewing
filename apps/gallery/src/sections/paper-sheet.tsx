import { PaperPage, PaperSheet, Stack, Text } from '@scalewing/react';

import { Section } from '../layout/Section.js';
import { RingingLogSheet } from './ringing-log-sheet.js';

export function PaperSheetSection() {
  return (
    <Section
      id="paper-sheet"
      purpose="PaperSheet lays a document out on Letter pages at their real size, each a PaperPage: a head, the content and a foot (its start and its end, such as who printed it and Page 1 of 2) inside half an inch of margin. The consumer gives each page what fits it and writes its number; what does not fit a page is cut, as on paper, and nothing flows to the next. With printOnly, printing the document prints only its pages, as LabelSheet does for labels (shown there, under Paper). The stage scrolls sideways when narrower than a page."
      title="PaperSheet"
      usage={`<PaperSheet aria-label="Ringing log" printOnly>
  {pages.map((rows, index) => (
    <PaperPage
      key={index}
      head={<Text as="h3" variant="heading">Ringing log</Text>}
      foot="Printed by the ringing group"
      footEnd={\`Page \${index + 1} of \${pages.length}\`}
    >
      <Table aria-label="Ringed birds" flush>…</Table>
    </PaperPage>
  ))}
</PaperSheet>
<Button onPress={() => window.print()}>Print</Button>`}
    >
      <Stack data-testid="paper-sheet" gap={4}>
        <RingingLogSheet />
        <Text variant="label">A page with no head, its number alone</Text>
        <PaperSheet aria-label="Hide notice">
          <PaperPage footEnd="Page 1 of 1">
            <Text>The north hide is closed while the herons nest.</Text>
          </PaperPage>
        </PaperSheet>
      </Stack>
    </Section>
  );
}
