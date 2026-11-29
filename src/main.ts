import { acknowledge, handoff, keyOf, newInbox, receive, sorted, type Incident } from './domain/inbox.js';
import { load, save } from './browser/storage.js';
import { storm } from './demo/storm.js';
import { loadBacklight, saveBacklight } from './browser/backlight.js';

function required<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing element: ${id}`);
  return element as T;
}

const replay = required<HTMLButtonElement>('replay');
const exportButton = required<HTMLButtonElement>('export');
const list = required<HTMLUListElement>('inbox');
const status = required('status');
const warning = required('warning');
const local = () => window.localStorage;
const backlightBtn = required<HTMLButtonElement>('backlight');
let backlightOn = loadBacklight(local);

const restored = load(local);
let inbox = restored.inbox ?? newInbox();
let timer: number | undefined;
let next = 0;
const rows = new Map<string, HTMLLIElement>();

function showWarning(message: string) {
  warning.textContent = message;
  warning.hidden = !message;
}

function rowFor(incident: Incident): HTMLLIElement {
  const key = keyOf(incident);
  let row = rows.get(key);
  if (!row) {
    row = document.createElement('li');
    row.className = 'incident';
    row.innerHTML = '<div><strong class="service"></strong><span class="code"></span></div><span class="priority"></span><span class="count"></span><button type="button" class="ack"></button>';
    row.querySelector('.service')!.textContent = incident.service;
    row.querySelector('.code')!.textContent = incident.code;
    row.querySelector('button')!.addEventListener('click', () => {
      if (inbox.incidents.find(item => keyOf(item) === key)?.acknowledged) return;
      inbox = acknowledge(inbox, key);
      showWarning(save(local, inbox));
      render();
    });
    rows.set(key, row);
  }
  row.dataset.priority = incident.priority;
  row.querySelector('.priority')!.textContent = incident.priority;
  row.querySelector('.count')!.textContent = `×${incident.count}`;
  const button = row.querySelector('button')!;
  button.textContent = incident.acknowledged ? 'ACKED' : 'ACK';
  button.setAttribute('aria-label', `${incident.acknowledged ? 'Acknowledged' : 'Acknowledge'}: ${incident.service}, ${incident.code}`);
  button.setAttribute('aria-disabled', String(incident.acknowledged));
  return row;
}

function render() {
  const incidents = sorted(inbox);
  [inbox.processed, incidents.length, incidents.filter(item => !item.acknowledged).length]
    .forEach((count, index) => {
      required(['processed', 'unique', 'open'][index]).textContent = String(count).padStart(2, '0');
    });
  required('empty').hidden = !!incidents.length;
  required('export-hint').hidden = !!incidents.length;
  exportButton.setAttribute('aria-disabled', String(!incidents.length));
  const focused = document.activeElement;
  incidents.forEach((incident, index) => {
    const row = rowFor(incident);
    if (list.children[index] !== row) list.insertBefore(row, list.children[index] ?? null);
  });
  if (focused instanceof HTMLButtonElement && list.contains(focused) && document.activeElement !== focused) {
    focused.focus({ preventScroll: true });
  }
}

function tick() {
  inbox = receive(inbox, storm[next++]);
  showWarning(save(local, inbox));
  render();
  if (next < storm.length) {
    timer = window.setTimeout(tick, 135);
  } else {
    timer = undefined;
    status.textContent = `Replay complete · ${inbox.processed} alerts grouped into ${inbox.incidents.length} incidents.`;
  }
}

replay.addEventListener('click', () => {
  window.clearTimeout(timer);
  inbox = newInbox();
  next = 0;
  rows.clear();
  list.replaceChildren();
  status.textContent = 'Receiving the bundled alert storm…';
  tick();
});

exportButton.addEventListener('click', () => {
  const text = handoff(inbox);
  if (text === null) return;
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'pagerghost-handoff.txt';
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  if (timer === undefined) status.textContent = 'Shift handoff exported.';
});

function applyBacklight() {
  document.body.classList.toggle('backlight-on', backlightOn);
  backlightBtn.setAttribute('aria-pressed', String(backlightOn));
}

backlightBtn.addEventListener('click', () => {
  backlightOn = !backlightOn;
  saveBacklight(local, backlightOn);
  applyBacklight();
});

if (restored.inbox) status.textContent = 'Saved inbox restored.';
showWarning(restored.warning);
render();
applyBacklight();
