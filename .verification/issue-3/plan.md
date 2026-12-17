# Plan for issue 3: Filter destinations by type

Baseline: `npm run verify` passed before any change.

## Open question (blocking)
1. [NEEDS CLARIFICATION] When the filter changes, should the status message announce how many destinations are shown?
   (FR-4 says an existing status message stays as it is; unclear whether a new count announcement is wanted.)

## Criteria
| # | Requirement | How met | Proof |
| --- | --- | --- | --- |
| 1 | All selected, six shown on open | Filter state in App.tsx, default `All` | component test |
| 2 | Each type shows only its destinations, in order | Filter list in DestinationList; hidden cards not rendered | component test |
| 3 | All restores six | same | component test |
| 4 | Hidden Nicosia stays in My Trip and on map; card still marked in trip after All | Filter only affects rendered cards | component test + e2e/runtime showing My Trip and map |
| 5 | Add while filtered keeps filter | filter state independent of trip | component test + runtime |
| 6 | Remove/reset keeps filter | same | component test |
| 7 | Reload resets to All, trip persists | filter not saved to localStorage | e2e test |
| 8 | Keyboard, 320 px, accessible names, visible focus, selected state exposed | buttons with `aria-pressed`, wrapping CSS | e2e keyboard + 320 px test, runtime screenshots |
| 9 | Existing tests pass, new tests cover 1-8, verify passes | `npm run verify` | verify.log |

## Open points depending on the answer
- Whether to announce the count in the `role="status"` live region (not implemented until answered).

## Assumption (user said to go on without an answer)
The status message does NOT announce how many destinations are shown. This follows FR-4: a status message already showing stays as it is when the filter changes. If a count announcement is wanted, it is a follow-up change.
