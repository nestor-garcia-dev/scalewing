import {
  ActionMenu,
  Box,
  Button,
  type ButtonSize,
  type ButtonVariant,
  Inline,
  Stack,
  Text,
  webButtonSizes,
  webButtonVariants,
} from '@scalewing/react';
import { useState } from 'react';

import { Glyph } from '../glyph.js';
import { Section } from '../layout/Section.js';
import { ButtonOneLineExample } from './button-one-line.js';
import { sampleHabitats } from '../sample-copy.js';

function buttonName(
  variant: ButtonVariant,
  size: ButtonSize,
  disabled: boolean,
): string {
  const state = disabled ? 'disabled' : 'enabled';
  return `${variant} ${size} ${state}`;
}

/** A plus sign and a left arrow, standing in for the consumer's Lucide glyphs. */
const plusPath = 'M8 3v10M3 8h10';
const backPath = 'M13 8H3m4-4L3 8l4 4';
const dotsPath = 'M3 8h.01M8 8h.01M13 8h.01';

export function ButtonSection() {
  const [lastPress, setLastPress] = useState('None yet');
  const [habitat, setHabitat] = useState<string>(sampleHabitats[0].value);
  const [shift, setShift] = useState<'Day' | 'Night'>('Day');

  return (
    <Section
      id="button"
      purpose="Button is a real button element. Use it for press actions. Primary, secondary, and tertiary are the three action tiers; secondary is outlined until a palette fills it (switch to signal to see all three filled). Ghost is text only; danger is destructive. Disabled blocks onPress. Default type is button; forms may pass submit. A toggle button passes aria-pressed: the pressed one gets an accent ring. A glyph and its label, passed as the button's own children, sit one token gap (spacing step 2) apart. warning (web) is the warning tint with its words in the warning ink, a soft warning Badge's colours on a real button: a state that needs the person and opens what settles it (Badge itself is never pressed). neutral (web) is a quiet grey fill in the text color, for a Cancel beside the primary that should not draw the eye; disabledAppearance neutral draws a disabled button on that grey with muted words instead of fading its variant. aria-disabled true looks the same as disabled but stays focusable and pressable: onPress still runs, for a submit that, pressed while off, takes the person to what is missing. width full fills its column, and in an Inline row the space its siblings leave, such as an Edit beside a ••• menu. A button keeps its natural width in a crowded row, so its siblings give way and its words stay on their one line; only where its words are longer than its whole container do they wrap, inside the pill, every word shown. An ActionMenu does the same. keyHint draws the key that presses the button as a small cap after its words, hidden from assistive technology, and sets aria-keyshortcuts, so the button keeps its name; you listen for the key. lg (web) is a page's one large action, such as a StepPage's, and a primary one is lifted by a soft glow of its fill; quiet is words alone in the text color, the second choice beside it. shrink false on a Box-based layout, such as the Inline holding a header's actions, keeps that box's natural width too."
      title="Button"
      usage={`<Button variant="primary" size="md" onPress={() => undefined}>
  Save
</Button>

<Inline gap={2}>
  <Button variant="neutral" width="full" onPress={edit}>Edit</Button>
  <ActionMenu label="More for Heron log" items={items}
    trigger={<Dots />} triggerAppearance="icon" />
</Inline>

<Button variant="neutral" onPress={cancel}>Cancel</Button>
<Button disabled disabledAppearance="neutral" onPress={save}>Save</Button>
<Button aria-disabled={!ready} disabledAppearance="neutral" onPress={save}>Save</Button>

<Button keyHint="F2" onPress={find} variant="neutral">Find</Button>
<Button edge="strong" onPress={signIn} size="lg" variant="outline" width="full">Use email instead</Button>

<Button onPress={() => undefined}>
  <Plus aria-hidden />
  Log sighting
</Button>`}
    >
      <Stack gap={4}>
        {webButtonVariants.map((variant) => (
          <Stack gap={2} key={variant}>
            <Text variant="label">{variant}</Text>
            <Inline gap={2} wrap>
              {webButtonSizes.map((size) => (
                <Button
                  key={`${variant}-${size}`}
                  onPress={() => setLastPress(buttonName(variant, size, false))}
                  size={size}
                  variant={variant}
                >
                  {buttonName(variant, size, false)}
                </Button>
              ))}
              {webButtonSizes.map((size) => (
                <Button
                  disabled
                  key={`${variant}-${size}-disabled`}
                  onPress={() => setLastPress(buttonName(variant, size, true))}
                  size={size}
                  variant={variant}
                >
                  {buttonName(variant, size, true)}
                </Button>
              ))}
            </Inline>
          </Stack>
        ))}
        <Stack gap={2}>
          <Text variant="label">neutral, and disabledAppearance neutral</Text>
          <Inline aria-label="Sheet actions" gap={2} role="group" wrap>
            <Button
              onPress={() => setLastPress('cancel neutral')}
              variant="neutral"
            >
              Cancel the sighting
            </Button>
            <Button
              disabled
              disabledAppearance="neutral"
              onPress={() => setLastPress('log neutral disabled')}
            >
              Log the sighting
            </Button>
            <Button
              disabled
              disabledAppearance="neutral"
              onPress={() => setLastPress('recount neutral disabled')}
              variant="secondary"
            >
              Recount the herd
            </Button>
          </Inline>
          <Inline aria-label="Off until ready" gap={2} role="group" wrap>
            <Button
              aria-disabled="true"
              disabledAppearance="neutral"
              onPress={() => setLastPress('count off, name the herd first')}
            >
              Count the herd
            </Button>
          </Inline>
        </Stack>
        <Inline gap={2} wrap>
          <Button
            onPress={() => setLastPress('submit md enabled')}
            type="submit"
            variant="secondary"
          >
            submit md enabled
          </Button>
          <Button
            onPress={() => setLastPress('reset md enabled')}
            type="reset"
            variant="ghost"
          >
            reset md enabled
          </Button>
        </Inline>
        <Stack gap={2}>
          <Text variant="label">edge strong: a page's main choices</Text>
          <Stack aria-label="Ways to sign in" gap={2} role="group">
            <Button
              edge="strong"
              onPress={() => setLastPress('ranger badge')}
              size="lg"
              variant="outline"
              width="full"
            >
              Continue with a ranger badge
            </Button>
            <Button
              edge="strong"
              onPress={() => setLastPress('email instead')}
              size="lg"
              variant="secondary"
              width="full"
            >
              Use email instead
            </Button>
          </Stack>
        </Stack>
        <Stack gap={2}>
          <Text variant="label">With its key</Text>
          <Inline aria-label="Key buttons" gap={2} role="group" wrap>
            {webButtonVariants.map((variant, index) => (
              <Button
                key={variant}
                keyHint={`F${index + 2}`}
                onPress={() => setLastPress(`${variant} key`)}
                variant={variant}
              >
                {`Count ${variant}`}
              </Button>
            ))}
            {webButtonVariants.map((variant, index) => (
              <Button
                disabled
                disabledAppearance="neutral"
                key={`${variant}-off`}
                keyHint={`F${index + 2}`}
                onPress={() => undefined}
                variant={variant}
              >
                {`Off ${variant}`}
              </Button>
            ))}
          </Inline>
        </Stack>
        <Stack gap={2}>
          <Text variant="label">With a glyph</Text>
          <Inline aria-label="Glyph buttons" gap={2} role="group" wrap>
            {webButtonSizes.map((size) => (
              <Button
                key={size}
                onPress={() => setLastPress(`log sighting ${size}`)}
                size={size}
                variant={size === 'md' ? 'primary' : 'secondary'}
              >
                <Glyph path={plusPath} />
                {`Log sighting ${size}`}
              </Button>
            ))}
            <Button
              onPress={() => setLastPress('field log wrapped')}
              variant="ghost"
            >
              <Inline align="center" as="span" gap={2}>
                <Glyph path={backPath} />
                Field log
              </Inline>
            </Button>
            <Button
              onPress={() => setLastPress('back icon only')}
              variant="ghost"
            >
              <span className="sw-sr-only">Back to the field log</span>
              <Glyph path={backPath} />
            </Button>
          </Inline>
          <Text color="muted" variant="caption">
            The button's own children sit one token gap apart, so a glyph never
            touches its label. A glyph and label already wrapped in one Inline
            span (Field log) are a single child and get no second gap, and an
            icon-only button with a visually hidden name keeps its glyph
            centred.
          </Text>
        </Stack>
        <Stack gap={2}>
          <Text variant="label">Toggle buttons</Text>
          <Inline aria-label="Preferred habitat" gap={2} role="group" wrap>
            {sampleHabitats.map((option) => (
              <Button
                aria-pressed={option.value === habitat}
                key={option.value}
                onPress={() => {
                  setHabitat(option.value);
                  setLastPress(`habitat ${option.value}`);
                }}
                size="sm"
                variant="secondary"
              >
                {option.label}
              </Button>
            ))}
          </Inline>
          <Inline aria-label="Survey shift" gap={2} role="group" wrap>
            {(['Day', 'Night'] as const).map((shiftLabel) => (
              <Button
                aria-pressed={shiftLabel === shift}
                key={shiftLabel}
                onPress={() => setShift(shiftLabel)}
                size="sm"
                variant={shiftLabel === shift ? 'primary' : 'secondary'}
              >
                {shiftLabel}
              </Button>
            ))}
          </Inline>
          <Text color="muted" variant="caption">
            aria-pressed draws the pressed button with an accent ring outside
            its fill, past a gap, whatever its variant; a focused pressed button
            moves its focus outline out past the ring. In forced colors the ring
            and border are the system highlight and the label keeps the forced
            button colors. An unpressed button keeps its full contrast; pair
            primary and secondary, as in Survey shift, to make the choice stand
            out further.
          </Text>
        </Stack>
        <Box id="button-width">
          <Stack gap={2}>
            <Inline gap={2}>
              <Button
                onPress={() => setLastPress('Edit Heron log')}
                variant="neutral"
                width="full"
              >
                Edit
              </Button>
              <ActionMenu
                align="end"
                items={[
                  {
                    id: 'archive-log',
                    label: 'Archive…',
                    onSelect: () => setLastPress('Archive Heron log'),
                  },
                ]}
                label="More for Heron log"
                trigger={<Glyph path={dotsPath} />}
                triggerAppearance="icon"
              />
            </Inline>
            <Button
              onPress={() => setLastPress('Log a sighting')}
              variant="secondary"
              width="full"
            >
              Log a sighting
            </Button>
          </Stack>
        </Box>
        <Text color="muted" variant="caption">
          width full: Edit takes the row the ••• menu leaves, and Log a sighting
          fills its column.
        </Text>
        <ButtonOneLineExample onPress={setLastPress} />
        <Text variant="caption">Last press: {lastPress}</Text>
      </Stack>
    </Section>
  );
}
