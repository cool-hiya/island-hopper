# Tasks: issue #1, Trip postcard

- [x] Read the issue and list the acceptance criteria
- [x] Ask about the **[NEEDS CLARIFICATION]** emoji line → decorative (`aria-hidden`)
- [x] Agree which extra evidence to produce: plan, tasks, ledger, screenshots and video (no transcript, no Reflection issue)
- [x] Baseline `npm run verify` on `main` passes; create branch `issue-1`
- [x] `src/lib/postcard.ts`: `writePostcard`, `postcardText`
- [x] `src/components/Postcard.tsx`: heading, route, emoji line (hidden), sign-off, Copy postcard
- [x] `TripPanel`: Write my postcard button, open state, close when the trip empties or resets
- [x] `App`: clipboard copy, success and failure messages, re-announce on repeat
- [x] Postcard styles, wrapping long routes at 320 px
- [x] Unit tests `tests/unit/postcard.test.ts`
- [x] Component tests in `tests/component/App.test.tsx` (`Trip postcard` block)
- [x] Browser tests `tests/e2e/postcard.spec.ts`
- [x] `npm run verify` → `verify.log` (passed)
- [x] Walkthrough `tests/evidence/issue-1.spec.ts`; `npm run evidence` → screenshots and video
- [x] `report.md`, `ledger.md`
- [x] Commit on `issue-1`
