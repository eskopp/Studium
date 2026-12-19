/** Bewegung auf einer Kepler-Ellipse und der Flächensatz. Die große Halbachse a = 1, Länge ohne Einheit. */

/** Löst die Kepler-Gleichung M = E − e sin E nach der exzentrischen Anomalie E (Newton-Verfahren). */
export function eccentricAnomaly(meanAnomaly: number, e: number): number {
  const m = ((meanAnomaly % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI);
  let estimate = e < 0.8 ? m : Math.PI;
  for (let i = 0; i < 50; i += 1) {
    const delta = (estimate - e * Math.sin(estimate) - m) / (1 - e * Math.cos(estimate));
    estimate -= delta;
    if (Math.abs(delta) < 1e-14) break;
  }
  return estimate;
}

/** Ort relativ zur Sonne im Brennpunkt (Ursprung), das Perihel liegt auf der positiven x-Achse. */
export function position(meanAnomaly: number, e: number): { x: number; y: number; r: number } {
  const big = eccentricAnomaly(meanAnomaly, e);
  const x = Math.cos(big) - e;
  const y = Math.sqrt(1 - e * e) * Math.sin(big);
  return { x, y, r: Math.hypot(x, y) };
}

export const semiMinorAxis = (e: number): number => Math.sqrt(1 - e * e);

/** Fläche, die der Fahrstrahl vom Perihel bis zur mittleren Anomalie M überstreicht: A = (a b / 2) M. */
export const sweptArea = (meanAnomaly: number, e: number): number => 0.5 * semiMinorAxis(e) * meanAnomaly;

/** Gesamtfläche der Ellipse π a b. */
export const ellipseArea = (e: number): number => Math.PI * semiMinorAxis(e);

/** Fläche zwischen zwei mittleren Anomalien (aufeinanderfolgende Zeitpunkte), Zeit proportional zu M. */
export const areaBetween = (m1: number, m2: number, e: number): number => sweptArea(m2, e) - sweptArea(m1, e);

/** Bahngeschwindigkeit im Abstand r nach der Vis-viva-Gleichung, in Einheiten von sqrt(G M / a). */
export const speed = (r: number): number => Math.sqrt(2 / r - 1);

export const perihelion = (e: number): number => 1 - e;
export const aphelion = (e: number): number => 1 + e;

/** Vom Fahrstrahl zwischen zwei exzentrischen Anomalien überstrichene Fläche durch numerische Integration von ½ r² dθ. */
export function areaByIntegration(m1: number, m2: number, e: number, steps = 4000): number {
  let sum = 0;
  let previous = position(m1, e);
  let angle = Math.atan2(previous.y, previous.x);
  for (let i = 1; i <= steps; i += 1) {
    const current = position(m1 + ((m2 - m1) * i) / steps, e);
    const next = Math.atan2(current.y, current.x);
    let d = next - angle;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    sum += 0.5 * ((previous.r + current.r) / 2) ** 2 * d;
    previous = current;
    angle = next;
  }
  return sum;
}
