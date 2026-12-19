/** Spektralserien des Wasserstoffs nach der Rydberg-Formel (unendlich schwerer Kern, Vakuumwellenlängen). */

export const RYDBERG_PER_M = 10973731.568;

export interface Series {
  id: string;
  name: string;
  lower: number;
}

export const SERIES: readonly Series[] = [
  { id: 'lyman', name: 'Lyman', lower: 1 },
  { id: 'balmer', name: 'Balmer', lower: 2 },
  { id: 'paschen', name: 'Paschen', lower: 3 },
];

export const wavelengthNm = (lower: number, upper: number): number =>
  1e9 / (RYDBERG_PER_M * (1 / (lower * lower) - 1 / (upper * upper)));

export const seriesLimitNm = (lower: number): number => 1e9 / (RYDBERG_PER_M / (lower * lower));

export function lines(series: Series, count: number): { upper: number; nm: number }[] {
  return Array.from({ length: count }, (_, i) => ({ upper: series.lower + 1 + i, nm: wavelengthNm(series.lower, series.lower + 1 + i) }));
}

export type Region = 'ultraviolett' | 'sichtbar' | 'infrarot';

export function region(nm: number): Region {
  if (nm < 380) return 'ultraviolett';
  if (nm <= 780) return 'sichtbar';
  return 'infrarot';
}

/** Näherung der Farbe sichtbaren Lichts, Werte 0 bis 255, außerhalb null. */
export function color(nm: number): [number, number, number] | null {
  if (nm < 380 || nm > 780) return null;
  let r = 0;
  let g = 0;
  let b = 0;
  if (nm < 440) {
    r = -(nm - 440) / 60;
    b = 1;
  } else if (nm < 490) {
    g = (nm - 440) / 50;
    b = 1;
  } else if (nm < 510) {
    g = 1;
    b = -(nm - 510) / 20;
  } else if (nm < 580) {
    r = (nm - 510) / 70;
    g = 1;
  } else if (nm < 645) {
    r = 1;
    g = -(nm - 645) / 65;
  } else {
    r = 1;
  }
  const factor = nm < 420 ? 0.3 + (0.7 * (nm - 380)) / 40 : nm > 700 ? 0.3 + (0.7 * (780 - nm)) / 80 : 1;
  const scale = (v: number) => Math.round(255 * (v * factor) ** 0.8);
  return [scale(r), scale(g), scale(b)];
}
