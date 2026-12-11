# Plan: issue 1, Trip postcard

Written before any code. Decision on the open question: screen readers **skip** the emoji line
(answered by the user in this session). The emojis stay visible and are part of the copied text.

## Design

- `src/lib/postcard.ts`: pure function that builds the postcard lines from the trip. The screen and
  the clipboard both use it, so they can't differ.
- `src/components/Postcard.tsx`: the postcard, with an `h3` heading and the **Copy postcard** button.
- `src/components/TripPanel.tsx`: the **Write my postcard** button and an `open` flag held in React
  state only (never saved). The flag is cleared when the trip is empty.
- `src/App.tsx`: copies to the clipboard and sets the status message. Each announcement gets a new
  key, so repeating the same message changes the live region and is announced again.
- No new dependencies and no network requests. No close button (not asked for).

## Criteria

| # | Requirement | How it's met | Test that proves it |
| --- | --- | --- | --- |
| 1 | FR-1: button only with at least one stop | Rendered when `trip.length > 0` | component: no button when empty, button after adding |
| 2 | FR-2: exact lines; singular for one stop | `postcardLines` | unit: three stops and one stop; component: lines on screen |
| 3 | FR-3: follows the trip; closes when empty | Derived from `trip` on every render; flag cleared at 0 stops | component: add, reorder, remove, empty by remove and by reset, stays closed after re-adding |
| 4 | FR-4: copy, success and failure messages | `navigator.clipboard.writeText` in `try`/`catch` | component: copied text, success, failure, twice; e2e: real clipboard |
| 5 | FR-5: closed after reload, trip kept | Flag isn't stored | e2e: reload |
| 6 | Keyboard, 320 px, names, heading | Native buttons, `h3`, wrapping text | e2e: keyboard only; all six stops at 320 px |
| 7 | Existing tests pass, new tests, verify passes | No existing test edited | `npm run verify` |

Edge cases: six stops at 320 px (e2e), copying twice (component).
