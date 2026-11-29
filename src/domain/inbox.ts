export const priorities = ['advisory', 'urgent', 'critical'] as const;
export type Priority = typeof priorities[number];
export type Alert = { service: string; code: string; priority: Priority; at: string };
export type Incident = Alert & { count: number; acknowledged: boolean };
export type Inbox = { processed: number; incidents: Incident[] };

export const newInbox = (): Inbox => ({ processed: 0, incidents: [] });
export const keyOf = (alert: Alert): string => JSON.stringify([alert.service, alert.code]);
const rank = (priority: Priority) => priorities.indexOf(priority);

export function receive(inbox: Inbox, alert: Alert): Inbox {
  const key = keyOf(alert);
  const previous = inbox.incidents.find(incident => keyOf(incident) === key);
  const incidents = previous
    ? inbox.incidents.map(incident => incident === previous ? {
      ...previous,
      count: previous.count + 1,
      at: alert.at > previous.at ? alert.at : previous.at,
      priority: rank(alert.priority) > rank(previous.priority) ? alert.priority : previous.priority,
    } : incident)
    : [...inbox.incidents, { ...alert, count: 1, acknowledged: false }];
  return { processed: inbox.processed + 1, incidents };
}

export function acknowledge(inbox: Inbox, key: string): Inbox {
  return { ...inbox, incidents: inbox.incidents.map(incident =>
    keyOf(incident) === key ? { ...incident, acknowledged: true } : incident) };
}

export function sorted(inbox: Inbox): Incident[] {
  return [...inbox.incidents].sort((a, b) =>
    rank(b.priority) - rank(a.priority) || b.at.localeCompare(a.at) || keyOf(a).localeCompare(keyOf(b)));
}

export function handoff(inbox: Inbox): string | null {
  if (!inbox.incidents.length) return null;
  return [
    'PagerGhost | Shift handoff',
    'Synthetic drill — not a live incident report',
    `${inbox.processed} alerts / ${inbox.incidents.length} incidents`,
    '',
    ...sorted(inbox).map(({ service, code, priority, count, at, acknowledged }) =>
      `[${acknowledged ? 'ACK' : 'OPEN'}] ${service} / ${code} | ${priority.toUpperCase()} | alerts: ${count} | last: ${at}`),
    '',
  ].join('\n');
}
