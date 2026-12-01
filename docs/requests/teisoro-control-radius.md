Scalewing request from Teisoro.

Status: released in `@scalewing/react` 1.77.0 (PR #341; requested 2026-12-01; Teisoro CAP-01 F-020-S27 task 3760, the design pass, owner decision D-27).
Renderer: react
Missing surface: one public corner for fields, `--sw-control-radius`.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the design pass sets one shape per meaning (a field is a rounded rectangle, a choice a pill, a container a card). Each field's rule names `--sw-radius-sm` on its own, so a new field (the period picker) cannot say "a field's corner".
Existing surface this might already be: `--sw-radius-sm`, which is a step of the scale, not a role.
Teisoro use: every field in a toolbar row: Select, search, input, date field, the new PeriodPicker.

## API (2026-12-01)

- `--sw-control-radius`, declared in both schemes as `var(--sw-radius-sm)` (8 px, `controlRadiusStep` in `css-variables.ts`). A role over an existing step: no new token value, so `@scalewing/tokens` is unchanged.
- Native text controls (`controlSurface`: Field, the search frame, Stepper's count, PinField), Select's trigger, MultiSelect's trigger, DateField's input and its calendar entry read it. Their corner is unchanged (8 px), so nothing looks different today.

Evidence: `packages/react/src/control-radius.test.ts`.
