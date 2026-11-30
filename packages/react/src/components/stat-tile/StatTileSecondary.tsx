import { type ReactNode } from 'react';

import { isBlankNode } from '../../blank-node.js';
import { Text } from '../Text.js';
import {
  assertStatTileChange,
  type StatTileChange,
  StatTileChangeLine,
} from './StatTileChange.js';

/**
 * A second figure under the tile's first, below a hairline, such as a
 * margin under a total: its own optional label, the figure, a change line
 * and a caption.
 */
export type StatTileSecondary = {
  label?: ReactNode;
  value: ReactNode;
  change?: StatTileChange;
  /** Muted words under it; left out on a compact tile. */
  caption?: ReactNode;
};

export function assertStatTileSecondary(secondary: StatTileSecondary) {
  if (isBlankNode(secondary.value))
    throw new RangeError('StatTile secondary value must not be empty');
  if (secondary.change)
    assertStatTileChange('secondary change', secondary.change);
}

export function StatTileSecondaryBlock({
  onAccent,
  secondary,
}: {
  secondary: StatTileSecondary;
  onAccent: boolean;
}) {
  const muted = onAccent ? 'onAccent' : 'muted';
  return (
    <span className="sw-stat-tile-secondary">
      {isBlankNode(secondary.label) ? null : (
        <Text
          as="span"
          className="sw-stat-tile-secondary-label"
          color={muted}
          variant="caption"
        >
          {secondary.label}
        </Text>
      )}
      <Text
        as="span"
        className="sw-stat-tile-secondary-value"
        color={onAccent ? 'onAccent' : 'text'}
        variant="label"
      >
        {secondary.value}
      </Text>
      {secondary.change ? (
        <StatTileChangeLine change={secondary.change} onAccent={onAccent} />
      ) : null}
      {isBlankNode(secondary.caption) ? null : (
        <Text
          as="span"
          className="sw-stat-tile-caption"
          color={muted}
          variant="caption"
        >
          {secondary.caption}
        </Text>
      )}
    </span>
  );
}
