import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SPECIES, equation, oxidationNumber, role, roman } from './schwefel-math.ts';

const find = (id: string) => SPECIES.find((s) => s.id === id)!;

test('Oxidationszahlen entsprechen den Tabellen der Vorlesung', () => {
  const expected: Record<string, number> = {
    's2-': -2,
    h2s: -2,
    s8: 0,
    s2o3: 2,
    so2: 4,
    h2so3: 4,
    'so3 2-': 4,
    so3: 6,
    h2so4: 6,
    'so4 2-': 6,
  };
  for (const [id, value] of Object.entries(expected)) assert.equal(oxidationNumber(find(id)), value, id);
});

test('Rechnung als Text für H2SO3', () => {
  assert.equal(equation(find('h2so3')), '2·(+1) + x + 3·(−2) = 0');
  assert.equal(equation(find('so4 2-')), 'x + 4·(−2) = −2');
});

test('römische Zahlen', () => {
  assert.equal(roman(-2), '−II');
  assert.equal(roman(0), '0');
  assert.equal(roman(6), '+VI');
});

test('Rolle: Sulfid nur Reduktionsmittel, Sulfat nur Oxidationsmittel, SO2 beides', () => {
  assert.equal(role(-2), 'nur Reduktionsmittel');
  assert.equal(role(6), 'nur Oxidationsmittel');
  assert.equal(role(4), 'beides möglich');
});

test('Claus: Komproportionierung von -II und +IV ergibt 0 (Elektronenbilanz)', () => {
  const h2s = oxidationNumber(find('h2s'));
  const so2 = oxidationNumber(find('so2'));
  const donated = 2 * (0 - h2s);
  const accepted = 1 * (so2 - 0);
  assert.equal(donated, accepted);
});
