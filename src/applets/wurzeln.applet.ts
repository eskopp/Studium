import { roots, toComplex } from './eulerform-math';
import { el, fitCanvas, fmt, slider, textColor } from './lib';

const SIZE = 340;

const algebraic = (re: number, im: number) => `${fmt(re, 3)} ${im < 0 ? '−' : '+'} ${fmt(Math.abs(im), 3)} i`;

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const radius = slider('Betrag ρ von w', 0.5, 16, 0.5, 8);
  const angle = slider('Winkel θ von w in Grad', -180, 180, 5, 180);
  const degree = slider('Wurzelexponent n', 2, 10, 1, 3);
  const controls = el('div', { class: 'sa-controls' });
  controls.append(radius.box, angle.box, degree.box);
  const canvas = el('canvas', { class: 'sa-square', role: 'img', 'aria-label': 'Die n-ten Wurzeln von w als Ecken eines regelmäßigen n-Ecks' });
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Die Lösungen von zⁿ = w liegen auf einem Kreis mit Radius ρ^(1/n) und bilden ein regelmäßiges n-Eck. Die erste Lösung (k = 0) hat den Winkel θ/n, jede weitere liegt 360°/n weiter. Das schwarze w ist die Zahl, aus der die Wurzel gezogen wird.',
  );
  root.append(controls, canvas, results, note);

  function draw(): void {
    const rho = +radius.input.value;
    const theta = +angle.input.value;
    const n = +degree.input.value;
    radius.out.textContent = fmt(rho, 1);
    angle.out.textContent = `${fmt(theta, 0)}°`;
    degree.out.textContent = String(n);
    const list = roots({ r: rho, degrees: theta }, n);
    const text = textColor(root);
    const w = toComplex({ r: rho, degrees: theta });
    const rootRadius = rho ** (1 / n);
    const extent = Math.max(rootRadius, 1) * 1.25;

    const ctx = fitCanvas(canvas, SIZE);
    const width = canvas.clientWidth || SIZE;
    ctx.clearRect(0, 0, width, SIZE);
    const unit = (Math.min(width, SIZE) / 2 - 12) / extent;
    const cx = width / 2;
    const cy = SIZE / 2;
    const X = (x: number) => cx + x * unit;
    const Y = (y: number) => cy - y * unit;
    ctx.strokeStyle = 'rgba(128,128,128,.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, cy);
    ctx.lineTo(width, cy);
    ctx.moveTo(cx, 0);
    ctx.lineTo(cx, SIZE);
    ctx.stroke();
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.arc(cx, cy, rootRadius * unit, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    const points = list.map(toComplex);
    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    points.forEach((p, index) => (index === 0 ? ctx.moveTo(X(p.re), Y(p.im)) : ctx.lineTo(X(p.re), Y(p.im))));
    ctx.closePath();
    ctx.stroke();
    ctx.font = '12px system-ui, sans-serif';
    points.forEach((p, index) => {
      ctx.fillStyle = index === 0 ? '#dc2626' : '#2563eb';
      ctx.beginPath();
      ctx.arc(X(p.re), Y(p.im), index === 0 ? 6 : 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = text;
      ctx.fillText(`z${index}`, X(p.re) + 8, Y(p.im) - 6);
    });
    if (w.re !== 0 || w.im !== 0) {
      ctx.fillStyle = text;
      ctx.beginPath();
      ctx.arc(X(w.re), Y(w.im), 4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillText('w', X(w.re) + 8, Y(w.im) - 6);
    }

    results.innerHTML = [
      `<p>w = ${fmt(rho, 1)} · e^(i·${fmt(theta, 0)}°) = <strong>${algebraic(w.re, w.im)}</strong></p>`,
      `<p>Radius der Lösungen: ρ^(1/n) = <strong>${fmt(rootRadius, 4)}</strong>, Winkelabstand 360°/n = <strong>${fmt(360 / n, 1)}°</strong></p>`,
      ...points.map((p, index) => `<p>z${index} = ${algebraic(p.re, p.im)} (${fmt(list[index]!.degrees, 1)}°)</p>`),
    ].join('');
  }

  [radius.input, angle.input, degree.input].forEach((element) => element.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
