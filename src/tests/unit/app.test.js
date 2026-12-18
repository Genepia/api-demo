const test = require('node:test');
const assert = require('node:assert/strict');
const { sumar } = require('../../src/app');

test('Unitario: sumar dos números positivos', () => {
  assert.equal(sumar(2, 3), 5);
});

test('Unitario: sumar con negativos', () => {
  assert.equal(sumar(-4, 10), 6);
});
