import { SERIES, color, lines, region, seriesLimitNm } from './wasserstoffserien-math';
import { el, fitCanvas, fmt, textColor } from './lib';

const HEIGHT = 190;
const LOG_MIN = Math.log10(80);
const LOG_MAX = Math.log10(2200);
const SHOWN = 8;

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const controls = el('div', { class: 'sa-controls' });
  const checks = SERIES.map((series) => {
    const box = el('input', { type: 'checkbox' });
    box.checked = series.id !== 'lyman';
    const label = el('label', { class: 'sa-check' });
    label.append(box, el('span', {}, ` ${series.name}-Serie (Rückfall auf n = ${series.lower})`));
    controls.append(label);
    return box;
  });
  const canvas = el('canvas', { role: 'img', 'aria-label': 'Spektrallinien der gewählten Serien des Wasserstoffs auf einer logarithmischen Wellenlängenachse' });
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Die Wellenlängenachse ist logarithmisch, die Linien einer Serie rücken zur Seriengrenze (gestrichelt) zusammen. Die Farben im sichtbaren Bereich sind eine Näherung für die Anzeige. Vakuumwellenlängen, in Luft sind sie etwas kürzer.',
  );
  root.append(controls, canvas, results, note);

  function draw(): void {
    const text = textColor(root);
    const ctx = fitCanvas(canvas, HEIGHT);
    const width = canvas.clientWidth || 320;
    ctx.clearRect(0, 0, width, HEIGHT);
    const left = 12;
    const right = width - 12;
    const x = (nm: number) => left + ((Math.log10(nm) - LOG_MIN) / (LOG_MAX - LOG_MIN)) * (right - left);
    const top = 30;
    const bottom = HEIGHT - 44;

    const gradient = ctx.createLinearGradient(x(380), 0, x(780), 0);
    for (let nm = 380; nm <= 780; nm += 20) {
      const rgb = color(nm);
      if (rgb) gradient.addColorStop((nm - 380) / 400, `rgb(${rgb[0]},${rgb[1]},${rgb[2]})`);
    }
    ctx.globalAlpha = 0.28;
    ctx.fillStyle = gradient;
    ctx.fillRect(x(380), top, x(780) - x(380), bottom - top);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(128,128,128,.5)';
    ctx.strokeRect(left, top, right - left, bottom - top);

    ctx.fillStyle = text;
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';
    for (const nm of [100, 200, 400, 700, 1000, 2000]) {
      ctx.fillText(`${nm} nm`, x(nm), bottom + 16);
      ctx.strokeStyle = 'rgba(128,128,128,.3)';
      ctx.beginPath();
      ctx.moveTo(x(nm), top);
      ctx.lineTo(x(nm), bottom + 3);
      ctx.stroke();
    }
    ctx.fillText('UV', (left + x(380)) / 2, top - 8);
    ctx.fillText('sichtbar', (x(380) + x(780)) / 2, top - 8);
    ctx.fillText('Infrarot', (x(780) + right) / 2, top - 8);

    const rows: string[] = [];
    SERIES.forEach((series, index) => {
      if (!checks[index]?.checked) return;
      const limit = seriesLimitNm(series.lower);
      ctx.setLineDash([4, 4]);
      ctx.strokeStyle = 'rgba(128,128,128,.9)';
      ctx.beginPath();
      ctx.moveTo(x(limit), top);
      ctx.lineTo(x(limit), bottom);
      ctx.stroke();
      ctx.setLineDash([]);
      for (const line of lines(series, SHOWN)) {
        const rgb = color(line.nm);
        ctx.strokeStyle = rgb ? `rgb(${rgb[0]},${rgb[1]},${rgb[2]})` : text;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(x(line.nm), top + 2);
        ctx.lineTo(x(line.nm), bottom - 2);
        ctx.stroke();
      }
      const first = lines(series, 3);
      rows.push(
        `<p><strong>${series.name}</strong>: ${first
          .map((line) => `${fmt(line.nm, line.nm < 1000 ? 1 : 0)} nm (${region(line.nm)})`)
          .join(', ')} … Grenze ${fmt(limit, 1)} nm</p>`,
      );
    });
    results.innerHTML = rows.join('') || '<p>Wähle mindestens eine Serie.</p>';
  }

  checks.forEach((box) => box.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
