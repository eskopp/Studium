import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  MATERIALS,
  crossSection,
  diameterChange,
  elasticLimitForce,
  elongation,
  springConstant,
  strain,
  strainEnergy,
  stress,
  volumeChangeExact,
  volumeChangeLinear,
  type Rod,
} from './elastizitaet-math.ts';

const rod: Rod = { length: 2, diameter: 0.01 };
const steel = MATERIALS[0]!;
const rubber = MATERIALS[4]!;
const close = (a: number, b: number, relative: number) => assert.ok(Math.abs(a - b) <= relative * Math.abs(b), `${a} ≈ ${b}`);

test('Hookesches Gesetz σ = E ε und ΔL = F L / (E A)', () => {
  const force = 10000;
  close(stress(force, rod), force / crossSection(rod), 1e-12);
  close(strain(force, rod, steel) * steel.youngModulus, stress(force, rod), 1e-12);
  close(elongation(force, rod, steel), (force * rod.length) / (steel.youngModulus * crossSection(rod)), 1e-12);
});

test('Stahlstab 2 m, 10 mm Durchmesser, 10 kN: ΔL ≈ 1,2 mm', () => {
  const dl = elongation(10000, rod, steel);
  assert.ok(dl > 1.2e-3 && dl < 1.25e-3);
});

test('die Dicke nimmt ab: ΔD/D = −μ ΔL/L', () => {
  const force = 5000;
  close(diameterChange(force, rod, steel) / rod.diameter, -steel.poisson * (elongation(force, rod, steel) / rod.length), 1e-12);
  assert.ok(diameterChange(force, rod, steel) < 0);
});

test('Volumenänderung: für μ = 0,5 inkompressibel, für μ < 0,5 positiv, linear und exakt stimmen bei kleiner Dehnung überein', () => {
  const incompressible = { ...steel, poisson: 0.5 };
  assert.ok(Math.abs(volumeChangeLinear(1000, rod, incompressible)) < 1e-15);
  assert.ok(volumeChangeLinear(1000, rod, steel) > 0);
  close(volumeChangeExact(1000, rod, steel), volumeChangeLinear(1000, rod, steel), 1e-2);
});

test('Federkonstante k = E A / L und F = k ΔL', () => {
  const force = 3000;
  close(springConstant(rod, steel) * elongation(force, rod, steel), force, 1e-12);
});

test('Gummi dehnt sich bei gleicher Kraft viel stärker als Stahl', () => {
  assert.ok(elongation(10, rod, rubber) > 1000 * elongation(10, rod, steel));
});

test('die Dehnenergie ist ½ k ΔL², und der elastische Bereich endet bei σ = Streckgrenze', () => {
  const force = 4000;
  const dl = elongation(force, rod, steel);
  close(strainEnergy(force, rod, steel), 0.5 * springConstant(rod, steel) * dl * dl, 1e-12);
  close(stress(elasticLimitForce(rod, steel), rod), steel.yieldStrength, 1e-12);
});

test('alle Poissonzahlen liegen zwischen −1 und 0,5', () => {
  for (const material of MATERIALS) assert.ok(material.poisson > -1 && material.poisson <= 0.5, material.label);
});
