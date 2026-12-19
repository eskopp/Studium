/** Bohrsches Atommodell des Wasserstoffs. Längen in pm, Energien in eV, Geschwindigkeiten in m/s. */

export const BOHR_RADIUS_PM = 52.9177210903;
export const RYDBERG_EV = 13.605693123;
export const FIRST_ORBIT_SPEED = 2187691.2634;
const HC_EV_NM = 1239.84198;

export const radius = (n: number): number => n * n * BOHR_RADIUS_PM;
export const speed = (n: number): number => FIRST_ORBIT_SPEED / n;
export const energy = (n: number): number => -RYDBERG_EV / (n * n);

/** Wellenlänge des Photons beim Sprung von `from` nach `to` in nm (positiv bei Emission, from > to). */
export function photonWavelengthNm(from: number, to: number): number {
  if (from === to) return Infinity;
  const delta = Math.abs(energy(from) - energy(to));
  return HC_EV_NM / delta;
}

/** Energie, die man zum Ablösen aus Niveau n braucht, in eV. */
export const ionizationEnergy = (n: number): number => RYDBERG_EV / (n * n);
