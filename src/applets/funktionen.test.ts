import assert from 'node:assert/strict';
import { test } from 'node:test';
import { allMappings, classify, inverse } from './funktionen-math.ts';

test('einzelne Beispiele', () => {
  const bijection = classify([2, 0, 1], 3);
  assert.deepEqual([bijection.injective, bijection.surjective, bijection.bijective], [true, true, true]);
  const collision = classify([0, 0, 1], 3);
  assert.deepEqual(collision.collisions, [[0, 1]]);
  assert.deepEqual(collision.missing, [2]);
  assert.equal(collision.injective, false);
  assert.equal(collision.surjective, false);
});

function count(n: number, m: number) {
  let injective = 0;
  let surjective = 0;
  let bijective = 0;
  let total = 0;
  for (const mapping of allMappings(n, m)) {
    const result = classify(mapping, m);
    total += 1;
    if (result.injective) injective += 1;
    if (result.surjective) surjective += 1;
    if (result.bijective) bijective += 1;
  }
  return { total, injective, surjective, bijective };
}

test('Abzählung aller Abbildungen: |B|^|A|, m·(m-1)·… injektive, Surjektionen nach Inklusion-Exklusion', () => {
  assert.deepEqual(count(3, 3), { total: 27, injective: 6, surjective: 6, bijective: 6 });
  assert.deepEqual(count(3, 4), { total: 64, injective: 24, surjective: 0, bijective: 0 });
  assert.deepEqual(count(4, 3), { total: 81, injective: 0, surjective: 36, bijective: 0 });
  assert.deepEqual(count(2, 5), { total: 25, injective: 20, surjective: 0, bijective: 0 });
});

test('injektiv braucht |A| <= |B|, surjektiv braucht |A| >= |B|', () => {
  for (let n = 1; n <= 4; n += 1) {
    for (let m = 1; m <= 4; m += 1) {
      const result = count(n, m);
      if (n > m) assert.equal(result.injective, 0);
      if (n < m) assert.equal(result.surjective, 0);
    }
  }
});

test('Umkehrabbildung: f⁻¹(f(x)) = x', () => {
  const mapping = [2, 0, 1, 3];
  const back = inverse(mapping)!;
  for (let i = 0; i < mapping.length; i += 1) assert.equal(back[mapping[i]!], i);
  assert.equal(inverse([0, 0, 1]), null);
});
