import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FORMULAS, propagate, relativePercent, seededRandom, simulate } from './fehler-math.ts';

const get = (id: string) => FORMULAS.find((f) => f.id === id)!;
const close = (a: number, b: number, tolerance: number) => assert.ok(Math.abs(a - b) <= tolerance, `${a} ≈ ${b} (±${tolerance})`);

test('Summe und Differenz: die Quadrate der absoluten Fehler addieren sich', () => {
  for (const id of ['sum', 'difference']) {
    const r = propagate(get(id), 5, 0.3, 7, 0.4);
    close(r.gauss, 0.5, 1e-12);
    close(r.maximum, 0.7, 1e-12);
  }
});

test('Produkt und Quotient: die Quadrate der relativen Fehler addieren sich', () => {
  for (const id of ['product', 'quotient']) {
    const r = propagate(get(id), 4, 0.2, 5, 0.1);
    close(r.gauss / Math.abs(r.value), Math.hypot(0.2 / 4, 0.1 / 5), 1e-12);
  }
});

test('Potenz: der Exponent zählt mit (σz/z = 2 σx/x für x²)', () => {
  const r = propagate(get('power'), 3, 0.06, 2, 0);
  close(r.gauss / r.value, 2 * (0.06 / 3), 1e-12);
});

test('Zahlenbeispiel des Artikels: g = 9,93 ± 0,11 m/s²', () => {
  const r = propagate(get('fall'), 2, 0.0004, 0.6347, 0.0034);
  close(r.value, 9.93, 0.005);
  close(r.gauss, 0.11, 0.005);
  close(relativePercent(r.gauss, r.value), 1.1, 0.05);
  assert.ok(Math.abs(r.contributionY) > 50 * Math.abs(r.contributionX));
});

test('der Größtfehler ist nie kleiner als der Gaußsche Fehler und höchstens √2-mal so groß bei zwei gleichen Beiträgen', () => {
  for (const formula of FORMULAS) {
    const r = propagate(formula, 3, 0.1, 2, 0.1);
    assert.ok(r.maximum >= r.gauss - 1e-15);
  }
  const equal = propagate(get('sum'), 1, 0.2, 1, 0.2);
  close(equal.maximum / equal.gauss, Math.SQRT2, 1e-12);
});

test('Monte-Carlo-Simulation bestätigt das Fortpflanzungsgesetz bei kleinen Fehlern', () => {
  const random = seededRandom(99);
  for (const id of ['sum', 'product', 'quotient', 'fall']) {
    const formula = get(id);
    const analytic = propagate(formula, 5, 0.05, 3, 0.03).gauss;
    const simulated = simulate(formula, 5, 0.05, 3, 0.03, 200000, random).sigma;
    close(simulated / analytic, 1, 0.01);
  }
});
