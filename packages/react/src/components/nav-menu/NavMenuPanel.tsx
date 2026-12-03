'use client';

import { type RefObject, useRef } from 'react';

import { tabStop } from '../../tab-stop.js';
import { plainPress } from '../link-press.js';
import { navItemAriaCurrent } from '../nav-items.js';
import { NavCount } from '../NavCount.js';
import { type NavMenuItem } from './types.js';
import { usePanelBelow } from './use-panel-below.js';

type NavMenuPanelProps = {
  id: string;
  items: readonly NavMenuItem[];
  label: string;
  onClose: () => void;
  onNavigate: ((item: NavMenuItem) => void) | undefined;
  triggerRef: RefObject<HTMLButtonElement | null>;
};

/** The open list under the header, and the dimmed page that closes it. */
export function NavMenuPanel({
  id,
  items,
  label,
  onClose,
  onNavigate,
  triggerRef,
}: NavMenuPanelProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  usePanelBelow(panelRef, triggerRef);
  return (
    <div className="sw-nav-menu-panel" id={id} ref={panelRef}>
      <nav aria-label={label} className="sw-nav-menu-nav">
        <ul className="sw-nav-menu-list">
          {items.map((item) => (
            <li key={item.id}>
              <a
                aria-current={navItemAriaCurrent(item.current)}
                className="sw-nav-menu-link"
                href={item.href}
                onClick={(event) => {
                  if (!plainPress(event)) return;
                  // Focus goes back to the button first, so a dialog the
                  // move opens returns there.
                  onClose();
                  if (!onNavigate) return;
                  event.preventDefault();
                  onNavigate(item);
                }}
                tabIndex={tabStop}
              >
                <span>{item.label}</span>
                {item.count !== undefined ? (
                  <NavCount
                    count={item.count}
                    countLabel={item.countLabel}
                    tone={item.countTone}
                  />
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      {/* For the pointer only: Escape and focus leaving close it as well. */}
      <div aria-hidden="true" className="sw-nav-menu-scrim" onClick={onClose} />
    </div>
  );
}
