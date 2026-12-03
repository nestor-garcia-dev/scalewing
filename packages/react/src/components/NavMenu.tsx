'use client';

import { type FocusEvent, useEffect, useId, useRef, useState } from 'react';

import { cx } from '../class-names.js';
import { navMenuNewsClass } from '../css/css-nav-menu.js';
import { tabStop } from '../tab-stop.js';
import { NavMenuPanel } from './nav-menu/NavMenuPanel.js';
import { waitingWords } from './nav-menu/waiting.js';
import { type NavMenuItem } from './nav-menu/types.js';
import { assertNavItems } from './nav-items.js';

export type { NavMenuItem } from './nav-menu/types.js';

export type NavMenuProps = {
  /** The navigation's name, read after the trigger's word ("Navigation"). */
  label: string;
  /** Where the person is, the trigger's word, such as an area's name. */
  current: string;
  items: readonly NavMenuItem[];
  /**
   * Called for a plain press on an item, after the browser's own navigation
   * is prevented, so a client router moves instead. Without it the links
   * navigate. A press with a modifier key is always the browser's.
   */
  onNavigate?: (item: NavMenuItem) => void;
};

/**
 * A narrow header's navigation as one button: the word for where the person
 * is, with a chevron, opens the destinations as a full-width list under the
 * header, the rest of the page dimmed (a disclosure of links, not a
 * `menu`). A dot beside the word says that something waits at another
 * destination, and the button's name says what. Escape closes it with the
 * focus back on the button; a press on the dimmed page, a destination, or
 * focus leaving it closes it too.
 */
export function NavMenu({ current, items, label, onNavigate }: NavMenuProps) {
  assertNavItems('NavMenu', items);
  if (!label.trim() || !current.trim())
    throw new RangeError('NavMenu needs a nonempty label and current');
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();
  const waiting = waitingWords(items);

  // Escape wherever the focus is, and a press anywhere outside; the dimmed
  // page is the panel's own.
  useEffect(() => {
    if (!open) return;
    function onPointerDown(event: PointerEvent) {
      if (
        event.target instanceof Node &&
        !rootRef.current?.contains(event.target)
      )
        setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return;
      event.preventDefault();
      close();
    }
    document.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', onPointerDown);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', onPointerDown);
    };
  }, [open]);

  function close() {
    setOpen(false);
    triggerRef.current?.focus();
  }

  function onBlur(event: FocusEvent) {
    const next = event.relatedTarget;
    if (next instanceof Node && !rootRef.current?.contains(next))
      setOpen(false);
  }

  return (
    <div className="sw-nav-menu" onBlur={onBlur} ref={rootRef}>
      <button
        aria-controls={open ? panelId : undefined}
        aria-expanded={open}
        // The visible word first, then what it opens and what waits there.
        aria-label={[current, label, ...waiting.words].join(', ')}
        className="sw-nav-menu-trigger"
        onClick={() => setOpen(!open)}
        ref={triggerRef}
        tabIndex={tabStop}
        type="button"
      >
        {current}
        {waiting.tone ? (
          <span
            aria-hidden="true"
            className={cx(
              'sw-nav-menu-dot',
              waiting.tone !== 'danger' && navMenuNewsClass(waiting.tone),
            )}
          />
        ) : null}
      </button>
      {open ? (
        <NavMenuPanel
          id={panelId}
          items={items}
          label={label}
          onClose={close}
          onNavigate={onNavigate}
          triggerRef={triggerRef}
        />
      ) : null}
    </div>
  );
}
