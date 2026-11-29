import type { Alert, Priority } from '../domain/inbox.js';

const services = [
  ['Relay gateway', 'HEARTBEAT_LOST', 'critical'],
  ['Library Wi-Fi', 'PACKET_LOSS', 'urgent'],
  ['Mutual aid dispatch', 'BACKLOG', 'urgent'],
  ['Community calendar', 'SYNC_DELAY', 'advisory'],
  ['Donation kiosk', 'LOW_BATTERY', 'advisory'],
] as const satisfies readonly (readonly [string, string, Priority])[];

export const storm: Alert[] = [1, 0, 1, 2, 0, 3, 0, 2, 1, 4, 0, 0, 1, 2, 4, 0, 3, 0]
  .map((entry, index) => {
    const [service, code, priority] = services[entry];
    return { service, code, priority, at: new Date(Date.UTC(2026, 10, 29, 19, 42, index)).toISOString() };
  });
