import assert from 'node:assert/strict';
import { test } from 'node:test';
import { modulus, multiply } from './komplex-math.ts';
import { powerByMultiplication, powerPolar, powers, roots, toComplex } from './eulerform-math.ts';

const close = (a: number, b: number, tolerance = 1e-9) => assert.ok(Math.abs(a - b) <= tolerance, `${a} ≈ ${b}`);

test('Satz von de Moivre: Polarform und wiederholte Multiplikation stimmen überein', () => {
  const z = { r: 1.3, degrees: 37 };
  for (const k of [1, 2, 5, 9, 13]) {
    const a = toComplex(powerPolar(z, k));
    const b = powerByMultiplication(toComplex(z), k);
    close(a.re, b.re, 1e-8);
    close(a.im, b.im, 1e-8);
  }
});

test('Betrag wächst als r^k, Winkel als k·φ', () => {
  const list = powers({ r: 0.9, degrees: 20 }, 6);
  list.forEach((point, index) => close(modulus(point), 0.9 ** (index + 1)));
  assert.deepEqual(powerPolar({ r: 2, degrees: 30 }, 3), { r: 8, degrees: 90 });
});

test('auf dem Einheitskreis mit φ = 360°/n gilt z^n = 1', () => {
  for (const n of [3, 5, 8]) {
    const z = toComplex(powerPolar({ r: 1, degrees: 360 / n }, n));
    close(z.re, 1);
    close(z.im, 0);
  }
});

test('Beispiel aus dem Artikel: (√3 + i)^13 hat den Betrag 2^13 und den Winkel 390° = 30° ·13', () => {
  const polar = { r: 2, degrees: 30 };
  assert.equal(powerPolar(polar, 13).r, 8192);
  assert.equal(powerPolar(polar, 13).degrees, 390);
  const z = toComplex(polar);
  close(z.re, Math.sqrt(3), 1e-12);
  close(z.im, 1, 1e-12);
});

test('n-te Wurzeln: jede Wurzel hoch n ergibt w', () => {
  for (const [rho, theta, n] of [[8, 180, 3], [1, 0, 6], [2, 75, 5], [0.5, -120, 4]] as const) {
    const w = toComplex({ r: rho, degrees: theta });
    for (const root of roots({ r: rho, degrees: theta }, n)) {
      const back = powerByMultiplication(toComplex(root), n);
      close(back.re, w.re, 1e-9);
      close(back.im, w.im, 1e-9);
    }
  }
});

test('die Wurzeln sind gleichmäßig verteilt, ihre Summe ist 0 (n ≥ 2)', () => {
  const list = roots({ r: 5, degrees: 40 }, 7).map(toComplex);
  const sum = list.reduce((acc, z) => ({ re: acc.re + z.re, im: acc.im + z.im }), { re: 0, im: 0 });
  close(sum.re, 0);
  close(sum.im, 0);
  const radii = list.map(modulus);
  radii.forEach((radius) => close(radius, radii[0]!));
  const step = roots({ r: 5, degrees: 40 }, 7).map((root) => root.degrees);
  for (let i = 1; i < step.length; i += 1) close(step[i]! - step[i - 1]!, 360 / 7);
});

test('dritte Wurzel aus -8: -2 ist eine Lösung', () => {
  const list = roots({ r: 8, degrees: 180 }, 3).map(toComplex);
  assert.ok(list.some((z) => Math.abs(z.re + 2) < 1e-9 && Math.abs(z.im) < 1e-9));
  assert.ok(list.some((z) => Math.abs(z.re - 1) < 1e-9 && Math.abs(z.im - Math.sqrt(3)) < 1e-9));
});

test('das Produkt zweier Polarformen addiert die Winkel', () => {
  const a = toComplex({ r: 2, degrees: 30 });
  const b = toComplex({ r: 3, degrees: 45 });
  const c = multiply(a, b);
  close(modulus(c), 6);
  close((Math.atan2(c.im, c.re) * 180) / Math.PI, 75, 1e-9);
});
