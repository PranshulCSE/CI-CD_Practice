const test = require('node:test');
const assert = require('node:assert');
const { add } = require('../math');

test('2 + 3 = 5', () => {
  assert.strictEqual(add(2, 3), 5);
});

test('negative numbers', () => {
  assert.strictEqual(add(-1, -1), -2);
});
