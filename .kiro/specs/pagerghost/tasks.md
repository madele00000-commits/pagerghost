# Implementation Plan

- [x] 1. Initialize the browser entry point and bundled synthetic replay fixture.
  - Add TypeScript type-check, Vite development and production build, and a local test command.
  - _Requirements: 1.1, 1.3, 4.3_

- [x] 2. Implement pure inbox logic and tests.
  - Test grouping, separate keys, priority and timestamp aggregation, repeatable replay, and acknowledgment preservation.
  - _Requirements: 1.2, 1.3, 2.1, 2.2, 2.3, 3.1, 3.2_

- [x] 3. Implement replay controls, incident list, and local persistence.
  - Validate snapshots and test refresh with valid, unavailable, and unreadable storage. Check keyboard access and visible focus.
  - _Requirements: 1.1, 1.2, 2.3, 3.3, 3.4, 3.5_

- [x] 4. Add and test the plain-text handoff.
  - Verify the downloaded fields and the no-incidents state.
  - _Requirements: 3.5, 4.1, 4.2, 4.3_

- [ ] 5. Verify the end-to-end demo and capture real Kiro usage.
  - The hook is enabled in Kiro IDE, but automatic execution has not been verified. Keep setup instructions, Kiro artifacts, and the demo accessible to judges.

- [x] 6. Add the LCD backlight toggle and its test.
  - Implement `src/browser/backlight.ts` with `loadBacklight` and `saveBacklight`. Add the toggle button to `index.html` with `aria-pressed`. Wire the button in `src/main.ts`. Add `.backlight-on` CSS palette rules. Write `tests/backlight.test.mjs` covering default-off, roundtrip, and storage-error cases. Add a PostFileSave Kiro hook at `.kiro/hooks/verify-pagerghost.json` scoped to `src/browser/backlight.ts`.
  - _Requirements: 5.1, 5.2, 5.3, 5.4, 5.5_
