import { type ReactNode } from 'react';

/**
 * Words a component has nothing to draw for: nothing, `false`, or a string
 * of only spaces. Other nodes (an element, a number) count as words.
 */
export function isBlankNode(node: ReactNode): boolean {
  return (
    node === undefined ||
    node === null ||
    node === false ||
    (typeof node === 'string' && node.trim() === '')
  );
}
