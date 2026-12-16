# Plan: issue 3, filter destinations by type

**Question (answered):** When I change the filter, should the status message announce how many destinations are shown?
**Answer** from cool-hiya: "No, no need to show" ([comment](https://github.com/cool-hiya/island-hopper/issues/3#issuecomment-7768424663)). Changing the filter writes nothing to the status region.

Approach: the filter state lives in `DestinationList`, starts at All and is not saved. A named group of five buttons shows which one is selected with `aria-pressed`, and may wrap. Only matching cards are rendered. My Trip, the map and storage don't change. The selected button gets a different background, and the focus outline stays.

| # | Requirement | How it's met | Test that will prove it |
| --- | --- | --- | --- |
| 1 | All selected, six shown | Initial state All | component: All is pressed, six cards |
| 2 | Each type shows its destinations, in order | Filter the list by category | component: one case per type |
| 3 | All restores six | Same state | component: All again, order checked |
| 4 | Trip and map unchanged | Filter touches only the list | component: trip and map while Nicosia is hidden, then its card after All |
| 5 | Adding keeps the filter | Filter state independent of trip | component: add while filtered, choice still pressed |
| 6 | Remove and reset keep the filter | Same | component: remove, then reset |
| 7 | Reload selects All, trip stays | State not saved | e2e: reload |
| 8 | Keyboard, 320 px, names, focus, state | Native buttons that wrap | e2e: all five by keyboard, and at 320 px |
| 9 | Existing and new tests pass | No existing test edited | `npm run verify` in `verify.log` |

FR-4: a component test checks that the status message is unchanged after a filter change, and that changing the filter with no message leaves it empty.
