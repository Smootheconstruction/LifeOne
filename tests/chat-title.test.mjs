// Run: node --test tests/chat-title.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync(new URL('../world-connect.html', import.meta.url), 'utf8');
test('chat title renders friend names as plain text (source guard)', () => {
  assert.match(page, /\$\(['"]chatTitle['"]\)\.textContent\s*=\s*['"]Chat with ['"]\s*\+\s*name\b/);
  assert.doesNotMatch(page, /\$\(['"]chatTitle['"]\)\.(?:innerHTML|outerHTML|insertAdjacentHTML)\b/);
});
