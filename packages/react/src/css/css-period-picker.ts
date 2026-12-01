import { chevronStroke } from './chevron.js';
import { quietFill } from './quiet-fill.js';
import { coarsePointerQuery, touchTarget } from './touch-target.js';

/*
 * A period picker is one field: a frame in the field's corner
 * (`--sw-control-radius`), hairline and glass fill, holding the optional
 * previous step, the trigger (the label in the text colour, the span muted,
 * a down chevron) and the optional next step, each step divided from the
 * trigger by the frame's hairline. Its height is the md or sm control's,
 * 44 px on a coarse pointer. A step at its end looks off (quiet chevron, no
 * hover) but stays focusable. Given more width than its words need (a
 * phone's Toolbar end), the frame and the trigger fill it, the chevron at
 * the trigger's end. The menu reuses Select's list; an option's span and
 * marker are muted after its label.
 */
export function cssPeriodPickerClasses(): string {
  return `.sw-period-picker {
  display: inline-flex;
  max-width: 100%;
  min-width: 0;
}

.sw-period-picker-frame {
  align-items: stretch;
  background-color: var(--sw-glass-fill);
  border: 1px solid var(--sw-color-border);
  border-radius: var(--sw-control-radius);
  box-sizing: border-box;
  display: inline-flex;
  flex: 1 1 auto;
  max-width: 100%;
  min-width: 0;
  overflow: clip;
}

.sw-period-picker-md .sw-period-picker-frame { min-height: var(--sw-control-md-min-height); }
.sw-period-picker-sm .sw-period-picker-frame { min-height: var(--sw-control-sm-min-height); }

.sw-period-picker-trigger,
.sw-period-picker-step {
  appearance: none;
  background: transparent;
  border: 0;
  color: var(--sw-color-text);
  cursor: pointer;
  font: inherit;
  margin: 0;
}

.sw-period-picker-trigger {
  align-items: center;
  display: inline-flex;
  flex: 1 1 auto;
  gap: var(--sw-space-3);
  justify-content: space-between;
  min-width: 0;
  padding-inline: var(--sw-control-md-padding-inline);
  text-align: start;
}

.sw-period-picker-sm .sw-period-picker-trigger { padding-inline: var(--sw-control-sm-padding-inline); }

.sw-period-picker-trigger::after {
  ${chevronStroke}
  content: '';
  flex: none;
  transform: translateY(-25%) rotate(45deg);
}

.sw-period-picker-shown {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.sw-period-picker-label { font-weight: 600; }

.sw-period-picker-span,
.sw-period-picker-marker {
  color: var(--sw-color-muted);
  font-variant-numeric: tabular-nums;
}

.sw-period-picker-marker { font-weight: 600; }

.sw-period-picker-step {
  align-items: center;
  display: inline-flex;
  flex: none;
  justify-content: center;
  width: var(--sw-control-sm-min-height);
}

.sw-period-picker-step::before {
  ${chevronStroke}
  content: '';
}

.sw-period-picker-previous { border-inline-end: 1px solid var(--sw-color-border); }
.sw-period-picker-next { border-inline-start: 1px solid var(--sw-color-border); }
.sw-period-picker-previous::before { transform: translateX(25%) rotate(135deg); }
.sw-period-picker-next::before { transform: translateX(-25%) rotate(-45deg); }
.sw-period-picker-previous:dir(rtl)::before { transform: translateX(-25%) rotate(-45deg); }
.sw-period-picker-next:dir(rtl)::before { transform: translateX(25%) rotate(135deg); }

.sw-period-picker-step[aria-disabled='true'] { cursor: not-allowed; }
.sw-period-picker-step[aria-disabled='true']::before { opacity: var(--sw-disabled-opacity); }

@media (hover: hover) {
  .sw-period-picker-trigger:hover,
  .sw-period-picker-step:not([aria-disabled='true']):hover { background: ${quietFill}; }
}

.sw-period-picker-trigger:focus-visible,
.sw-period-picker-step:focus-visible {
  outline: var(--sw-focus-ring-width) solid var(--sw-color-accent);
  outline-offset: calc(-1 * var(--sw-focus-ring-width));
}

.sw-period-picker-option { min-width: 0; }

@media ${coarsePointerQuery} {
  .sw-period-picker .sw-period-picker-frame { min-height: ${touchTarget}; }
  .sw-period-picker-step { width: ${touchTarget}; }
}

@media (forced-colors: active) {
  .sw-period-picker-frame { border-color: CanvasText; }
  .sw-period-picker-trigger::after,
  .sw-period-picker-step::before { border-color: ButtonText; }
  .sw-period-picker-step[aria-disabled='true']::before { border-color: GrayText; opacity: 1; }
  .sw-period-picker-trigger:focus-visible,
  .sw-period-picker-step:focus-visible { outline-color: Highlight; }
}`;
}

export function periodPickerClassCatalog(): string[] {
  return [
    'sw-period-picker',
    'sw-period-picker-sm',
    'sw-period-picker-md',
    'sw-period-picker-frame',
    'sw-period-picker-trigger',
    'sw-period-picker-shown',
    'sw-period-picker-label',
    'sw-period-picker-span',
    'sw-period-picker-marker',
    'sw-period-picker-option',
    'sw-period-picker-step',
    'sw-period-picker-previous',
    'sw-period-picker-next',
  ];
}
