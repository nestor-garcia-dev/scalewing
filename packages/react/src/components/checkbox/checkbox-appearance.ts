import {
  assertChoiceDensity,
  type ChoiceDensity,
} from '../../css/choice-row.js';

/**
 * How a Checkbox is drawn: `plain` (the box beside its words) or `tile`
 * (the box and its words inside a bordered tile that is one press target).
 */
export const checkboxAppearances = ['plain', 'tile'] as const;
export type CheckboxAppearance = (typeof checkboxAppearances)[number];

/**
 * Fails closed on a Checkbox it cannot draw: an unknown appearance or
 * density, a tile whose words are hidden (a tile is a press target named by
 * the words it draws), a compact tile (a tile keeps its own height), or a
 * tile or a box with hidden words beside a field (neither is a row on a
 * field's control line).
 */
export function assertCheckboxAppearance(
  appearance: CheckboxAppearance,
  labelVisuallyHidden: boolean,
  density: ChoiceDensity = 'comfortable',
  besideField = false,
): void {
  assertChoiceDensity('Checkbox', density);
  if (!(checkboxAppearances as readonly unknown[]).includes(appearance))
    throw new RangeError(`Unknown Checkbox appearance: ${String(appearance)}`);
  if (appearance === 'tile' && labelVisuallyHidden)
    throw new RangeError('A tile Checkbox draws its label');
  if (appearance === 'tile' && density === 'compact')
    throw new RangeError('A tile Checkbox takes no compact density');
  if (appearance === 'tile' && besideField)
    throw new RangeError('A tile Checkbox does not sit beside a field');
  if (labelVisuallyHidden && besideField)
    throw new RangeError('A Checkbox beside a field draws its label');
}
