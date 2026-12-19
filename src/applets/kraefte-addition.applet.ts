import { COLOR_NEGATIVE, COLOR_POSITIVE, el, fitCanvas, fmt } from './lib';
import { angleDegrees, balancing, fromMagnitudeAndAngle, magnitude, resultant, type Force } from './kraft-math';

const SIZE = 340;
const MAX_FORCE = 10;
const GREEN = '#16a34a';

function slider(label: string, min: number, max: number, step: number, value: number) {
  const box = el('label');
  const out = el('output');
  const text = el('span', {}, `${label}: `);
  text.append(out);
  const input = el('input', { type: 'range', min: String(min), max: String(max), step: String(step), value: String(value) });
  box.append(text, input);
  return { box, input, out };
}

function arrow(ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, color: string, dashed = false): void {
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2.5;
  ctx.setLineDash(dashed ? [6, 5] : []);
  ctx.beginPath();
  ctx.moveTo(x0, y0);
  ctx.lineTo(x1, y1);
  ctx.stroke();
  ctx.setLineDash([]);
  const angle = Math.atan2(y1 - y0, x1 - x0);
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x1 - 10 * Math.cos(angle - 0.4), y1 - 10 * Math.sin(angle - 0.4));
  ctx.lineTo(x1 - 10 * Math.cos(angle + 0.4), y1 - 10 * Math.sin(angle + 0.4));
  ctx.closePath();
  ctx.fill();
}

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const f1 = slider('Betrag F₁ in N', 0, MAX_FORCE, 0.5, 4);
  const a1 = slider('Richtung von F₁ in Grad', 0, 355, 5, 0);
  const f2 = slider('Betrag F₂ in N', 0, MAX_FORCE, 0.5, 3);
  const a2 = slider('Richtung von F₂ in Grad', 0, 355, 5, 90);
  const balance = el('input', { type: 'checkbox' });
  const balanceLabel = el('label', { class: 'sa-check' });
  balanceLabel.append(balance, el('span', {}, ' Dritte Kraft F₃ für das Gleichgewicht zeigen'));
  const controls = el('div', { class: 'sa-controls' });
  controls.append(f1.box, a1.box, f2.box, a2.box, balanceLabel);
  const canvas = el('canvas', { class: 'sa-square', role: 'img', 'aria-label': 'Kräfteparallelogramm mit den Kräften und ihrer Summe' });
  const legend = el(
    'p',
    { class: 'sa-legend' },
    `<span class="sa-key" style="background:${COLOR_POSITIVE}"></span> F₁ &nbsp; <span class="sa-key" style="background:${GREEN}"></span> F₂ &nbsp; <span class="sa-key" style="background:${COLOR_NEGATIVE}"></span> Summe F_R &nbsp; <span class="sa-key" style="background:#9333ea"></span> F₃`,
  );
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Die gestrichelten Linien ergänzen das Parallelogramm. Die Summe zeigt auf die Ecke gegenüber dem gemeinsamen Angriffspunkt. Die Richtung wird gegen die x-Achse gemessen, gegen den Uhrzeigersinn.',
  );
  root.append(controls, canvas, legend, results, note);

  function draw(): void {
    const first: Force = fromMagnitudeAndAngle(+f1.input.value, +a1.input.value);
    const second: Force = fromMagnitudeAndAngle(+f2.input.value, +a2.input.value);
    const sum = resultant([first, second]);
    const third = balancing([first, second]);
    f1.out.textContent = `${fmt(+f1.input.value, 1)} N`;
    f2.out.textContent = `${fmt(+f2.input.value, 1)} N`;
    a1.out.textContent = `${fmt(+a1.input.value, 0)}°`;
    a2.out.textContent = `${fmt(+a2.input.value, 0)}°`;
    const lines = [
      `<p>F_R = F₁ + F₂ = (<strong>${fmt(sum.x, 2)}</strong> N, <strong>${fmt(sum.y, 2)}</strong> N)</p>`,
      `<p>Betrag |F_R| = <strong>${fmt(magnitude(sum), 2)} N</strong></p>`,
      `<p>Richtung ${fmt(angleDegrees(sum), 1)}°</p>`,
    ];
    if (balance.checked) {
      lines.push(
        `<p>F₃ = −F_R = (${fmt(third.x, 2)} N, ${fmt(third.y, 2)} N)</p>`,
        `<p>F₁ + F₂ + F₃ = <strong>(0 N, 0 N)</strong>: Gleichgewicht</p>`,
      );
    }
    results.innerHTML = lines.join('');

    const ctx = fitCanvas(canvas, SIZE);
    const width = canvas.clientWidth || SIZE;
    const extent = Math.max(5, magnitude(first), magnitude(second), magnitude(sum), balance.checked ? magnitude(third) : 0);
    const cx = width / 2;
    const cy = SIZE / 2;
    const unit = (Math.min(width, SIZE) / 2 - 16) / extent;
    const X = (x: number) => cx + x * unit;
    const Y = (y: number) => cy - y * unit;
    ctx.clearRect(0, 0, width, SIZE);
    ctx.strokeStyle = 'rgba(128,128,128,.3)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(width, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, SIZE);
    ctx.stroke();
    // Parallelogramm
    ctx.strokeStyle = 'rgba(128,128,128,.8)';
    ctx.setLineDash([4, 5]);
    ctx.beginPath();
    ctx.moveTo(X(first.x), Y(first.y));
    ctx.lineTo(X(sum.x), Y(sum.y));
    ctx.lineTo(X(second.x), Y(second.y));
    ctx.stroke();
    ctx.setLineDash([]);
    arrow(ctx, X(0), Y(0), X(first.x), Y(first.y), COLOR_POSITIVE);
    arrow(ctx, X(0), Y(0), X(second.x), Y(second.y), GREEN);
    arrow(ctx, X(0), Y(0), X(sum.x), Y(sum.y), COLOR_NEGATIVE);
    if (balance.checked) arrow(ctx, X(0), Y(0), X(third.x), Y(third.y), '#9333ea', true);
  }

  [f1.input, a1.input, f2.input, a2.input, balance].forEach((element) => element.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
