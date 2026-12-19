/** Haft- und Gleitreibung nach dem Coulombschen Modell: F_H ≤ μ_H F_N, F_G = μ_G F_N. */

export const GRAVITY = 9.81;

export interface Surface {
  id: string;
  label: string;
  /** Haftreibungszahl und Gleitreibungszahl. Richtwerte für trockene Oberflächen. */
  muH: number;
  muG: number;
}

export const PAIRS: readonly Surface[] = [
  { id: 'wood', label: 'Holz auf Holz', muH: 0.5, muG: 0.3 },
  { id: 'steel', label: 'Stahl auf Stahl (trocken)', muH: 0.7, muG: 0.5 },
  { id: 'rubber', label: 'Gummi auf Asphalt (trocken)', muH: 0.9, muG: 0.7 },
  { id: 'ice', label: 'Stahl auf Eis', muH: 0.03, muG: 0.02 },
  { id: 'teflon', label: 'Teflon auf Stahl', muH: 0.04, muG: 0.04 },
];

export type Motion = 'ruht' | 'gleitet';

export interface HorizontalResult {
  state: Motion;
  /** Betrag der tatsächlich wirkenden Reibungskraft in N. */
  friction: number;
  /** Beschleunigung in m/s². */
  acceleration: number;
}

/** Körper der Masse m auf waagerechter Unterlage, von außen waagerecht mit F gezogen. `moving` sagt, ob er schon gleitet. */
export function horizontal(mass: number, pull: number, pair: Pick<Surface, 'muH' | 'muG'>, moving = false): HorizontalResult {
  const normal = mass * GRAVITY;
  const maxStatic = pair.muH * normal;
  const kinetic = pair.muG * normal;
  if (!moving && pull <= maxStatic) return { state: 'ruht', friction: pull, acceleration: 0 };
  return { state: 'gleitet', friction: kinetic, acceleration: (pull - kinetic) / mass };
}

/** Reibungskraft als Funktion der ziehenden Kraft beim Anfahren aus der Ruhe: erst gleich F, dann Sprung auf F_G. */
export function frictionCurve(mass: number, pull: number, pair: Pick<Surface, 'muH' | 'muG'>): number {
  return horizontal(mass, pull, pair, false).friction;
}

export interface InclineResult {
  /** Hangabtriebskraft mg sin α. */
  slope: number;
  normal: number;
  maxStatic: number;
  kinetic: number;
  /** Ruht der Körper, wenn er losgelassen wird? */
  staysAtRest: boolean;
  /** Beschleunigung entlang der Ebene (positiv hangabwärts), 0 wenn er ruht. */
  acceleration: number;
}

export function incline(mass: number, angleDegrees: number, pair: Pick<Surface, 'muH' | 'muG'>): InclineResult {
  const alpha = (angleDegrees * Math.PI) / 180;
  const slope = mass * GRAVITY * Math.sin(alpha);
  const normal = mass * GRAVITY * Math.cos(alpha);
  const maxStatic = pair.muH * normal;
  const kinetic = pair.muG * normal;
  const staysAtRest = slope <= maxStatic;
  return { slope, normal, maxStatic, kinetic, staysAtRest, acceleration: staysAtRest ? 0 : (slope - kinetic) / mass };
}

/** Grenzwinkel, bei dem der Körper zu rutschen beginnt: tan α = μ_H (unabhängig von der Masse). */
export const slipAngleDegrees = (muH: number): number => (Math.atan(muH) * 180) / Math.PI;
