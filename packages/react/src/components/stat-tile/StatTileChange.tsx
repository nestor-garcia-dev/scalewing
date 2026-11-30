import { type SemanticColorKey } from '@scalewing/tokens';
import { type ReactNode } from 'react';

import { isBlankNode } from '../../blank-node.js';
import { cx } from '../../class-names.js';
import {
  type StatTileChangeDirection,
  statTileChangeDirections,
  type StatTileChangeTone,
  statTileChangeTones,
} from '../../css/css-stat-tile-change.js';
import { type StatTileTone } from '../../css/css-stat-tile.js';
import { isOneOf } from '../../is-one-of.js';
import { Text } from '../Text.js';

/**
 * How a figure moved against what it is compared with: the change in the
 * consumer's words, its sign included ("+12.4%", "−0.6 pts", "4 → 66
 * units"), an optional arrow for its direction, its tone, and muted words
 * after it ("vs $12,340 last year").
 */
export type StatTileChange = {
  value: ReactNode;
  /** Draws an arrow before the words; none when there is no direction to show. */
  direction?: StatTileChangeDirection;
  /** Colours the words and the arrow (default `default`, the text colour). */
  tone?: StatTileChangeTone;
  /** Muted words after the change; left out on a compact tile. */
  detail?: ReactNode;
};

/** The colour of a figure's or a change's words: the tone, or the accent's ink. */
export function statTileWordsColor(
  tone: StatTileChangeTone | StatTileTone,
  onAccent: boolean,
): SemanticColorKey {
  if (onAccent) return 'onAccent';
  return tone === 'default' ? 'text' : tone;
}

/** Refuses a change with no words, or a direction or tone it cannot draw. */
export function assertStatTileChange(where: string, change: StatTileChange) {
  if (isBlankNode(change.value))
    throw new RangeError(`StatTile ${where} value must not be empty`);
  if (
    change.direction !== undefined &&
    !isOneOf(statTileChangeDirections, change.direction)
  )
    throw new RangeError(
      `StatTile ${where} direction must be one of ${statTileChangeDirections.join(', ')}; received ${String(change.direction)}`,
    );
  if (change.tone !== undefined && !isOneOf(statTileChangeTones, change.tone))
    throw new RangeError(
      `StatTile ${where} tone must be one of ${statTileChangeTones.join(', ')}; received ${String(change.tone)}`,
    );
}

/**
 * A change line: the decorative arrow and the words in the change's tone,
 * then the muted detail. The words carry the sign, so the direction never
 * rests on the arrow or the colour alone. On a primary tile everything is
 * in the accent's ink.
 */
export function StatTileChangeLine({
  change,
  onAccent,
}: {
  change: StatTileChange;
  onAccent: boolean;
}) {
  return (
    <span className="sw-stat-tile-change">
      <Text
        as="span"
        className="sw-stat-tile-change-value"
        color={statTileWordsColor(change.tone ?? 'default', onAccent)}
        variant="caption"
      >
        {change.direction ? (
          <span
            aria-hidden="true"
            className={cx(
              'sw-stat-tile-arrow',
              `sw-stat-tile-arrow-${change.direction}`,
            )}
          />
        ) : null}
        {change.value}
      </Text>
      {isBlankNode(change.detail) ? null : (
        <Text
          as="span"
          className="sw-stat-tile-change-detail"
          color={onAccent ? 'onAccent' : 'muted'}
          variant="caption"
        >
          {change.detail}
        </Text>
      )}
    </span>
  );
}
