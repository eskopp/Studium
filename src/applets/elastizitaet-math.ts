/** Hookesches Gesetz und Querkontraktion für einen Zugstab (kleine Dehnungen). */

export interface Material {
  id: string;
  label: string;
  /** Elastizitätsmodul in Pa. */
  youngModulus: number;
  /** Poissonzahl μ (dimensionslos). */
  poisson: number;
  /** Streck- bzw. Fließgrenze in Pa, grober Richtwert für die Grenze des elastischen Bereichs. */
  yieldStrength: number;
}

/** Typische Richtwerte, die tatsächlichen Werte hängen von der Legierung und der Behandlung ab. */
export const MATERIALS: readonly Material[] = [
  { id: 'steel', label: 'Baustahl', youngModulus: 210e9, poisson: 0.3, yieldStrength: 235e6 },
  { id: 'aluminium', label: 'Aluminium', youngModulus: 70e9, poisson: 0.33, yieldStrength: 100e6 },
  { id: 'copper', label: 'Kupfer', youngModulus: 120e9, poisson: 0.34, yieldStrength: 70e6 },
  { id: 'glass', label: 'Glas', youngModulus: 70e9, poisson: 0.22, yieldStrength: 40e6 },
  { id: 'rubber', label: 'Gummi', youngModulus: 0.02e9, poisson: 0.49, yieldStrength: 10e6 },
];

export interface Rod {
  /** Länge in m und Durchmesser in m. */
  length: number;
  diameter: number;
}

export const crossSection = (rod: Rod): number => (Math.PI * rod.diameter ** 2) / 4;

/** Zugspannung σ = F/A in Pa. */
export const stress = (force: number, rod: Rod): number => force / crossSection(rod);

/** Relative Dehnung ε = σ/E. */
export const strain = (force: number, rod: Rod, material: Material): number => stress(force, rod) / material.youngModulus;

/** Längenänderung ΔL = ε L in m. */
export const elongation = (force: number, rod: Rod, material: Material): number => strain(force, rod, material) * rod.length;

/** Änderung des Durchmessers ΔD = −μ ε D in m. */
export const diameterChange = (force: number, rod: Rod, material: Material): number => -material.poisson * strain(force, rod, material) * rod.diameter;

/** Relative Volumenänderung in erster Ordnung ΔV/V = (1 − 2μ) ε. */
export const volumeChangeLinear = (force: number, rod: Rod, material: Material): number => (1 - 2 * material.poisson) * strain(force, rod, material);

/** Exakte relative Volumenänderung (1 + ε)(1 − μ ε)² − 1 bei der angenommenen linearen Querkontraktion. */
export function volumeChangeExact(force: number, rod: Rod, material: Material): number {
  const e = strain(force, rod, material);
  return (1 + e) * (1 - material.poisson * e) ** 2 - 1;
}

/** Federkonstante des Stabes k = E A / L in N/m. */
export const springConstant = (rod: Rod, material: Material): number => (material.youngModulus * crossSection(rod)) / rod.length;

/** Größte Zugkraft im elastischen Bereich. */
export const elasticLimitForce = (rod: Rod, material: Material): number => material.yieldStrength * crossSection(rod);

/** Dehnenergie E = ½ k ΔL² = ½ F ΔL, in J. */
export const strainEnergy = (force: number, rod: Rod, material: Material): number => 0.5 * force * elongation(force, rod, material);
