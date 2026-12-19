import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { argumentDegrees, fromPolar, modulus, multiply, principalDegrees } from './komplex-math.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);

describe('komplexe Zahlen', () => {
  it('Winkel in allen vier Quadranten wie in der Tabelle des Artikels', () => {
    near(argumentDegrees({ re: 1, im: 1 }), 45);
    near(argumentDegrees({ re: -1, im: 1 }), 135);
    near(argumentDegrees({ re: -1, im: -1 }), -135);
    near(argumentDegrees({ re: 1, im: -1 }), -45);
  });

  it('die negative reelle Achse hat den Winkel 180°', () => {
    near(argumentDegrees({ re: -2, im: 0 }), 180);
  });

  it('Beispiel des Artikels: 1 + i hat den Betrag Wurzel 2', () => {
    near(modulus({ re: 1, im: 1 }), Math.SQRT2);
  });

  it('Beispiel des Artikels: r = 2 und φ = 60° ergibt 1 + Wurzel 3 · i', () => {
    const z = fromPolar(2, 60);
    near(z.re, 1);
    near(z.im, Math.sqrt(3));
  });

  it('bei der Multiplikation multiplizieren sich die Beträge und addieren sich die Winkel', () => {
    const z = fromPolar(1.5, 100);
    const w = fromPolar(2, 130);
    const product = multiply(z, w);
    near(modulus(product), 3);
    near(argumentDegrees(product), principalDegrees(230));
  });

  it('der Hauptwert liegt in (−180°, 180°]', () => {
    near(principalDegrees(190), -170);
    near(principalDegrees(-180), 180);
    near(principalDegrees(540), 180);
  });
});
