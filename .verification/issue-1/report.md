# Issue #1: 🏝️ Trip postcard: send greetings from your island hop

https://github.com/cool-hiya/island-hopper/issues/1

**Clarification:** screen readers skip the postcard's emoji line (decided by the person delivering the
issue). The line is `aria-hidden`, stays visible and is part of the copied text.

## Acceptance criteria

Screenshots are in `screenshots/`, each at `-desktop` and `-small-screen` size.

| Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- |
| 1. No button for an empty trip; button in My Trip with a stop | Met | test, runtime | `Postcard.test.tsx` "offers the button only when the trip has a stop"; `1-empty-trip`, `2-button` |
| 2. Exact example, line by line; "1 stop" for one stop | Met | test, runtime | `postcard.test.ts` (both tests); `Postcard.test.tsx` "writes the postcard line by line…", "reads 1 stop for a one-stop trip"; `3-postcard` |
| 3. Updates on add, remove, reorder; closes when empty | Met | test, runtime | `Postcard.test.tsx` "follows added, moved and removed stops", "closes when the trip empties and stays closed", "closes when the trip is reset"; `5-reordered`, `9-reset` |
| 4. Copy puts the text on the clipboard; success and failure messages | Met | test, runtime | `postcard.spec.ts` "is written and copied with the keyboard only…" (reads the browser clipboard), "says how to copy by hand when the clipboard refuses"; `4-copied`, `8-copy-failed` (failure simulated) |
| 5. Closed after reload, trip kept | Met | test, runtime | `postcard.spec.ts` "is closed after a reload and the trip is still there"; `7-after-reload` |
| 6. Keyboard only or 320 px; accessible names; heading | Met | test, runtime | `postcard.spec.ts` keyboard test and "fits all six destinations and can be copied"; `Postcard.test.tsx` queries the buttons by name and the `h3` heading; `6-six-stops-small-screen` |
| 7. Existing tests pass, new tests, `npm run verify` passes | Met | test, static | `verify.log`: `eslint . --max-warnings 0` and `tsc -b` without errors, "Tests  50 passed (50)", "8 passed" (browser). No existing test changed |

Edge cases: six destinations at 320 px (test and `6-six-stops-small-screen`); a second copy announces
again (`Postcard.test.tsx` "announces the message again on a second copy" and the keyboard browser test,
which counts two live-region messages).

## Files changed

- `src/lib/postcard.ts` (new): the postcard text
- `src/components/Postcard.tsx` (new)
- `src/components/TripPanel.tsx`: **Write my postcard** button and open/closed state
- `src/App.tsx`: copying and status messages
- `src/index.css`: postcard styles
- `tests/unit/postcard.test.ts`, `tests/component/Postcard.test.tsx`, `tests/e2e/postcard.spec.ts` (new)
- `tests/evidence/issue-1.spec.ts` (new): walkthrough
- `.verification/issue-1/`: plan, tasks, this report, `verify.log`, screenshots and video

No new dependencies and no network requests.

## Commands run

- `npm run verify` before any change (passed)
- `npx vitest run`, `npx playwright test`, `npm run lint`
- `npm run evidence -- tests/evidence/issue-1.spec.ts` (2 passed: desktop and small screen)
- `npm run verify > .verification/issue-1/verify.log 2>&1` (exit 0)
- A temporary browser test, removed afterwards: with 3 and 6 stops at 900×700, 1280×600 and 1280×720,
  keyboard focus on **Copy postcard** kept the whole button on screen (6 passed)

## Not verified

- No real screen reader was used. Skipping the emoji line and repeating the message were checked through
  the page structure and live-region changes, not by listening.
- Only Chromium was tested.
- The videos were recorded but not watched; three of the screenshots were looked at.
