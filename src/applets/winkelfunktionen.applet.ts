import { COLOR_NEGATIVE, COLOR_POSITIVE, el, fitCanvas } from './lib';
import { FUNCTIONS, directionInPlane, sampleInPlane, type Plane } from './winkelfunktionen-math';

const PLANES: { id: Plane; label: string; axes: [string, string] }[] = [
  { id: 'xz', label: 'xz-Ebene', axes: ['x', 'z'] },
  { id: 'yz', label: 'yz-Ebene', axes: ['y', 'z'] },
  { id: 'xy', label: 'xy-Ebene', axes: ['x', 'y'] },
];
const SIZE = 360;
const POINTS = 720;

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const orbital = el('select', { 'aria-label': 'Orbital' });
  for (const fn of FUNCTIONS) orbital.append(el('option', { value: fn.id }, fn.name));
  orbital.value = 'dz2';
  const plane = el('select', { 'aria-label': 'Schnittebene' });
  for (const item of PLANES) plane.append(el('option', { value: item.id }, item.label));
  const controls = el('div', { class: 'sa-controls' });
  const orbitalLabel = el('label', {}, '<span>Winkelfunktion</span>');
  orbitalLabel.append(orbital);
  const planeLabel = el('label', {}, '<span>Schnittebene</span>');
  planeLabel.append(plane);
  controls.append(orbitalLabel, planeLabel);

  const canvas = el('canvas', {
    class: 'sa-square',
    role: 'img',
    'aria-label': 'Polarplot der Winkelfunktion in der gewählten Ebene',
  });
  const legend = el(
    'p',
    { class: 'sa-legend' },
    `<span class="sa-key" style="background:${COLOR_POSITIVE}"></span> Vorzeichen +  &nbsp; <span class="sa-key" style="background:${COLOR_NEGATIVE}"></span> Vorzeichen −`,
  );
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Gezeichnet ist der Betrag der Winkelfunktion als Abstand vom Ursprung, die Farbe zeigt das Vorzeichen. Das ist der Schnitt durch die Winkelfunktion allein, keine Wahrscheinlichkeitsverteilung. Die Funktion ist auf ihr Maximum in der Ebene skaliert.',
  );
  root.append(controls, canvas, legend, results, note);

  function draw(): void {
    const fn = FUNCTIONS.find((item) => item.id === orbital.value) ?? FUNCTIONS[0]!;
    const chosen = PLANES.find((item) => item.id === plane.value) ?? PLANES[0]!;
    const values = sampleInPlane(fn, chosen.id, POINTS);
    const largest = Math.max(...values.map(Math.abs));

    results.innerHTML = `
      <p>Winkelfunktion: <strong>${fn.formula}</strong></p>
      <p>Winkelknoten (l = ${fn.l}): <strong>${fn.nodes}</strong></p>`;

    const ctx = fitCanvas(canvas, SIZE);
    const width = canvas.clientWidth || SIZE;
    const centerX = width / 2;
    const centerY = SIZE / 2;
    const radius = Math.min(width, SIZE) / 2 - 28;
    const color = getComputedStyle(root).color;
    ctx.clearRect(0, 0, width, SIZE);
    ctx.strokeStyle = 'rgba(128,128,128,.4)';
    ctx.fillStyle = color;
    ctx.lineWidth = 1;
    ctx.font = '13px sans-serif';
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, 0, 2 * Math.PI);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(centerX - radius - 8, centerY);
    ctx.lineTo(centerX + radius + 8, centerY);
    ctx.moveTo(centerX, centerY - radius - 8);
    ctx.lineTo(centerX, centerY + radius + 8);
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillText(chosen.axes[0], centerX + radius + 16, centerY + 4);
    ctx.fillText(chosen.axes[1], centerX, centerY - radius - 12);

    if (largest < 1e-9) {
      ctx.textAlign = 'center';
      ctx.fillText('In dieser Ebene ist die Funktion überall null.', centerX, centerY + radius + 20);
      return;
    }
    // Vorzeichenabschnitte getrennt füllen, an den Nullstellen schließt sich der Umriss im Ursprung.
    let start = 0;
    const sign = (value: number) => (Math.abs(value) < 1e-9 * largest ? 0 : Math.sign(value));
    while (start < POINTS) {
      const current = sign(values[start]!) || sign(values[(start + 1) % POINTS]!);
      let end = start;
      while (end + 1 < POINTS && (sign(values[end + 1]!) === current || sign(values[end + 1]!) === 0)) end += 1;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      for (let i = start; i <= Math.min(end + 1, POINTS); i += 1) {
        const index = i % POINTS;
        const u = directionInPlane(chosen.id, (2 * Math.PI * i) / POINTS);
        const r = (Math.abs(values[index]!) / largest) * radius;
        const px = centerX + r * (chosen.id === 'xy' ? u.x : chosen.id === 'xz' ? u.x : u.y);
        const py = centerY - r * (chosen.id === 'xy' ? u.y : u.z);
        ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fillStyle = current >= 0 ? COLOR_POSITIVE : COLOR_NEGATIVE;
      ctx.globalAlpha = 0.45;
      ctx.fill();
      ctx.globalAlpha = 1;
      ctx.strokeStyle = current >= 0 ? COLOR_POSITIVE : COLOR_NEGATIVE;
      ctx.lineWidth = 2;
      ctx.stroke();
      start = end + 1;
    }
  }

  orbital.addEventListener('input', draw);
  plane.addEventListener('input', draw);
  window.addEventListener('resize', draw);
  draw();
}
