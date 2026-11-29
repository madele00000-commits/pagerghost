# Implementation Plan

- [ ] 1. Initialize the browser entry point and bundled synthetic replay fixture.
  - Add TypeScript type-check, Vite development and production build, and a local test command.
  - _Requirements: 1.1, 1.3, 4.3_

- [ ] 2. Implement pure inbox logic and tests.
  - Test grouping, separate keys, priority and timestamp aggregation, repeatable replay, and acknowledgment preservation.
  - _Requirements: 1.2, 1.3, 2.1, 2.2, 2.3, 3.1, 3.2_

- [ ] 3. Implement replay controls, incident list, and local persistence.
  - Validate snapshots and test refresh with valid, unavailable, and unreadable storage. Check keyboard access and visible focus.
  - _Requirements: 1.1, 1.2, 2.3, 3.3, 3.4, 3.5_

- [ ] 4. Add and test the plain-text handoff.
  - Verify the downloaded fields and the no-incidents state.
  - _Requirements: 3.5, 4.1, 4.2, 4.3_

- [ ] 5. Verify the end-to-end demo and capture real Kiro usage.
  - Run the tests via a Kiro hook when signed in. Document only workflows actually used. Keep setup instructions, Kiro artifacts, and the demo accessible to judges.
