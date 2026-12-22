import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const source = readFileSync(new URL('../world-connect.html', import.meta.url), 'utf8');
test('friend refresh rejects stale accounts and responses before handling results', () => {
  const body = source.split('async function loadFriends(){')[1]?.split('if(e1||e2)')[0];
  assert.ok(body && body.includes('const account=user.id,sequence=++friendsLoadSequence;'));
  const after = body.split('await Promise.all(')[1];
  assert.ok(after?.trimEnd().endsWith('if(!user||user.id!==account||sequence!==friendsLoadSequence)return;'));
});
