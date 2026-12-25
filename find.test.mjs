// Run with: node --test
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { find } from './find.js';

const services = JSON.parse(readFileSync(new URL('./services.json', import.meta.url)));
const first = (query) => find(services, query)[0]?.job;

test('finds a service by name, job or everyday word', () => {
  assert.equal(first('S3'), 'Files, photos, videos and backups');
  assert.equal(first('lambda'), 'A small function that runs when something happens');
  assert.equal(first('where do I put photos'), 'Files, photos, videos and backups');
  assert.equal(first('RAG'), 'Search your own documents for AI answers');
  assert.equal(first('login'), "Sign-in for your app's users");
  assert.equal(first('cosmos db'), 'Flexible records without fixed tables');
});
test('files does not match filter', () => assert.ok(find(services, 'files').every((s) => !s.job.startsWith('Filter'))));
test('nonsense finds nothing and an empty search shows everything', () => {
  assert.equal(find(services, 'qwertyuiop').length, 0);
  assert.equal(find(services, ' ').length, services.length);
  assert.ok(find(services, '', 'AI').every((s) => s.group === 'AI'));
});
test('every row is complete', () => {
  for (const s of services) for (const key of ['aws', 'azure', 'google']) assert.ok(s[key].length && s[key].every(Boolean), s.job);
  assert.equal(new Set(services.map((s) => s.job)).size, services.length);
});
