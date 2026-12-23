import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('friend decisions scope pending rows and check account and result', () => {
  const source = readFileSync(new URL('../world-connect.html', import.meta.url), 'utf8');
  // Source tripwire only; review equivalent refactors manually.
  assert.ok(source.includes("await query.eq('id',x.id).eq('receiver_id',account).eq('status','pending').select('id');if(user?.id!==account)return;if(error||!data?.length)"), 'Review recipient, pending and stale-result guards');
});
