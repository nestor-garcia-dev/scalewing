import {
  Children,
  createContext,
  Fragment,
  isValidElement,
  type ReactElement,
  type ReactNode,
  useContext,
  useId,
} from 'react';

import { type TableRowNoteTone } from '../../css/css-table-row-note.js';
import { TableSelectCell } from './TableSelectCell.js';

/**
 * What a `TableRow` hands its first cell: a quiet line to draw under the
 * cell's own content, in a tone, and whether the row is nested under the
 * one above (its first cell indented).
 */
export type FirstCellParts = {
  note: ReactNode;
  noteTone: TableRowNoteTone;
  nested: boolean;
};

/**
 * The parts as a row hands them, with the note's claim: the first cell
 * (by its `useId`) to ask is the one that draws it, and asks again with
 * the same answer.
 */
type HandedParts = FirstCellParts & { claimNote: (cellId: string) => boolean };

/** A claim one cell wins, made anew each time the row renders. */
function noteClaim(): (cellId: string) => boolean {
  let owner: string | null = null;
  return (cellId) => {
    owner ??= cellId;
    return owner === cellId;
  };
}

const FirstCellContext = createContext<HandedParts | null>(null);

/**
 * The parts a row handed this cell, or null for any other cell, and
 * whether this cell draws the note. A row hands them to its first child;
 * should that child be a component that draws several cells, the first of
 * them to render takes the note and the others draw none, so the note's
 * words reach the page once. The claim is made during render through a
 * claim the row makes anew each render, keyed by the cell's `useId`, so a
 * cell rendered again (Strict Mode, or its own update) keeps its answer.
 */
export function useFirstCellParts(): {
  parts: FirstCellParts | null;
  drawsNote: boolean;
} {
  const parts = useContext(FirstCellContext);
  const id = useId();
  return { parts, drawsNote: parts !== null && parts.claimNote(id) };
}

/**
 * Stops a row's parts at the cell that took them, so a table inside that
 * cell starts with none.
 */
export function FirstCellBoundary({ children }: { children: ReactNode }) {
  return (
    <FirstCellContext.Provider value={null}>
      {children}
    </FirstCellContext.Provider>
  );
}

type Found = { done: boolean };

function isFragment(node: ReactNode): node is ReactElement<{
  children?: ReactNode;
}> {
  return isValidElement(node) && node.type === Fragment;
}

/**
 * Walks a row's children in order, into fragments, and wraps the first
 * cell that is not a select column (`TableSelectCell`) in `wrap`.
 */
function wrapFirst(
  children: ReactNode,
  wrap: (cell: ReactElement) => ReactNode,
  found: Found,
): ReactNode {
  return Children.map(children, (child) => {
    if (found.done || !isValidElement(child)) return child;
    if (isFragment(child))
      return (
        <Fragment key={child.key}>
          {wrapFirst(child.props.children, wrap, found)}
        </Fragment>
      );
    if (child.type === TableSelectCell) return child;
    found.done = true;
    return wrap(child);
  });
}

/**
 * A row's children with its first content cell (the first after a select
 * column) given `parts`; the other cells are left as they are.
 */
export function withFirstCellParts(
  children: ReactNode,
  parts: FirstCellParts,
): ReactNode {
  const handed: HandedParts = { ...parts, claimNote: noteClaim() };
  return wrapFirst(
    children,
    (cell) => (
      <FirstCellContext.Provider key={cell.key} value={handed}>
        {cell}
      </FirstCellContext.Provider>
    ),
    { done: false },
  );
}
