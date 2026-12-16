# Delivery report: issue #3

**[Spec: Filter destinations by type](https://github.com/cool-hiya/island-hopper/issues/3)**

Branch `own-pack-issue-3-run-0`. Clarification answered in this session: changing the filter **does not announce** how many destinations are shown.

## Acceptance criteria

Test files: `tests/component/filter.test.tsx` (component), `tests/e2e/filter.spec.ts` (browser), `tests/unit/filter.test.ts` (unit). Screenshots are in `screenshots/`, each as `-desktop.png` and `-small-screen.png`. All tests named here passed in `verify.log` (56 unit and component tests, 9 browser tests).

| Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- |
| 1. New page: All selected, six shown | Met | test, runtime | component "starts on All with the five choices in order and all six destinations"; `1-opening-all` |
| 2. Each type shows only its places, in order | Met | test, runtime | component "%s shows only its destinations and is the only selected choice" (four types); unit "%s shows its destinations in their usual order"; `4-coast-trip-and-map-unchanged`, `8-keyboard-*` |
| 3. All restores six in order | Met | test, runtime | component "shows all six again, in order, when All is chosen"; `3-all-again` |
| 4. Trip and map unchanged while Nicosia is hidden | Met | test, runtime | component "keeps My Trip, the map and the status message while a stop is filtered out" (stops, map name and number, status, then the card on All); `4-coast-trip-and-map-unchanged`, `3-all-again` |
| 5. Adding keeps the filter | Met | test, runtime | component "keeps the filter when a shown destination is added"; `5-added-filter-kept` |
| 6. Removing and resetting keep the filter | Met | test, runtime | component "keeps the filter when a stop is removed and when the trip is reset"; `6-removed-filter-kept`, `6-reset-filter-kept` |
| 7. Reload: All, six shown, trip kept | Met | test, runtime | browser "a reload returns to All and keeps the trip"; component "does not save the filter: the next visit starts on All with the trip kept"; `7-after-reload` |
| 8. Keyboard only and 320 px; names, focus, selected state | Met | test, runtime | browser "every filter can be chosen with the keyboard only, with visible focus", "every filter fits and works without horizontal scrolling", "the selected choice has its own background, unlike a focused one"; names and `aria-pressed` are asserted by role; `8-keyboard-*`, `8-focused-vs-selected`. Not tried with a real screen reader (see below) |
| 9. Existing tests pass, new tests cover 1–8, verify passes | Met | test, static | `verify.log`: `Test Files 5 passed (5)`, `Tests 56 passed (56)`, `9 passed`; `eslint . --max-warnings 0` and `tsc -b` ran with no errors. No existing test file was edited |

Edge cases: choosing the selected filter again (component "changes nothing when the selected choice is chosen again"); hidden cards skipped by Tab (browser "hidden cards cannot be reached with Tab").

## Files changed

- `src/lib/filter.ts` (new)
- `src/components/DestinationFilter.tsx` (new)
- `src/components/DestinationList.tsx`
- `src/App.tsx`
- `src/index.css`
- `tests/unit/filter.test.ts`, `tests/component/filter.test.tsx`, `tests/e2e/filter.spec.ts` (new)
- `tests/evidence/issue-3.spec.ts` (new)
- `.verification/issue-3/`

No new dependencies and no new network requests.

## Commands run

- `gh issue view 3 --json number,title,body,url`
- `npm run verify` on the untouched code: passed (39 unit and component tests, 4 browser tests)
- `git switch -c issue-3`, later renamed to `own-pack-issue-3-run-0`
- `npm run verify > .verification/issue-3/verify.log 2>&1`: passed; run again after a small test change, passed
- `npm run evidence -- tests/evidence/issue-3.spec.ts`: passed; run again with reduced motion, because the first screenshots caught a button mid colour fade

## Not verified

- **Screen reader:** no real screen reader was used. Names, the selected state and the removal of hidden cards were checked through the accessibility roles and attributes.
- **Other browsers:** only Chromium.
- **Offline:** not tested separately; the change adds no requests.
- **Videos:** recorded by the walkthrough, not watched.
- **Look:** the pill style and placement are not specified in the issue. They were proposed to the author in the session, who answered the clarification and raised no objection.
