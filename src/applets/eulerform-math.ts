/** Potenzen und Wurzeln komplexer Zahlen in Polar- und Eulerform. Winkel in Grad. */

import { fromPolar, modulus, multiply, principalDegrees, type Complex } from './komplex-math.ts';

export interface Polar {
  r: number;
  degrees: number;
}

/** z^k nach dem Satz von de Moivre: Betrag r^k, Winkel k·φ. */
export const powerPolar = (z: Polar, k: number): Polar => ({ r: z.r ** k, degrees: z.degrees * k });

export const toComplex = (p: Polar): Complex => fromPolar(p.r, p.degrees);

/** z^k durch wiederholtes Multiplizieren in der Normalform, zum Gegenprüfen. */
export function powerByMultiplication(z: Complex, k: number): Complex {
  let result: Complex = { re: 1, im: 0 };
  for (let i = 0; i < k; i += 1) result = multiply(result, z);
  return result;
}

/** Alle Potenzen z^1 bis z^n in der Ebene. */
export const powers = (z: Polar, n: number): Complex[] => Array.from({ length: n }, (_, i) => toComplex(powerPolar(z, i + 1)));

/** Die n-ten Wurzeln aus w = ρ e^{iθ}: r = ρ^(1/n), Winkel (θ + 360° k)/n für k = 0 … n−1. */
export function roots(w: Polar, n: number): Polar[] {
  return Array.from({ length: n }, (_, k) => ({ r: w.r ** (1 / n), degrees: (w.degrees + 360 * k) / n }));
}

export const mainAngle = (degrees: number): number => principalDegrees(degrees);

export { modulus };
