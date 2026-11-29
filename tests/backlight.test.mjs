import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadBacklight, saveBacklight } from '../.test-dist/browser/backlight.js';

test('defaults to off when no stored value exists', () => {
  const storage = () => ({ getItem: () => null, setItem: () => {} });
  assert.equal(loadBacklight(storage), false);
});

test('reads on when stored value is "on"', () => {
  const storage = () => ({ getItem: () => 'on', setItem: () => {} });
  assert.equal(loadBacklight(storage), true);
});

test('reads off when stored value is "off"', () => {
  const storage = () => ({ getItem: () => 'off', setItem: () => {} });
  assert.equal(loadBacklight(storage), false);
});

test('roundtrips on through save and load', () => {
  let value = null;
  const storage = () => ({ getItem: () => value, setItem: (_, v) => { value = v; } });
  saveBacklight(storage, true);
  assert.equal(loadBacklight(storage), true);
});

test('roundtrips off through save and load', () => {
  let value = null;
  const storage = () => ({ getItem: () => value, setItem: (_, v) => { value = v; } });
  saveBacklight(storage, true);
  saveBacklight(storage, false);
  assert.equal(loadBacklight(storage), false);
});

test('returns false when storage throws on load', () => {
  const storage = () => { throw new Error('blocked'); };
  assert.equal(loadBacklight(storage), false);
});

test('save silently swallows storage errors', () => {
  const storage = () => { throw new Error('blocked'); };
  assert.doesNotThrow(() => saveBacklight(storage, true));
});
