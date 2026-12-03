import { type HTMLAttributes } from 'react';

import { cx } from '../class-names.js';
import { keyCapClass } from '../css/css-key-cap.js';

export type KeyCapProps = HTMLAttributes<HTMLElement> & {
  /** The key as it is printed on it, such as "F2", "Enter" or "↵". */
  children: string;
};

/**
 * A keyboard key drawn as a small cap (a `kbd`), for a hint in a line of
 * words ("Press F2 to find one") or at a row's end. It is read as its
 * words; pass `aria-hidden` where the key is said another way. A Button
 * takes its key as `keyHint` instead.
 */
export function KeyCap({ className, ...rest }: KeyCapProps) {
  return <kbd className={cx(keyCapClass, className)} {...rest} />;
}
