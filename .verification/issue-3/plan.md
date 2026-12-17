# Plan for issue 3: Filter destinations by type

Baseline: `npm run verify` passed before any change.

## Resolved question
1. Should the status message announce how many destinations are shown? **Answered: No, don't show** (cool-hiya, https://github.com/cool-hiya/island-hopper/issues/3#issuecomment-7805371955). Changing the filter does not touch the status message (FR-4).

## Approach (applies to all criteria)
- `filter` state (`'All' | Category`) in `src/App.tsx`, default `'All'`, never persisted (FR-5).
- New filter control in the Destinations section (`DestinationList`): five buttons All/City/Coast/History/Mountains in a group, `aria-pressed` for the selected one, distinct background for selected, existing focus style, wrapping at 320 px.
- Filtering only the cards rendered (removed from DOM); TripPanel/map untouched.

## Criteria
1. Initial: All selected, six cards. Test: component test.
2. Each type shows only its cards in order. Test: component test per type.
3. Back to All shows six in order. Test: component test.
4. Nicosia in trip, Coast chosen: card hidden, trip + map keep Nicosia; All shows "in My Trip" on the card. Test: component test checking trip list and map plus cards; e2e/evidence screenshot.
5. Add under filter keeps filter selected. Test: component test.
6. Remove/reset keep filter. Test: component test.
7. Reload resets to All, trip kept. Test: e2e.
8. Keyboard + 320 px, accessible names, focus, selected state. Test: e2e keyboard-only and 320 px; component test for aria-pressed.
9. verify passes. Run `npm run verify`.
