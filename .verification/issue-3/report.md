# Report for issue 3

- Issue: Spec: Filter destinations by type (https://github.com/cool-hiya/island-hopper/issues/3)
- Pack: cool-hiya-delivery-pack v0.2.5
- Date: 2026-12-17

## Acceptance criteria

Screenshots are in `.verification/issue-3/screenshots/` (`-desktop` and `-small-screen` variants), videos in `video/`. Component tests: `tests/component/filter.test.tsx`. Browser tests: `tests/e2e/journey.spec.ts`. Both passed in `verify.log` (46 unit/component tests; 7 e2e tests).

| # | Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- | --- |
| 1 | New page: All selected, six shown | Met | test, runtime | component test "offers the five choices in order with All selected…"; `1-all-selected-*.png` |
| 2 | Each type shows only its cards in order | Met | test, runtime | component test "shows only the chosen type…"; `2-coast-nicosia-in-trip-*.png` (Coast). City, History and Mountains are covered by the test only |
| 3 | All restores six | Met | test, runtime | component test "shows all six again with All…"; `3-all-again-*.png` |
| 4 | Hidden Nicosia stays in My Trip and on the map; shows in-trip on All | Met | test, runtime | component test "keeps a hidden destination in My Trip and on the map" (checks Remove button, stop count and map name); `2-coast-nicosia-in-trip-*.png` shows My Trip and map with the card hidden; `3-all-again-*.png` |
| 5 | Adding keeps filter selected | Met | test, runtime | component test "keeps the filter when adding, removing and resetting"; `5-added-filter-stays-*.png` shows Coast still selected |
| 6 | Remove / reset keeps filter | Met | test, runtime | same component test; `6-removed-filter-stays-*.png` (reset is covered by the test only) |
| 7 | Reload: All selected, six shown, trip kept | Met | test, runtime | e2e "filter: a reload goes back to All and keeps the trip"; `7-after-reload-*.png` |
| 8 | Keyboard only and 320 px; names, focus, selected state | Met | test, runtime | e2e "every choice works with the keyboard only" and "filter at 320 CSS pixels wide…" (no horizontal scroll, all five in viewport); `aria-pressed` asserted; `8-keyboard-*-small-screen.png`, videos |
| 9 | Existing tests pass, new tests cover 1–8, verify passes | Met | static, test | `verify.log`: exit 0, 46 tests passed, 7 e2e passed; no existing test edited (new tests only appended) |

## Questions and answers

- "Should the status message announce how many destinations are shown when the filter changes?" Answered by cool-hiya: "No, don't show" (https://github.com/cool-hiya/island-hopper/issues/3#issuecomment-7805371955). Implemented as no announcement; the filter doesn't touch the status message (component test "leaves a showing status message alone").

## Files changed

- `src/App.tsx`, `src/components/DestinationList.tsx`, `src/data/destinations.ts`, `src/index.css`
- New: `src/components/DestinationFilter.tsx`
- Tests: `tests/component/filter.test.tsx`, `tests/e2e/journey.spec.ts` (appended), `tests/evidence/issue-3.spec.ts`
- Evidence: `.verification/issue-3/`

## Commands run

- `npm run verify` (before changes on main, and after; output in `verify.log`): passed
- `npm run evidence -- tests/evidence/issue-3.spec.ts`: 2 passed (desktop, small screen)

## Not verified

- Screen reader output was not listened to; selected state is checked via `aria-pressed` only.
- Filtered-out cards are removed from the DOM (not hidden by CSS), so they cannot be tabbed to or read; this is asserted by the component test counting buttons, not by a screen reader.
- Visible focus on the selected choice is seen in the 8-keyboard screenshots only; no automated contrast check.
