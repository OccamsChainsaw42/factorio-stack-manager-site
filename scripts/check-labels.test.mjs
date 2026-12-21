import assert from 'node:assert/strict';
import { test } from 'node:test';
import { allStrings, boldNames, hasName } from './check-labels.mjs';

test('a path is checked part by part, and a bold sentence is left out', () => {
  assert.deepEqual(boldNames('Open **FSM Settings → DNS / Cloudflare**. **Going back is safe.** Then **Save**'), [
    'FSM Settings', 'DNS / Cloudflare', 'Save',
  ]);
});

test('strings are found at any depth', () => {
  assert.deepEqual(allStrings({ a: 'x', b: { c: { d: 'y' } } }), ['x', 'y']);
});

test('a number stands in for a value in FSM\'s text, and other words do not', () => {
  const known = new Set(['Delay {{delay}} min', '{{name}}']);
  assert.ok(hasName(known, 'Delay 15 min'));
  assert.ok(!hasName(known, 'Delay a few min'));
  assert.ok(!hasName(known, 'Anything'));
  assert.ok(hasName(new Set(['Restart all ({{length}})']), 'Restart all'));
  assert.ok(hasName(new Set(['Edit as JSON…']), 'Edit as JSON'));
});
