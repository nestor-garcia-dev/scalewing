import { cx } from '../../class-names.js';
import { type SelectOption } from '../../select-list.js';
import { Badge } from '../Badge.js';

/**
 * An option with more than a label: the label over its muted description,
 * then the badge and the figure at the end, where the figures of a list line
 * up. The spaces between the parts are for the option's name, which reads
 * them in this order; the row draws its own gaps.
 */
export function SelectOptionDetail({ option }: { option: SelectOption }) {
  const { badge, description, end, label, muted } = option;
  return (
    <span className={cx('sw-select-detail', muted && 'sw-select-detail-muted')}>
      <span className="sw-select-detail-words">
        <span className="sw-select-detail-label">{label}</span>{' '}
        {description === undefined ? null : (
          <span className="sw-select-detail-description">{description}</span>
        )}
      </span>{' '}
      {badge ? (
        <Badge appearance="soft" size="sm" tone={badge.tone ?? 'neutral'}>
          {badge.label}
        </Badge>
      ) : null}{' '}
      {end === undefined ? null : (
        <span className="sw-select-detail-end">{end}</span>
      )}
    </span>
  );
}
