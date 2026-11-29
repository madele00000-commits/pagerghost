const storageKey = 'pagerghost.backlight';
type StoragePort = Pick<Storage, 'getItem' | 'setItem'>;

export function loadBacklight(storage: () => StoragePort): boolean {
  try {
    return storage().getItem(storageKey) === 'on';
  } catch {
    return false;
  }
}

export function saveBacklight(storage: () => StoragePort, on: boolean): void {
  try {
    storage().setItem(storageKey, on ? 'on' : 'off');
  } catch {
    // best-effort — no visible side-effect if storage is blocked
  }
}
