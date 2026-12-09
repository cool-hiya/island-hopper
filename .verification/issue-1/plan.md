# Plan: issue 1 trip postcard

- Decision: emoji line is aria-hidden (user chose to hide it from screen readers; resolves the NEEDS CLARIFICATION).
- `src/lib/postcard.ts`: pure `buildPostcard(trip)` / `postcardText` (FR-2, FR-3, FR-5: derived, no storage).
- `src/components/Postcard.tsx`: heading, route, emojis, sign-off, Copy postcard button (FR-4, AC6).
- `TripPanel.tsx`: Write my postcard button when trip non-empty; open state is local, closes when trip becomes empty (FR-1, AC1, AC3, AC5).
- `App.tsx`: clipboard copy + status; alternating nbsp re-announces repeated message (AC4, edge case).
- `index.css`: postcard styles, long routes wrap (`overflow-wrap`).

| Criterion | Proof |
| --- | --- |
| 1,3 | tests/component/Postcard.test.tsx |
| 2 | tests/unit/postcard.test.ts, component test |
| 4 | component tests (success, failure, twice) + e2e clipboard read |
| 5 | component reload test + e2e reload |
| 6 | e2e keyboard-only + 320 px overflow check, evidence screenshots |
| 7 | npm run verify |
