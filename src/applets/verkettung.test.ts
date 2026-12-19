import assert from 'node:assert/strict';
import { test } from 'node:test';
import { FUNCTIONS, compose, composedPattern, definedAt } from './verkettung-math.ts';

const get = (id: string) => FUNCTIONS.find((fn) => fn.id === id)!;

test('das Beispiel aus dem Artikel: f(x) = 2x − 5, g(x) = x²', () => {
  const f = get('lin');
  const g = get('sq');
  assert.equal(compose(g, f)(3), 1);
  assert.equal(compose(f, g)(3), 13);
  assert.equal(composedPattern(g, f), '(2·x − 5)²');
  assert.equal(composedPattern(f, g), '2·(x)² − 5');
});

test('die Verkettung ist im Allgemeinen nicht vertauschbar, aber assoziativ', () => {
  const [f, g, h] = [get('lin'), get('sq'), get('inc')] as const;
  assert.notEqual(compose(g, f)(2), compose(f, g)(2));
  for (const x of [-2, 0.5, 3]) {
    assert.equal(h.f(compose(g, f)(x)), compose(h, g)(f.f(x)));
  }
});

test('Definitionsbereich: g nach f ist nur definiert, wo f(x) im Definitionsbereich von g liegt', () => {
  const root = get('sqrt');
  const lin = get('lin');
  assert.equal(definedAt(root, lin, 2), false);
  assert.equal(definedAt(root, lin, 3), true);
  assert.equal(definedAt(get('inv'), get('inc'), -1), false);
});

test('exp und ln sind zueinander invers', () => {
  const exp = get('exp');
  const ln = get('ln');
  for (const x of [0.5, 1, 7]) assert.ok(Math.abs(compose(exp, ln)(x) - x) < 1e-12);
  for (const x of [-3, 0, 2]) assert.ok(Math.abs(compose(ln, exp)(x) - x) < 1e-12);
});

test('Betrag nach Quadrat ist wieder das Quadrat, Quadrat nach Betrag auch', () => {
  const abs = get('abs');
  const sq = get('sq');
  for (const x of [-3, 2]) {
    assert.equal(compose(abs, sq)(x), x * x);
    assert.equal(compose(sq, abs)(x), x * x);
  }
});
