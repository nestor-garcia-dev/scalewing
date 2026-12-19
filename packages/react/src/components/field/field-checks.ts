import { isValidElement, type KeyboardEvent } from 'react';

import { fieldValueTones } from '../../css/css-field-read-only.js';
import { assertFieldTrailingWidth } from '../../css/css-field-trailing.js';
import { assertFieldWidth } from '../../css/css-field-width.js';
import { assertFieldDescriptionTone } from './FieldDescription.js';
import type { FieldProps } from './field-props.js';

export const fieldVariants = [
  'outlined',
  'search',
  'read-only',
  'title',
  'quiet',
] as const;
export type FieldVariant = (typeof fieldVariants)[number];

/** The props Field reads from, and sets on, its native control child. */
export type FieldControlProps = {
  'aria-describedby'?: string;
  'aria-label'?: string;
  'aria-invalid'?: boolean | 'true' | 'false';
  'aria-labelledby'?: string;
  id?: string;
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;
  type?: string;
  value?: unknown;
  enterKeyHint?: string;
  onKeyDown?: (event: KeyboardEvent<HTMLInputElement>) => void;
};

export const fieldSizes = ['xs', 'md', 'lg'] as const;

function assertFieldSize(size: unknown): void {
  if (size !== undefined && !(fieldSizes as readonly unknown[]).includes(size))
    throw new RangeError(`Unknown Field size: ${String(size)}`);
}

/** A numeric or an lg field draws one native input, and an lg one is no search box. */
function assertInputOnly(props: FieldProps, child: unknown): void {
  if (!props.numeric && props.size !== 'lg') return;
  if (!isValidElement<FieldControlProps>(child) || child.type !== 'input')
    throw new TypeError(
      'Field numeric and size="lg" require one native input child',
    );
  if (props.size === 'lg' && props.variant === 'search')
    throw new TypeError('A search Field takes no size="lg"');
}

/** A read-only field draws one native input or textarea that is `readOnly`. */
function assertReadOnlyChild(child: unknown): void {
  if (
    !isValidElement<FieldControlProps>(child) ||
    (child.type !== 'input' && child.type !== 'textarea') ||
    child.props.readOnly !== true
  )
    throw new TypeError(
      'A read-only Field needs one native input or textarea child with readOnly',
    );
}

/**
 * A read-only field shows a value the person cannot change: one readOnly
 * native input or textarea, no adornment, never marked, and a
 * toned value says why in its description.
 */
function assertReadOnlyProps(props: FieldProps, child: unknown): void {
  assertReadOnlyChild(child);
  if (props.prefix || props.suffix)
    throw new TypeError('A read-only Field takes no prefix or suffix');
  // A value the person cannot change cannot be marked here.
  if (
    props.error !== undefined ||
    props.invalid !== undefined ||
    props.changed !== undefined ||
    props.warning !== undefined
  )
    throw new TypeError(
      'A read-only Field takes no error, invalid, changed or warning',
    );
  const { valueTone = 'text' } = props;
  if (!(fieldValueTones as readonly unknown[]).includes(valueTone))
    throw new RangeError(`Unknown Field valueTone: ${String(valueTone)}`);
  if (valueTone !== 'text' && !props.description?.trim())
    throw new TypeError(
      'A toned read-only Field needs a description that says why',
    );
}

/** A title field is one native input in its own type, with no adornment. */
function assertTitleProps(props: FieldProps, child: unknown): void {
  if (!isValidElement<FieldControlProps>(child) || child.type !== 'input')
    throw new TypeError('A title Field needs one native input child');
  if (
    props.prefix ||
    props.suffix ||
    props.numeric ||
    props.width !== undefined ||
    props.changed ||
    props.warning ||
    (props.size !== undefined && props.size !== 'md')
  )
    throw new TypeError(
      'A title Field takes no prefix, suffix, size, width, numeric, changed or warning',
    );
}

/** A trailing control sits in the frame round one native input. */
function assertTrailing(variant: FieldVariant, child: unknown): void {
  if (variant !== 'outlined' && variant !== 'quiet')
    throw new TypeError(
      'Field trailing is for variant="outlined" and variant="quiet"',
    );
  if (!isValidElement<FieldControlProps>(child) || child.type !== 'input')
    throw new TypeError('Field trailing needs one native input child');
}

/**
 * Fails closed on a Field it cannot draw: an unknown variant, width or
 * description tone, read-only props on another variant, search props on an
 * outlined field, and a search field
 * without its clear button, its handler or one controlled native input.
 */
export function assertFieldProps(props: FieldProps, child: unknown): void {
  const { variant = 'outlined', descriptionTone = 'muted' } = props;
  assertFieldSize(props.size);
  assertInputOnly(props, child);
  assertFieldWidth(props.width);
  assertFieldTrailingWidth(props.trailingWidth);
  assertFieldDescriptionTone(descriptionTone);
  if (!fieldVariants.includes(variant))
    throw new RangeError(`Unknown Field variant: ${String(variant)}`);
  if (props.trailing !== undefined) assertTrailing(variant, child);
  if (variant === 'title') assertTitleProps(props, child);
  if (variant === 'read-only') assertReadOnlyProps(props, child);
  // plain={false} and valueTone="text" are the defaults, so a flag passed
  // to any Field is fine; only the read-only looks need the variant.
  else if (
    props.plain === true ||
    (props.valueTone !== undefined && props.valueTone !== 'text')
  )
    throw new TypeError(
      'Field plain and valueTone are for variant="read-only"',
    );
  if (variant !== 'search') {
    if (
      props.leading !== undefined ||
      props.clearLabel !== undefined ||
      props.onClear !== undefined
    )
      throw new TypeError(
        'Field leading, clearLabel and onClear are for variant="search"',
      );
    return;
  }
  if (!props.clearLabel?.trim())
    throw new RangeError('A search Field needs a nonempty clearLabel');
  if (typeof props.onClear !== 'function')
    throw new TypeError('A search Field needs onClear');
  if (props.prefix || props.suffix)
    throw new TypeError('A search Field takes leading, not prefix or suffix');
  if (!isValidElement<FieldControlProps>(child) || child.type !== 'input')
    throw new TypeError('A search Field needs one native input child');
  if (child.props.value === undefined)
    throw new TypeError(
      'A search Field needs a controlled input: pass value (and onChange)',
    );
}

/**
 * `invalid` was passed, even as `false`, but not as `undefined` (a wrapper
 * forwarding an optional prop passes nothing): such a field needs one native
 * control from its first render, so a form learns it on the happy path
 * instead of on its first failed submit. `error` keeps its older rule (it
 * requires the control only while it holds a message), so a composed
 * child beside `error={undefined}` still renders.
 */
export function passesInvalid(props: FieldProps): boolean {
  return [props.invalid, props.changed, props.warning].some(
    (mark) => mark !== undefined,
  );
}
