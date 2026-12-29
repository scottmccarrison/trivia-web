import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  CATEGORY_REQUEST_MAX,
  cleanCategoryRequest,
  findExistingCategory,
  isValidCategoryRequest,
} from '../shared/category-request.js';

test('cleanCategoryRequest trims and collapses whitespace into one line', () => {
  assert.equal(cleanCategoryRequest('  The   Office  '), 'The Office');
  assert.equal(cleanCategoryRequest('Percy\n\nJackson\tbooks'), 'Percy Jackson books');
});

test('cleanCategoryRequest caps length at CATEGORY_REQUEST_MAX', () => {
  const out = cleanCategoryRequest('a'.repeat(500));
  assert.equal(out.length, CATEGORY_REQUEST_MAX);
});

test('cleanCategoryRequest never splits an emoji surrogate pair', () => {
  const out = cleanCategoryRequest('🔥'.repeat(80));
  assert.equal(Array.from(out).length, CATEGORY_REQUEST_MAX);
  assert.ok(!/[\uD800-\uDBFF]$/.test(out), 'must not end on a lone high surrogate');
  // Round-trips without replacement characters.
  assert.ok(!out.includes('�'));
});

test('cleanCategoryRequest tolerates non-strings', () => {
  assert.equal(cleanCategoryRequest(null), '');
  assert.equal(cleanCategoryRequest(undefined), '');
  assert.equal(cleanCategoryRequest(42), '');
  assert.equal(cleanCategoryRequest({ category: 'x' }), '');
  assert.equal(cleanCategoryRequest(['Zelda']), '');
});

test('isValidCategoryRequest needs a letter or digit', () => {
  assert.equal(isValidCategoryRequest('Zelda'), true);
  assert.equal(isValidCategoryRequest(' 1990s hip-hop '), true);
  assert.equal(isValidCategoryRequest('Élite'), true);
  assert.equal(isValidCategoryRequest('   '), false);
  assert.equal(isValidCategoryRequest(''), false);
  assert.equal(isValidCategoryRequest('!!! ???'), false);
  assert.equal(isValidCategoryRequest(null), false);
});

test('findExistingCategory matches by name or id, ignoring case and spacing', () => {
  const catalog = [
    { id: 'harry-potter', name: 'Harry Potter' },
    { id: 'us-presidents', name: 'US Presidents' },
    { id: 'the-office-us', name: 'The Office (US)' },
    { id: 'hp-sorcerers-stone', name: 'HP: Sorcerer\u2019s Stone' },
  ];
  assert.equal(findExistingCategory('harry potter', catalog), 'Harry Potter');
  assert.equal(findExistingCategory('Harry  Potter!', catalog), 'Harry Potter');
  assert.equal(findExistingCategory('us-presidents', catalog), 'US Presidents');
  assert.equal(findExistingCategory('The Office (US)', catalog), 'The Office (US)');
  assert.equal(findExistingCategory('the office us', catalog), 'The Office (US)');
});

test('findExistingCategory returns null for new or unknown requests', () => {
  const catalog = [{ id: 'harry-potter', name: 'Harry Potter' }];
  assert.equal(findExistingCategory('Zelda', catalog), null);
  assert.equal(findExistingCategory('Harry Potter and the Goblet of Fire', catalog), null);
  assert.equal(findExistingCategory('', catalog), null);
  assert.equal(findExistingCategory('Zelda', null), null);
  assert.equal(findExistingCategory('Zelda', []), null);
});

test('findExistingCategory falls back to id when a catalog entry has no name', () => {
  assert.equal(findExistingCategory('zelda', [{ id: 'zelda' }]), 'zelda');
});
