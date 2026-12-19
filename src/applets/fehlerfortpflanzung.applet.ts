import { FORMULAS, propagate, relativePercent, seededRandom, simulate } from './fehler-math';
import { COLOR_NEGATIVE, COLOR_POSITIVE, choice, el, fitCanvas, fmt, textColor } from './lib';

const HEIGHT = 130;

function numberField(label: string, value: number) {
  const box = el('label');
  box.append(el('span', {}, label));
  const input = el('input', { type: 'number', step: 'any', value: String(value) });
  input.style.cssText = 'padding:0.3rem;border:1px solid rgba(128,128,128,.5);border-radius:0.4rem;background:transparent;color:inherit;width:100%;';
  box.append(input);
  return { box, input };
}

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const formula = choice('Formel', FORMULAS.map((f) => ({ value: f.id, label: f.label })), 'fall');
  const x = numberField('Messgröße x', 2);
  const sx = numberField('Fehler σx', 0.0004);
  const y = numberField('Messgröße y', 0.6347);
  const sy = numberField('Fehler σy', 0.0034);
  const controls = el('div', { class: 'sa-controls' });
  controls.append(formula.box, x.box, sx.box, y.box, sy.box);
  const example = el('button', { type: 'button' }, 'Zahlen aus dem Artikel einsetzen');
  example.style.cssText = 'padding:0.4rem 0.8rem;border:1px solid rgba(128,128,128,.5);border-radius:0.4rem;background:transparent;color:inherit;cursor:pointer;justify-self:start;';
  const canvas = el('canvas', { role: 'img', 'aria-label': 'Balken der Fehlerbeiträge von x und y und des Gesamtfehlers' });
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Das Gesetz gilt für unabhängige, zufällige Fehler und kleine Streuungen (Näherung erster Ordnung). Der Größtfehler addiert dagegen die Beträge der Beiträge und ist immer größer. Die Simulation würfelt x und y 20 000-mal mit den angegebenen Streuungen und misst die Streuung von z.',
  );
  root.append(controls, example, canvas, results, note);

  function draw(): void {
    const chosen = FORMULAS.find((f) => f.id === formula.select.value) ?? FORMULAS[0]!;
    const values = [x, sx, y, sy].map((field) => Number(field.input.value));
    if (values.some((value) => !Number.isFinite(value))) return;
    const [xv, sxv, yv, syv] = values as [number, number, number, number];
    const r = propagate(chosen, xv, Math.abs(sxv), yv, Math.abs(syv));
    const text = textColor(root);
    const ctx = fitCanvas(canvas, HEIGHT);
    const width = canvas.clientWidth || 320;
    ctx.clearRect(0, 0, width, HEIGHT);
    const left = 110;
    const right = width - 12;
    const largest = Math.max(Math.abs(r.contributionX), Math.abs(r.contributionY), r.maximum, 1e-300);
    const scale = (right - left) / largest;
    const rows: [string, number, string][] = [
      ['x-Beitrag', Math.abs(r.contributionX), COLOR_POSITIVE],
      ['y-Beitrag', Math.abs(r.contributionY), '#16a34a'],
      ['Gauß (quadratisch)', r.gauss, COLOR_NEGATIVE],
      ['Größtfehler (linear)', r.maximum, '#9333ea'],
    ];
    ctx.font = '12px system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    rows.forEach(([label, value, color], index) => {
      const y0 = 14 + index * 28;
      ctx.fillStyle = text;
      ctx.textAlign = 'right';
      ctx.fillText(label, left - 8, y0 + 9);
      ctx.fillStyle = color;
      ctx.fillRect(left, y0, Math.max(1, value * scale), 18);
    });

    const simulated = simulate(chosen, xv, Math.abs(sxv), yv, Math.abs(syv), 20000, seededRandom(7));
    results.innerHTML = [
      `<p>z = <strong>${fmt(r.value, 4)}</strong></p>`,
      `<p>Beitrag von x: ±${fmt(Math.abs(r.contributionX), 5)}, von y: ±${fmt(Math.abs(r.contributionY), 5)}</p>`,
      `<p>Gaußsche Fortpflanzung: σz = <strong>${fmt(r.gauss, 5)}</strong> (${fmt(relativePercent(r.gauss, r.value), 2)} %)</p>`,
      `<p>Größtfehler: Δz = <strong>${fmt(r.maximum, 5)}</strong> (${fmt(relativePercent(r.maximum, r.value), 2)} %)</p>`,
      `<p>Simulation, 20 000 Würfe: σz = ${fmt(simulated.sigma, 5)}</p>`,
    ].join('');
  }

  example.addEventListener('click', () => {
    formula.select.value = 'fall';
    x.input.value = '2';
    sx.input.value = '0.0004';
    y.input.value = '0.6347';
    sy.input.value = '0.0034';
    draw();
  });
  [formula.select, x.input, sx.input, y.input, sy.input].forEach((element) => element.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
