# Ledger for issue 3

| Time (UTC) | Step | Action | Result |
| --- | --- | --- | --- |
| 07:16 | 0 | Looked for an earlier run (ledger, branch issue-3) | none found, starting at step 1 |
| 07:16 | 1 | Read issue 3 | goal, 5 FRs, 9 criteria listed; one [NEEDS CLARIFICATION] item |
| 07:16 | 2 | git status clean; baseline npm run verify; created branch issue-3; wrote plan.md | baseline verify passed (4 e2e passed); plan marks 1 open question |
| 07:16 | 2 | Stop at blocking question | waiting for an answer to: should the status message announce how many destinations are shown when the filter changes? |
| 07:17 | 0 | Resumed on branch issue-3; read comments | answered by cool-hiya in https://github.com/cool-hiya/island-hopper/issues/3#issuecomment-7833323287: No, no need (no count message on filter change) |
| 07:18 | 3 | Implemented filter (component, state, CSS), component + e2e tests, evidence walkthrough, tasks.md | done, not yet run |
| 07:18 | 3 | npm run test (first run) | 1 test-code bug (map also says Nicosia), fixed by scoping to Destinations region |
| 07:19 | 4 | npm run verify attempt 1 | failed at lint (react-refresh warning: exported FILTERS); un-exported it |
| 07:19 | 4 | npm run verify attempt 2 | passed (exit 0, 7 e2e passed) |
| 07:21 | 5 | Ran runtime walkthrough (2 passed), wrote report.md | done |
| 07:21 | 6 | Committed code, tests and walkthrough; committing evidence next | done |
