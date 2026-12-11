# Issue 1: 🏝️ Trip postcard: send greetings from your island hop

<https://github.com/cool-hiya/island-hopper/issues/1>

Open question in the spec (emoji line and screen readers): the user answered **skip it**. The line is
`aria-hidden`; it stays visible and is part of the copied text.

## Acceptance criteria

Component tests are in `tests/component/Postcard.test.tsx`, browser tests in `tests/e2e/postcard.spec.ts`,
screenshots in `screenshots/` (`-desktop` and `-small-screen`). All tests named here passed in `verify.log`.

| Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- |
| 1. No button for an empty trip; button in My Trip with a stop | Met | test, runtime | "offers the postcard in My Trip only once the trip has a stop"; `01-empty-trip`, `02-button` |
| 2. Exact example postcard; "1 stop" for one stop | Met | test, runtime | `tests/unit/postcard.test.ts` (both tests); "shows the postcard line by line…"; "follows the trip…"; `03-postcard` |
| 3. Updates with the trip; closes when empty | Met | test, runtime | "follows the trip as stops are added, reordered and removed"; "closes when the last stop is removed and stays closed"; "closes when the trip is reset"; `04-reordered`, `09-reset-closed` |
| 4. Copy, with success and failure messages | Met | test, runtime | "opens and copies the postcard with the keyboard only" (reads the real Chromium clipboard); "copies the current postcard and says so, again on a second press"; "explains what to do when copying fails"; `05-copied`, `06-copy-failed` (failure simulated) |
| 5. Closed after reload; trip kept | Met | test, runtime | "the postcard is closed after a reload and the trip is still there"; `07-reloaded` |
| 6. Keyboard only and 320 px; button names; heading | Met | test, runtime | "opens and copies the postcard with the keyboard only"; "a postcard with all six destinations wraps, and can be copied"; heading and buttons are queried by role and name; `08-keyboard-six-stops` |
| 7. Existing tests pass, new tests, verify passes | Met | test, static | `verify.log`: `eslint . --max-warnings 0` and `tsc -b` with no errors, `Tests  48 passed (48)`, `7 passed`. No existing test was changed |

## Files changed

- `src/lib/postcard.ts` (new): the postcard lines and copied text
- `src/components/Postcard.tsx` (new)
- `src/components/TripPanel.tsx`: button, open state, repeatable status message
- `src/App.tsx`: copy action; each status message gets a new key
- `src/index.css`: postcard styles
- `tests/unit/postcard.test.ts`, `tests/component/Postcard.test.tsx`, `tests/e2e/postcard.spec.ts` (new)
- `tests/evidence/issue-1.spec.ts` (new): walkthrough
- `.verification/issue-1/`: this report, plan, tasks, ledger, log, screenshots, video

## Commands run

- `gh issue view 1 --json number,title,body,url`
- `npm run verify` before any change: passed (39 unit/component tests, 4 browser tests)
- `git switch -c issue-1`
- `npm run lint`, `npm run typecheck`, `npm run test`
- `npm run evidence -- tests/evidence/issue-1.spec.ts`: 2 passed
- `npm run verify > .verification/issue-1/verify.log 2>&1`: exit 0

## Not verified

- No real screen reader was used. That the emoji line is skipped, and that a repeated "Postcard copied."
  is announced again, are checked only in the DOM (`aria-hidden`, and a new node in the live region).
- Only Chromium was tested.
- The videos were recorded but not watched. Three of the screenshots were inspected.
- `transcript.md` is not included.

## Worth knowing

- The status message is at the top of My Trip, as before. With several stops on a narrow screen it can
  be out of view when **Copy postcard** is pressed, so a sighted user may not see the confirmation.
