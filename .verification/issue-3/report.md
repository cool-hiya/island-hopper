# Report for issue 3

- Issue: Spec: Filter destinations by type (https://github.com/cool-hiya/island-hopper/issues/3)
- Pack: cool-hiya-delivery-pack v0.2.4
- Date: 2026-12-17

## Acceptance criteria

All rows below depend on the assumption that the status message does not announce a count (it is not a criterion, so no row changes); only criterion 4's "status stays as it is" touches it.

| # | Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- | --- |
| 1 | All selected, six shown on open | Met | test, runtime | `tests/component/App.test.tsx` "criterion 1"; `screenshots/1-all-selected-*.png` |
| 2 | Each type shows only its destinations in order | Met | test, runtime | "criterion 2" (checks Coast, City, History, Mountains, and that hidden cards are not in the page); `screenshots/2-4-coast-nicosia-hidden-*.png` |
| 3 | All restores six | Met | test, runtime | "criterion 3"; `screenshots/3-all-again-*.png` |
| 4 | Hidden Nicosia stays in My Trip and on the map; card shows in-trip again after All | Met | test, runtime | "criterion 4" checks trip list, stop count, map name and map marker while hidden, and the status text unchanged; `screenshots/2-4-coast-nicosia-hidden-*.png` shows My Trip and map with Nicosia while Coast is selected |
| 5 | Add keeps filter | Met | test, runtime | "criterion 5"; `screenshots/5-add-keeps-filter-*.png` shows Coast still selected after adding |
| 6 | Remove and reset keep filter | Met | test, runtime | "criterion 6"; `screenshots/6-remove-keeps-filter-*.png` |
| 7 | Reload gives All, trip kept | Met | test, runtime | "criterion 7" (component) and "the filter resets on reload while the trip stays" (e2e); `screenshots/7-after-reload-*.png` |
| 8 | Keyboard, 320 px, names, focus, selected state | Met | test, runtime | e2e "the destination filter works with the keyboard only" and "the filter at 320 CSS pixels wide" (all five choices by keyboard, focus outline present, one `aria-pressed=true`, no horizontal scroll); `screenshots/8-keyboard-focus-*.png`, `*-small-screen.png`, videos |
| 9 | Existing tests pass, new tests cover 1-8, verify passes | Met | static, test | `verify.log`: exit 0, 47 unit/component tests and 7 e2e tests passed; no existing test changed |

## Questions and answers

1. Should the status message announce how many destinations are shown? No answer. The user told the run to go on without one. Assumption: no announcement (FR-4 says the status message stays as it is). Recorded in `plan.md` and the ledger.

## Files changed

- `src/components/DestinationList.tsx`: filter state and five buttons (`role="group"`, `aria-pressed`).
- `src/index.css`: `.filter` styles (wrapping, selected background).
- `tests/component/App.test.tsx`, `tests/e2e/journey.spec.ts`: new tests only.
- `tests/evidence/issue-3.spec.ts`: walkthrough.
- `.verification/issue-3/`: evidence.

## Commands run

- `npm run verify` before changes: passed.
- `npm run verify` after changes, attempt 1: failed (my own test matched the map label); attempt 2: passed.
- `npm run evidence -- tests/evidence/issue-3.spec.ts`: passed, desktop and 320 px.

## Not verified

- Whether a count should be announced (open question, assumed no).
- Only Chromium was tested. Screen reader output was not tested; the selected state is exposed via `aria-pressed`, checked in tests.
- Criterion 2's "not read out" for hidden cards is checked by the cards being absent from the page, not with a screen reader.
