'use client';

import { forwardRef } from 'react';

import { isOneOf } from '../is-one-of.js';
import { Box } from './Box.js';
import { Button } from './Button.js';
import { Inline } from './Inline.js';
import { LiveRegion } from './LiveRegion.js';
import { PinField, type PinFieldProps } from './PinField.js';
import { Spinner } from './Spinner.js';
import { Stack } from './Stack.js';
import { Text } from './Text.js';

export const pinStepHeadingElements = ['h1', 'h2'] as const;

/** The heading's level: `h1` (the default) where the step is the page, `h2` under a page heading. */
export type PinStepHeadingElement = (typeof pinStepHeadingElements)[number];

/** A quiet press action of the step: its words and what it does. */
export type PinStepAction = {
  label: string;
  onPress: () => void;
};

export type PinStepProps = Omit<PinFieldProps, 'pad'> & {
  /** What the step asks, such as "Enter your PIN". */
  heading: string;
  /** `h1` (the default) or `h2`. */
  headingAs?: PinStepHeadingElement;
  /** A short line over the heading, such as the person's name. */
  eyebrow?: string;
  /** A ghost button at the top that leaves the step, such as Back. */
  back?: PinStepAction;
  /**
   * While set, a decorative spinner and these words under the field, such
   * as "Checking…", in a polite status that is always mounted (empty and
   * taking no room while idle), so they are read. Pair it with `disabled`.
   */
  busy?: string;
  /** A ghost button under the field, such as "Forgot your PIN?". */
  secondaryAction?: PinStepAction;
};

function isBlank(value: unknown): boolean {
  return typeof value !== 'string' || value.trim() === '';
}

function assertAction(name: string, action: PinStepAction | undefined) {
  if (action !== undefined && isBlank(action.label))
    throw new RangeError(`PinStep ${name}.label must be nonempty`);
}

/** Fails closed on blank words or an unknown heading level. */
function assertPinStep({
  heading,
  headingAs,
  eyebrow,
  back,
  busy,
  secondaryAction,
}: PinStepProps) {
  if (isBlank(heading))
    throw new RangeError('PinStep heading must be nonempty');
  if (headingAs !== undefined && !isOneOf(pinStepHeadingElements, headingAs))
    throw new RangeError(`Unknown PinStep headingAs: ${String(headingAs)}`);
  if (eyebrow !== undefined && isBlank(eyebrow))
    throw new RangeError('PinStep eyebrow must be nonempty');
  if (busy !== undefined && isBlank(busy))
    throw new RangeError('PinStep busy must be nonempty');
  assertAction('back', back);
  assertAction('secondaryAction', secondaryAction);
}

/**
 * The step where someone enters a PIN on a shared screen: an optional
 * ghost Back, a short line over the heading, `PinField` with its pad
 * (focused on mount), a spinner and a status line while the code is
 * checked, and an optional ghost action under it, all in one column the
 * pad's width, centred in a wider one, so Back and the heading start on
 * the pad's edge. The ref reaches the field's input, to put the focus
 * back after a refusal.
 */
export const PinStep = forwardRef<HTMLInputElement, PinStepProps>(
  function PinStep(props, ref) {
    assertPinStep(props);
    const {
      heading,
      headingAs = 'h1',
      eyebrow,
      back,
      busy,
      secondaryAction,
      autoFocus = true,
      ...field
    } = props;
    return (
      <Stack className="sw-pin-step" gap={4}>
        {back ? (
          <Inline>
            <Button onPress={back.onPress} variant="ghost">
              {back.label}
            </Button>
          </Inline>
        ) : null}
        <Stack gap={1}>
          {eyebrow !== undefined ? (
            <Text variant="label">{eyebrow}</Text>
          ) : null}
          <Text as={headingAs} variant="heading">
            {heading}
          </Text>
        </Stack>
        {/* The status stays mounted under the field, so its words are read
            when they appear; it takes the step's gap only while busy. */}
        <Box>
          <PinField {...field} autoFocus={autoFocus} pad ref={ref} />
          <Box paddingTop={busy === undefined ? undefined : 4}>
            <Inline align="center" gap={2}>
              {busy === undefined ? null : <Spinner decorative />}
              <LiveRegion>{busy ?? ''}</LiveRegion>
            </Inline>
          </Box>
        </Box>
        {secondaryAction ? (
          <Inline>
            <Button onPress={secondaryAction.onPress} variant="ghost">
              {secondaryAction.label}
            </Button>
          </Inline>
        ) : null}
      </Stack>
    );
  },
);
