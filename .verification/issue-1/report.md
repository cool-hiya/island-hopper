# Report: issue #1, 🏝️ Trip postcard: send greetings from your island hop

- Issue: https://github.com/cool-hiya/island-hopper/issues/1
- Branch: `issue-1`
- Run: Claude Code (`/deliver-item 1`), 2026-12-08, Windows 11, Chromium (Playwright 1.65.1)
- Decision on the **[NEEDS CLARIFICATION]** item, made by the user before implementation: the emoji line is decoration and is hidden from screen readers (`aria-hidden="true"`). The copied text still includes it.

## Acceptance criteria

The component and unit tests live in `tests/component/App.test.tsx` (`Trip postcard` block) and `tests/unit/postcard.test.ts`. Vitest prints totals only, so their pass is shown by `verify.log` lines 21–22 (`Test Files 4 passed`, `Tests 51 passed`). Browser tests are listed by name in `verify.log` lines 47–56. Screenshots are in `screenshots/` (`-desktop` and `-small-screen` = 320 px), and videos in `video/`.

| # | Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- | --- |
| 1 | No **Write my postcard** button for an empty trip; the button appears in My Trip with at least one stop | Met | test, runtime | component: *offers Write my postcard only when the trip has stops*; e2e: *writes and copies the example postcard* (checks the button count is 0 when empty; `verify.log` l.51); screenshots `ac1-empty-trip-no-button-*`, `ac1-button-appears-*` |
| 2 | Nicosia, Troodos, Paphos gives exactly the example, line by line; one stop gives **1 stop, 0 regrets.** | Met | test, runtime | unit: *writes the example postcard for Nicosia, Troodos and Paphos*, *uses the singular sign-off for one stop*; component: *writes the example postcard line by line, with a heading*, *uses the singular sign-off for one stop*; e2e: *writes and copies the example postcard* (visible lines and clipboard; l.51); screenshot `ac2-example-postcard-*` |
| 3 | An open postcard updates straight away on add, remove and reorder; it closes when the trip becomes empty | Met | test, runtime | component: *keeps the open postcard in step with the trip*, *closes the postcard when the trip becomes empty*, *closes the postcard when the trip is reset*; screenshots `ac3-postcard-updates-*`, `ac3-empty-trip-closes-*` |
| 4 | **Copy postcard** puts the text on the clipboard and announces **Postcard copied.**; on failure it announces **Couldn't copy. Select the text and copy it yourself.** | Met | test, runtime | component: *copies the postcard and announces it, again on a second press* (also covers the "press twice" edge case), *announces when copying fails*; e2e: real Chromium clipboard read in *writes and copies the example postcard* (l.51); screenshot `ac4-postcard-copied-*` |
| 5 | After a reload, the postcard is closed and the trip is still there | Met | test, runtime | e2e: *a reload closes the postcard but keeps the trip* (l.52); component: *does not save the postcard between visits*; screenshot `ac5-after-reload-*` |
| 6 | Keyboard only, or 320 px: open and copy the postcard; clear accessible names; the postcard has a heading | Met | test, runtime | e2e: *the postcard can be opened and copied with the keyboard only* (l.50); *at 320 CSS pixels wide › a postcard of all six destinations fits and can be copied* (scrollWidth ≤ 320, route inside the viewport; l.54). All queries use role and accessible name (`Write my postcard`, `Copy postcard`, an `h3` heading *Greetings from Cyprus!*). Screenshot `ac6-six-stops-keyboard-small-screen.png`, video `video/*-small-screen.webm` |
| 7 | Existing tests still pass, new tests cover the postcard, `npm run verify` passes | Met | static, test | `verify.log`: lint l.6–7 and typecheck l.11 with no errors; `Tests 51 passed` l.22; build l.39; `8 passed` l.56 (the 4 existing `journey.spec.ts` tests plus the 4 new ones). `npm run verify` exited 0. No existing test was changed, skipped or removed. |

## Files changed

- `src/lib/postcard.ts` (new): builds the postcard from the stops in trip order
- `src/components/Postcard.tsx` (new): postcard section, heading, hidden emoji line, Copy postcard button
- `src/components/TripPanel.tsx`: **Write my postcard** button, open state (not saved), closes when the trip empties or resets
- `src/App.tsx`: clipboard copy and status messages; clears the live region first so a repeat press re-announces
- `src/index.css`: postcard styles, `overflow-wrap` for long routes
- `tests/unit/postcard.test.ts` (new), `tests/component/App.test.tsx` (new `Trip postcard` block), `tests/e2e/postcard.spec.ts` (new)
- `tests/evidence/issue-1.spec.ts` (new): runtime walkthrough
- `.verification/issue-1/`: `plan.md`, `tasks.md`, `ledger.md`, `report.md`, `verify.log`, `evidence.log`, `screenshots/`, `video/`

## Commands run

```text
gh issue view 1 --json number,title,body,url
git status
npm run verify                     # baseline on main: passed
git switch -c issue-1
npm run test
npm run lint; npm run typecheck; npm run test:e2e
npx playwright test tests/e2e/postcard.spec.ts
npm run verify > .verification/issue-1/verify.log 2>&1        # exit 0
npm run evidence -- tests/evidence/issue-1.spec.ts > .verification/issue-1/evidence.log 2>&1   # exit 0
```

## Not verified, and caveats

- **Real screen reader output was not tested.** That the emoji line is hidden is checked through its `aria-hidden` attribute. That status messages are announced is checked through the `role="status"` region's text, and through the clear-then-set sequence for repeat presses. No screen reader (NVDA, VoiceOver) was run.
- **Clipboard line endings.** On Windows, Chromium hands plain text back with `\r\n`, so the e2e tests compare lines split on `\r?\n`. The app writes `\n`. The component test checks the exact `\n` string.
- **Copy failure** is tested in the component test by making `writeText` reject. It was not reproduced in a real browser.
- The issue's `transcript.md` and the Reflection issue in apm-marketplace were left out by the user's choice.
