import { MATERIALS, crossSection, diameterChange, elasticLimitForce, elongation, springConstant, strain, stress, volumeChangeLinear } from './elastizitaet-math';
import { COLOR_NEGATIVE, COLOR_POSITIVE, choice, el, fitCanvas, fmt, slider, textColor } from './lib';

const HEIGHT = 230;

function scientific(value: number, digits = 2): string {
  if (value === 0) return '0';
  if (Math.abs(value) >= 0.01 && Math.abs(value) < 10000) return fmt(value, Math.abs(value) < 1 ? 4 : Math.abs(value) < 100 ? 2 : 0);
  const exponent = Math.floor(Math.log10(Math.abs(value)));
  const digitsText = String(exponent).replace('-', '⁻').replace(/\d/g, (d) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[Number(d)] ?? d);
  return `${fmt(value / 10 ** exponent, digits)}·10${digitsText}`;
}

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const material = choice('Material', MATERIALS.map((m) => ({ value: m.id, label: `${m.label} (E = ${fmt(m.youngModulus / 1e9, m.youngModulus < 1e9 ? 2 : 0)} GPa, μ = ${fmt(m.poisson, 2)})` })), 'steel');
  const length = slider('Länge L in m', 0.5, 5, 0.5, 2);
  const diameter = slider('Durchmesser D in mm', 2, 30, 1, 10);
  const force = slider('Zugkraft F in Prozent der Kraft an der Elastizitätsgrenze', 0, 150, 1, 50);
  const exaggeration = slider('Übertreibung der Darstellung', 1, 400, 1, 100);
  const controls = el('div', { class: 'sa-controls' });
  controls.append(material.box, length.box, diameter.box, force.box, exaggeration.box);
  const canvas = el('canvas', { role: 'img', 'aria-label': 'Ein Stab vor und nach der Dehnung, mit Verlängerung und Verjüngung stark übertrieben' });
  const legend = el(
    'p',
    { class: 'sa-legend' },
    `<span class="sa-key" style="background:rgba(128,128,128,.7)"></span> ohne Last &nbsp; <span class="sa-key" style="background:${COLOR_NEGATIVE}"></span> unter Last (übertrieben)`,
  );
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Die Verformungen sind real winzig (Bruchteile von Promille). Der Schieberegler für die Übertreibung zeichnet sie vergrößert. Das Hookesche Gesetz gilt nur im elastischen Bereich bis zur Streck- bzw. Fließgrenze. Die Werte sind typische Richtwerte, sie hängen von Legierung und Behandlung ab.',
  );
  root.append(controls, canvas, legend, results, note);

  function draw(): void {
    const chosen = MATERIALS.find((m) => m.id === material.select.value) ?? MATERIALS[0]!;
    const rod = { length: +length.input.value, diameter: +diameter.input.value / 1000 };
    length.out.textContent = `${fmt(rod.length, 1)} m`;
    diameter.out.textContent = `${fmt(+diameter.input.value, 0)} mm`;
    const limit = elasticLimitForce(rod, chosen);
    const percent = +force.input.value;
    const load = (limit * percent) / 100;
    force.out.textContent = `${fmt(percent, 0)} %`;
    const factor = +exaggeration.input.value;
    exaggeration.out.textContent = `${fmt(factor, 0)}×`;

    const eps = strain(load, rod, chosen);
    const dl = elongation(load, rod, chosen);
    const dd = diameterChange(load, rod, chosen);
    const text = textColor(root);
    const ctx = fitCanvas(canvas, HEIGHT);
    const width = canvas.clientWidth || 320;
    ctx.clearRect(0, 0, width, HEIGHT);
    const left = 40;
    const available = width - 90;
    const baseLength = available * 0.8;
    const baseThickness = 14 + (+diameter.input.value / 30) * 50;
    const stretched = Math.min(available, baseLength * (1 + factor * (dl / rod.length)));
    const thickness = Math.max(2, baseThickness * (1 + factor * (dd / rod.diameter)));
    const cy = HEIGHT / 2;
    ctx.fillStyle = 'rgba(128,128,128,.3)';
    ctx.strokeStyle = 'rgba(128,128,128,.8)';
    ctx.lineWidth = 1.5;
    ctx.fillRect(left, cy - baseThickness / 2, baseLength, baseThickness);
    ctx.strokeRect(left, cy - baseThickness / 2, baseLength, baseThickness);
    ctx.fillStyle = percent > 100 ? 'rgba(234,179,8,.5)' : 'rgba(220,38,38,.35)';
    ctx.strokeStyle = percent > 100 ? '#ca8a04' : COLOR_NEGATIVE;
    ctx.lineWidth = 2.2;
    ctx.fillRect(left, cy - thickness / 2, stretched, thickness);
    ctx.strokeRect(left, cy - thickness / 2, stretched, thickness);
    ctx.fillStyle = text;
    ctx.fillRect(left - 14, cy - 50, 12, 100);
    const arrowEnd = left + stretched + 40;
    ctx.strokeStyle = COLOR_POSITIVE;
    ctx.fillStyle = COLOR_POSITIVE;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(left + stretched, cy);
    ctx.lineTo(arrowEnd, cy);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(arrowEnd, cy);
    ctx.lineTo(arrowEnd - 10, cy - 6);
    ctx.lineTo(arrowEnd - 10, cy + 6);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = text;
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('F', arrowEnd - 4, cy - 12);
    ctx.fillText(percent > 100 ? 'über der Elastizitätsgrenze: das Gesetz gilt nicht mehr' : 'elastischer Bereich', width / 2, HEIGHT - 8);

    results.innerHTML = [
      `<p>Zugkraft F = <strong>${scientific(load, 3)} N</strong>, Zugspannung σ = F/A = <strong>${scientific(stress(load, rod) / 1e6)} MPa</strong> (Fließgrenze ${fmt(chosen.yieldStrength / 1e6, 0)} MPa)</p>`,
      `<p>Relative Dehnung ε = σ/E = <strong>${scientific(eps * 100, 3)} %</strong>, Verlängerung ΔL = <strong>${scientific(dl * 1000, 3)} mm</strong></p>`,
      `<p>Durchmesseränderung ΔD = −μ ε D = <strong>${scientific(dd * 1e6, 3)} µm</strong> (${scientific((dd / rod.diameter) * 100, 3)} %)</p>`,
      `<p>Relative Volumenänderung (1 − 2μ) ε = ${scientific(volumeChangeLinear(load, rod, chosen) * 100, 3)} %</p>`,
      `<p>Federkonstante k = E A / L = ${scientific(springConstant(rod, chosen))} N/m, Querschnitt A = ${fmt(crossSection(rod) * 1e6, 1)} mm²</p>`,
    ].join('');
  }

  [material.select, length.input, diameter.input, force.input, exaggeration.input].forEach((element) => element.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
