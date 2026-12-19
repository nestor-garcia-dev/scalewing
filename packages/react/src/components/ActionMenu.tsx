'use client';

import { type ReactNode } from 'react';

import { type InlineAlign } from '../anchored-position.js';
import { cx } from '../class-names.js';
import {
  type ActionMenuTriggerAppearance,
  actionMenuTriggerAppearances,
  actionMenuTriggerIconClass,
  actionMenuTriggerTextClass,
} from '../css/css-action-menu-trigger.js';
import { ActionMenuButton } from './action-menu/ActionMenuButton.js';
import { assertActionMenu } from './action-menu/assert-action-menu.js';

export type ActionMenuAlign = InlineAlign;

export { actionMenuTriggerAppearances, type ActionMenuTriggerAppearance };

export type ActionMenuItem = {
  id: string;
  label: string;
  /**
   * The BCP 47 language of `label` when it is not the page's, such as
   * "English" on a Spanish page, so it is read in its own language.
   */
  lang?: string;
  onSelect: () => void;
  icon?: ReactNode;
  disabled?: boolean;
  destructive?: boolean;
  /**
   * A short current value at the command's end with a chevron, such as
   * "English" on a Language command that opens a choice: muted, read as
   * part of the command's name ("Language English"). The chevron is
   * decorative and points to the inline end. Meant for a short value; a
   * long one wraps between words. The command still runs like any other:
   * it opens no submenu, so a command that opens a dialog or a picker
   * says so in its label or what it opens.
   */
  detail?: string;
  /** The BCP 47 language of `detail` when it is not the page's. */
  detailLang?: string;
  /** Draws a hairline before the command, setting it apart from the ones above. */
  separatorBefore?: boolean;
};

export type ActionMenuProps = {
  label: string;
  items: readonly ActionMenuItem[];
  /**
   * A non-interactive block above the commands, such as who is signed in:
   * muted, set off by a hairline, outside the arrow-key order, and the
   * menu's description (`aria-describedby`), so it is read as the menu
   * opens. Text and other phrasing content, nothing focusable.
   */
  header?: ReactNode;
  trigger?: ReactNode;
  disabled?: boolean;
  /**
   * The trigger edge the menu lines up with: its inline start (default) or
   * its inline end, for a trigger that ends a card or row. Either way the
   * menu takes the other edge when the preferred one would leave the screen.
   */
  align?: ActionMenuAlign;
  /**
   * `text` draws the trigger as its words with a chevron after them, no
   * fill or outline until hovered or open, such as a person's name opening
   * their account menu; `icon` draws the `trigger` glyph alone in a round
   * quiet button with no chevron, such as a row's ••• menu, named by
   * `label` (an icon trigger needs a `trigger`); `framed` (the default) is
   * the small outlined control.
   */
  triggerAppearance?: ActionMenuTriggerAppearance;
};

export function ActionMenu({
  label,
  items,
  header,
  trigger,
  disabled = false,
  align = 'start',
  triggerAppearance = 'framed',
}: ActionMenuProps) {
  assertActionMenu({ items, trigger, triggerAppearance });
  return (
    <ActionMenuButton
      align={align}
      disabled={disabled}
      header={header}
      items={items}
      label={label}
      triggerClassName={cx(
        triggerAppearance === 'text' && actionMenuTriggerTextClass,
        triggerAppearance === 'icon' && actionMenuTriggerIconClass,
      )}
    >
      {triggerAppearance === 'text' ? (
        // One flex item, so mixed inline words keep their spaces.
        <span>{trigger ?? label}</span>
      ) : (
        (trigger ?? label)
      )}
    </ActionMenuButton>
  );
}
