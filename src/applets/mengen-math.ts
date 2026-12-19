/** Mengenoperationen auf einer endlichen Grundmenge. Eine Operation ist durch ihre Wahrheitstafel über (in A, in B) festgelegt. */

export type Operation = 'union' | 'intersection' | 'differenceAB' | 'differenceBA' | 'symmetric' | 'complementA' | 'complementB';

export const OPERATIONS: readonly { id: Operation; label: string; formula: string }[] = [
  { id: 'union', label: 'Vereinigung', formula: 'A ∪ B' },
  { id: 'intersection', label: 'Schnitt', formula: 'A ∩ B' },
  { id: 'differenceAB', label: 'Differenz A ohne B', formula: 'A \\ B' },
  { id: 'differenceBA', label: 'Differenz B ohne A', formula: 'B \\ A' },
  { id: 'symmetric', label: 'Symmetrische Differenz', formula: 'A △ B' },
  { id: 'complementA', label: 'Komplement von A', formula: 'Aᶜ' },
  { id: 'complementB', label: 'Komplement von B', formula: 'Bᶜ' },
];

/** Gehört ein Element mit diesen Eigenschaften zum Ergebnis? */
export function includes(operation: Operation, inA: boolean, inB: boolean): boolean {
  switch (operation) {
    case 'union':
      return inA || inB;
    case 'intersection':
      return inA && inB;
    case 'differenceAB':
      return inA && !inB;
    case 'differenceBA':
      return inB && !inA;
    case 'symmetric':
      return inA !== inB;
    case 'complementA':
      return !inA;
    case 'complementB':
      return !inB;
  }
}

export function apply(operation: Operation, a: ReadonlySet<number>, b: ReadonlySet<number>, universe: readonly number[]): number[] {
  return universe.filter((x) => includes(operation, a.has(x), b.has(x)));
}

export type Region = 'onlyA' | 'both' | 'onlyB' | 'outside';

export const regionOf = (inA: boolean, inB: boolean): Region => (inA ? (inB ? 'both' : 'onlyA') : inB ? 'onlyB' : 'outside');

/** Welche der vier Regionen des Venn-Diagramms zur Operation gehören. */
export function highlightedRegions(operation: Operation): Region[] {
  const all: [boolean, boolean][] = [[true, false], [true, true], [false, true], [false, false]];
  return all.filter(([inA, inB]) => includes(operation, inA, inB)).map(([inA, inB]) => regionOf(inA, inB));
}

/** Eine Zahl wechselt beim Anklicken zwischen: in keiner Menge, nur in A, in beiden, nur in B. */
export function nextState(state: Region): Region {
  return state === 'outside' ? 'onlyA' : state === 'onlyA' ? 'both' : state === 'both' ? 'onlyB' : 'outside';
}

export const listing = (values: readonly number[]): string => (values.length === 0 ? '∅' : `{${values.join(', ')}}`);
