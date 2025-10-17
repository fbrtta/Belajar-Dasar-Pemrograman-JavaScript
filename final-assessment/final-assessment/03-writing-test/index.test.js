import test from 'node:test';
import assert from 'node:assert';
import { sum } from './index.js';

// Menguji penjumlahan positif
test('sum of 2 + 3 should be 5', () => {
  const result = sum(2, 3);
  assert.strictEqual(result, 5);
});

// Menguji penjumlahan negatif
test('sum of -2 + -3 should be -5', () => {
  const result = sum(-2, -3);
  assert.strictEqual(result, -5);
});

// Menguji penjumlahan dengan 0
test('sum of 0 + 5 should be 5', () => {
  const result = sum(0, 5);
  assert.strictEqual(result, 5);
});
