import assert from 'node:assert/strict';
import { test } from 'node:test';
import { energy, ionizationEnergy, photonWavelengthNm, radius, speed } from './bohr-math.ts';

test('erste Bahn: 53 pm, 2,19e6 m/s, -13,6 eV', () => {
  assert.ok(Math.abs(radius(1) - 52.918) < 1e-3);
  assert.ok(Math.abs(speed(1) - 2.1877e6) < 1e3);
  assert.ok(Math.abs(energy(1) + 13.6057) < 1e-3);
});

test('Radius wächst mit n², Geschwindigkeit fällt mit 1/n, Energie mit 1/n²', () => {
  assert.ok(Math.abs(radius(3) / radius(1) - 9) < 1e-12);
  assert.ok(Math.abs(speed(2) / speed(1) - 0.5) < 1e-12);
  assert.ok(Math.abs(energy(4) / energy(1) - 1 / 16) < 1e-12);
});

test('die rote Balmer-Linie 3 -> 2 liegt bei 656 nm', () => {
  assert.ok(Math.abs(photonWavelengthNm(3, 2) - 656.1) < 0.2);
});

test('Lyman-Alpha 2 -> 1 liegt bei 121,5 nm', () => {
  assert.ok(Math.abs(photonWavelengthNm(2, 1) - 121.5) < 0.2);
});

test('Ionisierungsenergie ist der Betrag der Energie', () => {
  assert.equal(ionizationEnergy(2), -energy(2));
});
