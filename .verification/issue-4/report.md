# Report for issue 4

- Issue: Spec: Filter destinations by category (https://github.com/cool-hiya/island-hopper/issues/4)
- Pack: cool-hiya-delivery-pack v0.3.2
- Date: 2026-12-23

## Acceptance criteria

E2E tests are in `tests/e2e/filter.spec.ts`. Screenshots are in `screenshots/`, each as `-desktop` and `-small-screen` (320 px). Videos of both runs are in `video/`.

| # | Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- | --- |
| 1 | First open: All chosen, all destinations, empty status | Met | test, runtime | "opens on All with every destination and an empty status"; `01-first-open` |
| 2 | Each category shows only its destinations | Met | test, runtime | "each choice shows exactly its destinations, is exposed as pressed and is announced" (exact names for City, Coast, History, Mountains); `03-chosen-*` |
| 3 | All shows all destinations again | Met | test, runtime | Same test: All is chosen last and the six exact names are checked; `03-chosen-all` |
| 4 | Keyboard: reach, choose with Enter or Space, see focus and chosen | Met | test, runtime | "every option is reached with Tab, shows focus and is chosen with Enter or Space" (real key presses, all five with each key); "the focused option looks different from the chosen one"; `02-focus-*`, `04-focus-differs-from-chosen` |
| 5 | Screen reader gets the chosen state; status announces the result | Met | test | "each choice shows exactly its destinations, is exposed as pressed and is announced": pressed state of all five read from Chromium's accessibility tree, and the exact status text for all five |
| 6 | 320 px: all five visible and usable, no sideways scrolling | Met | test, runtime | "all five options fit and work without sideways scrolling"; `*-small-screen` screenshots and video |
| 7 | A hidden stop stays in My Trip, the count and the map | Met | test, runtime | "a stop hidden by the filter stays in My Trip, the count and the map"; `05-hidden-stop-kept` |
| 8 | Reload goes back to All | Met | test, runtime | "a reload goes back to All and saves nothing about the filter"; `06-after-reload` |
| 9 | Existing tests pass, new tests cover the filter, verify passes | Met | test, static | `verify.log`: exit 0, 44 unit and component tests and 11 browser tests passed, `eslint . --max-warnings 0` and `tsc -b` with no errors. No existing test was changed |

Edge cases: choosing the chosen option announces nothing, and add, move, remove and Reset trip keep the filter (`tests/component/CategoryFilter.test.tsx`).

## Questions and answers

All answered by @VladLieposhkin:

- FR-5, "only" is about the filter: https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7985728756
- Exact status text for all five options: https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7985858680
- Tab, or Tab and arrows: https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7985975361
- Visible focus on all five, and focus differing from chosen: https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7986042790
- Choose each option at 320 px: https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7986190790
- Trip actions keep the filter: https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7986304803
- The filter goes back to All after a reload: https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7988896441

No assumptions were made.

## Files changed

- `src/App.tsx`, `src/components/DestinationList.tsx`, `src/components/CategoryFilter.tsx` (new), `src/lib/filter.ts` (new), `src/index.css`
- `tests/unit/filter.test.ts`, `tests/component/CategoryFilter.test.tsx`, `tests/e2e/filter.spec.ts`, `tests/evidence/issue-4.spec.ts` (all new)

## Commands run

- `npm run verify` (before any change: passed; after: one failure from a wrong storage key in a new test, then passed; output in `verify.log`)
- `npm run evidence -- tests/evidence/issue-4.spec.ts` (2 passed)
- `npm run lint`, `npm run typecheck`

## Not verified

- No real screen reader was used (out of scope in the spec).
- Browser checks ran in Chromium only.
- Only a sample of the screenshots was looked at by eye, and the videos were not watched.
- The status message sits in My Trip, which is below the list at 320 px, so a sighted user there doesn't see it without scrolling. This is where the app already shows its status.
