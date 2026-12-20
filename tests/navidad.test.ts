import assert from 'node:assert/strict';
import { test } from 'node:test';

import { esNavidad } from '../src/lib/navidad';

test('Navidad va del 1 de diciembre al 6 de enero', () => {
  assert.equal(esNavidad(new Date(2026, 10, 30, 12)), false);
  assert.equal(esNavidad(new Date(2026, 11, 1, 12)), true);
  assert.equal(esNavidad(new Date(2026, 11, 25, 12)), true);
  assert.equal(esNavidad(new Date(2027, 0, 6, 12)), true);
  assert.equal(esNavidad(new Date(2027, 0, 7, 12)), false);
  assert.equal(esNavidad(new Date(2027, 5, 15, 12)), false);
});
