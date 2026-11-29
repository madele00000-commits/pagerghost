# PagerGhost

PagerGhost brings the pager back as an incident drill for volunteer-run services. Replay 18 synthetic alerts, triage five grouped incidents, and download a plain-text handoff. Inbox state stays in the current browser. No account, telemetry, or paid runtime API is required for the drill.

## Run locally

Use Node 20 or 22. Run `npm ci`, then `npm run dev` and open the local URL Vite prints. Use `npm test` to check the inbox logic and `npm run build` to create the static bundle.

1. Select **Replay alert storm** and watch 18 alerts collapse into five incidents.
2. Acknowledge an incident. Refresh to confirm the acknowledgment is retained.
3. Select **Export handoff** to download the sorted inbox, including open and acknowledged incidents.

## How Kiro was used

Not yet: this baseline was prepared before Kiro authentication. The [feature spec](.kiro/specs/pagerghost/requirements.md) and [workspace steering](.kiro/steering/) are drafts, not evidence of Kiro-assisted development. Record actual Kiro contributions and workflows here before submitting.
