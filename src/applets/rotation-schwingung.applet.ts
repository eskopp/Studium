import { MOLECULES, mostPopulated, spectrum } from './rotation-schwingung-math';
import { choice, el, fitCanvas, fmt, slider, textColor } from './lib';

const HEIGHT = 230;
const MAX_J = 18;

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const molecule = choice('Molekül', MOLECULES.map((m) => ({ value: m.id, label: m.name })), 'HCl');
  const temperature = slider('Temperatur in K', 50, 1000, 10, 300);
  const controls = el('div', { class: 'sa-controls' });
  controls.append(molecule.box, temperature.box);
  const canvas = el('canvas', { role: 'img', 'aria-label': 'Rotations-Schwingungs-Spektrum mit P- und R-Zweig' });
  const legend = el(
    'p',
    { class: 'sa-legend' },
    '<span class="sa-key" style="background:#2563eb"></span> R-Zweig (J → J+1) &nbsp; <span class="sa-key" style="background:#dc2626"></span> P-Zweig (J → J−1)',
  );
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Starrer Rotator und Schwingung im Grundzustand, Näherung gleicher Rotationskonstante in v = 0 und v = 1. Dann liegen die Linien äquidistant im Abstand 2B. Reale Banden zeigen mit wachsendem J einen leichten Abstandsverlust. Die Höhe folgt der Besetzung des Ausgangsniveaus, nicht der Übergangsstärke.',
  );
  root.append(controls, canvas, legend, results, note);

  function draw(): void {
    const m = MOLECULES.find((item) => item.id === molecule.select.value) ?? MOLECULES[0]!;
    const t = +temperature.input.value;
    temperature.out.textContent = `${fmt(t, 0)} K`;
    const text = textColor(root);
    const ctx = fitCanvas(canvas, HEIGHT);
    const width = canvas.clientWidth || 320;
    ctx.clearRect(0, 0, width, HEIGHT);
    if (!m.irActive) {
      ctx.fillStyle = text;
      ctx.font = '14px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(`${m.name} hat kein Dipolmoment und zeigt keine IR-Absorption.`, width / 2, HEIGHT / 2 - 6);
      ctx.fillText('Die Schwingung ist Raman-aktiv, weil sich die Polarisierbarkeit ändert.', width / 2, HEIGHT / 2 + 16);
      results.innerHTML = `<p>Bandenursprung ν₀ = ${fmt(m.bandOrigin, 1)} cm⁻¹ nur im Raman-Spektrum</p>`;
      return;
    }
    const lines = spectrum(m, t, MAX_J);
    const span = 2 * m.b * (MAX_J + 2);
    const left = 40;
    const right = width - 12;
    const top = 14;
    const bottom = HEIGHT - 36;
    const x = (nu: number) => left + ((nu - (m.bandOrigin - span)) / (2 * span)) * (right - left);
    const highest = Math.max(...lines.map((line) => line.intensity));
    ctx.strokeStyle = 'rgba(128,128,128,.6)';
    ctx.beginPath();
    ctx.moveTo(left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();
    ctx.fillStyle = text;
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    for (const nu of [m.bandOrigin - span, m.bandOrigin - span / 2, m.bandOrigin, m.bandOrigin + span / 2, m.bandOrigin + span]) {
      ctx.fillText(fmt(nu, 0), x(nu), bottom + 16);
    }
    ctx.fillText('Wellenzahl in cm⁻¹', (left + right) / 2, HEIGHT - 6);
    ctx.setLineDash([3, 4]);
    ctx.strokeStyle = 'rgba(128,128,128,.7)';
    ctx.beginPath();
    ctx.moveTo(x(m.bandOrigin), top);
    ctx.lineTo(x(m.bandOrigin), bottom);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.lineWidth = 2.2;
    for (const line of lines) {
      ctx.strokeStyle = line.branch === 'R' ? '#2563eb' : '#dc2626';
      ctx.beginPath();
      ctx.moveTo(x(line.wavenumber), bottom);
      ctx.lineTo(x(line.wavenumber), bottom - (line.intensity / highest) * (bottom - top - 4));
      ctx.stroke();
    }
    results.innerHTML = [
      `<p>Bandenursprung ν₀ = <strong>${fmt(m.bandOrigin, 1)} cm⁻¹</strong> (Lücke bei ν₀, 4B breit)</p>`,
      `<p>Rotationskonstante B = <strong>${fmt(m.b, 2)} cm⁻¹</strong>, Linienabstand 2B = ${fmt(2 * m.b, 2)} cm⁻¹</p>`,
      `<p>Am stärksten besetzt: J ≈ <strong>${fmt(mostPopulated(m.b, t), 0)}</strong></p>`,
    ].join('');
  }

  [molecule.select, temperature.input].forEach((element) => element.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
