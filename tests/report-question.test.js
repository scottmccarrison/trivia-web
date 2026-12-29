import test from 'node:test';
import assert from 'node:assert/strict';
import worker from '../worker/src/index.js';

test('report-question rejects an empty report before calling GitHub', async () => {
  const originalFetch = globalThis.fetch;
  let called = false;
  globalThis.fetch = async () => {
    called = true;
    throw new Error('GitHub must not be called for an empty report');
  };
  try {
    const response = await worker.fetch(
      new Request('https://example.test/trivia/api/report-question', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: '{}',
      }),
      { GITHUB_TOKEN: 'test-token' },
      {},
    );
    assert.equal(response.status, 400);
    assert.deepEqual(await response.json(), { error: 'question details required' });
    assert.equal(called, false);
  } finally {
    globalThis.fetch = originalFetch;
  }
});
