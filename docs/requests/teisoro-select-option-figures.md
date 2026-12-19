# Options with figures, and a quiet Select

Status: implemented for the react 2.21.0 release.

Scalewing request from Teisoro (CAP-02/F-027, task 5300).

Renderer: react
Missing surface: `SelectOption` `description`, `end`, `badge` and `muted`; `Select` `variant="quiet"`. An extension of `Select`, not a new component.
Problem: each line of an order is bought from one of several vendors, and the choice is made on cost. A `Select` option is one string, so a cost is buried in it, the costs do not line up, and an old cost looks like a fresh one. Thirty framed selects down a page also shout over the one figure a person changes.
Existing surface this might already be: `Combobox` has a badge and a description, but it is a text box to search in and draws no figure; `ActionMenu` runs commands and holds no value.
Teisoro use: the vendor of each line on New order (`BoxRestock`, `BoxVendorPick`), and the unit of an invoice's cost.

## Accepted API

- `description?: string`, `end?: string`, `badge?: { label; tone? }`, `muted?: boolean` on an option. Read in the order label, description, badge, figure. The closed field shows the label and, muted, the figure, and is sized for the widest of them.
- A list with any detail is as wide as its words need, never narrower than the trigger.
- `variant?: 'outlined' | 'quiet'` (default `outlined`; `selectVariants`).
- A plain option, and a `Select` with none of these, draw as before.

Failure boundary: a blank detail or an unknown variant throws a `RangeError`; a `muted` option with no `description` throws a `TypeError`.

Evidence: `select-detail.test.tsx`; gallery "Quiet controls and options with figures"; `apps/gallery/e2e/quiet-controls.spec.ts`.
