# PagerGhost

PagerGhost brings the pager back as an incident drill for volunteer-run services. Replay 18 synthetic alerts, triage five grouped incidents, and download a plain-text handoff. Inbox state stays in the current browser. No account, telemetry, or paid runtime API is required for the drill.

## Run locally

Use Node 20 or 22. Run `npm ci`, then `npm run dev` and open the local URL Vite prints. Use `npm test` to check the inbox and backlight preference logic and `npm run build` to create the static bundle.

1. Select **Replay alert storm** and watch 18 alerts collapse into five incidents.
2. Acknowledge an incident. Refresh to confirm the acknowledgment is retained.
3. Select **Export handoff** to download the sorted inbox, including open and acknowledged incidents.
4. Press **Tab** to focus the **LCD** button and press **Space** to toggle the green backlight. The palette preference stays in this browser, separately from the inbox.

## How Kiro was used

The replay, triage, and handoff baseline was built before signing in to Kiro. In Kiro IDE's Spec mode, the agent extended the existing [requirements](.kiro/specs/pagerghost/requirements.md), [design](.kiro/specs/pagerghost/design.md), and [task list](.kiro/specs/pagerghost/tasks.md) with a backlight task. Its spec-task execution agent implemented the toggle, stored the preference separately from the inbox, and added seven tests for defaults, persistence, and storage errors. It ran the test suite and production build.

Kiro also created the [Verify PagerGhost hook](.kiro/hooks/verify-pagerghost.json). Kiro IDE shows it enabled and configured to run `npm test && npm run build` on its File Saved event for `src/browser/backlight.ts`. The test and build results above came from direct commands; automatic hook execution was not verified.
