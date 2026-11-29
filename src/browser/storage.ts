import { keyOf, priorities, type Inbox, type Incident } from '../domain/inbox.js';

const storageKey = 'pagerghost.inbox';
type StoragePort = Pick<Storage, 'getItem' | 'setItem'>;
type Outcome = { inbox: Inbox | null; warning: string };

export function save(storage: () => StoragePort, inbox: Inbox): string {
  try {
    storage().setItem(storageKey, JSON.stringify({ version: 1, inbox }));
    return '';
  } catch {
    return 'Local storage is unavailable. This drill will not be saved.';
  }
}

function isIncident(value: unknown): value is Incident {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<Incident>;
  return typeof item.service === 'string' && !!item.service &&
    typeof item.code === 'string' && !!item.code &&
    priorities.some(priority => item.priority === priority) &&
    typeof item.at === 'string' && !Number.isNaN(Date.parse(item.at)) &&
    new Date(item.at).toISOString() === item.at &&
    typeof item.count === 'number' && Number.isSafeInteger(item.count) && item.count > 0 &&
    typeof item.acknowledged === 'boolean';
}

export function load(storage: () => StoragePort): Outcome {
  try {
    const raw = storage().getItem(storageKey);
    if (raw === null) return { inbox: null, warning: '' };
    const data = JSON.parse(raw);
    const inbox = data?.inbox;
    if (data?.version !== 1 || !Array.isArray(inbox?.incidents) ||
      !inbox.incidents.every(isIncident) ||
      new Set(inbox.incidents.map(keyOf)).size !== inbox.incidents.length ||
      !Number.isSafeInteger(inbox.processed) ||
      inbox.processed !== inbox.incidents.reduce((count: number, item: Incident) => count + item.count, 0)) {
      throw new Error('Invalid snapshot');
    }
    return { inbox, warning: '' };
  } catch {
    return { inbox: null, warning: 'Saved drill could not be loaded. You can start a new replay.' };
  }
}
