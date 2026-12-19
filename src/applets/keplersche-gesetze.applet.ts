import { areaBetween, perihelion, aphelion, position, speed, ellipseArea, semiMinorAxis } from './kepler-math';
import { COLOR_POSITIVE, el, fitCanvas, fmt, slider, textColor } from './lib';

const SIZE = 340;
const COLORS = ['#2563eb', '#dc2626', '#16a34a', '#9333ea', '#d97706', '#0891b2', '#db2777', '#65a30d', '#7c3aed', '#ca8a04', '#0d9488', '#e11d48'];

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const eccentricity = slider('Exzentrizität e', 0, 0.9, 0.05, 0.6);
  const slices = slider('Zahl der gleichen Zeitabschnitte', 2, 12, 1, 8);
  const shift = slider('Startzeit (Bruchteil eines Zeitabschnitts)', 0, 1, 0.05, 0);
  const controls = el('div', { class: 'sa-controls' });
  controls.append(eccentricity.box, slices.box, shift.box);
  const canvas = el('canvas', { class: 'sa-square', role: 'img', 'aria-label': 'Eine Planetenbahn mit der Sonne im Brennpunkt und farbigen Sektoren gleicher Fläche für gleiche Zeitabschnitte' });
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Die Bahn ist eine Ellipse mit der Sonne im Brennpunkt, die Länge der großen Halbachse ist 1. Jeder farbige Sektor gehört zu demselben Zeitabschnitt T/n. Er ist nahe der Sonne kurz und breit, weit weg lang und schmal. Die Flächen sind gleich groß.',
  );
  root.append(controls, canvas, results, note);

  function draw(): void {
    const e = +eccentricity.input.value;
    const n = +slices.input.value;
    const offset = +shift.input.value;
    eccentricity.out.textContent = fmt(e, 2);
    slices.out.textContent = String(n);
    shift.out.textContent = fmt(offset, 2);
    const text = textColor(root);
    const ctx = fitCanvas(canvas, SIZE);
    const width = canvas.clientWidth || SIZE;
    ctx.clearRect(0, 0, width, SIZE);
    const unit = (Math.min(width, SIZE) / 2 - 14) / 1.0;
    const b = semiMinorAxis(e);
    const cx = width / 2 + e * unit;
    const cy = SIZE / 2;
    const X = (x: number) => cx + x * unit;
    const Y = (y: number) => cy - y * unit;

    const slice = (2 * Math.PI) / n;
    const areas: number[] = [];
    for (let k = 0; k < n; k += 1) {
      const from = (k + offset) * slice;
      const to = (k + 1 + offset) * slice;
      areas.push(areaBetween(from, to, e));
      ctx.fillStyle = COLORS[k % COLORS.length]!;
      ctx.globalAlpha = 0.4;
      ctx.beginPath();
      ctx.moveTo(X(0), Y(0));
      const steps = 40;
      for (let i = 0; i <= steps; i += 1) {
        const p = position(from + ((to - from) * i) / steps, e);
        ctx.lineTo(X(p.x), Y(p.y));
      }
      ctx.closePath();
      ctx.fill();
      ctx.globalAlpha = 1;
    }
    ctx.strokeStyle = text;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    for (let i = 0; i <= 200; i += 1) {
      const p = position((2 * Math.PI * i) / 200, e);
      if (i === 0) ctx.moveTo(X(p.x), Y(p.y));
      else ctx.lineTo(X(p.x), Y(p.y));
    }
    ctx.stroke();
    for (let k = 0; k < n; k += 1) {
      const p = position((k + offset) * slice, e);
      ctx.strokeStyle = 'rgba(128,128,128,.8)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(X(0), Y(0));
      ctx.lineTo(X(p.x), Y(p.y));
      ctx.stroke();
      ctx.fillStyle = COLOR_POSITIVE;
      ctx.beginPath();
      ctx.arc(X(p.x), Y(p.y), 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.arc(X(0), Y(0), 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = text;
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('Sonne', X(0), Y(0) - 12);

    const first = areas[0]!;
    const spread = Math.max(...areas.map((a) => Math.abs(a / first - 1)));
    results.innerHTML = [
      `<p>Fläche jedes Sektors: <strong>${fmt(first, 4)}</strong> (Gesamtfläche π a b = ${fmt(ellipseArea(e), 4)}, geteilt durch ${n} = ${fmt(ellipseArea(e) / n, 4)})</p>`,
      `<p>Größte Abweichung der Sektorflächen: ${fmt(spread * 100, 6)} %</p>`,
      `<p>Perihel (Sonnennähe) ${fmt(perihelion(e), 2)} a, Aphel (Sonnenferne) ${fmt(aphelion(e), 2)} a, kleine Halbachse b = ${fmt(b, 3)} a</p>`,
      `<p>Geschwindigkeit im Perihel / im Aphel = (1 + e)/(1 − e) = <strong>${fmt(speed(perihelion(e)) / speed(aphelion(e)), 2)}</strong></p>`,
    ].join('');
  }

  [eccentricity.input, slices.input, shift.input].forEach((element) => element.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
