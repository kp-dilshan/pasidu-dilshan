import assert from 'node:assert/strict';
import test from 'node:test';
import { commandEntries } from '../src/data/guide.ts';
import { searchCommands } from '../src/lib/command-search.ts';
import { sinhala } from '../src/data/translations.ts';
import { createVCard, portfolioUrl } from '../src/lib/business-card.ts';
import { certificates } from '../src/data/credentials.ts';
import { githubResponse } from '../src/lib/github-response.ts';

test('palette finds public projects, accepts Sinhala terms and excludes retired projects', () => {
  assert.equal(searchCommands(commandEntries, 'travel guide')[0]?.href, '/projects/web-development#travel-guide-website');
  assert.equal(searchCommands(commandEntries, 'Salon').length, 0);
  assert.ok(searchCommands(commandEntries, 'අධ්‍යාපනය', (text)=>sinhala[text]??text).some((entry)=>entry.href==='/#education'));
});

test('vCard uses the production URL and public email only', () => {
  const contact=createVCard();
  assert.ok(contact.includes(`URL:${portfolioUrl}\r\n`));
  assert.match(contact,/EMAIL;TYPE=INTERNET:/);
  assert.doesNotMatch(contact,/localhost|^TEL|^ADR/m);
});

test('only the supplied matching AWS IoT course is public', () => {
  const verified=certificates.filter(({visibility})=>visibility==='verified');
  assert.deepEqual(verified.map(({title})=>title),['Getting Started with AWS IoT']);
  assert.ok(commandEntries.some(({href})=>href==='/certificates'));
});

test('GitHub parser preserves real data and falls back on rate limits and network errors', async () => {
  assert.deepEqual(await githubResponse(async () => Response.json({ login: 'kp-dilshan' })), { login: 'kp-dilshan' });
  assert.equal(await githubResponse(async () => new Response('rate limited', { status: 429 })), null);
  assert.equal(await githubResponse(async () => { throw new Error('network offline'); }), null);
});
