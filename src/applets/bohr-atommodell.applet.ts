import { BOHR_RADIUS_PM, energy, ionizationEnergy, photonWavelengthNm, radius, speed } from './bohr-math';
import { choice, el, fitCanvas, fmt, slider, textColor } from './lib';

const SIZE = 340;
const MAX_N = 6;

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const level = slider('Hauptquantenzahl n', 1, MAX_N, 1, 2);
  const target = choice(
    'Sprung nach',
    Array.from({ length: MAX_N }, (_, i) => ({ value: String(i + 1), label: `n = ${i + 1}` })),
    '1',
  );
  const controls = el('div', { class: 'sa-controls' });
  controls.append(level.box, target.box);
  const canvas = el('canvas', { class: 'sa-square', role: 'img', 'aria-label': 'Bohrsche Bahnen mit dem Elektron auf der gewählten Bahn' });
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Die Bahnradien sind maßstäblich (n² · 53 pm). Das Elektron sitzt auf einer festen Position der Bahn, im Bohr-Modell kreist es strahlungslos. Das Modell gilt nur für Systeme mit einem Elektron.',
  );
  root.append(controls, canvas, results, note);

  function draw(): void {
    const n = +level.input.value;
    const to = +target.select.value;
    level.out.textContent = String(n);
    const color = textColor(root);
    const ctx = fitCanvas(canvas, SIZE);
    const width = canvas.clientWidth || SIZE;
    ctx.clearRect(0, 0, width, SIZE);
    const cx = width / 2;
    const cy = SIZE / 2;
    const unit = (Math.min(width, SIZE) / 2 - 14) / (MAX_N * MAX_N);
    ctx.lineWidth = 1.2;
    for (let k = 1; k <= MAX_N; k += 1) {
      ctx.strokeStyle = k === n ? color : 'rgba(128,128,128,.45)';
      ctx.lineWidth = k === n ? 2 : 1;
      ctx.beginPath();
      ctx.arc(cx, cy, k * k * unit, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = 'rgba(128,128,128,.9)';
      ctx.font = '11px system-ui, sans-serif';
      ctx.fillText(String(k), cx + k * k * unit + 3, cy - 3);
    }
    ctx.fillStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(cx, cy, 5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.arc(cx + n * n * unit * Math.cos(-0.8), cy + n * n * unit * Math.sin(-0.8), 6, 0, Math.PI * 2);
    ctx.fill();

    const lines = [
      `<p>Bahnradius r = n² · a₀ = <strong>${fmt(radius(n), 1)} pm</strong> (a₀ = ${fmt(BOHR_RADIUS_PM, 1)} pm)</p>`,
      `<p>Geschwindigkeit v = v₁ / n = <strong>${fmt(speed(n) / 1000, 0)} km/s</strong></p>`,
      `<p>Energie E = −13,6 eV / n² = <strong>${fmt(energy(n), 2)} eV</strong></p>`,
      `<p>Zum Ablösen nötig: <strong>${fmt(ionizationEnergy(n), 2)} eV</strong></p>`,
    ];
    if (to < n) {
      const lambda = photonWavelengthNm(n, to);
      lines.push(`<p>Sprung ${n} → ${to}: Photon mit <strong>${fmt(lambda, lambda < 1000 ? 1 : 0)} nm</strong> und ${fmt(energy(n) - energy(to), 2)} eV (Emission)</p>`);
    } else if (to > n) {
      lines.push(`<p>Sprung ${n} → ${to}: das Atom muss ${fmt(energy(to) - energy(n), 2)} eV aufnehmen (${fmt(photonWavelengthNm(to, n), 1)} nm, Absorption)</p>`);
    }
    results.innerHTML = lines.join('');
  }

  [level.input, target.select].forEach((element) => element.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
