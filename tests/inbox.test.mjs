import { test } from 'node:test';
import assert from 'node:assert/strict';
import { acknowledge, handoff, keyOf, newInbox, receive, sorted } from '../.test-dist/domain/inbox.js';
import { load, save } from '../.test-dist/browser/storage.js';
import { storm } from '../.test-dist/demo/storm.js';

const first = { service: 'relay', code: 'PING', priority: 'urgent', at: '2026-11-29T01:42:00.000Z' };

test('groups on both identifiers and retains the highest priority and latest timestamp', () => {
  const state = [first, { ...first, priority: 'critical', at: '2026-11-29T00:00:00.000Z' }, { ...first, service: 'library' }, { ...first, code: 'POWER' }].reduce(receive, newInbox());
  const [top] = sorted(state);
  assert.equal(state.processed, 4);
  assert.equal(state.incidents.length, 3);
  assert.deepEqual(top, { ...first, priority: 'critical', count: 2, acknowledged: false });
});

test('does not reopen or remove an acknowledged incident on repeated alerts', () => {
  const afterAck = acknowledge(receive(newInbox(), first), keyOf(first));
  assert.equal(afterAck.incidents[0].count, 1);
  assert.equal(receive(afterAck, first).incidents[0].acknowledged, true);
});

test('replay is deterministic and export reports the alert reduction and state', () => {
  const replay = () => storm.reduce(receive, newInbox());
  const state = replay();
  assert.deepEqual(state, replay());
  assert.equal(state.processed, 18);
  assert.equal(state.incidents.length, 5);
  assert.match(handoff(acknowledge(state, keyOf(storm[1]))), /18 alerts \/ 5 incidents\n\n\[ACK\] Relay gateway \/ HEARTBEAT_LOST \| CRITICAL \| alerts: 7 \| last: 2026-11-29T19:42:17.000Z/);
  assert.equal(handoff(newInbox()), null);
});

test('snapshot restores counts and acknowledgments and rejects malformed data', () => {
  let value = null;
  const storage = () => ({ getItem: () => value, setItem: (_, input) => { value = input; } });
  const state = acknowledge(receive(newInbox(), first), keyOf(first));
  assert.deepEqual(load(storage), { inbox: null, warning: '' });
  assert.equal(save(storage, state), '');
  assert.deepEqual(load(storage), { inbox: state, warning: '' });
  value = '{"version":1,"inbox":{"processed":1,"incidents":[]}}';
  assert.match(load(storage).warning, /could not be loaded/);
  assert.equal(load(storage).inbox, null);
});

test('blocked browser storage falls back to in-memory operation', () => {
  const storage = () => { throw new Error('blocked'); };
  assert.match(load(storage).warning, /could not be loaded/);
  assert.match(save(storage, newInbox()), /will not be saved/);
});
