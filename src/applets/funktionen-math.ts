/** Eigenschaften von Abbildungen zwischen endlichen Mengen. Ein Mapping ordnet dem Index i des Definitionsbereichs den Index f(i) des Zielbereichs zu. */

export interface Classification {
  injective: boolean;
  surjective: boolean;
  bijective: boolean;
  /** Paare von Eingaben mit gleichem Ausgang. */
  collisions: [number, number][];
  /** Elemente des Zielbereichs, die nicht getroffen werden. */
  missing: number[];
}

export function classify(mapping: readonly number[], codomainSize: number): Classification {
  const collisions: [number, number][] = [];
  for (let i = 0; i < mapping.length; i += 1) {
    for (let j = i + 1; j < mapping.length; j += 1) {
      if (mapping[i] === mapping[j]) collisions.push([i, j]);
    }
  }
  const hit = new Set(mapping);
  const missing = Array.from({ length: codomainSize }, (_, k) => k).filter((k) => !hit.has(k));
  const injective = collisions.length === 0;
  const surjective = missing.length === 0;
  return { injective, surjective, bijective: injective && surjective, collisions, missing };
}

/** Umkehrabbildung einer Bijektion, sonst null. */
export function inverse(mapping: readonly number[]): number[] | null {
  const result = new Array<number>(mapping.length).fill(-1);
  for (let i = 0; i < mapping.length; i += 1) {
    const target = mapping[i]!;
    if (target < 0 || target >= mapping.length || result[target] !== -1) return null;
    result[target] = i;
  }
  return result;
}

/** Alle Abbildungen von n auf m Elemente: m^n Stück. */
export function* allMappings(n: number, m: number): Generator<number[]> {
  const current = new Array<number>(n).fill(0);
  for (;;) {
    yield [...current];
    let position = n - 1;
    while (position >= 0 && current[position] === m - 1) {
      current[position] = 0;
      position -= 1;
    }
    if (position < 0) return;
    current[position]! += 1;
  }
}

export const DOMAIN_NAMES = ['1', '2', '3', '4', '5'];
export const CODOMAIN_NAMES = ['a', 'b', 'c', 'd', 'e'];
