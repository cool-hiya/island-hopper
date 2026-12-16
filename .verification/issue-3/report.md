# Issue 3: Spec: Filter destinations by type

- Issue: https://github.com/cool-hiya/island-hopper/issues/3
- Pack: cool-hiya-delivery-pack 0.2.2
- Date: 2026-12-16

Open question, answered by the user in chat: nothing is announced when the filter changes.

C = `tests/component/DestinationFilter.test.tsx`, E = `tests/e2e/filter.spec.ts`.

| # | Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- | --- |
| 1 | New page: All selected, six shown | Met | test | C "starts with All selected and all six destinations" |
| 2 | Each type shows only its destinations, in order | Met | test | C "shows only the City / Coast / History / Mountains destinations" |
| 3 | All shows six again | Met | test | C "shows all six again when All is chosen" |
| 4 | Trip and map unchanged while Nicosia is hidden | Met | test | C "leaves My Trip, the map and the status message alone" (compares the whole My Trip panel, map included) |
| 5 | Adding keeps the filter | Met | test | C "keeps the filter when a destination is added, removed or the trip is reset" |
| 6 | Removing or resetting keeps the filter | Met | test | same test as 5 |
| 7 | Reload selects All, trip stays | Met | test | E "a reload selects All and keeps the trip" |
| 8 | Keyboard and 320 px; names, focus, selected state | Met | test | E "every choice works with the keyboard only, with visible focus", "every choice works without horizontal scrolling" |
| 9 | Existing tests pass, new tests cover 1-8, verify passes | Met | static | verify.log: lint and type-check without errors, 47 unit and component tests and 7 browser tests passed |

## Files changed

- `src/components/DestinationList.tsx`
- `src/index.css`
- `tests/component/DestinationFilter.test.tsx`
- `tests/e2e/filter.spec.ts`

## Commands run

- `npm run verify` before the change and after it
- `npx vitest run` and `npx playwright test filter`: the new tests failed before the code, 8 and 3

## Not verified

- No screenshots or video: this pack version does not record them, so nothing here was checked by eye.
- No real screen reader; the selected state is checked through `aria-pressed`.
- Offline use was not tried. No network code or dependency was added.
- The selected style reuses the existing `--sea` colour; the spec only asks for a different background.
- The session had already seen an earlier delivery of this issue, so this run was not independent.
