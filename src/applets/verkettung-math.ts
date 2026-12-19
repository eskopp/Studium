/** Verkettung reeller Funktionen. Jede Funktion hat ein Textmuster mit dem Platzhalter {x} für das Argument. */

export interface Fn {
  id: string;
  /** Muster, in dem {x} durch das Argument ersetzt wird, zum Beispiel "({x})²". */
  pattern: string;
  /** Anzeige als f(x) = … */
  display: string;
  f: (x: number) => number;
  domain: string;
}

export const FUNCTIONS: readonly Fn[] = [
  { id: 'lin', pattern: '2·{x} − 5', display: '2x − 5', f: (x) => 2 * x - 5, domain: 'ℝ' },
  { id: 'sq', pattern: '({x})²', display: 'x²', f: (x) => x * x, domain: 'ℝ' },
  { id: 'inc', pattern: '{x} + 1', display: 'x + 1', f: (x) => x + 1, domain: 'ℝ' },
  { id: 'sqrt', pattern: '√({x})', display: '√x', f: (x) => Math.sqrt(x), domain: 'x ≥ 0' },
  { id: 'inv', pattern: '1/({x})', display: '1/x', f: (x) => 1 / x, domain: 'x ≠ 0' },
  { id: 'sin', pattern: 'sin({x})', display: 'sin x', f: (x) => Math.sin(x), domain: 'ℝ' },
  { id: 'abs', pattern: '|{x}|', display: '|x|', f: (x) => Math.abs(x), domain: 'ℝ' },
  { id: 'exp', pattern: 'e^({x})', display: 'eˣ', f: (x) => Math.exp(x), domain: 'ℝ' },
  { id: 'ln', pattern: 'ln({x})', display: 'ln x', f: (x) => Math.log(x), domain: 'x > 0' },
];

/** g nach f: erst f, dann g. */
export const compose = (g: Fn, f: Fn) => (x: number): number => g.f(f.f(x));

/** Text der Verkettung: der Platzhalter von g wird durch den Ausdruck von f ersetzt. */
export function composedPattern(g: Fn, f: Fn): string {
  return g.pattern.split('{x}').join(f.pattern.split('{x}').join('x'));
}

export const label = (fn: Fn): string => fn.pattern.split('{x}').join('x');

/** Ob die Verkettung an der Stelle x definiert ist, also f(x) im Definitionsbereich von g liegt. */
export function definedAt(g: Fn, f: Fn, x: number): boolean {
  return Number.isFinite(compose(g, f)(x));
}
