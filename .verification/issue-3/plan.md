# Plan: issue 3 — Filter destinations by type

Goal: a single-select filter (All, City, Coast, History, Mountains) above the Destinations list; session-only state in `App.tsx`; only the destination cards are filtered.

## Open question (blocking)
- **Q1 [NEEDS CLARIFICATION]** When the filter changes, should the status message announce how many destinations are shown?
  (FR-4 says an already-showing status message stays as it is, so an announcement would conflict with it unless the answer says otherwise.)

## Criteria
1. Initial state: All selected, six cards. Met by `useState('All')`; test: component test + e2e.
2. Per-type filtering in usual order (Coast = Larnaca, Limassol, Ayia Napa; City = Nicosia; History = Paphos; Mountains = Troodos). Filter in DestinationList; component test.
3. Choosing All restores all six. Component test.
4. Hidden card stays in My Trip and on the map; card shows "in trip" again after All. Test must assert TripPanel and map while hidden. Component + runtime evidence.
5. Adding a shown destination keeps the filter. Component test asserts selected state after add.
6. Remove/reset keeps the filter. Component test.
7. Reload resets to All, trip persists. e2e test.
8. Keyboard and 320 px: group with accessible name, buttons with `aria-pressed`, visible focus, wrapping. Component test (role/name/aria-pressed), e2e keyboard + 320 px, runtime evidence.
9. Existing tests pass; new tests for 1-8; `npm run verify` passes.

Unaffected by the open question: all of the above. Only the status-message behaviour (FR-4 / question) is open.

## Assumption (user said go on without an answer)
Q1: assumed **no** announcement. Changing the filter does not touch the status message (FR-4). Criteria that depend on it: 4, 5 and 6 (status text stays as is).
