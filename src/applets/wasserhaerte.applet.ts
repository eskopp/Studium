import {
  MOLAR_MASS_CA,
  MOLAR_MASS_MG,
  hardnessRange,
  sodiumAdded,
  toDegreesDh,
  toMmol,
  totalHardness,
  volumePerLitreOfResin,
} from './wasserhaerte-math';
import { COLOR_NEGATIVE, COLOR_POSITIVE, el, fitCanvas, fmt, slider, textColor } from './lib';

const HEIGHT = 120;
const SCALE_MAX = 4;

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const calcium = slider('Calcium Ca²⁺ in mg/l', 0, 200, 1, 80);
  const magnesium = slider('Magnesium Mg²⁺ in mg/l', 0, 60, 1, 15);
  const controls = el('div', { class: 'sa-controls' });
  controls.append(calcium.box, magnesium.box);
  const canvas = el('canvas', { role: 'img', 'aria-label': 'Balken der Gesamthärte mit den Grenzen weich, mittel und hart' });
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Die Gesamthärte ist die Summe der Stoffmengenkonzentrationen von Ca²⁺ und Mg²⁺. Grenzen nach dem Wasch- und Reinigungsmittelgesetz: weich unter 1,5 mmol/l, mittel von 1,5 bis 2,5 mmol/l, hart darüber. Kapazität des Harzes: typisch 1,8 mol Ladungen pro Liter, tatsächliche Werte stehen im Datenblatt des Austauschers.',
  );
  root.append(controls, canvas, results, note);

  function draw(): void {
    const ca = +calcium.input.value;
    const mg = +magnesium.input.value;
    calcium.out.textContent = `${fmt(ca, 0)} mg/l`;
    magnesium.out.textContent = `${fmt(mg, 0)} mg/l`;
    const caMmol = toMmol(ca, MOLAR_MASS_CA);
    const mgMmol = toMmol(mg, MOLAR_MASS_MG);
    const total = totalHardness(ca, mg);
    const range = hardnessRange(total);

    const text = textColor(root);
    const ctx = fitCanvas(canvas, HEIGHT);
    const width = canvas.clientWidth || 320;
    ctx.clearRect(0, 0, width, HEIGHT);
    const left = 10;
    const right = width - 10;
    const x = (value: number) => left + (Math.min(value, SCALE_MAX) / SCALE_MAX) * (right - left);
    const top = 30;
    const bar = 28;
    ctx.fillStyle = 'rgba(37,99,235,.15)';
    ctx.fillRect(x(0), top, x(1.5) - x(0), bar);
    ctx.fillStyle = 'rgba(234,179,8,.22)';
    ctx.fillRect(x(1.5), top, x(2.5) - x(1.5), bar);
    ctx.fillStyle = 'rgba(220,38,38,.16)';
    ctx.fillRect(x(2.5), top, x(SCALE_MAX) - x(2.5), bar);
    ctx.fillStyle = COLOR_POSITIVE;
    ctx.fillRect(x(0), top + 6, x(caMmol) - x(0), bar - 12);
    ctx.fillStyle = COLOR_NEGATIVE;
    ctx.fillRect(x(caMmol), top + 6, x(Math.min(total, SCALE_MAX)) - x(caMmol), bar - 12);
    ctx.fillStyle = text;
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('weich', (x(0) + x(1.5)) / 2, top - 8);
    ctx.fillText('mittel', (x(1.5) + x(2.5)) / 2, top - 8);
    ctx.fillText('hart', (x(2.5) + x(SCALE_MAX)) / 2, top - 8);
    for (const tick of [0, 1, 2, 3, 4]) ctx.fillText(String(tick), x(tick), top + bar + 16);
    ctx.fillText('mmol/l', (left + right) / 2, HEIGHT - 8);
    ctx.textAlign = 'left';
    ctx.fillStyle = COLOR_POSITIVE;
    ctx.fillText('Ca²⁺', left, HEIGHT - 28);
    ctx.fillStyle = COLOR_NEGATIVE;
    ctx.fillText('Mg²⁺', left + 46, HEIGHT - 28);

    results.innerHTML = [
      `<p>c(Ca²⁺) = ${fmt(caMmol, 2)} mmol/l, c(Mg²⁺) = ${fmt(mgMmol, 2)} mmol/l</p>`,
      `<p>Gesamthärte <strong>${fmt(total, 2)} mmol/l</strong> = <strong>${fmt(toDegreesDh(total), 1)} °dH</strong></p>`,
      `<p>Härtebereich: <strong>${range}</strong></p>`,
      `<p>Beim Austausch Ca²⁺/Mg²⁺ gegen Na⁺ kommen <strong>${fmt(sodiumAdded(total), 0)} mg/l Natrium</strong> ins Wasser</p>`,
      `<p>1 l Harz enthärtet etwa <strong>${Number.isFinite(volumePerLitreOfResin(total)) ? fmt(volumePerLitreOfResin(total), 0) : '–'} l</strong> dieses Wassers</p>`,
    ].join('');
  }

  [calcium.input, magnesium.input].forEach((element) => element.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
