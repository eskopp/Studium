import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ATMOSPHERE, FLUIDS, absolutePressure, columnWeight, depthForPressure, forceOnPlate, gaugePressure, heightBalance } from './hydrostatik-math.ts';

const [water, sea, , mercury] = FLUIDS as [(typeof FLUIDS)[0], (typeof FLUIDS)[0], (typeof FLUIDS)[0], (typeof FLUIDS)[0]];
const close = (a: number, b: number, tolerance: number) => assert.ok(Math.abs(a - b) <= tolerance, `${a} ≈ ${b} (±${tolerance})`);

test('Beispiel aus dem Artikel: 10 m Wasser, ρ = 1000, g = 9,81 ergibt 0,98 bar', () => {
  close(gaugePressure({ ...water, density: 1000 }, 10), 98100, 1e-9);
  close(gaugePressure(water, 10) / 1e5, 0.979, 0.002);
});

test('Quecksilbersäule von 760 mm entspricht einer Atmosphäre (bei g = 9,80665 und ρ = 13595,1)', () => {
  close(gaugePressure({ ...mercury, density: 13595.1 }, 0.76, 9.80665), ATMOSPHERE, 1);
});

test('der Druck wächst linear mit der Tiefe und ist proportional zur Dichte', () => {
  close(gaugePressure(water, 20) / gaugePressure(water, 10), 2, 1e-12);
  close(gaugePressure(mercury, 1) / gaugePressure(water, 1), mercury.density / water.density, 1e-12);
  assert.ok(gaugePressure(sea, 10) > gaugePressure(water, 10));
});

test('Absolutdruck = Luftdruck + Schweredruck', () => {
  close(absolutePressure(water, 10, ATMOSPHERE), ATMOSPHERE + gaugePressure(water, 10), 1e-9);
  close(absolutePressure(water, 0, ATMOSPHERE), ATMOSPHERE, 1e-12);
});

test('Umkehrung: Tiefe für 1 bar Überdruck beträgt in Wasser 10,2 m', () => {
  close(depthForPressure(water, 1e5), 10.22, 0.01);
  close(gaugePressure(water, depthForPressure(water, 5e4)), 5e4, 1e-9);
});

test('Kraft auf eine Platte ist Druck mal Fläche und gleich dem Gewicht der Wassersäule darüber', () => {
  const area = 0.04;
  close(forceOnPlate(water, 5, area), columnWeight(water, 5, area), 1e-9);
});

test('U-Rohr: ρ1 h1 = ρ2 h2 (hydrostatisches Gleichgewicht)', () => {
  close(heightBalance(mercury, 0.1, water), 0.1 * mercury.density / water.density, 1e-12);
  close(heightBalance(water, 0.5, water), 0.5, 1e-12);
});
