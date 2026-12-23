import assert from 'node:assert/strict';
import test from 'node:test';
import { handleInquiry } from '../src/server/contact-endpoint.ts';
import { inquiryLimits, validateInquiry } from '../src/lib/inquiry.ts';

const valid = { name: 'Test Person', email: 'TEST@example.com', projectType: 'IoT Projects',
  budget: '', timeline: 'Next month', message: 'A synthetic inquiry for verification.', website: '' };
const url = 'http://localhost:3102/api/contact';
function request(value = valid, headers = {}) {
  return new Request(url, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(value) });
}

test('validates required values, normalizes fields and rejects spam and oversized inputs', () => {
  assert.equal(validateInquiry(valid)?.email, 'test@example.com');
  assert.equal(validateInquiry(valid)?.budget, null);
  for (const value of [{ ...valid, name: '' }, { ...valid, email: 'broken' }, { ...valid, projectType: 'Unknown' },
    { ...valid, message: 'short' }, { ...valid, website: 'spam' }, { ...valid, message: 'x'.repeat(2501) }]) {
    assert.equal(validateInquiry(value), null);
  }
});

test('endpoint only reports success when storage confirms it', async () => {
  for (const [result, status] of [['saved',201], ['duplicate',409], ['rate_limited',429], ['unavailable',503]]) {
    const response = await handleInquiry(request(), async (inquiry) => {
      assert.equal(inquiry.email, 'test@example.com');
      return result;
    });
    assert.equal(response.status, status);
    assert.deepEqual(await response.json(), { code: result });
  }
  assert.equal((await handleInquiry(request(), async () => { throw Error('connection failure'); })).status, 503);
  const normalizedUrl = request(valid, { Origin: 'http://127.0.0.1:3102', 'Sec-Fetch-Site': 'same-origin' });
  assert.equal((await handleInquiry(normalizedUrl, async () => 'saved')).status, 201);
});

test('invalid, cross-origin and oversized requests never hit storage', async () => {
  const shouldNotSave = async () => assert.fail('Invalid requests must never reach storage');
  assert.equal((await handleInquiry(request({}), shouldNotSave)).status, 400);
  assert.equal((await handleInquiry(request(valid, { Origin: 'https://other.example' }), shouldNotSave)).status, 403);
  assert.equal((await handleInquiry(request(valid, { 'Sec-Fetch-Site': 'cross-site' }), shouldNotSave)).status, 403);
  assert.equal((await handleInquiry(request({ ...valid, message: 'x'.repeat(inquiryLimits.bodyBytes) }), shouldNotSave)).status, 413);
});
