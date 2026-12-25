import { test } from 'node:test';
import assert from 'node:assert/strict';
import { scoreForAnswer, mulberry32, shuffle } from '../shared/scoring.js';
import { sameId, urlPrefix } from '../shared/util.js';

test('scoreForAnswer full remaining = 1000 + streak', () => {
  assert.equal(scoreForAnswer(20000, 20000, 0), 1000);
  assert.equal(scoreForAnswer(20000, 20000, 1), 1050);
  // streak bonus caps at 200 (10 * 50 = 500 → 200)
  assert.equal(scoreForAnswer(20000, 20000, 10), 1200);
});

test('scoreForAnswer zero remaining = 500 + streak', () => {
  assert.equal(scoreForAnswer(0, 20000, 0), 500);
  assert.equal(scoreForAnswer(0, 20000, 3), 650);
});

test('scoreForAnswer streak bonus caps at 200', () => {
  assert.equal(scoreForAnswer(20000, 20000, 4), 1200);
  assert.equal(scoreForAnswer(20000, 20000, 100), 1200);
});

test('scoreForAnswer clamps remaining outside [0, questionMs]', () => {
  assert.equal(scoreForAnswer(999999, 20000, 0), 1000);
  assert.equal(scoreForAnswer(-50, 20000, 0), 500);
});

test('sameId is string-safe and null-safe', () => {
  assert.equal(sameId(1, '1'), true);
  assert.equal(sameId(1, 2), false);
  assert.equal(sameId(null, null), false);
  assert.equal(sameId(undefined, 1), false);
});

test('urlPrefix takes the first path segment', () => {
  assert.equal(urlPrefix('/trivia/foo'), '/trivia');
  assert.equal(urlPrefix('/'), '');
  assert.equal(urlPrefix('/trivia'), '/trivia');
});

test('mulberry32 + shuffle are deterministic per seed', () => {
  const a = shuffle([1, 2, 3, 4, 5], mulberry32(42));
  const b = shuffle([1, 2, 3, 4, 5], mulberry32(42));
  const c = shuffle([1, 2, 3, 4, 5], mulberry32(7));
  assert.deepEqual(a, b);
  assert.notDeepEqual(a, c);
  assert.equal(a.slice().sort((x, y) => x - y).join(), '1,2,3,4,5');
});
