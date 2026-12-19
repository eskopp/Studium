/** Fehlerfortpflanzung für Funktionen zweier Messgrößen: Gaußsche (quadratische) Addition und Größtfehler. */

export interface Formula {
  id: string;
  label: string;
  f: (x: number, y: number) => number;
  /** Partielle Ableitungen nach x und y. */
  dfdx: (x: number, y: number) => number;
  dfdy: (x: number, y: number) => number;
}

export const FORMULAS: readonly Formula[] = [
  { id: 'sum', label: 'z = x + y', f: (x, y) => x + y, dfdx: () => 1, dfdy: () => 1 },
  { id: 'difference', label: 'z = x − y', f: (x, y) => x - y, dfdx: () => 1, dfdy: () => -1 },
  { id: 'product', label: 'z = x · y', f: (x, y) => x * y, dfdx: (_, y) => y, dfdy: (x) => x },
  { id: 'quotient', label: 'z = x / y', f: (x, y) => x / y, dfdx: (_, y) => 1 / y, dfdy: (x, y) => -x / (y * y) },
  { id: 'fall', label: 'g = 2 x / y²  (Fallstrecke x, Fallzeit y)', f: (x, y) => (2 * x) / (y * y), dfdx: (_, y) => 2 / (y * y), dfdy: (x, y) => (-4 * x) / (y * y * y) },
  { id: 'power', label: 'z = x² · y', f: (x, y) => x * x * y, dfdx: (x, y) => 2 * x * y, dfdy: (x) => x * x },
];

export interface Result {
  value: number;
  /** Beiträge der beiden Größen: (∂f/∂x σx) und (∂f/∂y σy). */
  contributionX: number;
  contributionY: number;
  /** Gaußsche Fortpflanzung √(a² + b²). */
  gauss: number;
  /** Größtfehler |a| + |b|. */
  maximum: number;
}

export function propagate(formula: Formula, x: number, sigmaX: number, y: number, sigmaY: number): Result {
  const a = formula.dfdx(x, y) * sigmaX;
  const b = formula.dfdy(x, y) * sigmaY;
  return { value: formula.f(x, y), contributionX: a, contributionY: b, gauss: Math.hypot(a, b), maximum: Math.abs(a) + Math.abs(b) };
}

/** Zufallszahlen mit festem Startwert. */
export function seededRandom(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Normalverteilte Zufallszahl (Box-Muller). */
export function gaussian(random: () => number): number {
  const u = Math.max(random(), 1e-12);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * random());
}

/** Streuung von z, wenn x und y unabhängig gaußverteilt streuen: Monte-Carlo-Kontrolle des Gesetzes. */
export function simulate(formula: Formula, x: number, sigmaX: number, y: number, sigmaY: number, count: number, random: () => number): { mean: number; sigma: number } {
  let sum = 0;
  let square = 0;
  for (let i = 0; i < count; i += 1) {
    const z = formula.f(x + sigmaX * gaussian(random), y + sigmaY * gaussian(random));
    sum += z;
    square += z * z;
  }
  const mean = sum / count;
  return { mean, sigma: Math.sqrt(Math.max(0, square / count - mean * mean)) };
}

/** Relativer Fehler aus Betrag und Wert, in Prozent. */
export const relativePercent = (error: number, value: number): number => (value === 0 ? Infinity : (100 * Math.abs(error)) / Math.abs(value));
