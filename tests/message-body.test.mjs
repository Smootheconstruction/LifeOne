import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../world-connect.html', import.meta.url), 'utf8');
const safe = s => s.includes("el('div',m.body,'bubble'") &&
  !/(?:innerHTML|outerHTML|insertAdjacentHTML)[^;\n]*\bm\.body/.test(s);

test('message bubbles retain the element helper and avoid direct HTML sinks', () => {
  assert.ok(safe(source));
  assert.ok(!safe(source + '\nnode.innerHTML = m.body;'));
});
