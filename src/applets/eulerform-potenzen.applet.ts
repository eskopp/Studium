import { argumentDegrees, modulus } from './komplex-math';
import { powerByMultiplication, powers, toComplex } from './eulerform-math';
import { el, fitCanvas, fmt, slider, textColor } from './lib';

const SIZE = 340;

const algebraic = (re: number, im: number, digits = 3) => `${fmt(re, digits)} ${im < 0 ? '−' : '+'} ${fmt(Math.abs(im), digits)} i`;

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const radius = slider('Betrag r', 0.2, 1.6, 0.05, 1.1);
  const angle = slider('Winkel φ in Grad', 0, 360, 5, 40);
  const exponent = slider('Exponent n', 1, 14, 1, 7);
  const controls = el('div', { class: 'sa-controls' });
  controls.append(radius.box, angle.box, exponent.box);
  const canvas = el('canvas', { class: 'sa-square', role: 'img', 'aria-label': 'Die Potenzen z, z², bis zⁿ in der Gaußschen Ebene' });
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Jeder Punkt ist eine Potenz zᵏ, die Linie verbindet sie der Reihe nach. Bei jedem Schritt dreht sich der Zeiger um φ und wird um den Faktor r länger. Für r < 1 läuft die Spirale nach innen, für r > 1 nach außen, für r = 1 bleibt sie auf dem Einheitskreis.',
  );
  root.append(controls, canvas, results, note);

  function draw(): void {
    const r = +radius.input.value;
    const phi = +angle.input.value;
    const n = +exponent.input.value;
    radius.out.textContent = fmt(r, 2);
    angle.out.textContent = `${fmt(phi, 0)}°`;
    exponent.out.textContent = String(n);
    const z = toComplex({ r, degrees: phi });
    const list = powers({ r, degrees: phi }, n);
    const text = textColor(root);

    const ctx = fitCanvas(canvas, SIZE);
    const width = canvas.clientWidth || SIZE;
    ctx.clearRect(0, 0, width, SIZE);
    const extent = Math.max(1.3, ...list.map((p) => Math.max(Math.abs(p.re), Math.abs(p.im))) , 1) * 1.1;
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
    ctx.arc(cx, cy, unit, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    ctx.strokeStyle = '#2563eb';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(X(1), Y(0));
    list.forEach((p) => ctx.lineTo(X(p.re), Y(p.im)));
    ctx.stroke();
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    list.forEach((p, index) => {
      const last = index === n - 1;
      ctx.fillStyle = last ? '#dc2626' : '#2563eb';
      ctx.beginPath();
      ctx.arc(X(p.re), Y(p.im), last ? 6 : 4, 0, Math.PI * 2);
      ctx.fill();
      if (n <= 9 || last) {
        ctx.fillStyle = text;
        ctx.fillText(index === 0 ? 'z' : `z${index + 1 > 9 ? '' : '⁰¹²³⁴⁵⁶⁷⁸⁹'[index + 1]}`.replace(/z$/, index === 0 ? 'z' : `z^${index + 1}`), X(p.re) + 7, Y(p.im) - 7);
      }
    });
    ctx.fillStyle = text;
    ctx.fillText('1', X(1) + 4, Y(0) + 14);

    const last = list[n - 1]!;
    const direct = powerByMultiplication(z, n);
    results.innerHTML = [
      `<p>z = ${fmt(r, 2)} · e^(i·${fmt(phi, 0)}°) = <strong>${algebraic(z.re, z.im)}</strong></p>`,
      `<p>zⁿ nach de Moivre: Betrag rⁿ = <strong>${fmt(r ** n, 4)}</strong>, Winkel n·φ = <strong>${fmt(n * phi, 0)}°</strong> (Hauptwert ${fmt(argumentDegrees(last), 1)}°)</p>`,
      `<p>zⁿ = <strong>${algebraic(last.re, last.im, 4)}</strong></p>`,
      `<p>Kontrolle durch ${n}-faches Multiplizieren: ${algebraic(direct.re, direct.im, 4)}, Betrag ${fmt(modulus(direct), 4)}</p>`,
    ].join('');
  }

  [radius.input, angle.input, exponent.input].forEach((element) => element.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
