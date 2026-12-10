import { type ReactNode, useSyncExternalStore } from 'react';
import { createPortal } from 'react-dom';

import { labelPrintClass } from '../../css/css-label-sheet.js';

const noChange = () => () => undefined;

/**
 * The sheet's copy that prints alone: at the end of `body`, hidden on
 * screen and from assistive technology, in the light theme. While it is
 * there, printing the document prints it and nothing else (the generated
 * print rules). Nothing is drawn on the server.
 */
export function PrintCopy({ children }: { children: ReactNode }) {
  const client = useSyncExternalStore(
    noChange,
    () => true,
    () => false,
  );
  if (!client) return null;
  return createPortal(
    <div aria-hidden="true" className={labelPrintClass} data-theme="light">
      {children}
    </div>,
    document.body,
  );
}
