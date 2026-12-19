'use client';

import { cloneElement, isValidElement, useId, type KeyboardEvent } from 'react';

import {
  type AdornedControlAria,
  adornedControlAria,
  FieldAdornment,
} from './FieldAdornment.js';
import { FieldErrorRegion } from './FieldErrorRegion.js';
import { assertRequiredMark, FieldLabelText } from './FieldLabelText.js';
import { fieldLgClass } from '../css/css-field-lg.js';
import { fieldTitleClass } from '../css/css-field-title.js';
import { fieldQuietClass } from '../css/css-field-quiet.js';
import { fieldNumericClass } from '../css/css-field-numeric.js';
import {
  fieldPlainClass,
  fieldValueToneClass,
} from '../css/css-field-read-only.js';
import { fieldWidthClass } from '../css/css-field-width.js';
import { FieldDescription } from './field/FieldDescription.js';
import { type FieldProps } from './field/field-props.js';
import { SearchFrame } from './field/SearchFrame.js';
import {
  assertFieldProps,
  type FieldControlProps,
  fieldSizes,
  fieldVariants,
  type FieldVariant,
  passesInvalid,
} from './field/field-checks.js';
import { Stack } from './Stack.js';

export { fieldSizes, fieldVariants, type FieldVariant };
export type { FieldProps, FieldSize } from './field/field-props.js';
export {
  fieldDescriptionTones,
  type FieldDescriptionTone,
} from './field/FieldDescription.js';
export {
  fieldTrailingWidths,
  type FieldTrailingWidth,
} from '../css/css-field-trailing.js';
export {
  fieldValueTones,
  type FieldValueTone,
} from '../css/css-field-read-only.js';

export function Field(props: FieldProps) {
  const {
    children,
    gap = 1,
    label,
    labelVisuallyHidden = false,
    size = 'md',
    description,
    descriptionTone = 'muted',
    error,
    invalid = false,
    changed = false,
    warning = false,
    required = false,
    requiredMark = 'visible',
    prefix,
    suffix,
    trailing,
    trailingWidth = 'unit',
    variant = 'outlined',
    leading,
    clearLabel = '',
    onClear,
    width,
    numeric = false,
    plain = false,
    valueTone = 'text',
  } = props;
  assertFieldProps(props, children);
  const search = variant === 'search';
  const controlId = useId();
  const descriptionId = useId();
  const errorId = useId();
  const labelId = useId();
  const prefixId = useId();
  const suffixId = useId();
  assertRequiredMark(requiredMark);
  const message = error || description;
  const marksInvalid = Boolean(error) || invalid;
  const adorned = Boolean(prefix || suffix || trailing);
  const needsControl = Boolean(
    message ||
    marksInvalid ||
    passesInvalid(props) ||
    required ||
    adorned ||
    Boolean(width),
  );
  const className = [
    'sw-field',
    size === 'xs' && 'sw-field-xs',
    size === 'lg' && fieldLgClass,
    numeric && fieldNumericClass,
    marksInvalid && 'sw-field-invalid',
    search && 'sw-field-search-field',
    variant === 'read-only' && 'sw-field-read-only',
    variant === 'title' && fieldTitleClass,
    variant === 'quiet' && fieldQuietClass,
    plain && fieldPlainClass,
    fieldValueToneClass(valueTone),
    changed && !marksInvalid && !warning && 'sw-field-changed',
    warning && !marksInvalid && 'sw-field-warning',
    width && 'sw-field-sized',
    width && fieldWidthClass(width),
  ]
    .filter(Boolean)
    .join(' ');
  // A search field hides its whole label element instead (see below).
  const labelHidden = labelVisuallyHidden && !search;
  const labelText = (
    <FieldLabelText
      eyebrow={variant === 'title'}
      label={label}
      required={required}
      requiredMark={requiredMark}
      size={size === 'xs' ? 'xs' : 'md'}
      visuallyHidden={labelHidden}
    />
  );

  if (
    !isValidElement<FieldControlProps>(children) ||
    typeof children.type !== 'string' ||
    !['input', 'select', 'textarea'].includes(children.type)
  ) {
    if (needsControl)
      throw new TypeError(
        'Field validation, adornments and width require one native input, select, or textarea child',
      );
    return (
      <Stack as="label" className={className} gap={labelHidden ? 0 : gap}>
        {labelText}
        {children}
      </Stack>
    );
  }

  if (adorned && children.type !== 'input')
    throw new TypeError('Field prefix and suffix require a native input child');

  const adornment: AdornedControlAria = adorned
    ? adornedControlAria(
        children.props,
        labelId,
        prefix ? prefixId : undefined,
        suffix ? suffixId : undefined,
      )
    : { labelledBy: children.props['aria-labelledby'] };
  const describedBy = [
    children.props['aria-describedby'],
    adornment.describedBy,
    description && !error ? descriptionId : null,
    error ? errorId : null,
  ]
    .filter(Boolean)
    .join(' ');
  const control = cloneElement(children, {
    id: children.props.id || controlId,
    'aria-describedby': describedBy || undefined,
    'aria-invalid': marksInvalid ? true : children.props['aria-invalid'],
    'aria-labelledby': adornment.labelledBy,
    required: required || children.props.required,
    ...(search
      ? {
          type: 'search',
          enterKeyHint: children.props.enterKeyHint ?? 'search',
          // Escape empties the box through onClear, the one clearing path
          // (WebKit and Blink would otherwise clear it themselves).
          onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
            children.props.onKeyDown?.(event);
            if (
              event.key === 'Escape' &&
              !event.defaultPrevented &&
              !event.currentTarget.readOnly &&
              event.currentTarget.value !== ''
            ) {
              event.preventDefault();
              onClear?.();
            }
          },
        }
      : {}),
  });
  const value = children.props.value;
  const hasText = value !== undefined && value !== null && String(value) !== '';

  return (
    <Stack as="div" className={className} gap={labelHidden ? 0 : gap}>
      {/* A search field's label is out of the flow, so the gap still sets
          a description or an error off the frame. A hidden label is out
          of it too, so the field's first line of text is its control's
          (what a baseline-aligned row lines up), not an empty label's. */}
      <label
        className={search || labelHidden ? 'sw-sr-only' : undefined}
        htmlFor={children.props.id || controlId}
        id={labelId}
      >
        {labelText}
      </label>
      {search ? (
        <SearchFrame
          clearLabel={clearLabel}
          leading={leading}
          onClear={onClear!}
          showClear={
            hasText && !children.props.disabled && !children.props.readOnly
          }
        >
          {control}
        </SearchFrame>
      ) : adorned ? (
        <FieldAdornment
          prefix={prefix}
          prefixId={prefixId}
          suffix={suffix}
          suffixId={suffixId}
          trailing={trailing}
          trailingWidth={trailingWidth}
        >
          {control}
        </FieldAdornment>
      ) : (
        control
      )}
      {/* The error replaces the hint on screen; it is a polite live region,
          not an alert, so a submit that finds several errors does not fire
          several alerts at once. */}
      {description && !error ? (
        <FieldDescription id={descriptionId} tone={descriptionTone}>
          {description}
        </FieldDescription>
      ) : null}
      <FieldErrorRegion
        className="sw-field-error"
        id={errorId}
        message={error}
      />
    </Stack>
  );
}
