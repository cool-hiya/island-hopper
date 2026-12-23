# Ledger for issue 4

| Time (UTC) | Step | Action | Result |
| --- | --- | --- | --- |
| 10:05 | 0 | Looked for an earlier run in the working folder and on branch issue-4 | None found |
| 10:06 | 1 | Read issue 4 and its comments | 5 FRs, 9 criteria, author @VladLieposhkin |
| 10:06 | 1 | answered by @VladLieposhkin in https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7985728756: FR-5: only is about the filter | Recorded |
| 10:06 | 1 | answered by @VladLieposhkin in https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7985858680: exact status text for all five options | Recorded |
| 10:06 | 1 | answered by @VladLieposhkin in https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7985975361: Tab, or Tab and arrows | Recorded |
| 10:06 | 1 | answered by @VladLieposhkin in https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7986042790: visible focus on all five, and focus differing from chosen | Recorded |
| 10:06 | 1 | answered by @VladLieposhkin in https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7986190790: choose each option at 320 px | Recorded |
| 10:06 | 1 | answered by @VladLieposhkin in https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7986304803: trip actions keep the filter | Recorded |
| 10:06 | 2 | Ran verify before any change, created branch issue-4, wrote plan.md | verify passed |
| 10:06 | 2 | Open question: filter after a page reload | waiting for an answer to: should the chosen category stay chosen after a reload, or go back to All? |
| 10:33 | 0 | answered by VladLieposhkin in https://github.com/cool-hiya/island-hopper/issues/4#issuecomment-7988896441: the filter goes back to All after a reload, saved nowhere | Recorded in plan.md; resuming at step 3 |
| 10:38 | 3 (plan) | Updated plan.md with the reload answer; wrote tasks.md. Step 3 and 4 rows are added together, after step 4 | Done |
| 10:38 | 3 (tests) | Added unit, component, browser tests and the evidence walkthrough | Done |
| 10:38 | 3 (code) | Added the category filter | Done |
| 10:38 | 4 | First verify run | Failed: 1 new browser test expected the wrong storage key (test bug); fixed the test |
| 10:38 | 4 | verify rerun, and again after adding the walkthrough | Passed: 44 unit and component tests, 11 browser tests |
| 10:38 | 5 | Ran the walkthrough, checked sample screenshots, wrote report.md | 2 walkthrough runs passed |
| 10:38 | 6 | Committed the implementation as 67b07fa; committing the evidence next | Not pushed, no pull request |
