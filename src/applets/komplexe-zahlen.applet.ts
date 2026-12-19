import { COLOR_NEGATIVE, COLOR_POSITIVE, el, fitCanvas, fmt } from './lib';
import { argumentDegrees, modulus, multiply, type Complex } from './komplex-math';

const SIZE = 360;

function slider(label: string, value: number): { box: HTMLLabelElement; input: HTMLInputElement; out: HTMLOutputElement } {
  const box = el('label');
  const out = el('output');
  const text = el('span', {}, `${label}: `);
  text.append(out);
  const input = el('input', { type: 'range', min: '-3', max: '3', step: '0.1', value: String(value) });
  box.append(text, input);
  return { box, input, out };
}

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const a = slider('Realteil a von z', 1);
  const b = slider('Imaginärteil b von z', 1);
  const c = slider('Realteil c von w', 0.5);
  const d = slider('Imaginärteil d von w', 1);
  const show = el('input', { type: 'checkbox' });
  const showLabel = el('label', { class: 'sa-check' });
  showLabel.append(show, el('span', {}, ' Zweite Zahl w und Produkt z · w zeigen'));
  const controls = el('div', { class: 'sa-controls' });
  controls.append(a.box, b.box, c.box, d.box, showLabel);
  const canvas = el('canvas', {
    class: 'sa-square',
    role: 'img',
    'aria-label': 'Gaußsche Zahlenebene mit den Pfeilen der komplexen Zahlen',
  });
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Der Winkel ist der Hauptwert zwischen −180° und 180°. Beim Produkt multiplizieren sich die Beträge und die Winkel addieren sich. Liegt die Summe außerhalb des Hauptwertbereichs, wird 360° abgezogen oder addiert.',
  );
  root.append(controls, canvas, results, note);

  const arrow = (ctx: CanvasRenderingContext2D, x0: number, y0: number, x1: number, y1: number, color: string) => {
    ctx.strokeStyle = color;
    ctx.fillStyle = color;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.stroke();
    const angle = Math.atan2(y1 - y0, x1 - x0);
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - 10 * Math.cos(angle - 0.4), y1 - 10 * Math.sin(angle - 0.4));
    ctx.lineTo(x1 - 10 * Math.cos(angle + 0.4), y1 - 10 * Math.sin(angle + 0.4));
    ctx.closePath();
    ctx.fill();
  };

  function draw(): void {
    const z: Complex = { re: +a.input.value, im: +b.input.value };
    const w: Complex = { re: +c.input.value, im: +d.input.value };
    const product = multiply(z, w);
    const both = show.checked;
    a.out.textContent = fmt(z.re, 1);
    b.out.textContent = fmt(z.im, 1);
    c.out.textContent = fmt(w.re, 1);
    d.out.textContent = fmt(w.im, 1);
    c.box.style.opacity = d.box.style.opacity = both ? '1' : '0.45';

    const sign = (x: number) => (x < 0 ? '−' : '+');
    const lines = [
      `<p>z = ${fmt(z.re, 1)} ${sign(z.im)} ${fmt(Math.abs(z.im), 1)} i</p>`,
      `<p>Betrag |z| = <strong>${fmt(modulus(z), 3)}</strong></p>`,
      `<p>Winkel φ = <strong>${fmt(argumentDegrees(z), 1)}°</strong>${z.re === 0 && z.im === 0 ? ' (bei z = 0 nicht definiert)' : ''}</p>`,
    ];
    if (both) {
      lines.push(
        `<p>Betrag |w| = <strong>${fmt(modulus(w), 3)}</strong>, Winkel ${fmt(argumentDegrees(w), 1)}°</p>`,
        `<p>z · w = ${fmt(product.re, 2)} ${sign(product.im)} ${fmt(Math.abs(product.im), 2)} i</p>`,
        `<p>|z · w| = ${fmt(modulus(product), 3)} = |z| · |w|</p>`,
        `<p>Winkel von z · w = <strong>${fmt(argumentDegrees(product), 1)}°</strong></p>`,
      );
    }
    results.innerHTML = lines.join('');

    const ctx = fitCanvas(canvas, SIZE);
    const width = canvas.clientWidth || SIZE;
    const range = Math.max(3.5, Math.ceil(Math.max(modulus(z), both ? modulus(w) : 0, both ? modulus(product) : 0) + 0.5));
    const cx = width / 2;
    const cy = SIZE / 2;
    const unit = (Math.min(width, SIZE) / 2 - 20) / range;
    const X = (x: number) => cx + x * unit;
    const Y = (y: number) => cy - y * unit;
    const color = getComputedStyle(root).color;
    ctx.clearRect(0, 0, width, SIZE);
    ctx.strokeStyle = 'rgba(128,128,128,.25)';
    ctx.lineWidth = 1;
    ctx.fillStyle = color;
    ctx.font = '12px sans-serif';
    ctx.textAlign = 'center';
    for (let k = -Math.floor(range); k <= Math.floor(range); k += 1) {
      ctx.beginPath();
      ctx.moveTo(X(k), Y(-range));
      ctx.lineTo(X(k), Y(range));
      ctx.moveTo(X(-range), Y(k));
      ctx.lineTo(X(range), Y(k));
      ctx.stroke();
      if (k !== 0) {
        ctx.fillText(String(k), X(k), Y(0) + 14);
        ctx.fillText(`${k}i`, X(0) - 16, Y(k) + 4);
      }
    }
    ctx.strokeStyle = 'rgba(128,128,128,.75)';
    ctx.beginPath();
    ctx.moveTo(X(-range), Y(0));
    ctx.lineTo(X(range), Y(0));
    ctx.moveTo(X(0), Y(-range));
    ctx.lineTo(X(0), Y(range));
    ctx.stroke();
    ctx.fillStyle = color;
    ctx.fillText('Re', X(range) - 8, Y(0) - 6);
    ctx.fillText('Im', X(0) + 14, Y(range) + 12);

    // Kreis um den Ursprung mit dem Betrag, Bogen für den Winkel
    const rz = modulus(z) * unit;
    ctx.strokeStyle = COLOR_POSITIVE;
    ctx.globalAlpha = 0.35;
    ctx.beginPath();
    ctx.arc(cx, cy, rz, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.globalAlpha = 1;
    if (rz > 0) {
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(cx, cy, Math.min(rz, 34), 0, -Math.atan2(z.im, z.re), z.im > 0);
      ctx.stroke();
    }
    arrow(ctx, X(0), Y(0), X(z.re), Y(z.im), COLOR_POSITIVE);
    ctx.fillStyle = COLOR_POSITIVE;
    ctx.fillText('z', X(z.re) + 10, Y(z.im) - 8);
    if (both) {
      arrow(ctx, X(0), Y(0), X(w.re), Y(w.im), '#16a34a');
      ctx.fillStyle = '#16a34a';
      ctx.fillText('w', X(w.re) + 10, Y(w.im) - 8);
      arrow(ctx, X(0), Y(0), X(product.re), Y(product.im), COLOR_NEGATIVE);
      ctx.fillStyle = COLOR_NEGATIVE;
      ctx.fillText('z · w', X(product.re) + 16, Y(product.im) - 8);
    }
  }

  [a.input, b.input, c.input, d.input, show].forEach((element) => element.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
