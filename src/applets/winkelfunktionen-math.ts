/**
 * Winkelanteile der s-, p- und d-Orbitale in kartesischer Form mit der Einheitsrichtung
 * (x, y, z) = (sin t cos p, sin t sin p, cos t). Die Funktionen stehen so in der Vorlesung.
 */
export interface Direction {
  x: number;
  y: number;
  z: number;
}

export interface AngularFunction {
  id: string;
  name: string;
  /** Winkelfunktion in Kugelkoordinaten als Text. */
  formula: string;
  /** Normierung N, sodass das Integral von (N f)^2 über die Einheitskugel eins ergibt. */
  norm: number;
  /** Quantenzahl l, zugleich die Zahl der Winkelknoten. */
  l: number;
  /** Beschreibung der Knotenflächen. */
  nodes: string;
  f: (u: Direction) => number;
}

const sqrt = Math.sqrt;
const pi = Math.PI;

export const FUNCTIONS: AngularFunction[] = [
  {
    id: 's',
    name: 's',
    formula: 'konstant',
    norm: sqrt(1 / (4 * pi)),
    l: 0,
    nodes: 'keine Winkelknoten',
    f: () => 1,
  },
  {
    id: 'px',
    name: 'pₓ',
    formula: 'sin θ cos φ',
    norm: sqrt(3 / (4 * pi)),
    l: 1,
    nodes: 'eine Knotenebene: x = 0 (die yz-Ebene)',
    f: ({ x }) => x,
  },
  {
    id: 'py',
    name: 'p_y',
    formula: 'sin θ sin φ',
    norm: sqrt(3 / (4 * pi)),
    l: 1,
    nodes: 'eine Knotenebene: y = 0 (die xz-Ebene)',
    f: ({ y }) => y,
  },
  {
    id: 'pz',
    name: 'p_z',
    formula: 'cos θ',
    norm: sqrt(3 / (4 * pi)),
    l: 1,
    nodes: 'eine Knotenebene: z = 0 (die xy-Ebene)',
    f: ({ z }) => z,
  },
  {
    id: 'dxz',
    name: 'd_xz',
    formula: 'sin θ cos θ cos φ',
    norm: sqrt(15 / (4 * pi)),
    l: 2,
    nodes: 'zwei Knotenebenen: x = 0 und z = 0',
    f: ({ x, z }) => x * z,
  },
  {
    id: 'dyz',
    name: 'd_yz',
    formula: 'sin θ cos θ sin φ',
    norm: sqrt(15 / (4 * pi)),
    l: 2,
    nodes: 'zwei Knotenebenen: y = 0 und z = 0',
    f: ({ y, z }) => y * z,
  },
  {
    id: 'dxy',
    name: 'd_xy',
    formula: 'sin² θ sin 2φ',
    norm: sqrt(15 / (16 * pi)),
    l: 2,
    nodes: 'zwei Knotenebenen: x = 0 und y = 0',
    f: ({ x, y }) => 2 * x * y,
  },
  {
    id: 'dx2y2',
    name: 'd_x²−y²',
    formula: 'sin² θ cos 2φ',
    norm: sqrt(15 / (16 * pi)),
    l: 2,
    nodes: 'zwei Knotenebenen: x = y und x = −y',
    f: ({ x, y }) => x * x - y * y,
  },
  {
    id: 'dz2',
    name: 'd_z²',
    formula: '3 cos² θ − 1',
    norm: sqrt(5 / (16 * pi)),
    l: 2,
    nodes: 'zwei Knotenkegel bei cos² θ = 1/3, also θ ≈ 54,7° und 125,3°',
    f: ({ z }) => 3 * z * z - 1,
  },
];

export type Plane = 'xz' | 'yz' | 'xy';

/** Einheitsrichtung im Winkel alpha in einer Koordinatenebene, gemessen von der ersten Achse. */
export function directionInPlane(plane: Plane, alpha: number): Direction {
  const c = Math.cos(alpha);
  const s = Math.sin(alpha);
  if (plane === 'xz') return { x: c, y: 0, z: s };
  if (plane === 'yz') return { x: 0, y: c, z: s };
  return { x: c, y: s, z: 0 };
}

/** Werte der Funktion entlang eines Kreises in der Ebene, `count` Punkte von 0 bis 2 pi. */
export function sampleInPlane(fn: AngularFunction, plane: Plane, count: number): number[] {
  const values: number[] = [];
  for (let i = 0; i < count; i += 1) {
    values.push(fn.f(directionInPlane(plane, (2 * pi * i) / count)));
  }
  return values;
}

/** Integral von (N f)^2 über die Einheitskugel mit der Mittelpunktsregel. */
export function integralOverSphere(fn: AngularFunction, steps = 400): number {
  const dt = pi / steps;
  const dp = (2 * pi) / (2 * steps);
  let sum = 0;
  for (let i = 0; i < steps; i += 1) {
    const t = (i + 0.5) * dt;
    for (let j = 0; j < 2 * steps; j += 1) {
      const p = (j + 0.5) * dp;
      const value = fn.norm * fn.f({ x: Math.sin(t) * Math.cos(p), y: Math.sin(t) * Math.sin(p), z: Math.cos(t) });
      sum += value * value * Math.sin(t) * dt * dp;
    }
  }
  return sum;
}
