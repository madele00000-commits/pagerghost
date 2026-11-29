# Requirements Document

## Introduction

PagerGhost revives the pager as a browser-based incident inbox for volunteer operators. The demo uses fabricated alerts and does not connect to live systems.

## Requirements

### Requirement 1: Replay an alert storm

**User Story:** As a volunteer operator, I want to replay a bundled alert storm so that I can practice triage without touching a live service.

#### Acceptance Criteria

1. WHEN the operator starts a replay, THE PagerGhost app SHALL replace the previous demo session with the bundled scenario.
2. WHILE replay is active, THE PagerGhost app SHALL show alerts processed and unique incidents as separate counts.
3. WHEN replay completes, THE PagerGhost app SHALL present the same final counts for every replay of the same scenario.

### Requirement 2: Group and prioritize alerts

**User Story:** As a volunteer operator, I want duplicate alerts grouped and urgent incidents labeled so that I know what needs attention first.

#### Acceptance Criteria

1. WHEN an alert shares both its service ID and alert code with an existing incident, THE PagerGhost app SHALL increment that incident's count and retain the latest observed timestamp instead of adding a row.
2. WHEN an alert has a new service ID and alert code combination, THE PagerGhost app SHALL add a distinct incident.
3. WHILE incidents are present, THE PagerGhost app SHALL show priority in text and sort higher-priority incidents first; a group SHALL retain the highest priority observed for that group.

### Requirement 3: Acknowledge incidents and retain the inbox

**User Story:** As a volunteer operator, I want to acknowledge an incident and keep my place after refreshing so that I can resume my shift.

#### Acceptance Criteria

1. WHEN the operator acknowledges an incident, THE PagerGhost app SHALL mark it acknowledged without removing it or changing its alert count.
2. WHEN another alert arrives for an acknowledged incident, THE PagerGhost app SHALL update the incident group without clearing its acknowledgment.
3. WHEN the page reloads and a valid local snapshot exists, THE PagerGhost app SHALL restore the current inbox, counts, and acknowledgments without silently starting a new replay.
4. WHEN browser storage is unavailable or a snapshot is unreadable, THE PagerGhost app SHALL remain usable and indicate when saved state could not be loaded or updated.
5. THE PagerGhost app SHALL let the operator start the replay, acknowledge incidents, and export a handoff using a keyboard with visible focus.

### Requirement 4: Export a shift handoff

**User Story:** As an outgoing volunteer operator, I want a short, portable handoff so that the next operator can see which incidents still need work.

#### Acceptance Criteria

1. WHEN the operator exports the handoff, THE PagerGhost app SHALL download a plain-text file that lists each incident's service, priority, alert count, latest observed timestamp, and acknowledgment state.
2. WHEN no incidents exist, THE PagerGhost app SHALL explain why the handoff is unavailable instead of downloading an empty file.
3. THE PagerGhost app SHALL require no accounts, remote runtime APIs, or paid services for replay, triage, persistence, or export.

### Requirement 5: Toggle the LCD backlight

**User Story:** As a volunteer operator, I want to switch the console to a backlit green-phosphor palette so that I can read the screen in dim conditions.

#### Acceptance Criteria

1. WHEN the operator activates the backlight toggle, THE PagerGhost app SHALL switch the shift console screen to a green-phosphor palette with readable contrast and mark the button as pressed.
2. WHEN the operator deactivates the backlight toggle, THE PagerGhost app SHALL restore the original console palette and mark the button as not pressed.
3. THE backlight toggle SHALL be operable by keyboard, expose its state via aria-pressed, and default to off on first load.
4. THE backlight preference SHALL persist across page reloads without affecting inbox state, triage, or the handoff export.
5. WHEN browser storage is unavailable, THE backlight toggle SHALL still work for the current session and silently skip persistence.
