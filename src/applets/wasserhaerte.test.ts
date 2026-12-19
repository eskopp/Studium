import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  MMOL_PER_DH,
  MOLAR_MASS_CA,
  MOLAR_MASS_MG,
  hardnessRange,
  sodiumAdded,
  toDegreesDh,
  toMmol,
  totalHardness,
  volumePerLitreOfResin,
} from './wasserhaerte-math.ts';

test('1 °dH sind 0,1783 mmol/l, 1 mmol/l sind 5,61 °dH', () => {
  assert.ok(Math.abs(MMOL_PER_DH - 0.17832) < 1e-4);
  assert.ok(Math.abs(toDegreesDh(1) - 5.6077) < 1e-3);
});

test('Calcium und Magnesium werden in mmol/l umgerechnet und addiert', () => {
  assert.ok(Math.abs(toMmol(80.156, MOLAR_MASS_CA) - 2) < 1e-9);
  assert.ok(Math.abs(totalHardness(40.078, 24.305) - 2) < 1e-9);
  assert.ok(Math.abs(totalHardness(0, MOLAR_MASS_MG * 3) - 3) < 1e-9);
});

test('Härtebereiche nach Waschmittelgesetz: weich unter 1,5, mittel bis 2,5, darüber hart', () => {
  assert.equal(hardnessRange(1.49), 'weich');
  assert.equal(hardnessRange(1.5), 'mittel');
  assert.equal(hardnessRange(2.5), 'mittel');
  assert.equal(hardnessRange(2.51), 'hart');
  assert.ok(Math.abs(toDegreesDh(1.5) - 8.41) < 0.01);
  assert.ok(Math.abs(toDegreesDh(2.5) - 14.02) < 0.01);
});

test('der Austauscher gibt pro zweiwertigem Ion zwei Natriumionen ab', () => {
  assert.ok(Math.abs(sodiumAdded(1) - 2 * 22.98977) < 1e-9);
});

test('ein Liter Harz enthärtet bei 2 mmol/l etwa 450 Liter', () => {
  assert.ok(Math.abs(volumePerLitreOfResin(2) - 450) < 1e-9);
  assert.equal(volumePerLitreOfResin(0), Infinity);
});
