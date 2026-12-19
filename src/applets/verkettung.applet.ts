import { FUNCTIONS, compose, composedPattern, label, type Fn } from './verkettung-math';
import { COLOR_NEGATIVE, COLOR_POSITIVE, choice, el, fitCanvas, fmt, slider, textColor } from './lib';

const SIZE = 320;
const RANGE = 5;
const GREEN = '#16a34a';
const PURPLE = '#9333ea';

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const options = FUNCTIONS.map((fn) => ({ value: fn.id, label: `${fn.display}  (${fn.domain})` }));
  const first = choice('Erste Funktion f', options, 'lin');
  const second = choice('Zweite Funktion g', options, 'sq');
  const point = slider('Stelle x', -4, 4, 0.1, 3);
  const controls = el('div', { class: 'sa-controls' });
  controls.append(first.box, second.box, point.box);
  const canvas = el('canvas', { class: 'sa-square', role: 'img', 'aria-label': 'Graphen von f, g und den beiden Verkettungen' });
  const legend = el('p', { class: 'sa-legend' });
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'g ∘ f bedeutet: erst f, dann g. Wo f(x) nicht im Definitionsbereich von g liegt, bricht der Graph ab. Beide Reihenfolgen sind im Allgemeinen verschieden.',
  );
  root.append(controls, canvas, legend, results, note);

  const find = (id: string): Fn => FUNCTIONS.find((fn) => fn.id === id) ?? FUNCTIONS[0]!;

  function curve(ctx: CanvasRenderingContext2D, f: (x: number) => number, color: string, mapX: (x: number) => number, mapY: (y: number) => number, dash: number[] = []) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 2.2;
    ctx.setLineDash(dash);
    ctx.beginPath();
    let drawing = false;
    let previous = NaN;
    for (let i = 0; i <= 500; i += 1) {
      const x = -RANGE + (2 * RANGE * i) / 500;
      const y = f(x);
      if (!Number.isFinite(y) || Math.abs(y) > 4 * RANGE || (drawing && Math.abs(y - previous) > RANGE * 2)) {
        drawing = false;
        continue;
      }
      if (drawing) ctx.lineTo(mapX(x), mapY(y));
      else ctx.moveTo(mapX(x), mapY(y));
      drawing = true;
      previous = y;
    }
    ctx.stroke();
    ctx.setLineDash([]);
  }

  function draw(): void {
    const f = find(first.select.value);
    const g = find(second.select.value);
    const x0 = +point.input.value;
    point.out.textContent = fmt(x0, 1);
    const text = textColor(root);
    const ctx = fitCanvas(canvas, SIZE);
    const width = canvas.clientWidth || SIZE;
    ctx.clearRect(0, 0, width, SIZE);
    const size = Math.min(width, SIZE);
    const mapX = (x: number) => width / 2 + (x / RANGE) * (size / 2 - 8);
    const mapY = (y: number) => SIZE / 2 - (y / RANGE) * (size / 2 - 8);
    ctx.strokeStyle = 'rgba(128,128,128,.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let k = -RANGE; k <= RANGE; k += 1) {
      ctx.moveTo(mapX(k), mapY(-RANGE));
      ctx.lineTo(mapX(k), mapY(RANGE));
      ctx.moveTo(mapX(-RANGE), mapY(k));
      ctx.lineTo(mapX(RANGE), mapY(k));
    }
    ctx.stroke();
    ctx.strokeStyle = 'rgba(128,128,128,.9)';
    ctx.beginPath();
    ctx.moveTo(mapX(-RANGE), mapY(0));
    ctx.lineTo(mapX(RANGE), mapY(0));
    ctx.moveTo(mapX(0), mapY(-RANGE));
    ctx.lineTo(mapX(0), mapY(RANGE));
    ctx.stroke();

    curve(ctx, f.f, COLOR_POSITIVE, mapX, mapY, [6, 5]);
    curve(ctx, g.f, GREEN, mapX, mapY, [6, 5]);
    curve(ctx, compose(g, f), COLOR_NEGATIVE, mapX, mapY);
    curve(ctx, compose(f, g), PURPLE, mapX, mapY);
    const y = compose(g, f)(x0);
    if (Number.isFinite(y) && Math.abs(y) <= RANGE) {
      ctx.fillStyle = COLOR_NEGATIVE;
      ctx.beginPath();
      ctx.arc(mapX(x0), mapY(y), 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = text;
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillText(`${RANGE}`, mapX(RANGE) - 12, mapY(0) + 14);

    legend.innerHTML = [
      `<span class="sa-key" style="background:${COLOR_POSITIVE}"></span> f &nbsp;`,
      `<span class="sa-key" style="background:${GREEN}"></span> g &nbsp;`,
      `<span class="sa-key" style="background:${COLOR_NEGATIVE}"></span> g ∘ f &nbsp;`,
      `<span class="sa-key" style="background:${PURPLE}"></span> f ∘ g`,
    ].join('');

    const value = (fn: (x: number) => number) => {
      const v = fn(x0);
      return Number.isFinite(v) ? fmt(v, 3) : 'nicht definiert';
    };
    results.innerHTML = [
      `<p>f(x) = ${label(f)}, g(x) = ${label(g)}</p>`,
      `<p>(g ∘ f)(x) = <strong>${composedPattern(g, f)}</strong></p>`,
      `<p>(f ∘ g)(x) = <strong>${composedPattern(f, g)}</strong></p>`,
      `<p>Bei x = ${fmt(x0, 1)}: f(x) = ${value(f.f)}, (g ∘ f)(x) = <strong>${value(compose(g, f))}</strong>, (f ∘ g)(x) = <strong>${value(compose(f, g))}</strong></p>`,
    ].join('');
  }

  [first.select, second.select, point.input].forEach((element) => element.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
