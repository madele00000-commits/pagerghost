# PagerGhost — Kiroween Resurrection

## Tagline

A resurrected pager for practicing incident response: turn an alert storm into a shift handoff, right in your browser.

## Inspiration

Pagers made urgency easy to see, but a page told you almost nothing about what had already happened. PagerGhost brings back that focused interface and gives volunteer-run services a way to practice triage without interrupting real operations.

## What it does

Replay 18 synthetic alerts and watch them group into five incidents. Each group keeps the highest priority, the latest timestamp, and an alert count. Acknowledge incidents with the keyboard, refresh to restore the inbox, and export a plain-text handoff that shows what still needs attention. The LCD button switches to a green-phosphor palette; the backlight preference is saved separately from the inbox.

## How we built it

PagerGhost is a browser app built with Vite, TypeScript, semantic HTML, and CSS. The replay fixture ships with the app. The inbox logic is separate from the interface, browser storage keeps the inbox on the device, and the handoff downloads as a text file. The drill needs no account, backend, or paid API.

The replay, triage, and handoff baseline was built before Kiro sign-in. In **Kiro IDE Spec mode**, we extended the existing requirements, design, and tasks with an LCD backlight feature. Kiro's spec-task execution agent implemented the toggle and its separate preference storage and added seven tests for defaults, persistence, and storage failures. Kiro also created **Verify PagerGhost**, a File Saved hook scoped to the backlight module and configured to run `npm test && npm run build`. The tests and build were run directly; an automatic hook run was not verified. The spec, steering, and hook are included in the repository's `.kiro/` directory.

## Challenges

Grouping alerts had to reduce noise without hiding urgency or erasing an acknowledgment when another alert came in. We also needed the backlight to work when browser storage was blocked and to stay independent of the inbox and export.

## Accomplishments

We can run the drill from replay to handoff using keyboard controls. The browser check showed the green backlight and an acknowledged incident both surviving refresh, and the 12 automated tests passed.

## What we learned

A retro interface works best when the old constraints still serve a purpose. The pager's compact display makes alert volume, unique incidents, and unacknowledged work easy to compare. Explicit acceptance criteria made it easier to keep the backlight change from spilling into triage.

## What's next

Add a few more synthetic scenarios, such as a flapping service and a burst during shift change, and try the drills with volunteer operators to see which details make their handoffs clearer.

## Built with

- Kiro IDE (Spec mode and project hooks)
- TypeScript
- Vite
- HTML and CSS
- Browser Local Storage and Blob APIs
- Node.js test runner
