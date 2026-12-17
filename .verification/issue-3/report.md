# Report for issue 3

- Issue: Spec: Filter destinations by type (https://github.com/cool-hiya/island-hopper/issues/3)
- Pack: cool-hiya-delivery-pack v0.2.4
- Date: 2026-12-17

## Acceptance criteria

Tests: `C` = `tests/component/App.test.tsx` (describe "Destination filter"), `E` = `tests/e2e/journey.spec.ts`. Screenshots are in `.verification/issue-3/screenshots/` (`-desktop` and `-small-screen` variants), videos in `.verification/issue-3/video/`, both from `tests/evidence/issue-3.spec.ts`.

| # | Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- | --- |
| 1 | New page: All selected, six shown | Met | test, runtime | C "offers five choices in order, with All selected and all six destinations shown" passed in `verify.log`; `initial-all-*.png` |
| 2 | Coast / City / History / Mountains show only their cards, in order | Met | test, runtime | C "%s shows only its destinations, in their usual order" (4 cases); `coast-trip-and-map-kept-*.png`, `filter-city-*.png`, `filter-history-*.png`, `filter-mountains-*.png` |
| 3 | Back to All shows six in order | Met | test, runtime | C "shows all six again, in order, when All is chosen"; `back-to-all-*.png` |
| 4 | Nicosia in trip, Coast: card hidden, trip and map keep Nicosia; All shows "in My Trip" again | Met | test, runtime | C "keeps My Trip and the map the same while a trip stop is filtered out" checks trip list, stop count, map name and map number, not only the cards; `coast-trip-and-map-kept-*.png` shows My Trip and map with Nicosia hidden; `back-to-all-*.png` |
| 5 | Adding under a filter keeps it selected | Met | test, runtime | C "keeps the filter selected after adding a shown destination" (asserts `aria-pressed` after the add); `filter-kept-after-add-*.png` |
| 6 | Removing a stop or resetting keeps the filter | Met | test | C "keeps the filter selected after removing a stop and after resetting the trip" |
| 7 | Reload: All selected, six shown, trip kept | Met | test, runtime | E "the filter resets to All on reload, and the trip is kept"; C "does not save the filter between visits"; `after-reload-*.png` |
| 8 | Keyboard only and 320 px: any filter works, clear names, visible focus, selected state announced | Met | test, runtime | E "every filter choice works with the keyboard only" (all four types plus All); E "all five choices fit without horizontal scrolling and each works" (320 px, all five choices); C "can be used with the keyboard only"; `aria-pressed` and group name asserted in C; `keyboard-city-focused-*.png` shows filled selected vs outlined focus; `*-small-screen.png` |
| 9 | Existing tests pass, new tests cover 1-8, `npm run verify` passes | Met | static, test | `verify.log`: lint, type-check, 53 unit/component tests, build, 7 browser tests all pass; no existing test was changed |

The answer to the open question (below) is "No", which matches FR-4, so no `assumption-bound` marks are needed.

## Questions and answers

1. Should the status message announce how many destinations are shown when the filter changes? Answered by cool-hiya: "No, don't show" in https://github.com/cool-hiya/island-hopper/issues/3#issuecomment-7805371955. Implemented: the filter never touches the status message; component test "does not change the status message when the filter changes".

## Files changed

- `src/App.tsx`: `filter` state, default All, not persisted.
- `src/components/DestinationList.tsx`: five-button group (`aria-pressed`), filters the rendered cards.
- `src/index.css`: wrapping button row, filled selected style, focus offset.
- `tests/component/App.test.tsx`, `tests/e2e/journey.spec.ts`: new tests, existing ones untouched.
- `tests/evidence/issue-3.spec.ts`: walkthrough for the screenshots and videos.

## Commands run

- `npm run verify` (saved to `verify.log`): first attempt failed on a lint warning (exported constant in a component file), fixed; later runs passed. Re-run after a CSS specificity fix found in a screenshot.
- `npm run evidence -- tests/evidence/issue-3.spec.ts`: desktop and 320 px, passed.

## Not verified

- Screen reader output was not tried with a real screen reader. `aria-pressed`, the group name and removal of filtered cards from the DOM are asserted in tests only.
- In the screenshots, the orange outline on Coast is the evidence `highlight()` overlay and the pale Mountains button is the mouse hover state, not part of the feature.
