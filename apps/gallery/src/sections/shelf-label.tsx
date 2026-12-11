import { Inline, ShelfLabel, Stack, Text } from '@scalewing/react';

import { Section } from '../layout/Section.js';
import {
  mealworms,
  nyjerDeal,
  seedMix,
  seedMixBox,
  seedMixCaseUpc,
  suetBox,
  sunflowerSale,
  sunflowerSaleSpanish,
} from './shelf-label-samples.js';

export function ShelfLabelSection() {
  return (
    <Section
      id="shelf-label"
      purpose="ShelfLabel lays out one shelf tag from its fields at its real size (the CSS inch): the name with a box's tag over it and its size under it, the price (or a deal's step in its place), up to two small lines, and a foot of the unit price's box, the barcode and the department with the day. It draws UPC-A and EAN-13 bars itself, as SVG, from the GS1 tables, and checks the check digit; a case's 14-digit code shows its digits and no bars; a PLU's words take the code's place. A sale's flag is a filled edge that keeps its fill in print. Given more than its paper holds, a tag gives way by whole lines: the department and day join on one line, then the day stays alone, then neither; then the size, the box's tag and the small lines. The name keeps its three lines and the price and bars never give way. Sizes: letter (2.75 × 1.25 in., a Letter sheet's tag), roll (2.4 × 1.25 in.) and sign (a Letter page, in LabelSheet). Every word is the consumer's. To draw the same bars elsewhere (a thermal printer's whole dots), shelfBarcodeBars gives them as data in modules, the encoding the label draws from, and --sw-shelf-label-foot-end moves the foot's end from the paper's edge (the label's padding by default)."
      title="ShelfLabel"
      usage={`<ShelfLabel
  name="Meadow Wild Bird Seed Mix"
  detail="32 oz"
  price={{ currency: '$', amount: '6.49' }}
  unitPrice={{ value: '20.3¢', unit: 'per oz' }}
  barcode="012345678905"
  department="Bird food"
  date="Dec 8"
/>
<ShelfLabel size="roll" flag="SALE" lines={['Reg. 15.49 · Save 2.50']} … />
<ShelfLabel name="Finch Nyjer Seed" deal="2 for $15.00" … />
.my-roll-tag > .sw-shelf-label { --sw-shelf-label-foot-end: 0pt; }
shelfBarcodeBars('012345678905'); // { kind: 'upc-a', modules: 113, quietStart: 9, quietEnd: 9, bars: [{ start: 9, width: 1 }, …] }`}
    >
      <Stack data-testid="shelf-label" gap={5}>
        <Stack gap={3}>
          <Text as="h3" variant="title">
            Letter tags
          </Text>
          <Inline gap={4} wrap>
            <ShelfLabel {...seedMix} />
            <ShelfLabel {...seedMixBox} />
            <ShelfLabel {...seedMixCaseUpc} />
            <ShelfLabel {...suetBox} />
            <ShelfLabel {...sunflowerSale} />
            <ShelfLabel {...nyjerDeal} />
            <ShelfLabel {...mealworms} />
          </Inline>
        </Stack>
        <Stack gap={3}>
          <Text as="h3" variant="title">
            Roll tags
          </Text>
          <Inline gap={4} wrap>
            <ShelfLabel {...seedMix} size="roll" />
            <ShelfLabel {...sunflowerSale} size="roll" />
            <ShelfLabel {...sunflowerSaleSpanish} size="roll" />
            <ShelfLabel {...nyjerDeal} size="roll" />
            <ShelfLabel {...seedMixCaseUpc} size="roll" />
          </Inline>
        </Stack>
        <Stack gap={3}>
          <Text as="h3" variant="title">
            Roll tag, foot to the edge
          </Text>
          <Text color="muted">
            --sw-shelf-label-foot-end: 0pt lets the bars’ white light margin
            reach into the tag’s padding.
          </Text>
          <div className="gallery-foot-end" data-testid="shelf-label-foot-end">
            <ShelfLabel {...seedMix} size="roll" />
          </div>
        </Stack>
      </Stack>
    </Section>
  );
}
