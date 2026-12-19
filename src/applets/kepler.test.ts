import assert from 'node:assert/strict';
import { test } from 'node:test';
import { aphelion, areaBetween, areaByIntegration, eccentricAnomaly, ellipseArea, perihelion, position, speed, sweptArea } from './kepler-math.ts';

const close = (a: number, b: number, tolerance: number) => assert.ok(Math.abs(a - b) <= tolerance, `${a} ≈ ${b} (±${tolerance})`);

test('die Kepler-Gleichung ist erfüllt', () => {
  for (const e of [0, 0.3, 0.7, 0.95]) {
    for (const m of [0.1, 1, 2.5, 4, 6]) {
      const big = eccentricAnomaly(m, e);
      close(big - e * Math.sin(big), m, 1e-12);
    }
  }
});

test('Perihel bei M = 0 im Abstand 1 − e, Aphel bei M = π im Abstand 1 + e', () => {
  close(position(0, 0.6).r, perihelion(0.6), 1e-12);
  close(position(Math.PI, 0.6).r, aphelion(0.6), 1e-12);
});

test('der Ort liegt auf der Ellipse mit Brennpunkt im Ursprung: r = a (1 − e cos E)', () => {
  const e = 0.5;
  for (const m of [0.5, 2, 4.5]) {
    const p = position(m, e);
    const big = eccentricAnomaly(m, e);
    close(p.r, 1 - e * Math.cos(big), 1e-12);
  }
});

test('Flächensatz: gleiche Zeiten, gleiche Flächen, auch wenn das Stück bei Perihel oder Aphel liegt', () => {
  const e = 0.7;
  const slices = 8;
  const areas = Array.from({ length: slices }, (_, i) => areaBetween((2 * Math.PI * i) / slices, (2 * Math.PI * (i + 1)) / slices, e));
  const first = areas[0]!;
  for (const area of areas) close(area / first, 1, 1e-12);
  close(areas.reduce((s, a) => s + a, 0), ellipseArea(e), 1e-12);
});

test('die geometrisch integrierte Fläche ½ r² dθ stimmt mit der Formel überein', () => {
  for (const [m1, m2] of [[0, 0.5], [2.5, 3.8], [5.5, 7.0]] as const) {
    close(areaByIntegration(m1, m2, 0.6), areaBetween(m1, m2, 0.6), 1e-6);
  }
});

test('im Perihel läuft der Planet schneller als im Aphel, im Verhältnis (1 + e)/(1 − e)', () => {
  const e = 0.5;
  close(speed(perihelion(e)) / speed(aphelion(e)), (1 + e) / (1 - e), 1e-12);
});

test('der Kreis (e = 0) hat konstanten Abstand und Winkel proportional zur Zeit', () => {
  for (const m of [0.3, 1.2, 3]) {
    const p = position(m, 0);
    close(p.r, 1, 1e-12);
    close(Math.atan2(p.y, p.x), m, 1e-12);
  }
  close(sweptArea(2 * Math.PI, 0), Math.PI, 1e-12);
});
