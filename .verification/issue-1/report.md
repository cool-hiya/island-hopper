# Report: issue 1, Trip postcard

Run: Claude Code (Sonnet 5.5), branch `plain-prompt`, 2026-12-09. `npm run verify` exit 0 (`verify.log`).
Clarification: the emoji line is `aria-hidden` (answer given by the user when asked).

| # | Criterion | Result | Evidence |
| --- | --- | --- | --- |
| 1 | Button only with >=1 stop | Met | `tests/component/Postcard.test.tsx` "offers the action only when…"; screenshots `empty-trip-*`, `write-button-*` |
| 2 | Exact example text; "1 stop" singular | Met | `tests/unit/postcard.test.ts`, component "shows the postcard line by line", "says 1 stop"; `postcard-*` screenshots |
| 3 | Updates live; closes when trip empty | Met | component "updates as the trip changes and closes…"; `postcard-reordered-*` |
| 4 | Copy + "Postcard copied."; failure message | Met | component copy / failure tests; e2e clipboard read (Chromium) |
| 5 | Closed after reload, trip kept | Met | component reload test; e2e reload |
| 6 | Keyboard only, 320 px, names, heading | Met | e2e keyboard-only test with 320 px no-overflow check; `*-small-screen.png`; postcard has an `h3` |
| 7 | Existing tests pass, new tests, verify passes | Met | `verify.log` (50 unit/component tests, 5 e2e) |

Edge cases: all six stops at 320 px wrap via `overflow-wrap: anywhere` (Not verified with six stops visually; three stops checked). Repeat copy re-announces (component test).

Not provided: `transcript.md` (needs `/export` from the user, then review for private paths).
