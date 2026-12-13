Scalewing request from Teisoro.

Status: accepted 2026-12-12 (Teisoro CAP-02, F-012 S09 the first wave's UX pass, task 4891, review item UX-23, owner-approved "Approve, build all"); staged as `@scalewing/react` 2.12.0.
Renderer: react
Missing surface: a finished `Steps` list whose last step, still open on its outcome, shows the done check: `Steps complete`. An extension of `Steps`, not a new component.
Why Box/Stack/Inline/Card/Text/Button/Field cannot do this: the back office's import ends on its Done step, which shows what was imported. It must stay `current` to stay open (a `done` step folds to one line), so it keeps a blue number while every step before it shows a green check, and the finished import does not read as finished.
Existing surface this might already be: `Step status="done"` (folds the outcome away); `Steps open` (opens every step, the outcome's included, but changes the whole flow). `TaskList` (the lane's close) needs no change: its rows are not open steps, so the consumer marks the last one `done` once the close is finished.
Workaround I almost used: `Steps open` on the last screen only.

## Accepted API (2026-12-12)

- `Steps` `complete?: boolean` (default `false`, unchanged). A finished list adds the generated class `sw-steps-complete` to its `ol`.
- In a finished list the `current` step keeps its fields open and its title size, but its marker is a done step's (the check on the success fill, no number) and its status word (`labels.done`) is read after its title, as a folded done step's is. A step in `error` keeps its "!"; the other statuses are unchanged.
- No new tokens or dependencies.

Evidence: `steps-complete.test.tsx` (every marker a check, the outcome still shown, the spoken word, unchanged without `complete`, `stepShowsCheck` and the rules); the Steps tests unchanged and passing; gallery "Steps" (an import finished).
