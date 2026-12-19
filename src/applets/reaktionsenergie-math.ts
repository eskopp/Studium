/** Energieprofil einer Reaktion, Gleichgewichtskonstante und Geschwindigkeitskonstante. Energien in kJ/mol. */

export const R = 8.314462618e-3; // kJ/(mol K)

export interface Reaction {
  /** Reaktionsenthalpie in kJ/mol. */
  deltaH: number;
  /** Aktivierungsenergie der Hinreaktion ohne Katalysator in kJ/mol. */
  activation: number;
  /** Wie viel der Katalysator die Barriere senkt, in kJ/mol. */
  catalyst: number;
  /** Reaktionsentropie in J/(mol K). */
  deltaS: number;
  temperature: number;
}

/** Höchste Absenkung, bei der die Barriere nicht unter beide Energieniveaus rutscht. */
export const maxCatalystEffect = (r: Pick<Reaction, 'deltaH' | 'activation'>): number =>
  Math.max(0, r.activation - Math.max(0, r.deltaH));

export const effectiveActivation = (r: Reaction): number => r.activation - Math.min(r.catalyst, maxCatalystEffect(r));
export const reverseActivation = (r: Reaction): number => effectiveActivation(r) - r.deltaH;

/** Freie Reaktionsenthalpie in kJ/mol: dG = dH - T dS. */
export const deltaG = (r: Reaction): number => r.deltaH - (r.temperature * r.deltaS) / 1000;

/** Gleichgewichtskonstante K = exp(-dG/RT). */
export const equilibriumConstant = (r: Reaction): number => Math.exp(-deltaG(r) / (R * r.temperature));

/** Faktor, um den der Katalysator die Geschwindigkeitskonstante vergrößert (gleiche Vorfaktoren). */
export const catalystSpeedup = (r: Reaction): number => Math.exp((r.activation - effectiveActivation(r)) / (R * r.temperature));

/** Verhältnis k(T2) / k(T1) nach Arrhenius für die Aktivierungsenergie ea in kJ/mol. */
export const temperatureFactor = (ea: number, t1: number, t2: number): number => Math.exp((ea / R) * (1 / t1 - 1 / t2));

const smooth = (t: number) => 3 * t * t - 2 * t * t * t;

/** Energie entlang der Reaktionskoordinate x in [0, 1], schematisch, mit waagerechten Tangenten bei Edukt, Barriere und Produkt. */
export function profile(deltaH: number, barrier: number, x: number): number {
  if (x <= 0.5) return barrier * smooth(x / 0.5);
  return barrier + (deltaH - barrier) * smooth((x - 0.5) / 0.5);
}
