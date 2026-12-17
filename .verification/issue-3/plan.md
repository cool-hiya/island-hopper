# Plan for issue 3: Filter destinations by type

Goal: let an explorer filter the Destinations list by type (All, City, Coast, History, Mountains) without touching My Trip or the map.

## Open questions (resolved)

1. ANSWERED by cool-hiya (issue comment 7805371955): "No, don't show". The filter change announces nothing; the live region is untouched.

   Original: **[NEEDS CLARIFICATION]** When I change the filter, should the status message announce how many destinations are shown?
   - Affects FR-4 (a status message already showing stays as it is) and AC 2, 3, 8 (live region).

## Per criterion

| AC | Requirement | How it's met | Proof |
| --- | --- | --- | --- |
| 1 | All selected on open, six shown | Filter state in `src/App.tsx`, default "All"; filter group in Destinations section | component test + e2e |
| 2 | Each type shows only its cards, in usual order | Derive visible list by type; unmounted cards (not hidden by CSS) | component test, e2e |
| 3 | All restores six | Same state | component test |
| 4 | Filtered-out Nicosia stays in My Trip and map; card still shows in-trip on return | Filter touches only card list | e2e/component test asserting My Trip + map while filtered; runtime screenshots |
| 5 | Adding keeps filter selected | Filter state independent of trip | component test, runtime |
| 6 | Remove/reset keeps filter | same | component test |
| 7 | Reload resets to All, trip persists | Filter not persisted | e2e |
| 8 | Keyboard, 320 px, names, focus, selected state | Buttons with `aria-pressed` (or radio group), visible focus, wrapping layout | e2e keyboard + 320 px, runtime |
| 9 | Existing tests + `npm run verify` pass | | verify.log |

## Status
Question 1 answered: no announcement. Ready to implement.
