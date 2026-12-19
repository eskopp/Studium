/** Schweredruck in ruhenden Flüssigkeiten: p = p0 + ρ g h. */

export interface Fluid {
  id: string;
  label: string;
  /** Dichte in kg/m³ bei etwa 20 °C. */
  density: number;
}

export const FLUIDS: readonly Fluid[] = [
  { id: 'water', label: 'Wasser', density: 998 },
  { id: 'sea', label: 'Meerwasser', density: 1025 },
  { id: 'oil', label: 'Speiseöl', density: 920 },
  { id: 'mercury', label: 'Quecksilber', density: 13546 },
];

export const GRAVITY = 9.81;
export const ATMOSPHERE = 101325;

/** Hydrostatischer Überdruck in Pa in der Tiefe h (m). */
export const gaugePressure = (fluid: Fluid, depth: number, g = GRAVITY): number => fluid.density * g * depth;

/** Absoluter Druck in Pa mit dem Oberflächendruck p0. */
export const absolutePressure = (fluid: Fluid, depth: number, surfacePressure: number, g = GRAVITY): number =>
  surfacePressure + gaugePressure(fluid, depth, g);

/** Kraft auf eine waagerechte Fläche A (m²) in der Tiefe h durch den Überdruck, in N. */
export const forceOnPlate = (fluid: Fluid, depth: number, area: number, g = GRAVITY): number => gaugePressure(fluid, depth, g) * area;

/** Tiefe, in der der Überdruck den Wert p erreicht. */
export const depthForPressure = (fluid: Fluid, pressure: number, g = GRAVITY): number => pressure / (fluid.density * g);

/** Dichte, Gewichtskraft und Druck: Die Gewichtskraft der Säule über der Fläche A ist ρ g h A. */
export const columnWeight = (fluid: Fluid, depth: number, area: number, g = GRAVITY): number => fluid.density * g * depth * area;

/** Gleichgewicht zweier Flüssigkeiten in einem U-Rohr: ρ1 h1 = ρ2 h2. */
export const heightBalance = (fluid1: Fluid, height1: number, fluid2: Fluid): number => (fluid1.density * height1) / fluid2.density;
