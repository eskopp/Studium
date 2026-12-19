import assert from 'node:assert/strict';
import { test } from 'node:test';
import { SERIES, color, lines, region, seriesLimitNm, wavelengthNm } from './wasserstoffserien-math.ts';

test('die Bereiche der Serien stimmen mit der Tabelle im Artikel überein', () => {
  const [lyman, balmer, paschen] = SERIES as [(typeof SERIES)[0], (typeof SERIES)[0], (typeof SERIES)[0]];
  assert.ok(Math.abs(seriesLimitNm(lyman.lower) - 91.1) < 0.2);
  assert.ok(Math.abs(wavelengthNm(1, 2) - 121.6) < 0.1);
  assert.ok(Math.abs(seriesLimitNm(balmer.lower) - 364.6) < 0.2);
  assert.ok(Math.abs(wavelengthNm(2, 3) - 656.1) < 0.2);
  assert.ok(Math.abs(seriesLimitNm(paschen.lower) - 820.4) < 0.5);
  assert.ok(Math.abs(wavelengthNm(3, 4) - 1875) < 1);
});

test('die Linien rücken zur Seriengrenze zusammen', () => {
  const list = lines(SERIES[1]!, 8);
  for (let i = 1; i < list.length; i += 1) {
    assert.ok(list[i]!.nm < list[i - 1]!.nm);
    assert.ok(list[i]!.nm > seriesLimitNm(2));
  }
});

test('Spektralbereich und Farbe', () => {
  assert.equal(region(121), 'ultraviolett');
  assert.equal(region(486), 'sichtbar');
  assert.equal(region(1875), 'infrarot');
  assert.equal(color(121), null);
  assert.ok((color(656)?.[0] ?? 0) > 200);
});
