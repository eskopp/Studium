import assert from 'node:assert/strict';
import { test } from 'node:test';
import { OPERATIONS, apply, highlightedRegions, includes, listing, nextState, regionOf } from './mengen-math.ts';

const universe = [1, 2, 3, 4, 5, 6, 7, 8];
const A = new Set([1, 2, 3, 4]);
const B = new Set([3, 4, 5]);

test('das Beispiel aus dem Artikel', () => {
  assert.deepEqual(apply('union', A, B, universe), [1, 2, 3, 4, 5]);
  assert.deepEqual(apply('intersection', A, B, universe), [3, 4]);
  assert.deepEqual(apply('differenceAB', A, B, universe), [1, 2]);
  assert.deepEqual(apply('differenceBA', A, B, universe), [5]);
  assert.deepEqual(apply('symmetric', A, B, universe), [1, 2, 5]);
});

test('Komplemente beziehen sich auf die Grundmenge', () => {
  assert.deepEqual(apply('complementA', A, B, universe), [5, 6, 7, 8]);
  assert.deepEqual(apply('complementB', A, B, universe), [1, 2, 6, 7, 8]);
});

test('Gesetze gelten für alle Mengenpaare der Grundmenge {1,2,3,4}', () => {
  const u = [1, 2, 3, 4];
  for (let a = 0; a < 16; a += 1) {
    for (let b = 0; b < 16; b += 1) {
      const sa = new Set(u.filter((_, i) => (a >> i) & 1));
      const sb = new Set(u.filter((_, i) => (b >> i) & 1));
      const union = apply('union', sa, sb, u);
      const intersection = apply('intersection', sa, sb, u);
      assert.equal(union.length, sa.size + sb.size - intersection.length);
      const notUnion = u.filter((x) => !union.includes(x));
      const compA = apply('complementA', sa, sb, u);
      const compB = apply('complementB', sa, sb, u);
      assert.deepEqual(notUnion, compA.filter((x) => compB.includes(x)));
      assert.deepEqual(apply('symmetric', sa, sb, u), [...apply('differenceAB', sa, sb, u), ...apply('differenceBA', sa, sb, u)].sort());
    }
  }
});

test('hervorgehobene Regionen', () => {
  assert.deepEqual(highlightedRegions('intersection'), ['both']);
  assert.deepEqual(highlightedRegions('union').sort(), ['both', 'onlyA', 'onlyB']);
  assert.deepEqual(highlightedRegions('complementA').sort(), ['onlyB', 'outside']);
  assert.equal(regionOf(true, false), 'onlyA');
});

test('der Zustand eines Elements läuft im Kreis durch alle vier Regionen', () => {
  let state = regionOf(false, false);
  const seen = new Set<string>();
  for (let i = 0; i < 4; i += 1) {
    seen.add(state);
    state = nextState(state);
  }
  assert.equal(seen.size, 4);
  assert.equal(state, 'outside');
});

test('Anzeige und Operationsliste', () => {
  assert.equal(listing([]), '∅');
  assert.equal(listing([1, 3]), '{1, 3}');
  assert.equal(OPERATIONS.length, 7);
  assert.equal(includes('symmetric', true, true), false);
});
