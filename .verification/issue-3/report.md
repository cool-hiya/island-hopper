# Report for issue 3

- Issue: Spec: Filter destinations by type (https://github.com/cool-hiya/island-hopper/issues/3)
- Pack: cool-hiya-delivery-pack v0.2.5
- Date: 2026-12-18

## Acceptance criteria

| # | Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- | --- |
| 1 | New page: All selected, six shown | Met | test, runtime | `tests/component/App.test.tsx` "offers the five choices in order, with All selected and all six destinations shown"; screenshot `screenshots/c1-all-selected-{desktop,small-screen}.png` |
| 2 | Each type shows only its destinations, in order | Met | test, runtime | component test "shows only the destinations of the chosen type, in their usual order"; e2e "every filter choice works with the keyboard only"; screenshots `c2-*` |
| 3 | All restores six in order | Met | test, runtime | component test "shows all six again when All is chosen"; screenshot `c3-c4-all-nicosia-in-trip-*.png` |
| 4 | Hidden Nicosia stays in My Trip and on the map; shows "in My Trip" after All | Met | test, runtime | component test "leaves My Trip and the map unchanged while a trip stop is hidden" (checks stop list, count and map label); screenshot `c2-c4-coast-nicosia-hidden-trip-and-map-*.png` shows My Trip and the map with the Nicosia card hidden; `c3-c4-all-nicosia-in-trip-*.png` |
| 5 | Adding a shown destination keeps the filter | Met | test, runtime | component test "keeps the filter when a shown destination is added"; screenshot `c5-added-filter-still-coast-*.png` shows Coast still selected after adding |
| 6 | Remove or reset keeps the filter | Met | test, runtime | component tests "keeps the filter when a stop is removed" and "...when the trip is reset"; screenshots `c6-*` |
| 7 | Reload: All selected, six shown, trip kept | Met | test, runtime | e2e "a reload resets the filter to All and keeps the trip"; component test "does not save the filter..."; screenshot `c7-after-reload-*.png` |
| 8 | Keyboard only and 320 px: all five choices work, accessible names, visible focus, selected state announced | Met | test, runtime | e2e "every filter choice works with the keyboard only" (Tab, Enter, Space, Shift+Tab); e2e "the filter at 320 CSS pixels wide" (all five, no horizontal scroll); component test "can be operated with the keyboard alone"; choices are buttons in a labelled group with `aria-pressed`; screenshots `c8-keyboard-*` (desktop and small-screen) show the focus ring, and the selected choice's dark fill; video in `video/` |
| 9 | Existing tests pass, new tests cover 1-8, verify passes | Met | static, test | `verify.log`: "Test Files  3 passed (3)", "Tests  50 passed (50)", "7 passed" (e2e); exit 0. No existing test was changed, skipped or removed. |

## Questions and answers

- Should the status message announce how many destinations are shown when the filter changes? Answered by cool-hiya in https://github.com/cool-hiya/island-hopper/issues/3#issuecomment-7833323287: "No, no need". The filter does not touch the status message.

## Files changed

- `src/components/DestinationFilter.tsx` (new), `src/components/DestinationList.tsx`, `src/App.tsx`, `src/index.css`
- `tests/component/App.test.tsx`, `tests/e2e/journey.spec.ts`, `tests/evidence/issue-3.spec.ts`
- `.verification/issue-3/` (plan, tasks, ledger, verify.log, report, screenshots, video)

## Commands run

- `npm run test` (one failure from my own test, fixed)
- `npm run verify`: attempt 1 failed at lint (react-refresh warning on an exported constant), attempt 2 passed
- `npm run evidence -- tests/evidence/issue-3.spec.ts`: 2 passed (desktop, 320 px)

## Not verified

- Screen reader output was not heard; "announced as selected" rests on `aria-pressed` being present, checked in tests.
- Only Chromium was tested.
