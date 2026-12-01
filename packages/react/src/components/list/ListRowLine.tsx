import { isBlankText } from '../../blank-text.js';
import { cx } from '../../class-names.js';
import {
  type ListGroupColumn,
  type ListRowCell,
  type ListRowFact,
} from '../../list-line.js';

type ListRowLineProps = {
  /** The id a pressable row is described by. */
  id: string;
  facts?: readonly ListRowFact[];
  cells?: readonly ListRowCell[];
  columns: readonly ListGroupColumn[] | null;
};

/**
 * A row's line under its title, across the whole row: up to three
 * labelled facts in three fixed columns (a muted label over its value), or
 * one cell per column of the group's pinned header, each read after its
 * column's hidden label ("Avg 25.4").
 */
export function ListRowLine({ id, facts, cells, columns }: ListRowLineProps) {
  if (facts !== undefined)
    return (
      <span className="sw-list-row-facts" id={id}>
        {facts.map((fact, index) => (
          <span className="sw-list-row-fact" key={`${fact.label}-${index}`}>
            <span className="sw-list-row-fact-label">{fact.label} </span>
            <span
              className={cx(
                'sw-list-row-fact-value',
                fact.tone && `sw-list-row-value-${fact.tone}`,
              )}
            >
              {fact.value}
            </span>
          </span>
        ))}
      </span>
    );
  if (cells === undefined || columns === null) return null;
  return (
    <span
      className={cx('sw-list-row-cells', `sw-list-columns-${columns.length}`)}
      id={id}
    >
      {cells.map((cell, index) => {
        const className = cx(
          'sw-list-row-cell',
          columns[index]!.align === 'start' && 'sw-list-cell-start',
          cell.tone && `sw-list-row-value-${cell.tone}`,
        );
        // A blank cell keeps its column's place and says nothing.
        if (isBlankText(cell.value))
          return <span aria-hidden="true" className={className} key={index} />;
        return (
          <span className={className} key={index}>
            <span className="sw-sr-only">{columns[index]!.label} </span>
            {cell.value}
          </span>
        );
      })}
    </span>
  );
}
