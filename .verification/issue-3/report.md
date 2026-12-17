# Report for issue 3

- Issue: Spec: Filter destinations by type (https://github.com/cool-hiya/island-hopper/issues/3)
- Pack: cool-hiya-delivery-pack v0.2.6
- Date: 2026-12-17

## Acceptance criteria

| # | Criterion | Result | Evidence type | Evidence |
| --- | --- | --- | --- | --- |
| 1 | New page: All selected, six shown | Met | test, runtime | `tests/component/App.test.tsx` "offers All, City, Coast, History and Mountains in order…"; `screenshots/criterion-1-all-selected-*.png` |
| 2 | Each type shows its destinations, in order | Met | test, runtime | "shows only the destinations of the chosen type…", "removes filtered-out cards from the page entirely"; `criterion-2-{coast,city,history,mountains}-*.png` |
| 3 | All restores six | Met | test, runtime | "shows all six again when All is chosen"; `criterion-3-all-again-*.png` |
| 4 | Hidden card stays in My Trip and on the map; shows added again after All | Met; assumption-bound: changing the filter leaves the status message alone | test, runtime | "keeps a hidden destination in My Trip and on the map…" (asserts trip panel, map name and marker); `criterion-4-hidden-but-in-trip-*.png` shows My Trip and the map while Nicosia's card is hidden; `criterion-4-card-back-*.png` |
| 5 | Adding keeps filter | Met; assumption-bound: status message not changed by the filter | test, runtime | "keeps the filter selected after adding a shown destination"; `criterion-5-add-keeps-filter-*.png` shows Coast still selected |
| 6 | Remove / reset keep filter | Met | test, runtime | "keeps the filter selected after removing a stop or resetting the trip"; `criterion-6-*.png` |
| 7 | Reload: All selected, trip kept | Met | test, runtime | e2e "the filter resets to All on reload while the trip stays"; component "does not save the filter between visits"; `criterion-7-reload-*.png` |
| 8 | Keyboard and 320 px, names, focus, selected state | Met | test, runtime | component "can be operated with the keyboard" and role/name/`aria-pressed` assertions; e2e "every filter can be chosen with the keyboard only" and (320 px) "every filter can be chosen without horizontal scrolling"; videos and `criterion-8-*.png` at desktop and 320 px |
| 9 | Existing tests pass, new tests cover 1–8, verify passes | Met | static, test | `verify.log`: eslint clean (`--max-warnings 0`), 49 unit/component tests passed, 7 e2e tests passed |

## Questions and answers

- Q1 [NEEDS CLARIFICATION]: should the status message announce how many destinations are shown when the filter changes? **Not answered.** The user told me to go on without an answer. Assumed: no announcement, which matches FR-4 (an existing status message stays as it is). Recorded in `plan.md` and `ledger.md`. If the answer is "yes", criteria 4–6 and the filter handler change.

## Files changed

- `src/lib/filter.ts` (new): `Filter` type and `FILTERS` list
- `src/components/DestinationList.tsx`: filter buttons (group, `aria-pressed`) and filtering of cards
- `src/App.tsx`: session-only `filter` state
- `src/index.css`: filter styles (selected background, focus outline, wrapping)
- `tests/component/App.test.tsx`, `tests/e2e/journey.spec.ts`: new tests
- `tests/evidence/issue-3.spec.ts`: walkthrough
- `.verification/issue-3/`: plan, tasks, ledger, report, verify.log, screenshots, narrated videos

## Commands run

- `npm run verify` — baseline before changes: passed
- `npm run verify` — attempt 1 after changes: failed (lint warning react-refresh/only-export-components); fixed by moving the constants to `src/lib/filter.ts`
- `npm run verify > .verification/issue-3/verify.log` — attempt 2: passed
- `npm run evidence -- tests/evidence/issue-3.spec.ts` (twice; the first run was redone to fix a caption that described moments not on screen)
- edge-tts and ffmpeg for the voiceover

## Not verified

- The open question's "yes" answer was not implemented, by design.
- The walkthrough takes about 2.4 minutes per size, above the repo's 120 s test timeout; I raised it with `test.setTimeout(300_000)` in the walkthrough only, without editing the config. Raising `timeout` in `playwright.evidence.config.ts` would be cleaner.
- Narration timing was checked against the screenshots and the log, not by listening to the audio.
