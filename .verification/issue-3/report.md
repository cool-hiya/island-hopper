# Delivery report: [Spec: Filter destinations by type](https://github.com/cool-hiya/island-hopper/issues/3)

- Pack: cool-hiya-delivery-pack 0.2.3
- Date: 2026-12-16

| # | Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- | --- |
| 1 | All selected, six shown on a new page | Met | test, runtime | `Filter.test.tsx`: "offers the choices in order, with All selected and all six destinations shown"; `screenshots/01-new-page-all-*.png` |
| 2 | Each type shows only its destinations, in order | Met | test, runtime | `Filter.test.tsx`: "shows only %s destinations, in their usual order" (four types); `screenshots/02-*.png` |
| 3 | All shows all six again | Met | test, runtime | `Filter.test.tsx`: "shows all six again, in order, when All is chosen"; `screenshots/03-all-again-*.png` |
| 4 | Hidden Nicosia stays in My Trip and on the map | Met | test, runtime | `Filter.test.tsx`: "keeps a hidden destination in My Trip and on the map"; `screenshots/04-nicosia-hidden-still-in-trip-*.png`, `04-nicosia-card-after-all-*.png` |
| 5 | Adding keeps the filter | Met | test, runtime | `Filter.test.tsx`: "stays selected when a shown destination is added"; `screenshots/05-added-coast-still-selected-*.png` |
| 6 | Removing or resetting keeps the filter | Met | test, runtime | `Filter.test.tsx`: "stays selected when a stop is removed and when the trip is reset"; `screenshots/06-*.png` |
| 7 | Reload selects All, trip stays | Met | test, runtime | `filter.spec.ts`: "a reload selects All again and keeps the trip"; `screenshots/07-*.png` |
| 8 | Keyboard and 320 px, names, focus, selected state | Met | test, runtime | `filter.spec.ts`: "every filter works by keyboard only, with visible focus", "all five filters fit and work"; `screenshots/08-*.png` and the `*-small-screen` shots; `video/`. Names and state are checked by role, name and `aria-pressed` |
| 9 | Existing tests pass, new tests cover 1-8, verify passes | Met | test, static | `verify.log`: lint and `tsc -b` ran without errors, "Tests  51 passed (51)", "9 passed"; no existing test file changed |

Also checked: FR-3, filtered-out cards are not reachable by Tab (`filter.spec.ts`: "filtered-out destinations cannot be reached by Tab"). FR-4, the status message is left as it is ("leaves the status message as it is, and announces nothing of its own"). FR-2, the selected background differs from a focused choice ("the selected choice has its own background, different from a focused one").

## Questions

- Should the status message announce how many destinations are shown? cool-hiya answered "No, no need to show" ([comment](https://github.com/cool-hiya/island-hopper/issues/3#issuecomment-7768424663)).

## Files changed

- `src/components/DestinationList.tsx`
- `src/index.css`
- `tests/component/Filter.test.tsx` (new)
- `tests/e2e/filter.spec.ts` (new)
- `tests/evidence/issue-3.spec.ts` (new)

## Commands run

- `npm run verify` (before any change, then `npm run verify > .verification/issue-3/verify.log 2>&1`)
- `npm run evidence -- tests/evidence/issue-3.spec.ts`
- `npm run lint`, `npm run typecheck`

The first recording caught buttons halfway through their colour fade, so the walkthrough now asks for reduced motion and was recorded again. The screenshots and video therefore don't show the 120 ms fade.

## Not verified

- No real screen reader was used. What is announced is inferred from roles, names and `aria-pressed`.
- Only Chromium was tested.
- The videos were recorded but not watched; only some screenshots were inspected by eye.
