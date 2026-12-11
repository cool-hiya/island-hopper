# Plan: issue #1, Trip postcard

**Goal:** let an explorer turn their current trip into a short postcard they can read and copy.

**Clarification (answered by the issue's deliverer):** screen readers skip the emoji line. It is marked
`aria-hidden`; it stays visible and is part of the copied text.

## Design

- `src/lib/postcard.ts`: pure function that turns the trip's destinations into the postcard lines.
- `src/components/Postcard.tsx`: renders those lines and the **Copy postcard** button. No state of its own.
- `src/components/TripPanel.tsx`: owns the open/closed flag (not saved), shows **Write my postcard**.
- `src/App.tsx`: copies to the clipboard and sets the status message, next to the other status messages.

## Criteria

| # | Requirement | How it is met | Test that proves it |
| --- | --- | --- | --- |
| 1 | Button only when the trip has a stop (FR-1) | Rendered only if `trip.length > 0` | `tests/component/Postcard.test.tsx`: "offers the button only when the trip has a stop" |
| 2 | Exact four lines; singular for one stop (FR-2) | `postcardLines()`; one element per line | `tests/unit/postcard.test.ts`; component: "writes the postcard line by line" |
| 3 | Follows the trip; closes when empty (FR-3) | Lines derived from `trip` on every render; open flag is cleared when the trip empties | component: "follows added, moved and removed stops", "closes when the trip empties and stays closed", "closes when the trip is reset" |
| 4 | Copy, success and failure messages (FR-4) | `navigator.clipboard.writeText` in `try`/`catch`; status is cleared, then set, so a repeat is announced again | component: copy, repeat and failure tests; `tests/e2e/postcard.spec.ts` against the real clipboard |
| 5 | Closed after reload, trip kept (FR-5) | Open flag is React state only, never written to `localStorage` | e2e: "is closed after a reload and the trip is still there" |
| 6 | Keyboard, 320 px, accessible names, heading | Native buttons; postcard is a region labelled by its `h3`; text wraps | e2e: keyboard-only test and 320 px test with all six destinations; component: heading and `aria-hidden` checks |
| 7 | Existing tests pass, new tests, `verify` passes | Add tests without changing existing ones | `npm run verify` (`verify.log`) |

Edge cases: all six destinations at 320 px (e2e), pressing **Copy postcard** twice (component and e2e).

Non-functional: no new dependencies or network requests; visible focus comes from the existing
`:focus-visible` rule.
