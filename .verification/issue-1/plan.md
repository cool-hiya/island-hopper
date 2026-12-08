# Plan: issue #1, Trip postcard

Issue: https://github.com/cool-hiya/island-hopper/issues/1

## Clarification

- **Emoji line for screen readers.** Asked the user before starting. They chose to treat it as decoration: the emoji line is `aria-hidden="true"`. The stop names line already says the same thing in words. The copied text still includes the emojis.
- **Extra evidence.** The user asked for `plan.md`, `tasks.md`, `ledger.md`, plus screenshots and video. They did not ask for `transcript.md` or a Reflection issue in apm-marketplace, so those are not part of this delivery.

## How each requirement is met

| Requirement | Approach |
| --- | --- |
| FR-1 | `TripPanel` shows a **Write my postcard** button whenever `trip.length > 0` and the postcard isn't open. |
| FR-2 | New pure function `postcardLines()` in `src/lib/postcard.ts` builds the four lines: heading, names joined by ` → `, emojis, and the sign-off with `1 stop` or `N stops`. The new `Postcard` component renders them, with the heading as an `h3`. |
| FR-3 | The postcard is derived from `trip` on every render and has no state of its own. When the last stop is removed or the trip is reset, the panel's `postcardOpen` flag is cleared, and it only renders while `trip.length > 0`. |
| FR-4 | A **Copy postcard** button calls `App.handleCopyPostcard(text)`, which uses `navigator.clipboard.writeText` and sets the `role="status"` message to *Postcard copied.* or, on failure, *Couldn't copy. Select the text and copy it yourself.* The status is cleared with `flushSync` first, so pressing it twice announces the message again. |
| FR-5 | `postcardOpen` is React state in `TripPanel` only, never written to `localStorage`. |
| Accessibility | Real `<button>`s with visible text. The postcard is a labelled `section` with an `h3`. Focus moves to the postcard heading when it opens. Route text wraps with `overflow-wrap`. Full-width buttons as on Reset. |

## Files

- `src/lib/postcard.ts` (new): `postcardLines`, `postcardText`
- `src/components/Postcard.tsx` (new)
- `src/components/TripPanel.tsx`: button, open state, closing when the trip empties
- `src/App.tsx`: copy handler and status messages
- `src/index.css`: postcard styles
- Tests: `tests/unit/postcard.test.ts`, `tests/component/App.test.tsx`, `tests/e2e/postcard.spec.ts`
- Evidence walkthrough: `tests/evidence/issue-1.spec.ts`

## Which tests prove each criterion

| AC | Tests |
| --- | --- |
| 1 | component: *offers Write my postcard only when the trip has stops* |
| 2 | unit: `postcard.test.ts`; component: *writes the example postcard line by line*, *uses the singular sign-off for one stop*; e2e: *writes and copies the example postcard* |
| 3 | component: *keeps the open postcard in step with the trip*, *closes the postcard when the trip becomes empty* |
| 4 | component: *copies the postcard and announces it*, *announces when copying fails*; e2e clipboard read |
| 5 | e2e: *a reload closes the postcard but keeps the trip* |
| 6 | e2e: keyboard-only open and copy; 320 px with all six stops, no horizontal scroll; component: heading and button names |
| 7 | `npm run verify` → `verify.log` |
