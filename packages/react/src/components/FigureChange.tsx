import { type ReactNode } from 'react';

import { isBlankNode } from '../blank-node.js';
import { isBlankText } from '../blank-text.js';
import { cx } from '../class-names.js';
import {
  type FigureChangeDirection,
  figureChangeDirectionClass,
  figureChangeDirections,
  type FigureChangeVariant,
  figureChangeVariantClass,
  figureChangeVariants,
  figureChangeClass,
} from '../css/css-figure-change.js';
import { isOneOf } from '../is-one-of.js';

export type { FigureChangeDirection, FigureChangeVariant };
export {
  figureChangeDirections,
  figureChangeVariants,
} from '../css/css-figure-change.js';

/** What every variant takes: the old figure and an id. */
type FigureChangeBase = {
  /** The figure before, in the consumer's format ("14.40", "25%"). */
  from: ReactNode;
  /** Lets a field point its `aria-describedby` at a `was` line. */
  id?: string;
};

/**
 * Which way it moved, `up` in amber (warning) and `down` in green
 * (success), with its words (`directionLabel`, said first and not drawn,
 * such as "Up"), so it is never the colour alone; or neither, for a
 * change that is neither, drawn without a tone.
 */
type FigureChangeDirectionParts =
  | { direction: FigureChangeDirection; directionLabel: string }
  | { direction?: undefined; directionLabel?: undefined };

/**
 * Words said before the old and the new figure and not drawn, such as
 * "from" and "to", or "Regular" and "now", so assistive technology hears
 * each figure by name, not two numbers in a row.
 */
type FigureChangeSaid = { fromLabel: string; toLabel: string };

type FigureChangeTwoFigures = {
  /** The figure now. */
  to: ReactNode;
  wasLabel?: undefined;
};

/** `arrow` (the default): the old figure, an arrow and the new one, such as a cost in a table cell. */
type FigureChangeArrow = FigureChangeBase &
  FigureChangeTwoFigures &
  FigureChangeDirectionParts &
  FigureChangeSaid & { variant?: 'arrow' };

/** `struck`: the old figure struck through, then the new one in bold, such as a regular price before the price paid. */
type FigureChangeStruck = FigureChangeBase &
  FigureChangeTwoFigures &
  FigureChangeDirectionParts &
  FigureChangeSaid & { variant: 'struck' };

/** `was`: one line under a field that holds the new figure: its arrow, `wasLabel` and the old figure. */
type FigureChangeWas = FigureChangeBase &
  FigureChangeDirectionParts & {
    variant: 'was';
    /** The drawn word before the old figure, such as "was". */
    wasLabel: string;
    to?: undefined;
    fromLabel?: undefined;
    toLabel?: undefined;
  };

/**
 * One before-and-after figure. `arrow` and `struck` need `fromLabel` and
 * `toLabel`; `was` takes `wasLabel` instead. A direction always comes
 * with its words.
 */
export type FigureChangeProps =
  FigureChangeArrow | FigureChangeStruck | FigureChangeWas;

const upDownSigns: Record<FigureChangeDirection, string> = {
  up: '↑',
  down: '↓',
};

/** Refuses a change it cannot draw, or one whose direction is the colour alone. */
function assertFigureChange(props: FigureChangeProps): void {
  const { variant = 'arrow', direction } = props;
  if (!isOneOf(figureChangeVariants, variant))
    throw new RangeError(`Unknown FigureChange variant: ${String(variant)}`);
  if (isBlankNode(props.from))
    throw new RangeError('FigureChange from must not be empty');
  const was = variant === 'was';
  if (was !== isBlankNode(props.to))
    throw new RangeError(
      was
        ? 'A FigureChange was line takes no to: its field holds it'
        : `FigureChange ${variant} needs to`,
    );
  if (was !== (props.wasLabel !== undefined))
    throw new RangeError(
      'FigureChange wasLabel is for the was variant, and needed there',
    );
  if (was && isBlankText(props.wasLabel ?? ''))
    throw new RangeError('FigureChange wasLabel must not be blank');
  if (was && (props.fromLabel !== undefined || props.toLabel !== undefined))
    throw new RangeError(
      'A FigureChange was line takes no fromLabel or toLabel',
    );
  for (const label of [props.fromLabel, props.toLabel])
    if (label !== undefined && isBlankText(label))
      throw new RangeError(
        'FigureChange fromLabel and toLabel are nonempty when given',
      );
  // Two figures with no words before them would be read as bare numbers.
  if (!was && (props.fromLabel === undefined || props.toLabel === undefined))
    throw new RangeError(`FigureChange ${variant} needs fromLabel and toLabel`);
  if (direction !== undefined && !isOneOf(figureChangeDirections, direction))
    throw new RangeError(
      `Unknown FigureChange direction: ${String(direction)}`,
    );
  if ((direction === undefined) !== (props.directionLabel === undefined))
    throw new RangeError(
      'FigureChange direction and directionLabel come together',
    );
  if (props.directionLabel !== undefined && isBlankText(props.directionLabel))
    throw new RangeError('FigureChange directionLabel must not be blank');
}

/** Words for assistive technology only, with a space after them. */
function Said({ words }: { words: string | undefined }) {
  return words === undefined ? null : (
    <span className="sw-sr-only">{`${words} `}</span>
  );
}

/**
 * One before-and-after figure, inline, for a table cell, a product's own cell or
 * the line under a field. Its direction is in words (`directionLabel`, not
 * drawn), in the arrow and in its tone, never the colour alone. Every
 * figure and word is the consumer's. Blank figures or words, a missing or
 * stray part, or an unknown variant or direction throw a `RangeError`.
 */
export function FigureChange(props: FigureChangeProps) {
  assertFigureChange(props);
  const {
    variant = 'arrow',
    from,
    to,
    direction,
    directionLabel,
    wasLabel,
    fromLabel,
    toLabel,
    id,
  } = props;
  const className = cx(
    figureChangeClass,
    figureChangeVariantClass(variant),
    direction && figureChangeDirectionClass(direction),
  );
  if (variant === 'was')
    return (
      <span className={className} id={id}>
        <Said words={directionLabel} />
        {direction ? (
          <>
            <span aria-hidden="true" className="sw-figure-change-sign">
              {upDownSigns[direction]}
            </span>{' '}
          </>
        ) : null}
        {wasLabel} <span className="sw-figure-change-from">{from}</span>
      </span>
    );
  const Old = variant === 'struck' ? 's' : 'span';
  return (
    <span className={className} id={id}>
      <Said words={directionLabel} />
      <Said words={fromLabel} />
      <Old className="sw-figure-change-from">{from}</Old>{' '}
      {variant === 'arrow' ? (
        <>
          <span aria-hidden="true" className="sw-figure-change-sign">
            →
          </span>{' '}
        </>
      ) : null}
      <Said words={toLabel} />
      <span className="sw-figure-change-to">{to}</span>
    </span>
  );
}
