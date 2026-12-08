# Ledger: issue #1, Trip postcard

A timeline of what the agent (Claude Code, `/deliver-item 1`) did on 2026-12-08.

1. Read the issue with `gh issue view 1`. It has 7 acceptance criteria and one **[NEEDS CLARIFICATION]** item.
2. Asked the user before changing anything:
   - Emoji line for screen readers → **hide as decoration** (`aria-hidden="true"`).
   - Extra evidence from "How to prove it" → plan, tasks and ledger, plus screenshots and video. The user did **not** pick transcript.md or the Reflection issue, so neither was done.
3. `git status` was clean on `main`. `node_modules` already existed, so setup was skipped. Baseline `npm run verify` passed (exit 0, 4 e2e tests passed).
4. `git switch -c issue-1`. Wrote `plan.md`.
5. Implemented `src/lib/postcard.ts`, `src/components/Postcard.tsx`, the `TripPanel` and `App` wiring, and the postcard CSS.
6. Added unit tests and component tests. `npm run test`: 4 files, 51 tests passed, including the new ones.
7. Added `tests/e2e/postcard.spec.ts`. The first run failed 2 of 4 tests: the clipboard text read back had `\r\n` line endings. A probe showed Chromium on Windows returns `"a\r\nb"` after writing `"a\nb"`, which is OS behaviour and not an app bug. The tests now compare lines split on `\r?\n`. Rerun: 4 passed. (Editing the file through a shell heredoc corrupted the regex twice; it was fixed by hand.)
8. Wrote `tests/evidence/issue-1.spec.ts`.
9. `npm run verify > .verification/issue-1/verify.log 2>&1`: exit 0 on the first full run.
10. `npm run evidence -- tests/evidence/issue-1.spec.ts`: exit 0. 16 screenshots and 2 videos (desktop and 320 px). Output is in `evidence.log`. Checked the example postcard and the 320 px six-stop screenshots by eye.
11. Wrote `tasks.md`, this ledger and `report.md`. Committed on `issue-1`. Not pushed.
