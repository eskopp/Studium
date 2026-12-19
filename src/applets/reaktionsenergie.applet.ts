import {
  catalystSpeedup,
  deltaG,
  effectiveActivation,
  equilibriumConstant,
  maxCatalystEffect,
  profile,
  reverseActivation,
  type Reaction,
} from './reaktionsenergie-math';
import { COLOR_NEGATIVE, COLOR_POSITIVE, el, fitCanvas, fmt, slider, textColor } from './lib';

const HEIGHT = 290;

function scientific(value: number): string {
  if (!Number.isFinite(value)) return '∞';
  if (value >= 0.01 && value < 1000) return fmt(value, value < 10 ? 2 : 0);
  const exponent = Math.floor(Math.log10(value));
  const digits = String(exponent).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)] ?? d);
  return `${fmt(value / 10 ** exponent, 1)}·10${digits}`;
}

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const enthalpy = slider('Reaktionsenthalpie ΔH in kJ/mol', -200, 100, 5, -80);
  const barrier = slider('Aktivierungsenergie E_A in kJ/mol', 10, 200, 5, 90);
  const catalyst = slider('Absenkung durch Katalysator in kJ/mol', 0, 150, 5, 0);
  const entropy = slider('Reaktionsentropie ΔS in J/(mol·K)', -200, 200, 10, 0);
  const temperature = slider('Temperatur in K', 200, 800, 10, 298);
  const controls = el('div', { class: 'sa-controls' });
  controls.append(enthalpy.box, barrier.box, catalyst.box, entropy.box, temperature.box);
  const canvas = el('canvas', { role: 'img', 'aria-label': 'Energieprofil der Reaktion mit und ohne Katalysator' });
  const legend = el(
    'p',
    { class: 'sa-legend' },
    `<span class="sa-key" style="background:${COLOR_POSITIVE}"></span> ohne Katalysator &nbsp; <span class="sa-key" style="background:${COLOR_NEGATIVE}"></span> mit Katalysator`,
  );
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Das Profil ist schematisch: Die Höhen stimmen, der Kurvenverlauf nicht. Die Thermodynamik (ΔH, ΔG, K) und die Kinetik (E_A, k) sind getrennt: Der Katalysator verändert nur die Barriere. Die Geschwindigkeitsgewinne gelten bei gleichem Vorfaktor A in der Arrhenius-Gleichung.',
  );
  root.append(controls, canvas, legend, results, note);

  function draw(): void {
    const reaction: Reaction = {
      deltaH: +enthalpy.input.value,
      activation: +barrier.input.value,
      catalyst: +catalyst.input.value,
      deltaS: +entropy.input.value,
      temperature: +temperature.input.value,
    };
    const maxCatalyst = maxCatalystEffect(reaction);
    enthalpy.out.textContent = `${fmt(reaction.deltaH, 0)} kJ/mol`;
    barrier.out.textContent = `${fmt(reaction.activation, 0)} kJ/mol`;
    catalyst.out.textContent = `${fmt(Math.min(reaction.catalyst, maxCatalyst), 0)} kJ/mol`;
    entropy.out.textContent = `${fmt(reaction.deltaS, 0)} J/(mol·K)`;
    temperature.out.textContent = `${fmt(reaction.temperature, 0)} K`;

    const text = textColor(root);
    const ctx = fitCanvas(canvas, HEIGHT);
    const width = canvas.clientWidth || 320;
    ctx.clearRect(0, 0, width, HEIGHT);
    const left = 54;
    const right = width - 16;
    const top = 16;
    const bottom = HEIGHT - 34;
    const lowest = Math.min(0, reaction.deltaH) - 15;
    const highest = reaction.activation + 15;
    const x = (t: number) => left + t * (right - left);
    const y = (energy: number) => bottom - ((energy - lowest) / (highest - lowest)) * (bottom - top);

    ctx.strokeStyle = 'rgba(128,128,128,.6)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.lineTo(left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();
    ctx.fillStyle = text;
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'right';
    ctx.textBaseline = 'middle';
    const step = highest - lowest > 150 ? 50 : 25;
    for (let e = Math.ceil(lowest / step) * step; e <= highest; e += step) {
      ctx.fillText(String(e), left - 6, y(e));
      ctx.strokeStyle = 'rgba(128,128,128,.18)';
      ctx.beginPath();
      ctx.moveTo(left, y(e));
      ctx.lineTo(right, y(e));
      ctx.stroke();
    }
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    ctx.fillText('Reaktionskoordinate', (left + right) / 2, HEIGHT - 8);
    ctx.save();
    ctx.translate(12, (top + bottom) / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText('Energie in kJ/mol', 0, 0);
    ctx.restore();

    const curve = (barrierHeight: number, color: string, dash: number[]) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 2.6;
      ctx.setLineDash(dash);
      ctx.beginPath();
      for (let i = 0; i <= 200; i += 1) {
        const t = i / 200;
        const px = x(t);
        const py = y(profile(reaction.deltaH, barrierHeight, t));
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
      ctx.setLineDash([]);
    };
    curve(reaction.activation, COLOR_POSITIVE, []);
    const effective = effectiveActivation(reaction);
    if (effective !== reaction.activation) curve(effective, COLOR_NEGATIVE, []);

    ctx.textAlign = 'left';
    ctx.fillText('Edukte', x(0.02), y(0) - 10);
    ctx.fillText('Produkte', x(0.78), y(reaction.deltaH) - 10);
    ctx.textAlign = 'center';
    ctx.fillText('Übergangszustand', x(0.5), y(reaction.activation) - 10);

    const g = deltaG(reaction);
    results.innerHTML = [
      `<p>ΔH = ${fmt(reaction.deltaH, 0)} kJ/mol (${reaction.deltaH < 0 ? 'exotherm' : 'endotherm'})</p>`,
      `<p>ΔG = ΔH − TΔS = <strong>${fmt(g, 1)} kJ/mol</strong> (${g < 0 ? 'freiwillig in Richtung Produkte' : 'nicht freiwillig'})</p>`,
      `<p>Gleichgewichtskonstante K = <strong>${scientific(equilibriumConstant(reaction))}</strong></p>`,
      `<p>E_A hin: <strong>${fmt(effective, 0)} kJ/mol</strong>, E_A rück: <strong>${fmt(reverseActivation(reaction), 0)} kJ/mol</strong></p>`,
      `<p>Katalysator beschleunigt um den Faktor <strong>${scientific(catalystSpeedup(reaction))}</strong>, K bleibt gleich</p>`,
    ].join('');
  }

  [enthalpy.input, barrier.input, catalyst.input, entropy.input, temperature.input].forEach((element) => element.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
