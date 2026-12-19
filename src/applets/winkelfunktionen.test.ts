import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { FUNCTIONS, integralOverSphere, sampleInPlane } from './winkelfunktionen-math.ts';

describe('Winkelfunktionen der Orbitale', () => {
  for (const fn of FUNCTIONS) {
    it(`${fn.id}: die Normierung N ergibt das Integral eins über die Einheitskugel`, () => {
      assert.ok(Math.abs(integralOverSphere(fn) - 1) < 1e-3);
    });
  }

  it('p_z ist in der xy-Ebene null und in der xz-Ebene am größten bei 90 Grad', () => {
    const pz = FUNCTIONS.find((fn) => fn.id === 'pz')!;
    assert.ok(sampleInPlane(pz, 'xy', 360).every((value) => Math.abs(value) < 1e-12));
    const xz = sampleInPlane(pz, 'xz', 360);
    assert.ok(Math.abs(xz[90]! - 1) < 1e-12);
  });

  it('die Zahl der Winkelknoten entspricht der Nebenquantenzahl l', () => {
    for (const fn of FUNCTIONS) {
      const expected = fn.l === 0 ? 'keine' : fn.l === 1 ? 'eine' : 'zwei';
      assert.ok(fn.nodes.startsWith(expected), fn.id);
    }
  });

  it('d_z2 wechselt das Vorzeichen bei cos² θ = 1/3', () => {
    const dz2 = FUNCTIONS.find((fn) => fn.id === 'dz2')!;
    const theta = Math.acos(Math.sqrt(1 / 3));
    assert.ok(Math.abs(dz2.f({ x: Math.sin(theta), y: 0, z: Math.cos(theta) })) < 1e-12);
  });
});
