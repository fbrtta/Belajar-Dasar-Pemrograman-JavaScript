import test from 'node:test';
import assert from 'node:assert';
import sum from './index.js';

// Penjumlahan bilangan positif
test('sum of 2 + 3 should be 5', () => {
  assert.strictEqual(sum(2, 3), 5);
});

// Penjumlahan dengan salah satu negatif → harus 0
test('sum of -2 + 3 should be 0', () => {
  assert.strictEqual(sum(-2, 3), 0);
});

test('sum of 2 + -3 should be 0', () => {
  assert.strictEqual(sum(2, -3), 0);
});

test('sum of -2 + -3 should be 0', () => {
  assert.strictEqual(sum(-2, -3), 0);
});

// Penjumlahan dengan nol (0) → valid jika keduanya >= 0
test('sum of 0 + 5 should be 5', () => {
  assert.strictEqual(sum(0, 5), 5);
});

test('sum of 0 + 0 should be 0', () => {
  assert.strictEqual(sum(0, 0), 0);
});

// Salah satu argumen bukan angka → harus 0
test('sum of "2" + 3 should be 0', () => {
  assert.strictEqual(sum("2", 3), 0);
});

test('sum of 2 + null should be 0', () => {
  assert.strictEqual(sum(2, null), 0);
});

// Penjumlahan bilangan besar
test('sum of 100000 + 250000 should be 350000', () => {
  assert.strictEqual(sum(100000, 250000), 350000);
});
