/** Poisson- und Gauß-Verteilung. */

/** Poisson-Wahrscheinlichkeit P(k) = e^(−μ) μ^k / k!, über die Rekursion P(k) = P(k−1) μ / k berechnet. */
export function poisson(k: number, mu: number): number {
  if (k < 0 || !Number.isInteger(k) || mu < 0) return 0;
  let p = Math.exp(-mu);
  for (let i = 1; i <= k; i += 1) p *= mu / i;
  return p;
}

export const gaussPdf = (x: number, mu: number, sigma: number): number =>
  Math.exp(-((x - mu) ** 2) / (2 * sigma * sigma)) / (Math.sqrt(2 * Math.PI) * sigma);

/** Fehlerfunktion, Reihenentwicklung für kleine und Kettenbruch für große Argumente (Genauigkeit besser als 1e-12). */
export function erf(x: number): number {
  const sign = x < 0 ? -1 : 1;
  const a = Math.abs(x);
  if (a < 3) {
    let term = a;
    let sum = a;
    for (let n = 1; n < 200; n += 1) {
      term *= (-a * a) / n;
      sum += term / (2 * n + 1);
      if (Math.abs(term) < 1e-17 * Math.abs(sum)) break;
    }
    return (sign * 2 * sum) / Math.sqrt(Math.PI);
  }
  let fraction = 0;
  for (let n = 60; n >= 1; n -= 1) fraction = n / 2 / (a + fraction);
  return sign * (1 - Math.exp(-a * a) / (Math.sqrt(Math.PI) * (a + fraction)));
}

/** Wahrscheinlichkeit, dass ein Gauß-verteilter Wert in [μ − nσ, μ + nσ] liegt. */
export const withinSigmas = (n: number): number => erf(n / Math.SQRT2);

/** Summe der Poisson-Wahrscheinlichkeiten für k von `from` bis `to`. */
export function poissonRange(from: number, to: number, mu: number): number {
  let sum = 0;
  for (let k = Math.max(0, from); k <= to; k += 1) sum += poisson(k, mu);
  return sum;
}

/** Größter Abstand zwischen Poisson-Wahrscheinlichkeit und Gauß-Dichte (μ, √μ) über alle k, ein Maß für die Annäherung. */
export function poissonGaussDeviation(mu: number): number {
  let worst = 0;
  const limit = Math.ceil(mu + 8 * Math.sqrt(mu) + 5);
  for (let k = 0; k <= limit; k += 1) worst = Math.max(worst, Math.abs(poisson(k, mu) - gaussPdf(k, mu, Math.sqrt(mu))));
  return worst;
}
