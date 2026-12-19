import assert from 'node:assert/strict';
import { test } from 'node:test';
import { GRAVITY, PAIRS, frictionCurve, horizontal, incline, slipAngleDegrees } from './reibung-math.ts';

const wood = PAIRS[0]!;
const close = (a: number, b: number, tolerance: number) => assert.ok(Math.abs(a - b) <= tolerance, `${a} ≈ ${b} (±${tolerance})`);

test('bis zur Haftgrenze ruht der Körper und die Reibung ist so groß wie die ziehende Kraft', () => {
  const limit = wood.muH * 10 * GRAVITY;
  for (const fraction of [0, 0.3, 0.9, 1]) {
    const r = horizontal(10, fraction * limit, wood);
    assert.equal(r.state, 'ruht');
    close(r.friction, fraction * limit, 1e-12);
    assert.equal(r.acceleration, 0);
  }
});

test('darüber gleitet er, die Reibung fällt auf μ_G F_N und die Beschleunigung folgt aus F − F_G', () => {
  const limit = wood.muH * 10 * GRAVITY;
  const r = horizontal(10, limit * 1.01, wood);
  assert.equal(r.state, 'gleitet');
  close(r.friction, wood.muG * 10 * GRAVITY, 1e-12);
  close(r.acceleration, (limit * 1.01 - r.friction) / 10, 1e-12);
  assert.ok(frictionCurve(10, limit * 1.01, wood) < limit);
});

test('ein schon gleitender Körper wird bei kleinerer Kraft nur verzögert', () => {
  const r = horizontal(10, 5, wood, true);
  assert.equal(r.state, 'gleitet');
  assert.ok(r.acceleration < 0);
});

test('Schiefe Ebene: Grenzwinkel tan α = μ_H, unabhängig von der Masse', () => {
  const angle = slipAngleDegrees(wood.muH);
  close(angle, 26.565, 1e-3);
  for (const mass of [0.1, 1, 100]) {
    assert.equal(incline(mass, angle - 0.1, wood).staysAtRest, true);
    assert.equal(incline(mass, angle + 0.1, wood).staysAtRest, false);
  }
});

test('Schiefe Ebene: Beschleunigung g (sin α − μ_G cos α), ohne Reibung g sin α', () => {
  const r = incline(2, 40, wood);
  const alpha = (40 * Math.PI) / 180;
  close(r.acceleration, GRAVITY * (Math.sin(alpha) - wood.muG * Math.cos(alpha)), 1e-12);
  close(incline(2, 40, { muH: 0, muG: 0 }).acceleration, GRAVITY * Math.sin(alpha), 1e-12);
});

test('die Gleitreibungszahl ist nicht größer als die Haftreibungszahl', () => {
  for (const pair of PAIRS) assert.ok(pair.muG <= pair.muH, pair.label);
});
