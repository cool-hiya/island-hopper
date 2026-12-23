# Plan for issue 4: Filter destinations by category

Goal: an explorer can show only the destinations of one category, without changing the trip.

Spec author: @VladLieposhkin. Status: all questions answered; implementing.

## Design

- The chosen category lives in `src/App.tsx` state. A new `src/components/CategoryFilter.tsx`, above the list in the Destinations section, renders five toggle buttons with `aria-pressed` in a labelled group. Each is reached with Tab and chosen with Enter or Space.
- Only `DestinationList` receives the filtered destinations. `TripPanel` and the map keep receiving the whole trip.
- Choosing a different option sets the status message; choosing the chosen one does nothing. Trip actions don't touch the filter.
- Focus and the chosen state get different styles in `src/index.css`. The group wraps at 320 px.

## Criteria

| # | Requirement | How it's met | Proof |
| --- | --- | --- | --- |
| 1 | On first open: All chosen, six destinations, empty status (FR-1, FR-5) | Default state is All, status starts empty | Component and e2e test |
| 2 | Each category shows exactly its destinations (FR-2) | Filter by `category` | e2e: exact names for City, Coast, History, Mountains |
| 3 | All shows all six again | All removes the filter | e2e: exact six names |
| 4 | Keyboard: reach and choose all five; visible focus on each; focused and chosen look different | Native buttons, separate focus and pressed styles | e2e with real Tab, Enter and Space; screenshots of focus on each option, and of focus and chosen on different options |
| 5 | Screen reader gets the chosen state; exact status text for all five (FR-4) | `aria-pressed`, status message | e2e: browser's pressed state and exact text for all five |
| 6 | At 320 px all five visible and each works; no sideways scrolling | Wrapping layout | e2e at 320 px: choose each, check list and scroll width; screenshots |
| 7 | A hidden stop stays in My Trip, count and map (FR-3) | Trip panel is not filtered | e2e and screenshot |
| 8 | After a reload the filter is All again (answer below) | The category is React state only, saved nowhere | e2e: reload with a category chosen |
| 9 | Existing tests pass, new tests cover the filter, `npm run verify` passes | | `verify.log` |

Edge cases: choosing the chosen option announces nothing; Reset trip, add, remove and move keep the filter. Component tests cover both.

## Answers from the author

- FR-5: answered by @VladLieposhkin in https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7985728756: "only" is about the filter; other status messages stay as they are.
- Criterion 5: answered by @VladLieposhkin in https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7985858680: prove the exact status text for all five options.
- Criterion 4, keyboard: answered by @VladLieposhkin in https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7985975361: Tab, or Tab and arrows; either is fine.
- Criterion 4, visible: answered by @VladLieposhkin in https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7986042790: visible focus on all five, and focus on one while another is chosen.
- Criterion 6: answered by @VladLieposhkin in https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7986190790: choose each of the five at 320 px.
- Trip actions: answered by @VladLieposhkin in https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7986304803: the filter stays on the chosen category.
- Criterion 8: answered by @VladLieposhkin in https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7988896441: the filter goes back to All after a reload; don't save it in `localStorage` or anywhere else.

## Open questions

None.
