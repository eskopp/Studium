import assert from 'node:assert/strict';
import { test } from 'node:test';
import {
  catalystSpeedup,
  deltaG,
  effectiveActivation,
  equilibriumConstant,
  maxCatalystEffect,
  profile,
  reverseActivation,
  temperatureFactor,
  type Reaction,
} from './reaktionsenergie-math.ts';

const base: Reaction = { deltaH: -50, activation: 80, catalyst: 0, deltaS: 0, temperature: 298.15 };

test('Hin- und Rückreaktion: E_A(rück) = E_A(hin) − ΔH', () => {
  assert.equal(reverseActivation(base), 130);
});

test('ΔG = ΔH − TΔS, bei ΔG = 0 ist K = 1', () => {
  const r = { ...base, deltaH: 30, deltaS: 100, temperature: 300 };
  assert.ok(Math.abs(deltaG(r)) < 1e-12);
  assert.ok(Math.abs(equilibriumConstant(r) - 1) < 1e-12);
});

test('exotherm bei ΔS = 0: K groß, endotherm: K klein', () => {
  assert.ok(equilibriumConstant(base) > 1e8);
  assert.ok(equilibriumConstant({ ...base, deltaH: 50 }) < 1e-8);
});

test('ein Katalysator ändert K nicht, senkt aber beide Barrieren gleich stark', () => {
  const catalysed = { ...base, catalyst: 40 };
  assert.equal(equilibriumConstant(catalysed), equilibriumConstant(base));
  assert.equal(effectiveActivation(catalysed), 40);
  assert.equal(reverseActivation(base) - reverseActivation(catalysed), 40);
});

test('50 kJ/mol weniger Barriere beschleunigen bei 298 K um etwa 5,8·10⁸', () => {
  const factor = catalystSpeedup({ ...base, catalyst: 50 });
  assert.ok(Math.abs(factor / 5.8e8 - 1) < 0.02);
});

test('der Katalysator kann die Barriere nicht unter das Energieniveau der Produkte senken', () => {
  const endothermic = { ...base, deltaH: 20, activation: 60, catalyst: 100 };
  assert.equal(maxCatalystEffect(endothermic), 40);
  assert.equal(effectiveActivation(endothermic), 20);
});

test('Temperaturerhöhung um 10 K verdoppelt etwa die Geschwindigkeit bei 50 kJ/mol', () => {
  const factor = temperatureFactor(50, 298.15, 308.15);
  assert.ok(factor > 1.8 && factor < 2.1);
});

test('Profil: Start 0, Gipfel an der Barriere, Ende bei ΔH', () => {
  assert.equal(profile(-50, 80, 0), 0);
  assert.equal(profile(-50, 80, 0.5), 80);
  assert.equal(profile(-50, 80, 1), -50);
});
