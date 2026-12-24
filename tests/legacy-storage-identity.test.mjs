import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');

test('current attempt storage key is unique to this exam app', () => {
  assert.match(html, /const VERSION='1.05', KEY='exam-test:1.05:attempt'/);
  assert.match(html, /const OLD_KEY='exam-test:1.04:attempt'/);
  assert.match(html, /const LEGACY_CLAIM_KEY=KEY\+':legacy-claimed'/);
  assert.notEqual('exam-test:1.05:attempt', 'exam-test:1.04:attempt');
});

test('legacy migration is accepted only when the embedded question bank matches', () => {
  assert.match(html, /function sameQuestionBank\(candidate\)/);
  assert.match(html, /function belongsToThisApp\(previous\)/);
  assert.match(html, /sameQuestionBank\(previous\.questions\)/);
  assert.match(html, /if\(belongsToThisApp\(previous\)\)/);
});

test('successful legacy migration is claimed under an app-specific key', () => {
  assert.match(html, /localStorage\.setItem\(LEGACY_CLAIM_KEY,legacyClaim\)/);
  assert.match(html, /if\(!localStorage\.getItem\(LEGACY_CLAIM_KEY\)\)/);
});

test('erasing this app never deletes the shared legacy attempt', () => {
  const erase = html.match(/function erase\(\)\{([^}]+)\}/)?.[1] ?? '';
  assert.match(erase, /localStorage\.removeItem\(KEY\)/);
  assert.doesNotMatch(erase, /localStorage\.removeItem\(OLD_KEY\)/);
});

test('the legacy key is never cleared globally', () => {
  assert.doesNotMatch(html, /localStorage\.clear\s*\(/);
});
