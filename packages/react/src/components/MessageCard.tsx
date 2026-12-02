import type { ReactNode } from 'react';

import { isOneOf } from '../is-one-of.js';
import { hasSlot } from './slot.js';
import { Box } from './Box.js';
import { Button } from './Button.js';
import { Card } from './Card.js';
import { Stack } from './Stack.js';
import { Text } from './Text.js';

export const messageCardHeadingElements = ['h1', 'h2'] as const;

/** The title's level: `h2` (the default) in a page, `h1` where the card is the page. */
export type MessageCardHeadingElement =
  (typeof messageCardHeadingElements)[number];

export const messageCardActionVariants = ['neutral', 'primary'] as const;

/** The action's look: `neutral` (the default) grey, or `primary` where it is the page's one way on. */
export type MessageCardActionVariant =
  (typeof messageCardActionVariants)[number];

/** The card's one button. */
export type MessageCardAction = {
  label: string;
  onPress: () => void;
  variant?: MessageCardActionVariant;
  /** A decorative glyph before the words (Lucide in the consumer, at spacing step 4). */
  icon?: ReactNode;
};

export type MessageCardProps = {
  /** What happened or what is true, such as "This list is paused." */
  title: string;
  /** `h2` (the default) or `h1`. */
  headingAs?: MessageCardHeadingElement;
  /** Muted lines under the title: two or fewer (more is allowed but not advised). None blank. */
  lines?: readonly string[];
  /**
   * A decorative glyph over the title, drawn in the muted colour (Lucide
   * in the consumer, at spacing step 5: `size={24} strokeWidth={1.75}`,
   * `aria-hidden`).
   */
  icon?: ReactNode;
  action?: MessageCardAction;
  /**
   * `true` (the default): the card is an alert, read when it appears, and
   * its action takes the focus, for a refusal the person ran into.
   * `false`: a plain statement, nothing announced or focused, for a state
   * the person did not cause (such as nothing set up yet).
   */
  alert?: boolean;
};

function isBlank(value: unknown): boolean {
  return typeof value !== 'string' || value.trim() === '';
}

/** Fails closed on blank words or an unknown heading level or variant. */
function assertMessageCard({
  title,
  headingAs,
  lines,
  action,
}: MessageCardProps) {
  if (isBlank(title))
    throw new RangeError('MessageCard title must be nonempty');
  if (
    headingAs !== undefined &&
    !isOneOf(messageCardHeadingElements, headingAs)
  )
    throw new RangeError(`Unknown MessageCard headingAs: ${String(headingAs)}`);
  if (lines?.some(isBlank))
    throw new RangeError('MessageCard lines must be nonempty');
  if (action === undefined) return;
  if (isBlank(action.label))
    throw new RangeError('MessageCard action.label must be nonempty');
  if (
    action.variant !== undefined &&
    !isOneOf(messageCardActionVariants, action.variant)
  )
    throw new RangeError(
      `Unknown MessageCard action variant: ${String(action.variant)}`,
    );
}

/**
 * A centred message on an outlined card at the form width
 * (`sw-container-form`, 420 px, full width below it), such as a screen
 * that cannot go on: a muted glyph, a title, a line or two and one button.
 * By default an alert whose button takes the focus.
 */
export function MessageCard(props: MessageCardProps) {
  assertMessageCard(props);
  const {
    title,
    headingAs = 'h2',
    lines = [],
    icon,
    action,
    alert = true,
  } = props;
  return (
    // At the form width, centred: a short message reads as one card.
    <Box className="sw-container-form">
      <Card padding={6} role={alert ? 'alert' : undefined} variant="outlined">
        <Stack align="center" gap={3}>
          {hasSlot(icon) ? (
            <Text aria-hidden="true" as="span" color="muted">
              {icon}
            </Text>
          ) : null}
          <Text align="center" as={headingAs} variant="heading">
            {title}
          </Text>
          {lines.map((line, index) => (
            <Text align="center" color="muted" key={index}>
              {line}
            </Text>
          ))}
          {action ? (
            <Box paddingTop={2}>
              <Button
                autoFocus={alert}
                onPress={action.onPress}
                variant={action.variant ?? 'neutral'}
              >
                {action.icon}
                {action.label}
              </Button>
            </Box>
          ) : null}
        </Stack>
      </Card>
    </Box>
  );
}
