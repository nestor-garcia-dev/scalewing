import { cx } from '../../class-names.js';
import { type SelectOption } from '../../select-list.js';

/**
 * The closed trigger's text: the current label, stacked in one grid cell
 * over a hidden copy of every option's label, so the trigger is as wide as
 * its longest option, as a native select is, and does not change width when
 * the value changes, including to or from the placeholder. The copies are
 * drawn from `data-label` by generated CSS, so they are neither text content
 * nor in the accessibility tree. An option's figure (`end`) follows its
 * label, muted.
 */
export function SelectValue({
  end,
  options,
  placeholder,
  text,
  textIsPlaceholder,
}: {
  /** The chosen option's figure. */
  end?: string;
  options: readonly SelectOption[];
  placeholder?: string;
  text: string;
  textIsPlaceholder: boolean;
}) {
  const words: Pick<SelectOption, 'label' | 'end'>[] = [...options];
  if (placeholder !== undefined) words.push({ label: placeholder });
  return (
    <span className="sw-select-value">
      <span
        className={cx(
          'sw-select-value-text',
          textIsPlaceholder && 'sw-select-placeholder',
          end !== undefined && 'sw-select-value-figured',
        )}
      >
        <span className="sw-select-value-label">{text}</span>
        {end === undefined ? null : (
          <>
            {' '}
            <span className="sw-select-value-end">{end}</span>
          </>
        )}
      </span>
      {words.map((sizer, index) => (
        <span
          aria-hidden="true"
          className={cx(
            'sw-select-value-sizer',
            sizer.end !== undefined && 'sw-select-value-figured',
          )}
          data-end={sizer.end}
          data-label={sizer.label}
          key={index}
        />
      ))}
    </span>
  );
}
