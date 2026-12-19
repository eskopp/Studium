import { gaussPdf, poisson, poissonRange, withinSigmas } from './verteilungen-math';
import { COLOR_NEGATIVE, COLOR_POSITIVE, choice, el, fitCanvas, fmt, slider, textColor } from './lib';

const HEIGHT = 260;

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const mode = choice(
    'Darstellung',
    [
      { value: 'poisson', label: 'Poisson-Verteilung mit Gauß-Näherung' },
      { value: 'gauss', label: 'Gauß-Verteilung mit freiem σ' },
    ],
    'poisson',
  );
  const mean = slider('Erwartungswert μ', 0.5, 60, 0.5, 4.5);
  const spread = slider('Standardabweichung σ', 0.3, 4, 0.1, 1);
  const multiple = slider('Intervall μ ± n·σ mit n', 0.5, 3.5, 0.5, 1);
  const controls = el('div', { class: 'sa-controls' });
  controls.append(mode.box, mean.box, spread.box, multiple.box);
  const canvas = el('canvas', { role: 'img', 'aria-label': 'Wahrscheinlichkeitsverteilung mit markiertem Intervall um den Erwartungswert' });
  const legend = el('p', { class: 'sa-legend' });
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Bei der Poisson-Verteilung ist σ² = μ. Für große μ ähnelt sie der Gauß-Verteilung mit σ = √μ. Die Gauß-Verteilung ist stetig, ihre Fläche unter der Kurve ist die Wahrscheinlichkeit. Bei der Poisson-Verteilung zählen die Säulen.',
  );
  root.append(controls, canvas, legend, results, note);

  function draw(): void {
    const poissonMode = mode.select.value === 'poisson';
    const mu = poissonMode ? +mean.input.value : 0;
    const sigma = poissonMode ? Math.sqrt(mu) : +spread.input.value;
    const centre = poissonMode ? mu : 0;
    const n = +multiple.input.value;
    mean.out.textContent = fmt(+mean.input.value, 1);
    spread.out.textContent = fmt(+spread.input.value, 1);
    multiple.out.textContent = fmt(n, 1);
    (spread.box as HTMLElement).hidden = poissonMode;
    (mean.box as HTMLElement).hidden = !poissonMode;

    const text = textColor(root);
    const ctx = fitCanvas(canvas, HEIGHT);
    const width = canvas.clientWidth || 320;
    ctx.clearRect(0, 0, width, HEIGHT);
    const left = 44;
    const right = width - 12;
    const top = 14;
    const bottom = HEIGHT - 34;
    const xMin = poissonMode ? -0.5 : centre - 4.2 * Math.max(sigma, 1);
    const xMax = poissonMode ? Math.max(12, mu + 5 * sigma + 2) : centre + 4.2 * Math.max(sigma, 1);
    const peak = poissonMode
      ? Math.max(...Array.from({ length: Math.ceil(xMax) + 1 }, (_, k) => poisson(k, mu)), gaussPdf(mu, mu, sigma))
      : gaussPdf(0, 0, sigma);
    const x = (value: number) => left + ((value - xMin) / (xMax - xMin)) * (right - left);
    const y = (value: number) => bottom - (value / (peak * 1.15)) * (bottom - top);

    ctx.strokeStyle = 'rgba(128,128,128,.6)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(left, top);
    ctx.lineTo(left, bottom);
    ctx.lineTo(right, bottom);
    ctx.stroke();
    ctx.fillStyle = text;
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    const tickStep = poissonMode ? Math.max(1, Math.round((xMax - xMin) / 10)) : Math.max(0.5, Math.round(((xMax - xMin) / 8) * 2) / 2);
    for (let value = Math.ceil(xMin / tickStep) * tickStep; value <= xMax; value += tickStep) {
      ctx.fillText(fmt(value, poissonMode || tickStep >= 1 ? 0 : 1), x(value), bottom + 16);
    }
    ctx.fillText(poissonMode ? 'Anzahl k der Ereignisse' : 'x − μ in Einheiten der Messgröße', (left + right) / 2, HEIGHT - 4);
    ctx.save();
    ctx.translate(12, (top + bottom) / 2);
    ctx.rotate(-Math.PI / 2);
    ctx.fillText(poissonMode ? 'P(k)' : 'Wahrscheinlichkeitsdichte f(x)', 0, 0);
    ctx.restore();

    const low = centre - n * sigma;
    const high = centre + n * sigma;
    ctx.fillStyle = 'rgba(234,179,8,.3)';
    ctx.fillRect(x(Math.max(low, xMin)), top, x(Math.min(high, xMax)) - x(Math.max(low, xMin)), bottom - top);

    if (poissonMode) {
      const barWidth = Math.max(2, ((right - left) / (xMax - xMin)) * 0.7);
      for (let k = 0; k <= Math.ceil(xMax); k += 1) {
        const p = poisson(k, mu);
        ctx.fillStyle = k >= low && k <= high ? COLOR_NEGATIVE : COLOR_POSITIVE;
        ctx.globalAlpha = 0.75;
        ctx.fillRect(x(k) - barWidth / 2, y(p), barWidth, bottom - y(p));
        ctx.globalAlpha = 1;
      }
    }
    ctx.strokeStyle = poissonMode ? '#16a34a' : COLOR_POSITIVE;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i <= 300; i += 1) {
      const value = xMin + ((xMax - xMin) * i) / 300;
      const f = gaussPdf(value, centre, sigma);
      if (i === 0) ctx.moveTo(x(value), y(f));
      else ctx.lineTo(x(value), y(f));
    }
    ctx.stroke();
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(128,128,128,.8)';
    ctx.beginPath();
    ctx.moveTo(x(centre), top);
    ctx.lineTo(x(centre), bottom);
    ctx.stroke();
    ctx.setLineDash([]);

    legend.innerHTML = poissonMode
      ? `<span class="sa-key" style="background:${COLOR_POSITIVE}"></span> Poisson P(k) &nbsp; <span class="sa-key" style="background:#16a34a"></span> Gauß mit μ und σ = √μ &nbsp; <span class="sa-key" style="background:rgba(234,179,8,.6)"></span> Intervall μ ± nσ`
      : `<span class="sa-key" style="background:${COLOR_POSITIVE}"></span> Gauß-Dichte &nbsp; <span class="sa-key" style="background:rgba(234,179,8,.6)"></span> Intervall μ ± nσ`;
    const lines = [`<p>σ = <strong>${fmt(sigma, 3)}</strong>${poissonMode ? ` (= √μ)` : ''}</p>`, `<p>Gauß: Wahrscheinlichkeit in μ ± ${fmt(n, 1)}σ = <strong>${fmt(withinSigmas(n) * 100, 2)} %</strong></p>`];
    if (poissonMode) {
      lines.push(`<p>Poisson: Wahrscheinlichkeit für ${fmt(Math.max(0, Math.ceil(low)), 0)} ≤ k ≤ ${fmt(Math.floor(high), 0)}: <strong>${fmt(poissonRange(Math.ceil(low), Math.floor(high), mu) * 100, 2)} %</strong></p>`);
      lines.push(`<p>Maximum bei k = ${fmt(Math.floor(mu), 0)}: P = ${fmt(poisson(Math.floor(mu), mu) * 100, 1)} %</p>`);
    } else {
      lines.push(`<p>Höhe des Maximums 1/(√(2π)σ) = ${fmt(gaussPdf(0, 0, sigma), 3)}</p>`);
    }
    results.innerHTML = lines.join('');
  }

  [mode.select, mean.input, spread.input, multiple.input].forEach((element) => element.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
