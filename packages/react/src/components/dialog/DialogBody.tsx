import { type ReactNode, useLayoutEffect, useRef } from 'react';

import { dialogBodyClass } from '../../css/css-dialog-tabbed.js';

type DialogBodyProps = {
  /** What the content shows; a new one scrolls it back to its top. */
  scrollKey: string | undefined;
  children: ReactNode;
};

/**
 * The content of a dialog with `tabs`, the one part that scrolls. When
 * `scrollKey` changes (a new tab), it scrolls back to its top before the
 * new content is painted.
 */
export function DialogBody({ children, scrollKey }: DialogBodyProps) {
  const node = useRef<HTMLDivElement>(null);
  const shown = useRef(scrollKey);
  useLayoutEffect(() => {
    if (shown.current === scrollKey) return;
    shown.current = scrollKey;
    if (node.current) node.current.scrollTop = 0;
  }, [scrollKey]);
  return (
    <div ref={node} className={dialogBodyClass}>
      {children}
    </div>
  );
}
