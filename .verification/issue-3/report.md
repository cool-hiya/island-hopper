# Issue 3: Spec: Filter destinations by type

https://github.com/cool-hiya/island-hopper/issues/3

Open question, answered by the user: the status message does **not** announce anything when the filter changes.

Component tests are in `tests/component/DestinationFilter.test.tsx`, browser tests in `tests/e2e/filter.spec.ts`, screenshots in `screenshots/` (each as `-desktop.png` and `-small-screen.png`), videos in `video/`.

| Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- |
| 1. New page: All selected, six destinations | Met | test, runtime | component `starts with All selected and all six destinations`; `01-all-selected` |
| 2. Each type shows only its destinations, in order | Met | test, runtime | component `shows only the City / Coast / History / Mountains destinations`; `02-coast-trip-unchanged`, `08-keyboard-*` |
| 3. All shows six again in order | Met | test, runtime | component `shows all six again, in their usual order, when All is chosen`; `05-all-again` |
| 4. Trip and map unchanged while Nicosia is hidden | Met | test, runtime | component `leaves My Trip, the map and the status message alone` (checks stops, map markup and status while the card is hidden); `02-coast-trip-unchanged`, `05-all-again` |
| 5. Adding keeps the filter | Met | test, runtime | component `keeps the filter when a destination is added`; `03-added-still-coast` |
| 6. Removing or resetting keeps the filter | Met | test, runtime | component `keeps the filter when a stop is removed or the trip is reset`; `04-removed-still-coast`, `06-reset-still-coast` |
| 7. Reload selects All, trip stays | Met | test, runtime | e2e `a reload selects All and keeps the trip`; `07-after-reload` |
| 8. Keyboard and 320 px; names, focus, selected state | Met | test, runtime | e2e `every choice works with the keyboard only` and `every choice works at 320 px` (all five, no horizontal scrolling, `aria-pressed`); `08-keyboard-*`, `09-focus-and-selected` |
| 9. Existing tests pass, new tests cover 1-8, `verify` passes | Met | test, static | `verify.log`: `eslint . --max-warnings 0` and `tsc -b` without errors, `Tests 48 passed (48)`, `7 passed` |

## Files changed

- `src/components/DestinationList.tsx`: filter buttons and filtered list
- `src/index.css`: filter layout and selected style
- `tests/component/DestinationFilter.test.tsx`, `tests/e2e/filter.spec.ts`: new tests
- `tests/evidence/issue-3.spec.ts`: walkthrough

## Commands run

- `npm run verify` (before the change and after it)
- `npx vitest run` (the new component tests failed before the code existed, then all passed)
- `npm run evidence -- tests/evidence/issue-3.spec.ts` (run twice: the first screenshots caught a colour transition, so the walkthrough now turns animation off)

## Not verified

- No real screen reader was used. The selected state is checked through `aria-pressed`.
- The videos were recorded but not watched.
- Offline use was not tried. The change adds no network code or dependencies.
