import {
  Button,
  Dialog,
  Inline,
  LabelSheet,
  SegmentedControl,
  ShelfLabel,
  Stack,
  Text,
} from '@scalewing/react';
import { useState } from 'react';

import { Section } from '../layout/Section.js';
import { RingingLogSheet } from './ringing-log-sheet.js';
import {
  mealworms,
  nyjerDeal,
  seedMix,
  seedMixBox,
  seedMixCaseUpc,
  suetBox,
  sunflowerSale,
  sunflowerSign,
} from './shelf-label-samples.js';

const tags = [
  seedMix,
  seedMixBox,
  suetBox,
  sunflowerSale,
  nyjerDeal,
  mealworms,
];

type Shown = 'tags' | 'many' | 'signs' | 'test' | 'document';

/** Thirty tags from the first position: a sheet and part of a second. */
const manyTags = Array.from({ length: 30 }, (_, index) => ({
  ...tags[index % tags.length]!,
  key: index,
}));

export function LabelSheetSection() {
  const [shown, setShown] = useState<Shown>('tags');
  const [preview, setPreview] = useState(false);
  return (
    <Section
      id="label-sheet"
      purpose="LabelSheet lays labels out on Letter pages at their real size: 3 × 8 tags of 2.75 × 1.25 in. with dotted cut lines, 1/8 in. in from the sides and 1/2 in. from the top and bottom, from a start position (the positions before it hatched on screen, blank on paper); a sign a page; or the one-page test sheet of cut lines and rulers a device's first print offers. With printOnly, printing the document prints only its pages, each on a named page set to Letter with no margin (@page sw-label-sheet { size: letter; margin: 0 }), so at Actual size the tags meet the cut lines. The stage scrolls sideways when narrower than a page."
      title="LabelSheet"
      usage={`<LabelSheet aria-label="Shelf tags" start={4} printOnly>
  {items.map((item) => <ShelfLabel key={item.id} {...item} />)}
</LabelSheet>
<LabelSheet aria-label="Signs" layout="signs" printOnly>…</LabelSheet>
<LabelSheet aria-label="Test sheet" layout="test" note="…" printOnly />
<Button onPress={() => window.print()}>Print</Button>`}
    >
      <Stack data-testid="label-sheet" gap={4}>
        <SegmentedControl
          aria-label="Sheet"
          items={[
            { id: 'tags', label: 'Tags' },
            { id: 'many', label: '30 tags' },
            { id: 'signs', label: 'Signs' },
            { id: 'test', label: 'Test sheet' },
            { id: 'document', label: 'Paper' },
          ]}
          onChange={(value) => setShown(value as Shown)}
          value={shown}
          variant="raised"
        />
        <Text color="muted" variant="caption">
          Printing this page prints the sheet shown, alone.
        </Text>
        <Inline gap={3} wrap>
          <Button onPress={() => window.print()} variant="secondary">
            Print the sheet
          </Button>
          <Button onPress={() => setPreview(true)} variant="neutral">
            Preview in a dialog
          </Button>
        </Inline>
        <Dialog
          closeLabel="Close"
          onClose={() => setPreview(false)}
          open={preview}
          size="xl"
          title="Print shelf tags"
        >
          <LabelSheet aria-label="Shelf tags to print">
            <ShelfLabel {...seedMixCaseUpc} />
            <ShelfLabel {...sunflowerSale} />
          </LabelSheet>
        </Dialog>
        {shown === 'tags' ? (
          <LabelSheet aria-label="Shelf tags" printOnly start={4}>
            {tags.map((tag) => (
              <ShelfLabel key={tag.name} {...tag} />
            ))}
          </LabelSheet>
        ) : null}
        {shown === 'many' ? (
          <LabelSheet aria-label="Thirty shelf tags" printOnly>
            {manyTags.map(({ key, ...tag }) => (
              <ShelfLabel key={key} {...tag} />
            ))}
          </LabelSheet>
        ) : null}
        {shown === 'signs' ? (
          <LabelSheet aria-label="Signs" layout="signs" printOnly>
            <ShelfLabel {...sunflowerSign} />
          </LabelSheet>
        ) : null}
        {shown === 'document' ? <RingingLogSheet printOnly /> : null}
        {shown === 'test' ? (
          <LabelSheet
            aria-label="Test sheet"
            layout="test"
            note="Each box should measure 2.75 × 1.25 in. on the rulers. If not, print again at Actual size."
            printOnly
          />
        ) : null}
      </Stack>
    </Section>
  );
}
