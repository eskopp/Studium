/**
 * Rotations-Schwingungs-Spektrum eines zweiatomigen Moleküls im Modell des starren Rotators und
 * harmonisch-anharmonischen Schwingers. Wellenzahlen in 1/cm, Temperatur in K.
 */

export const HC_OVER_K = 1.438776877; // cm K

export interface Molecule {
  id: string;
  name: string;
  /** Bandenursprung 0 -> 1 in 1/cm. */
  bandOrigin: number;
  /** Rotationskonstante B im Schwingungsgrundzustand in 1/cm. */
  b: number;
  irActive: boolean;
}

/** Werte aus dem NIST Chemistry WebBook, gerundet. */
export const MOLECULES: readonly Molecule[] = [
  { id: 'HCl', name: 'HCl', bandOrigin: 2885.9, b: 10.44, irActive: true },
  { id: 'CO', name: 'CO', bandOrigin: 2143.3, b: 1.9225, irActive: true },
  { id: 'N2', name: 'N₂', bandOrigin: 2329.9, b: 1.9896, irActive: false },
];

export const rotationalEnergy = (b: number, j: number): number => b * j * (j + 1);

/** R-Zweig (J -> J+1): nu0 + 2B (J+1), J ab 0. */
export const rBranch = (m: Molecule, j: number): number => m.bandOrigin + 2 * m.b * (j + 1);
/** P-Zweig (J -> J-1): nu0 - 2B J, J ab 1. */
export const pBranch = (m: Molecule, j: number): number => m.bandOrigin - 2 * m.b * j;

/** Besetzung des Rotationsniveaus J bei der Temperatur T, normiert auf die Summe 1 über J = 0 bis jMax. */
export function population(b: number, temperature: number, jMax = 60): number[] {
  const weights = Array.from({ length: jMax + 1 }, (_, j) => (2 * j + 1) * Math.exp((-HC_OVER_K * rotationalEnergy(b, j)) / temperature));
  const total = weights.reduce((sum, w) => sum + w, 0);
  return weights.map((w) => w / total);
}

/** Wahrscheinlichste Rotationsquantenzahl: sqrt(kT / (2 h c B)) - 1/2. */
export const mostPopulated = (b: number, temperature: number): number => Math.sqrt(temperature / (2 * HC_OVER_K * b)) - 0.5;

export interface Line {
  branch: 'P' | 'R';
  j: number;
  wavenumber: number;
  /** Relative Intensität, proportional zur Besetzung des Ausgangsniveaus. */
  intensity: number;
}

export function spectrum(m: Molecule, temperature: number, maxJ = 18): Line[] {
  const pops = population(m.b, temperature, maxJ + 1);
  const lines: Line[] = [];
  for (let j = 0; j <= maxJ; j += 1) lines.push({ branch: 'R', j, wavenumber: rBranch(m, j), intensity: pops[j] ?? 0 });
  for (let j = 1; j <= maxJ; j += 1) lines.push({ branch: 'P', j, wavenumber: pBranch(m, j), intensity: pops[j] ?? 0 });
  return lines.sort((a, c) => a.wavenumber - c.wavenumber);
}
