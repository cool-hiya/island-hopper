# Plan: issue 3, filter destinations by type

Decision from the user (NEEDS CLARIFICATION): the status message does **not** announce anything when the filter changes.

## Design

- State: a `filter` (`'All'` or a category) in `DestinationList`. Not saved, so a reload gives All. My Trip and the map read `trip` only, so filtering can't change them.
- Control: a `role="group"` named "Filter destinations by type" with five buttons using `aria-pressed`.
- Hidden cards are not rendered, so they can't be seen, tabbed to or read out.
- Look: a wrapping row under the Destinations heading; the selected button is filled with `--terracotta`. Focus keeps the existing blue outline.

## Criteria

| # | Requirement | How it's met | Proof |
| --- | --- | --- | --- |
| 1 | All selected, six cards (FR-1, FR-2) | Initial state `'All'` | component: `starts with All selected and all six destinations` |
| 2 | Each type shows only its cards, in order (FR-3) | `filter()` on the destination list | component: `shows only the <type> destinations` |
| 3 | All restores six in order (FR-3) | Same | component: `shows all six again` |
| 4 | Trip, map and status unchanged (FR-4) | Filter never touches `trip` or `status` | component: `leaves My Trip, the map and the status message alone` |
| 5 | Adding keeps the filter | Filter state is separate from trip state | component: `keeps the filter when a destination is added` |
| 6 | Removing or resetting keeps the filter | Same | component: `keeps the filter when a stop is removed or the trip is reset` |
| 7 | Reload selects All, trip stays (FR-5) | Filter is never stored | e2e: `a reload selects All and keeps the trip` |
| 8 | Keyboard and 320 px; names, focus, selected state | Native buttons, `aria-pressed`, `flex-wrap` | e2e: `every choice works with the keyboard only`, `every choice works at 320 px` |
| 9 | Existing tests pass, `verify` passes | No existing test changed | `verify.log` |
