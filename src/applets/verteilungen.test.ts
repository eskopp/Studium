import assert from 'node:assert/strict';
import { test } from 'node:test';
import { erf, gaussPdf, poisson, poissonGaussDeviation, poissonRange, withinSigmas } from './verteilungen-math.ts';

const close = (a: number, b: number, tolerance: number) => assert.ok(Math.abs(a - b) <= tolerance, `${a} ≈ ${b} (±${tolerance})`);

test('Beispiel aus dem Artikel: μ = 4,5, P(4) ≈ 0,19, P(10) ≈ 0,01, unter 10⁻⁶ ab k = 18', () => {
  close(poisson(4, 4.5), 0.1898, 5e-4);
  close(poisson(10, 4.5), 0.0104, 5e-4);
  assert.ok(poisson(17, 4.5) > 1e-6);
  assert.ok(poisson(18, 4.5) < 1e-6);
});

test('Poisson: Summe 1, Mittelwert μ, Varianz μ', () => {
  for (const mu of [0.5, 4.5, 20, 60]) {
    let sum = 0;
    let mean = 0;
    let second = 0;
    for (let k = 0; k < 400; k += 1) {
      const p = poisson(k, mu);
      sum += p;
      mean += k * p;
      second += k * k * p;
    }
    close(sum, 1, 1e-10);
    close(mean, mu, 1e-8);
    close(second - mean * mean, mu, 1e-6);
  }
});

test('Poisson-Sonderfälle', () => {
  assert.equal(poisson(0, 0), 1);
  assert.equal(poisson(3, 0), 0);
  assert.equal(poisson(-1, 2), 0);
  assert.equal(poisson(2.5, 2), 0);
  close(poissonRange(0, 400, 7), 1, 1e-12);
});

test('Gauß: Wahrscheinlichkeiten innerhalb von 1, 2, 3 σ', () => {
  close(withinSigmas(1), 0.6827, 5e-5);
  close(withinSigmas(2), 0.9545, 5e-5);
  close(withinSigmas(3), 0.9973, 5e-5);
  close(withinSigmas(0), 0, 1e-15);
});

test('erf: bekannte Werte und Symmetrie', () => {
  close(erf(0.5), 0.5204998778, 1e-10);
  close(erf(2), 0.9953222650, 1e-10);
  close(erf(4), 0.9999999846, 1e-10);
  assert.equal(erf(-1), -erf(1));
});

test('Gauß-Dichte: Maximum 1/(√(2π)σ), Abfall auf 61 % bei einer Standardabweichung', () => {
  close(gaussPdf(0, 0, 2), 1 / (Math.sqrt(2 * Math.PI) * 2), 1e-12);
  close(gaussPdf(2, 0, 2) / gaussPdf(0, 0, 2), Math.exp(-0.5), 1e-12);
});

test('für große μ nähert sich Poisson der Gauß-Verteilung', () => {
  assert.ok(poissonGaussDeviation(100) < poissonGaussDeviation(10));
  assert.ok(poissonGaussDeviation(100) < 1e-3);
});
