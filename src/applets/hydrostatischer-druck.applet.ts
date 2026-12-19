import { ATMOSPHERE, FLUIDS, absolutePressure, forceOnPlate, gaugePressure, columnWeight } from './hydrostatik-math';
import { COLOR_NEGATIVE, COLOR_POSITIVE, choice, el, fitCanvas, fmt, slider, textColor } from './lib';

const HEIGHT = 300;

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const fluidChoice = choice('Flüssigkeit', FLUIDS.map((f) => ({ value: f.id, label: `${f.label} (${fmt(f.density, 0)} kg/m³)` })), 'water');
  const surface = choice(
    'Druck an der Oberfläche',
    [
      { value: 'air', label: 'offenes Gefäß: Luftdruck 1013 hPa' },
      { value: 'vacuum', label: 'Vakuum über der Flüssigkeit: 0' },
    ],
    'air',
  );
  const depth = slider('Tiefe h in m', 0, 30, 0.5, 10);
  const area = slider('Fläche der Platte in cm²', 1, 1000, 1, 100);
  const controls = el('div', { class: 'sa-controls' });
  controls.append(fluidChoice.box, surface.box, depth.box, area.box);
  const canvas = el('canvas', { role: 'img', 'aria-label': 'Gefäß mit Flüssigkeit und Druckverlauf über der Tiefe' });
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Der Schweredruck hängt nur von der Tiefe, der Dichte und der Fallbeschleunigung ab, nicht von der Form des Gefäßes. Die Flüssigkeit gilt als inkompressibel (konstante Dichte). Das Applet zeigt den Überdruck gegenüber der Oberfläche und den Absolutdruck.',
  );
  root.append(controls, canvas, results, note);

  function draw(): void {
    const fluid = FLUIDS.find((f) => f.id === fluidChoice.select.value) ?? FLUIDS[0]!;
    const p0 = surface.select.value === 'air' ? ATMOSPHERE : 0;
    const h = +depth.input.value;
    const a = +area.input.value / 10000;
    depth.out.textContent = `${fmt(h, 1)} m`;
    area.out.textContent = `${fmt(+area.input.value, 0)} cm²`;
    const text = textColor(root);
    const ctx = fitCanvas(canvas, HEIGHT);
    const width = canvas.clientWidth || 320;
    ctx.clearRect(0, 0, width, HEIGHT);
    const top = 20;
    const bottom = HEIGHT - 20;
    const maxDepth = 30;
    const yDepth = (value: number) => top + (value / maxDepth) * (bottom - top);
    const vesselLeft = 20;
    const vesselRight = Math.min(150, width * 0.35);
    ctx.fillStyle = fluid.id === 'mercury' ? 'rgba(148,163,184,.55)' : fluid.id === 'oil' ? 'rgba(234,179,8,.35)' : 'rgba(37,99,235,.28)';
    ctx.fillRect(vesselLeft, top, vesselRight - vesselLeft, bottom - top);
    ctx.strokeStyle = text;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(vesselLeft, top - 8);
    ctx.lineTo(vesselLeft, bottom);
    ctx.lineTo(vesselRight, bottom);
    ctx.lineTo(vesselRight, top - 8);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(128,128,128,.8)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(vesselLeft, yDepth(h));
    ctx.lineTo(width - 14, yDepth(h));
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = COLOR_NEGATIVE;
    ctx.fillRect((vesselLeft + vesselRight) / 2 - 20, yDepth(h) - 3, 40, 6);
    ctx.fillStyle = text;
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText('Oberfläche', vesselLeft + 4, top - 12);
    ctx.fillText('h', vesselRight + 6, (top + yDepth(h)) / 2);
    ctx.strokeStyle = text;
    ctx.beginPath();
    ctx.moveTo(vesselRight + 2, top);
    ctx.lineTo(vesselRight + 2, yDepth(h));
    ctx.stroke();

    const plotLeft = vesselRight + 40;
    const plotRight = width - 14;
    const maxPressure = absolutePressure(fluid, maxDepth, p0);
    const X = (pressure: number) => plotLeft + (pressure / maxPressure) * (plotRight - plotLeft);
    ctx.strokeStyle = 'rgba(128,128,128,.6)';
    ctx.beginPath();
    ctx.moveTo(plotLeft, top);
    ctx.lineTo(plotLeft, bottom);
    ctx.stroke();
    ctx.strokeStyle = COLOR_POSITIVE;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(X(absolutePressure(fluid, 0, p0)), yDepth(0));
    ctx.lineTo(X(absolutePressure(fluid, maxDepth, p0)), yDepth(maxDepth));
    ctx.stroke();
    ctx.fillStyle = COLOR_NEGATIVE;
    ctx.beginPath();
    ctx.arc(X(absolutePressure(fluid, h, p0)), yDepth(h), 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = text;
    ctx.textAlign = 'center';
    ctx.fillText('Absolutdruck', (plotLeft + plotRight) / 2, HEIGHT - 4);
    ctx.textAlign = 'right';
    ctx.fillText(`${fmt(maxPressure / 1e5, 1)} bar`, plotRight, top + 12);

    const gauge = gaugePressure(fluid, h);
    const force = forceOnPlate(fluid, h, a);
    results.innerHTML = [
      `<p>Schweredruck (Überdruck) p = ρ g h = <strong>${fmt(gauge / 1e5, 3)} bar</strong> = ${fmt(gauge, 0)} Pa</p>`,
      `<p>Absolutdruck p₀ + ρ g h = <strong>${fmt(absolutePressure(fluid, h, p0) / 1e5, 3)} bar</strong></p>`,
      `<p>Kraft des Überdrucks auf die Platte (${fmt(+area.input.value, 0)} cm²): <strong>${fmt(force, 1)} N</strong>, das entspricht dem Gewicht von ${fmt(force / 9.81, 1)} kg</p>`,
      `<p>Gewicht der Flüssigkeitssäule über der Platte: ${fmt(columnWeight(fluid, h, a), 1)} N (gleich der Kraft)</p>`,
    ].join('');
  }

  [fluidChoice.select, surface.select, depth.input, area.input].forEach((element) => element.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
