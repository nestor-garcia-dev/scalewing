import { type WebButtonSize } from '../css/button-sizes.js';
import {
  type ButtonDisabledAppearance,
  buttonClassNames,
  buttonDisabledAppearances,
  type WebButtonVariant,
} from '../css/css-button.js';
import {
  edgedButtonVariants,
  strongEdgeClass,
} from '../css/button-variants.js';
import {
  type ButtonWidth,
  buttonWidthClass,
  buttonWidths,
} from '../css/css-button-width.js';
import { type ButtonEdge, buttonEdges } from '@scalewing/tokens';
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';

import { cx } from '../class-names.js';
import { isBlankText } from '../blank-text.js';
import { KeyCap } from './KeyCap.js';
import { tabStop } from '../tab-stop.js';

/** The web variants: the shared tiers plus `neutral`, `warning` and `outline`. */
export type ButtonVariant = WebButtonVariant;

export type { ButtonDisabledAppearance, ButtonEdge, ButtonWidth };
export type ButtonSize = WebButtonSize;

export type ButtonProps = Omit<
  ButtonHTMLAttributes<HTMLButtonElement>,
  'onClick' | 'type'
> & {
  children: ReactNode;
  onPress: () => void;
  /** `lg` is a page's one large action, such as a StepPage's. */
  size?: ButtonSize;
  type?: 'button' | 'submit' | 'reset';
  /**
   * `primary` (default), `secondary`, `tertiary`, `ghost`, `danger`,
   * `neutral`: a quiet grey fill in the text color, for an action beside the
   * primary that should not draw the eye, `warning`, or `outline`: a
   * hairline pill with no fill in the text color, the same in every
   * palette, for an action inside a table row or a list row (Remove, Edit,
   * Correct) with `size="sm"`.
   */
  variant?: ButtonVariant;
  /**
   * The edge of a `secondary` or an `outline` button: `hairline` (default),
   * or `strong`, 3:1 or more against the page and any card in every palette,
   * for one that is a page's main choice, such as a way to sign in. Any
   * other variant has no edge to draw, so `strong` there is a `TypeError`.
   * An attached or track `ButtonGroup` draws its own edges instead.
   */
  edge?: ButtonEdge;
  /**
   * How the button looks while `disabled`: `faded` (default) fades its
   * variant; `neutral` draws it on the quiet grey fill with muted words,
   * whatever its variant (a ghost or outline button, which has no fill,
   * still fades).
   */
  disabledAppearance?: ButtonDisabledAppearance;
  /**
   * `content` (default) is as wide as the words; `full` fills the
   * container, and in an Inline row the space its siblings leave, such as
   * an Edit beside a ••• menu.
   */
  width?: ButtonWidth;
  /**
   * The key that presses the button, as it is printed on the keyboard
   * ("F2", "Enter"): a small cap after the words, hidden from assistive
   * technology, so the button keeps its name. It also sets
   * `aria-keyshortcuts`, which announces the key; give that too where the
   * key's `KeyboardEvent.key` is not the printed word ("Esc" is `Escape`,
   * "Supr" is `Delete`). The consumer listens for the key.
   */
  keyHint?: string;
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(
    {
      children,
      className,
      disabled = false,
      disabledAppearance = 'faded',
      edge = 'hairline',
      keyHint,
      onPress,
      size = 'md',
      tabIndex,
      type = 'button',
      variant = 'primary',
      width = 'content',
      ...rest
    },
    ref,
  ) {
    if (
      !(buttonDisabledAppearances as readonly unknown[]).includes(
        disabledAppearance,
      )
    )
      throw new RangeError(
        `Unknown Button disabledAppearance: ${String(disabledAppearance)}`,
      );
    if (!buttonEdges.includes(edge))
      throw new RangeError(`Unknown Button edge: ${String(edge)}`);
    if (
      edge === 'strong' &&
      !(edgedButtonVariants as readonly ButtonVariant[]).includes(variant)
    )
      throw new TypeError(`A ${variant} Button has no edge to make strong`);
    if (!(buttonWidths as readonly unknown[]).includes(width))
      throw new RangeError(`Unknown Button width: ${String(width)}`);
    if (keyHint !== undefined && isBlankText(keyHint))
      throw new RangeError('Button keyHint is nonempty when given');
    return (
      <button
        ref={ref}
        aria-keyshortcuts={keyHint}
        className={cx(
          ...buttonClassNames({ size, variant, disabledAppearance }),
          buttonWidthClass(width),
          edge === 'strong' && strongEdgeClass,
          className,
        )}
        disabled={disabled}
        tabIndex={tabIndex ?? tabStop}
        type={type}
        {...rest}
        onClick={onPress}
      >
        {children}
        {keyHint ? <KeyCap aria-hidden="true">{keyHint}</KeyCap> : null}
      </button>
    );
  },
);
