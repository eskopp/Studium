import { GRAVITY, PAIRS, horizontal, incline, slipAngleDegrees } from './reibung-math';
import { COLOR_NEGATIVE, COLOR_POSITIVE, choice, el, fitCanvas, fmt, slider, textColor } from './lib';

const HEIGHT = 250;

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const setup = choice(
    'Anordnung',
    [
      { value: 'horizontal', label: 'Waagerecht gezogen: Reibungskraft über der ziehenden Kraft' },
      { value: 'incline', label: 'Schiefe Ebene: ab welchem Winkel rutscht der Körper?' },
    ],
    'horizontal',
  );
  const pairChoice = choice('Material', PAIRS.map((p) => ({ value: p.id, label: `${p.label} (μH = ${fmt(p.muH, 2)}, μG = ${fmt(p.muG, 2)})` })), 'wood');
  const mass = slider('Masse m in kg', 1, 50, 1, 10);
  const pull = slider('Ziehende Kraft F in N', 0, 500, 1, 20);
  const angle = slider('Neigungswinkel α in Grad', 0, 60, 0.5, 20);
  const controls = el('div', { class: 'sa-controls' });
  controls.append(setup.box, pairChoice.box, mass.box, pull.box, angle.box);
  const canvas = el('canvas', { role: 'img', 'aria-label': 'Diagramm von Reibungskraft und Haftgrenze oder Skizze der schiefen Ebene' });
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Coulombsches Modell: Die Haftreibung kann bis zum Grenzwert μH·FN jede Größe annehmen, die nötig ist, um den Körper zu halten. Beim Gleiten ist sie konstant μG·FN. Die μ-Werte sind Richtwerte für trockene Oberflächen, tatsächliche Werte hängen von Oberfläche, Sauberkeit und Geschwindigkeit ab.',
  );
  root.append(controls, canvas, results, note);

  function draw(): void {
    const isIncline = setup.select.value === 'incline';
    (pull.box as HTMLElement).hidden = isIncline;
    (angle.box as HTMLElement).hidden = !isIncline;
    const pair = PAIRS.find((p) => p.id === pairChoice.select.value) ?? PAIRS[0]!;
    const m = +mass.input.value;
    const f = +pull.input.value;
    const alpha = +angle.input.value;
    mass.out.textContent = `${fmt(m, 0)} kg`;
    pull.out.textContent = `${fmt(f, 0)} N`;
    angle.out.textContent = `${fmt(alpha, 1)}°`;
    const text = textColor(root);
    const ctx = fitCanvas(canvas, HEIGHT);
    const width = canvas.clientWidth || 320;
    ctx.clearRect(0, 0, width, HEIGHT);

    if (!isIncline) {
      const maxForce = Math.max(500, 1.1 * pair.muH * m * GRAVITY);
      const left = 50;
      const right = width - 14;
      const top = 14;
      const bottom = HEIGHT - 34;
      const X = (value: number) => left + (value / maxForce) * (right - left);
      const yMax = Math.max(pair.muH * m * GRAVITY * 1.3, 10);
      const Y = (value: number) => bottom - (value / yMax) * (bottom - top);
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
      ctx.fillText('ziehende Kraft F in N', (left + right) / 2, HEIGHT - 6);
      ctx.save();
      ctx.translate(12, (top + bottom) / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.fillText('Reibungskraft in N', 0, 0);
      ctx.restore();
      const limit = pair.muH * m * GRAVITY;
      const kinetic = pair.muG * m * GRAVITY;
      ctx.lineWidth = 2.6;
      ctx.strokeStyle = COLOR_POSITIVE;
      ctx.beginPath();
      ctx.moveTo(X(0), Y(0));
      ctx.lineTo(X(limit), Y(limit));
      ctx.stroke();
      ctx.setLineDash([4, 4]);
      ctx.beginPath();
      ctx.moveTo(X(limit), Y(limit));
      ctx.lineTo(X(limit), Y(kinetic));
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = COLOR_NEGATIVE;
      ctx.beginPath();
      ctx.moveTo(X(limit), Y(kinetic));
      ctx.lineTo(X(maxForce), Y(kinetic));
      ctx.stroke();
      ctx.fillStyle = text;
      ctx.textAlign = 'left';
      ctx.fillText('Haftreibung = F', X(limit * 0.15), Y(limit * 0.55));
      ctx.fillText('Gleitreibung μG·FN', X(limit) + 8, Y(kinetic) - 8);
      ctx.fillText('Grenzwert μH·FN', X(limit) + 8, Y(limit));
      const state = horizontal(m, f, pair, false);
      ctx.fillStyle = state.state === 'ruht' ? COLOR_POSITIVE : COLOR_NEGATIVE;
      ctx.beginPath();
      ctx.arc(X(f), Y(state.friction), 6, 0, Math.PI * 2);
      ctx.fill();
      results.innerHTML = [
        `<p>Normalkraft F_N = m g = <strong>${fmt(m * GRAVITY, 1)} N</strong></p>`,
        `<p>Maximale Haftreibung μH F_N = <strong>${fmt(limit, 1)} N</strong>, Gleitreibung μG F_N = <strong>${fmt(kinetic, 1)} N</strong></p>`,
        `<p>Bei F = ${fmt(f, 0)} N: Körper <strong>${state.state}</strong>, Reibungskraft ${fmt(state.friction, 1)} N${state.state === 'gleitet' ? `, Beschleunigung ${fmt(state.acceleration, 2)} m/s²` : ''}</p>`,
      ].join('');
      return;
    }

    const result = incline(m, alpha, pair);
    const baseY = HEIGHT - 50;
    const length = Math.min(width - 60, 360);
    const rad = (alpha * Math.PI) / 180;
    const x0 = 30;
    const x1 = x0 + length * Math.cos(rad);
    const y1 = baseY - length * Math.sin(rad);
    ctx.strokeStyle = text;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x0, baseY);
    ctx.lineTo(x1, y1);
    ctx.lineTo(x1, baseY);
    ctx.closePath();
    ctx.stroke();
    ctx.fillStyle = 'rgba(128,128,128,.12)';
    ctx.fill();
    const t = 0.55;
    const px = x0 + (x1 - x0) * t;
    const py = baseY + (y1 - baseY) * t;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(-rad);
    ctx.fillStyle = result.staysAtRest ? COLOR_POSITIVE : COLOR_NEGATIVE;
    ctx.fillRect(-22, -30, 44, 30);
    ctx.restore();
    const arrow = (dx: number, dy: number, color: string, label: string) => {
      const startX = px - 11 * Math.sin(rad);
      const startY = py - 11 * Math.cos(rad);
      const endX = startX + dx;
      const endY = startY + dy;
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.lineTo(endX, endY);
      ctx.stroke();
      const a = Math.atan2(dy, dx);
      ctx.beginPath();
      ctx.moveTo(endX, endY);
      ctx.lineTo(endX - 9 * Math.cos(a - 0.4), endY - 9 * Math.sin(a - 0.4));
      ctx.lineTo(endX - 9 * Math.cos(a + 0.4), endY - 9 * Math.sin(a + 0.4));
      ctx.closePath();
      ctx.fill();
      ctx.font = '12px system-ui, sans-serif';
      ctx.fillText(label, endX + 5, endY);
    };
    const scale = 70 / Math.max(m * GRAVITY, 1);
    arrow(0, m * GRAVITY * scale, '#9333ea', 'G');
    arrow(-result.slope * scale * Math.cos(rad) * -1, result.slope * scale * Math.sin(rad), '#d97706', 'Hangabtrieb');
    const friction = result.staysAtRest ? result.slope : result.kinetic;
    arrow(-friction * scale * Math.cos(rad), -friction * scale * Math.sin(rad), '#16a34a', result.staysAtRest ? 'Haftreibung' : 'Gleitreibung');
    ctx.fillStyle = text;
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'left';
    ctx.fillText(`α = ${fmt(alpha, 1)}°`, x0 + 30, baseY - 6);
    results.innerHTML = [
      `<p>Hangabtriebskraft m g sin α = <strong>${fmt(result.slope, 1)} N</strong>, Normalkraft m g cos α = ${fmt(result.normal, 1)} N</p>`,
      `<p>Maximale Haftreibung μH F_N = <strong>${fmt(result.maxStatic, 1)} N</strong></p>`,
      `<p>Der Körper <strong>${result.staysAtRest ? 'bleibt liegen' : 'rutscht'}</strong>${result.staysAtRest ? '' : `, Beschleunigung ${fmt(result.acceleration, 2)} m/s²`}</p>`,
      `<p>Grenzwinkel arctan μH = <strong>${fmt(slipAngleDegrees(pair.muH), 1)}°</strong> (unabhängig von der Masse)</p>`,
    ].join('');
  }

  [setup.select, pairChoice.select, mass.input, pull.input, angle.input].forEach((element) => element.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
