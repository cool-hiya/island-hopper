# Plan: issue 3, filter destinations by type

Open question, answered by the user: nothing is announced when the filter changes.

Approach: filter state lives in `DestinationList`, so it starts at All on every load and nothing is saved. A named group of five buttons uses `aria-pressed`. Hidden cards are not rendered. `App`, My Trip, the map and storage stay unchanged. The selected button reuses the `--sea` background; focus stays the existing outline.

| # | Requirement | How it's met | Test that proves it |
| --- | --- | --- | --- |
| 1 | All selected, six shown | Initial state All | component: starts with All |
| 2 | Each type, in order | `filter` over the list | component: one case per type |
| 3 | All restores six | Same state | component: All again |
| 4 | Trip and map unchanged | Filter touches only the list | component: trip, map, status while Nicosia is hidden |
| 5 | Adding keeps filter | State unaffected by trip | component: add while filtered |
| 6 | Remove and reset keep filter | Same | component: remove and reset |
| 7 | Reload selects All, trip stays | State not saved | e2e: real reload |
| 8 | Keyboard, 320 px, names, focus, state | Native buttons that wrap | e2e: all five by keyboard and at 320 px |
| 9 | Existing and new tests, verify | No existing test edited | static and test: `verify.log` |
