# Design Document

## Overview

Use a single-page Vite and TypeScript app with semantic HTML and CSS. Bundle the synthetic replay data with the app. The browser owns all state, and handoff export uses the browser's file download capability.

## Architecture

- **Replay:** Feed a fixed synthetic fixture to the inbox in fixture order. Starting a replay cancels any pending replay timer and replaces the active session. Save progress after every update so a refresh restores the last completed step without restarting timers.
- **Inbox:** Pure TypeScript transforms events into incidents keyed by the pair of service ID and alert code. Each alert increments a count, takes the maximum timestamp and priority, and preserves acknowledgment. Sort by descending priority, then descending timestamp, then key for a stable list.
- **Persistence:** Store a versioned snapshot in localStorage, including processed count and incident records. Validate the stored shape at load. Fall back to an empty or in-memory inbox if access fails and show a brief status message.
- **Presentation:** Show raw and unique counts, text priority labels, native buttons, and visible focus. Update the changing counts without stealing keyboard focus.
- **Export:** Format the sorted inbox as UTF-8 plain text, download it via a Blob URL, and revoke the URL after triggering the download.
- **Backlight:** A toggle button in the console header carries `aria-pressed`. Clicking it flips a local boolean, writes `pagerghost.backlight` to localStorage (best-effort), and toggles the `backlight-on` class on `<body>`. CSS rules scoped to `.backlight-on .screen` swap the palette to green-on-dark; nothing outside the screen element changes. The module `src/browser/backlight.ts` owns load and save and is testable without a DOM.

## Data Model

An alert has a service ID, alert code, priority, and ISO UTC timestamp. An incident retains those identifiers, the highest priority, the latest timestamp, the alert count, and acknowledgment state.

## Testing Strategy

Test grouping by the full key, handling out-of-order alerts, retaining max priority, preserving acknowledgment, replay determinism, and export formatting. In a browser, exercise the keyboard-only flow, refresh restoration, and the empty export state. Simulate blocked and unreadable storage without relying on live alerts. Test the backlight load and save functions with in-memory storage stubs, covering default-off, roundtrip persistence, and silent storage failure.
