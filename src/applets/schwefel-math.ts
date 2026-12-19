/** Oxidationszahlen des Schwefels aus der Summenformel und der Ladung. */

export interface Species {
  id: string;
  /** Anzeigeformel mit Unicode-Indizes. */
  formula: string;
  name: string;
  /** Anzahl der Atome je Element. */
  atoms: { S: number; H?: number; O?: number; Na?: number };
  charge: number;
}

/** Feste Oxidationszahlen der Partner: H +1, Na +1, O -2. */
const PARTNER = { H: 1, Na: 1, O: -2 } as const;

/** Mittlere Oxidationszahl der Schwefelatome: (Ladung - Summe der Partner) / Zahl der Schwefelatome. */
export function oxidationNumber(species: Species): number {
  const { S, H = 0, Na = 0, O = 0 } = species.atoms;
  const partners = H * PARTNER.H + Na * PARTNER.Na + O * PARTNER.O;
  return (species.charge - partners) / S;
}

/** Rechnung als Text, zum Beispiel 2·(+1) + x + 3·(−2) = 0. */
export function equation(species: Species): string {
  const { S, H = 0, Na = 0, O = 0 } = species.atoms;
  const parts: string[] = [];
  if (H) parts.push(`${H}·(+1)`);
  if (Na) parts.push(`${Na}·(+1)`);
  parts.push(S === 1 ? 'x' : `${S}x`);
  if (O) parts.push(`${O}·(−2)`);
  const charge = species.charge === 0 ? '0' : species.charge > 0 ? `+${species.charge}` : `−${-species.charge}`;
  return `${parts.join(' + ')} = ${charge}`;
}

export const SPECIES: readonly Species[] = [
  { id: 's2-', formula: 'S²⁻', name: 'Sulfid', atoms: { S: 1 }, charge: -2 },
  { id: 'h2s', formula: 'H₂S', name: 'Schwefelwasserstoff', atoms: { S: 1, H: 2 }, charge: 0 },
  { id: 's8', formula: 'S₈', name: 'elementarer Schwefel', atoms: { S: 8 }, charge: 0 },
  { id: 's2o3', formula: 'S₂O₃²⁻', name: 'Thiosulfat (Mittel)', atoms: { S: 2, O: 3 }, charge: -2 },
  { id: 'so2', formula: 'SO₂', name: 'Schwefeldioxid', atoms: { S: 1, O: 2 }, charge: 0 },
  { id: 'h2so3', formula: 'H₂SO₃', name: 'Schweflige Säure', atoms: { S: 1, H: 2, O: 3 }, charge: 0 },
  { id: 'so3 2-', formula: 'SO₃²⁻', name: 'Sulfit', atoms: { S: 1, O: 3 }, charge: -2 },
  { id: 'so3', formula: 'SO₃', name: 'Schwefeltrioxid', atoms: { S: 1, O: 3 }, charge: 0 },
  { id: 'h2so4', formula: 'H₂SO₄', name: 'Schwefelsäure', atoms: { S: 1, H: 2, O: 4 }, charge: 0 },
  { id: 'so4 2-', formula: 'SO₄²⁻', name: 'Sulfat', atoms: { S: 1, O: 4 }, charge: -2 },
];

export const LOWEST = -2;
export const HIGHEST = 6;

export function roman(value: number): string {
  if (value === 0) return '0';
  const numerals = ['', 'I', 'II', 'III', 'IV', 'V', 'VI'];
  const text = numerals[Math.abs(Math.round(value))] ?? String(value);
  return value < 0 ? `−${text}` : `+${text}`;
}

export type Role = 'nur Reduktionsmittel' | 'nur Oxidationsmittel' | 'beides möglich';

/** Ein Teilchen in der niedrigsten Stufe kann nur oxidiert werden, in der höchsten nur reduziert. */
export function role(oxidation: number): Role {
  if (oxidation <= LOWEST) return 'nur Reduktionsmittel';
  if (oxidation >= HIGHEST) return 'nur Oxidationsmittel';
  return 'beides möglich';
}
