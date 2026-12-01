import { useId } from 'react';

import { isBlankNode } from '../../blank-node.js';
import { type FigureStripColumn } from '../../figure-strip-input.js';
import { StatTileChangeLine } from '../stat-tile/StatTileChange.js';
import { Text } from '../Text.js';

/**
 * One column: the label (with its muted span), the figure, the change line
 * and the secondary row, each on its own grid row so every column's rows
 * line up. The column is a group named by its label.
 */
export function FigureStripCell({ column }: { column: FigureStripColumn }) {
  const labelId = useId();
  const { secondary } = column;
  return (
    <div
      aria-labelledby={labelId}
      className="sw-figure-strip-column"
      role="group"
    >
      <Text
        as="span"
        className="sw-figure-strip-label"
        color="muted"
        id={labelId}
        variant="label"
      >
        {column.label}
        {isBlankNode(column.span) ? null : (
          <>
            {' '}
            <span className="sw-figure-strip-span">· {column.span}</span>
          </>
        )}
      </Text>
      <Text as="strong" className="sw-figure-strip-value" variant="heading">
        {column.value}
      </Text>
      {column.change ? (
        <span className="sw-figure-strip-change">
          <StatTileChangeLine change={column.change} onAccent={false} />
        </span>
      ) : null}
      {secondary ? (
        <span className="sw-figure-strip-secondary">
          <Text
            as="span"
            className="sw-figure-strip-secondary-label"
            color="muted"
            variant="caption"
          >
            {secondary.label}
          </Text>
          {(secondary.values ?? []).map((value, index) => (
            <Text
              as="span"
              className="sw-figure-strip-secondary-value"
              key={index}
              variant="caption"
            >
              {value}
            </Text>
          ))}
          {secondary.change ? (
            <StatTileChangeLine change={secondary.change} onAccent={false} />
          ) : null}
        </span>
      ) : null}
    </div>
  );
}
