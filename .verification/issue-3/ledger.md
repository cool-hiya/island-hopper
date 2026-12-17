# Ledger for issue 3

| Time (UTC) | Step | Action | Result |
| --- | --- | --- | --- |
| 15:19 | 1 Read issue | Read issue 3, 9 acceptance criteria | 1 [NEEDS CLARIFICATION] item found |
| 15:19 | 2 Starting point | git status clean; baseline `npm run verify` | passed (exit 0, 4 e2e tests) |
| 15:19 | 2 Starting point | Created branch issue-3, wrote plan.md | open question marked |
| 15:19 | 2 Stop | Stopped for blocking question | waiting for an answer to: should the status message announce how many destinations are shown when the filter changes? |
| 15:20 | 2 Assumption | User said go on without an answer | assumed: no status announcement of the shown count when the filter changes (matches FR-4: an existing status message stays as it is) |
| 15:22 | 3 Plan | Updated plan.md with the assumption, wrote tasks.md | done |
| 15:22 | 3 Tests | Added 10 component tests, 2 e2e tests plus a 320 px e2e test | written |
| 15:22 | 3 Code | Added src/lib/filter.ts, filter buttons in DestinationList, state in App, styles | written |
| 15:22 | 4 Verify | npm run verify, attempt 1 | failed: lint warning react-refresh/only-export-components |
| 15:22 | 4 Verify | Moved Filter and FILTERS to src/lib/filter.ts; verify attempt 2 | passed (49 unit/component, 7 e2e) |
| 15:34 | 5 Evidence | Walkthrough tests/evidence/issue-3.spec.ts, run twice (desktop, 320 px) | passed; 15 captions per video, 30 screenshots |
| 15:34 | 5 Narration | edge-tts voiceover mixed with ffmpeg; each line checked against its screenshot | done; spoken videos kept, working files removed |
