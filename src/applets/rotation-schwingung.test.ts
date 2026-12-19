import assert from 'node:assert/strict';
import { test } from 'node:test';
import { MOLECULES, mostPopulated, pBranch, population, rBranch, rotationalEnergy, spectrum } from './rotation-schwingung-math.ts';

const hcl = MOLECULES[0]!;
const co = MOLECULES[1]!;

test('benachbarte Linien haben den Abstand 2B, in der Mitte klafft eine Lücke von 4B', () => {
  assert.ok(Math.abs(rBranch(hcl, 1) - rBranch(hcl, 0) - 2 * hcl.b) < 1e-9);
  assert.ok(Math.abs(pBranch(hcl, 1) - pBranch(hcl, 2) - 2 * hcl.b) < 1e-9);
  assert.ok(Math.abs(rBranch(hcl, 0) - pBranch(hcl, 1) - 4 * hcl.b) < 1e-9);
});

test('die Linienlage folgt aus den Niveaus: E(J+1) - E(J) = 2B (J+1)', () => {
  for (let j = 0; j < 10; j += 1) {
    assert.ok(Math.abs(rotationalEnergy(hcl.b, j + 1) - rotationalEnergy(hcl.b, j) - 2 * hcl.b * (j + 1)) < 1e-9);
  }
});

test('die Besetzungen summieren sich zu 1 und das Maximum liegt bei sqrt(kT/2hcB) - 1/2', () => {
  const pops = population(co.b, 300, 80);
  assert.ok(Math.abs(pops.reduce((a, b) => a + b, 0) - 1) < 1e-12);
  const best = pops.indexOf(Math.max(...pops));
  assert.ok(Math.abs(best - mostPopulated(co.b, 300)) <= 1);
});

test('bei höherer Temperatur liegt das Maximum bei größerem J', () => {
  assert.ok(mostPopulated(hcl.b, 600) > mostPopulated(hcl.b, 200));
});

test('das Spektrum enthält P- und R-Zweig, die Lücke liegt am Bandenursprung', () => {
  const lines = spectrum(hcl, 300);
  assert.ok(lines.some((line) => line.branch === 'P'));
  assert.ok(lines.some((line) => line.branch === 'R'));
  assert.ok(!lines.some((line) => Math.abs(line.wavenumber - hcl.bandOrigin) < 2 * hcl.b - 1e-9));
});

test('N2 ist nicht IR-aktiv', () => {
  assert.equal(MOLECULES[2]!.irActive, false);
});
