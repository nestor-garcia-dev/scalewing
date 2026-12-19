import { type SpacingStep } from '@scalewing/tokens';
import { type ReactNode } from 'react';

import { type FieldValueTone } from '../../css/css-field-read-only.js';
import { type FieldTrailingWidth } from '../../css/css-field-trailing.js';
import { type FieldWidth } from '../../css/css-field-width.js';
import { type RequiredMark } from '../FieldLabelText.js';
import { type FieldDescriptionTone } from './FieldDescription.js';
import { type FieldVariant } from './field-checks.js';

/**
 * `md` (default) is the form field. `xs` is toolbar chrome. `lg` is the one
 * value a screen is entered for, such as an amount tendered: the input a
 * step taller (56 px) with its value in title type, the label and messages
 * unchanged. `lg` needs one native `input` child and is not a search field
 * (a `TypeError` otherwise).
 */
export type FieldSize = 'xs' | 'md' | 'lg';

export type FieldProps = {
  children: ReactNode;
  gap?: SpacingStep;
  label: string;
  labelVisuallyHidden?: boolean;
  size?: FieldSize;
  description?: string;
  /**
   * `warning` draws `description` in the warning colour after a small alert
   * glyph, for a hint that needs the person but is not an error, such as a
   * value another row already has. It stays the control's description and
   * sets no invalid state; `error` still replaces it. Default `muted`; an
   * unknown tone throws a `RangeError`.
   */
  descriptionTone?: FieldDescriptionTone;
  error?: string;
  /**
   * Marks the control invalid (`aria-invalid` and the danger border) without
   * a message of its own, for a field whose error is shown elsewhere, such
   * as one message under a group of fields. Point the control's
   * `aria-describedby` at that message. `error` implies it. Passing
   * `invalid`, even `false` but not `undefined`, requires one native control
   * child from the first render.
   */
  invalid?: boolean;
  /**
   * Marks a value the person changed from a saved one, such as a field in a
   * correction: the control's border (or an adorned frame's) in the accent
   * color, thicker than the plain hairline, and its fill tinted with 12 % of
   * the accent, so a changed field reads apart from the focused one (focus
   * draws a ring and never tints). The value keeps 4.5:1 on the tint; while
   * a placeholder shows, the fill stays plain. It is a cue, not the record:
   * say what it was in `description` ("Was 25"). `invalid` and `error`
   * win. Like `invalid`, passing it, even `false` but not `undefined`,
   * requires one native control child from the first render.
   */
  changed?: boolean;
  /**
   * Marks a value that may be a mistake and is still taken, such as a case
   * ten times the last one: the control's border (or an adorned frame's) in
   * the warning color, thicker than the plain hairline, and its fill tinted
   * with 12 % of it. It is a cue, not the message: say what looks wrong in
   * words, in `description` (with `descriptionTone="warning"`) or beside the
   * field, where `aria-describedby` points. It never sets `aria-invalid`.
   * `invalid` and `error` win over it, and it wins over `changed`. Like
   * `invalid`, passing it, even `false` but not `undefined`, requires one
   * native control child from the first render.
   */
  warning?: boolean;
  required?: boolean;
  /**
   * `hidden` leaves out the label's " *" while the control stays required
   * (and announced so); `visible` (default) draws it.
   * When hidden, say in visible text which fields must be filled; a
   * placeholder alone is not enough.
   */
  requiredMark?: RequiredMark;
  /** Short text inside the control frame before the value, such as a currency sign. Not part of the value. */
  prefix?: string;
  /** Short text inside the control frame after the value, such as a unit. Not part of the value. */
  suffix?: string;
  /**
   * One control that belongs to the value, at the end of the same frame,
   * after the suffix, such as a `Select` of the unit a cost is typed in
   * ("34.25 /case"). It names itself, and a press on it never moves focus
   * to the input. A `Select` inside drops its own frame. Needs one native
   * `input` child on an `outlined` or `quiet` field (a `TypeError`
   * otherwise).
   */
  trailing?: ReactNode;
  /**
   * The room a trailing `Select` takes. `unit` (the default since 2.25.0,
   * when it was as wide as its longest option) is at least 5.75rem, enough
   * for a unit of about seven characters ("/unidad"), so in a column of
   * fields the figures end on one edge whatever units each row offers; a
   * longer one widens its own Select. It never asks for more than half the
   * field's `width`, so it lines a column up from `lg`, and at `xs`, `sm`
   * and `md` the Select is in practice as wide as its longest option.
   * `content` is that width everywhere: use it for a field with no `width`
   * in a narrow place, where the figure needs the room. Another kind of
   * trailing control keeps its own size. An unknown value throws a
   * `RangeError`.
   */
  trailingWidth?: FieldTrailingWidth;
  /**
   * `outlined` (default) is the labelled form field. `search` is a search
   * box: the label is not drawn (it stays the input's name), a `leading`
   * glyph sits at the frame's start, the input is `type="search"`, and a
   * clear button named `clearLabel` shows while the input holds text and
   * is enabled; it calls `onClear` (set the value to `''`) and puts focus
   * back in the input. Needs one native `input` child with a `value`.
   * `read-only` is a value shown in a form that the person cannot change
   * there, such as the email an invitation was sent to: the label above a
   * borderless box on the subtle fill, in the text colour, so it reads as
   * given rather than as a field to type in (and apart from a disabled
   * field's dashed edge). It keeps the native control, so the value is
   * still focusable, selectable and sent with the form. Needs one native
   * `input` or `textarea` child with `readOnly` and takes no prefix,
   * suffix, `error`, `invalid`, `changed` or `warning` (a `TypeError`
   * otherwise).
   * `title` is a name typed as the page's headline, such as a league's on
   * the page that starts it: an eyebrow label over the value in heading
   * type on one rule, with no box. Needs one native `input` child and takes
   * no prefix, suffix, size, width, `numeric`, `changed` or `warning` (a
   * `TypeError` otherwise).
   * `quiet` is a value that is already filled and rarely changed, many to a
   * page, such as each line's case size in a delivery: at rest the control
   * is a soft fill with no edge, so the one figure a person does change
   * stands out; under the pointer, with focus, marked `invalid`, `changed`
   * or `warning` it has the usual edge, and with the pointer or focus the
   * usual fill. Its size, type and touch target are the outlined field's.
   */
  variant?: FieldVariant;
  /**
   * A read-only value drawn as plain text: no fill and no edge, starting
   * under its label in the label's weight, on the text line of the inputs
   * beside it (the control keeps its height). For a figure worked out from
   * others, such as a cost or a margin, beside the fields it comes from,
   * where a box would read as one more field. Needs `variant="read-only"`
   * (a `TypeError` otherwise). Default `false`.
   */
  plain?: boolean;
  /**
   * The colour of a read-only value: `text` (default) or `warning`, the
   * warning ink (4.5:1 or more on the surface, the canvas and the subtle
   * fill in every palette), for a figure that needs a look but is not
   * wrong, such as a margin under its target. Colour is never the only
   * cue: a toned value needs a `description` that says why (usually with
   * `descriptionTone="warning"`), and forced colours draw it as text. It
   * sets no invalid state. Needs `variant="read-only"` (a `TypeError`
   * otherwise); an unknown tone throws a `RangeError`.
   */
  valueTone?: FieldValueTone;
  /** A search field's glyph at its start, such as a magnifier; hidden from assistive technology. */
  leading?: ReactNode;
  /** A search field's clear button name, such as "Clear search". */
  clearLabel?: string;
  /** Called by a search field's clear button; the consumer empties the value. */
  onClear?: () => void;
  /**
   * Caps the control's width at a Table column size (`xs` 4rem, `sm` 6rem,
   * `md` 8rem, `lg` 12rem, `xl` 16rem), at the start of the column and
   * never wider than it, so a short value such as a rate or a count does
   * not stretch across a form. The label and messages keep the column's
   * width. Left out, the control fills the column. It needs one native
   * text input, select or textarea child (a `TypeError` otherwise); an
   * unknown width throws a `RangeError`.
   */
  width?: FieldWidth;
  /**
   * The value is a figure, such as an amount or a count: tabular figures
   * ending at the control's inline end, as a numeric table cell draws its
   * own. In a `TableCell numeric` a field with a `width` also sits at the
   * column's end, so its edge lines up with the column's header and the
   * totals under it. It changes the drawing only: the input keeps its own
   * `inputMode` and value. It needs one native `input` child (a `TypeError`
   * otherwise). Default `false`.
   */
  numeric?: boolean;
};
