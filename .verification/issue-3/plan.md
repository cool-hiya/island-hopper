# Plan: issue #3, filter destinations by type

Written before any code.

## Decisions

- **Clarification (answered by the issue author in this session):** changing the filter announces no count. No new live region; the status message is left alone.
- **Look and behaviour (proposed in the session, not objected to):** pill-shaped toggle buttons under the "Destinations" heading that wrap; selected one has a dark sea-blue fill with white text; the existing focus ring is kept; each choice is a Tab stop, picked with Enter or Space.

## Design

- `src/lib/filter.ts`: the choices, in order, and a pure function that returns the destinations for a choice.
- `src/App.tsx`: holds the chosen filter in React state only, so it is never saved. It passes the full list to the trip and map as before.
- `src/components/DestinationFilter.tsx`: a named group of five buttons with `aria-pressed`.
- `src/components/DestinationList.tsx`: shows the filter and only the matching cards. Other cards are not rendered.
- `src/index.css`: layout and selected style.

## Criteria

Component tests are in `tests/component/filter.test.tsx`, browser tests in `tests/e2e/filter.spec.ts`, unit tests in `tests/unit/filter.test.ts`.

| # | Requirement | How it is met | Proving test |
| --- | --- | --- | --- |
| 1 | New page: All selected, six shown (FR-1, FR-2) | Initial state is `All` | component: choices in order, only All pressed, six cards |
| 2 | Each type shows only its places, in order (FR-3) | `filterDestinations` keeps source order | unit: each choice; component: each choice |
| 3 | All restores the six in order | `All` returns the full list | component: Coast then All |
| 4 | Trip and map unchanged while a card is hidden (FR-4) | Filter never touches trip state; status is not set | component: stops, map name and status while Nicosia is hidden, then All |
| 5 | Adding keeps the filter | Filter state is separate from trip state | component: add under Coast, Coast still pressed |
| 6 | Removing and resetting keep the filter | Same | component: remove, then reset |
| 7 | Reload: All, six cards, trip kept (FR-5) | Filter is not written to storage | e2e: reload; component: remount |
| 8 | Keyboard and 320 px; names, focus, state | Native buttons in a named group, `aria-pressed`, flex wrap | e2e: all five by keyboard with focus ring; all five at 320 px with no horizontal scroll; selected background differs from focused |
| 9 | Existing tests pass, new tests cover 1–8, verify passes | Existing tests are not edited | `npm run verify` |

Edge case: choosing the selected filter again changes nothing (component test).
