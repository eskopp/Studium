/** Wasserhärte aus Calcium und Magnesium. Masse in mg/l, Stoffmenge in mmol/l. */

export const MOLAR_MASS_CA = 40.078;
export const MOLAR_MASS_MG = 24.305;
const MOLAR_MASS_CAO = 56.0774;
/** 1 °dH entspricht 10 mg CaO pro Liter. */
export const MMOL_PER_DH = 10 / MOLAR_MASS_CAO;
export const MOLAR_MASS_NA = 22.98977;
/** Typische Kapazität eines starksauren Kationenaustauschers in mol Ladungen pro Liter Harz. */
export const RESIN_CAPACITY_EQ_PER_L = 1.8;

export const toMmol = (mgPerLitre: number, molarMass: number): number => mgPerLitre / molarMass;

export const totalHardness = (caMg: number, mgMg: number): number => toMmol(caMg, MOLAR_MASS_CA) + toMmol(mgMg, MOLAR_MASS_MG);

export const toDegreesDh = (mmolPerLitre: number): number => mmolPerLitre / MMOL_PER_DH;

export type Range = 'weich' | 'mittel' | 'hart';

/** Härtebereiche nach dem Wasch- und Reinigungsmittelgesetz (seit 2007). */
export function hardnessRange(mmolPerLitre: number): Range {
  if (mmolPerLitre < 1.5) return 'weich';
  if (mmolPerLitre <= 2.5) return 'mittel';
  return 'hart';
}

/** Natrium, das beim Austausch ins Wasser kommt: jedes zweiwertige Kation gibt zwei Na⁺ ab. */
export const sodiumAdded = (mmolHardness: number): number => 2 * mmolHardness * MOLAR_MASS_NA;

/** Wasservolumen in Litern, das ein Liter Harz enthärten kann, bis es erschöpft ist. */
export const volumePerLitreOfResin = (mmolHardness: number): number =>
  mmolHardness > 0 ? (RESIN_CAPACITY_EQ_PER_L * 1000) / (2 * mmolHardness) : Infinity;
