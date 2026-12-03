import assert from 'node:assert/strict';
import test from 'node:test';
import { createApp } from '../src/server.js';

test('createApp returns an Express application', () => {
  const app = createApp();
  assert.equal(typeof app, 'function');
});
