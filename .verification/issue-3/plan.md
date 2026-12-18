# Plan for issue 3: Filter destinations by type

Status: open question answered; implementing.

Approach: add `filter` state in `src/App.tsx` (not persisted), a filter control in the Destinations section, and pass only the matching destinations to `DestinationList`. My Trip and the map keep using the full data.

| # | Criterion | How it is met | Proving test |
| --- | --- | --- | --- |
| 1 | Page opens with All selected, six shown | `filter` initial state "All" | component test |
| 2 | Each type shows only its destinations, in order | filter by `type`, keep source order | component test (Coast/City/History/Mountains) |
| 3 | All restores six | All = no filtering | component test |
| 4 | Hidden Nicosia stays in My Trip and map; card shows "in My Trip" again after All | trip and map use unfiltered data | component test + e2e/runtime screenshot of My Trip and map while hidden |
| 5 | Adding a shown destination keeps filter | filter state independent of trip | component test + runtime screenshot |
| 6 | Remove / reset keep filter | same | component test |
| 7 | Reload resets to All, trip persists | filter not stored | e2e test |
| 8 | Keyboard, 320 px, accessible names, visible focus, selected state announced | buttons in a labelled group with `aria-pressed`, focus style, wrapping layout | e2e (keyboard-only, 320 px) + runtime screenshots |
| 9 | Existing tests pass, new tests cover 1-8, verify passes | `npm run verify` | verify.log |

Filtered-out cards are not rendered (so not visible, not tabbable, not read out).

## Resolved question

1. Should the status message announce how many destinations are shown when the filter changes? **Answer (cool-hiya, https://github.com/cool-hiya/island-hopper/issues/3#issuecomment-7833323287): No, no need.** The filter change leaves the live region untouched.
