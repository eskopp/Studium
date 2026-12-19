import { HIGHEST, LOWEST, SPECIES, equation, oxidationNumber, role, roman } from './schwefel-math';
import { choice, el, fitCanvas, textColor } from './lib';

const HEIGHT = 170;

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const species = choice('Teilchen', SPECIES.map((s) => ({ value: s.id, label: `${s.formula} (${s.name})` })), 'h2so3');
  const claus = el('input', { type: 'checkbox' });
  const clausLabel = el('label', { class: 'sa-check' });
  clausLabel.append(claus, el('span', {}, ' Claus-Prozess zeigen (Komproportionierung)'));
  const controls = el('div', { class: 'sa-controls' });
  controls.append(species.box, clausLabel);
  const canvas = el('canvas', { role: 'img', 'aria-label': 'Zahlenstrahl der Oxidationszahlen des Schwefels von minus zwei bis plus sechs' });
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Oxidationszahlen sind Buchhaltung über Elektronen, keine echten Ladungen. Bei Thiosulfat ist die Zahl +II ein Mittelwert, die beiden Schwefelatome haben formal −I und +V. Die Rolle als Oxidations- oder Reduktionsmittel sagt nur, was nach der Oxidationszahl möglich ist, nicht, was in der Praxis abläuft.',
  );
  root.append(controls, canvas, results, note);

  function draw(): void {
    const chosen = SPECIES.find((s) => s.id === species.select.value) ?? SPECIES[0]!;
    const value = oxidationNumber(chosen);
    const text = textColor(root);
    const ctx = fitCanvas(canvas, HEIGHT);
    const width = canvas.clientWidth || 320;
    ctx.clearRect(0, 0, width, HEIGHT);
    const left = 36;
    const right = width - 36;
    const y = 90;
    const x = (n: number) => left + ((n - LOWEST) / (HIGHEST - LOWEST)) * (right - left);
    ctx.strokeStyle = 'rgba(128,128,128,.7)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(left - 10, y);
    ctx.lineTo(right + 10, y);
    ctx.stroke();
    ctx.fillStyle = text;
    ctx.font = '12px system-ui, sans-serif';
    ctx.textAlign = 'center';
    for (let n = LOWEST; n <= HIGHEST; n += 1) {
      ctx.beginPath();
      ctx.moveTo(x(n), y - 5);
      ctx.lineTo(x(n), y + 5);
      ctx.stroke();
      ctx.fillText(roman(n), x(n), y + 22);
    }
    ctx.fillText('Oxidationszahl des Schwefels', (left + right) / 2, HEIGHT - 6);
    ctx.fillStyle = 'rgba(128,128,128,.55)';
    for (const other of SPECIES) {
      ctx.beginPath();
      ctx.arc(x(oxidationNumber(other)), y, 4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#2563eb';
    ctx.beginPath();
    ctx.arc(x(value), y, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = text;
    ctx.font = 'bold 13px system-ui, sans-serif';
    ctx.fillText(chosen.formula, x(value), y - 18);

    if (claus.checked) {
      const arrow = (from: number, to: number, label: string, offset: number) => {
        ctx.strokeStyle = '#dc2626';
        ctx.fillStyle = '#dc2626';
        ctx.lineWidth = 2;
        const x0 = x(from);
        const x1 = x(to);
        ctx.beginPath();
        ctx.moveTo(x0, y - 36);
        ctx.quadraticCurveTo((x0 + x1) / 2, y - 36 - offset, x1, y - 36);
        ctx.stroke();
        const direction = x1 > x0 ? -1 : 1;
        ctx.beginPath();
        ctx.moveTo(x1, y - 36);
        ctx.lineTo(x1 + 8 * direction, y - 42);
        ctx.lineTo(x1 + 8 * direction, y - 30);
        ctx.closePath();
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.font = '12px system-ui, sans-serif';
        ctx.fillText(label, (x0 + x1) / 2, y - 36 - offset / 2 - 8);
      };
      arrow(-2, 0, 'H₂S gibt 2 e⁻ ab', 24);
      arrow(4, 0, 'SO₂ nimmt 4 e⁻ auf', 24);
    }

    const rows = [
      `<p><strong>${chosen.formula}</strong>: Rechnung ${equation(chosen)}</p>`,
      `<p>Oxidationszahl von S: <strong>${roman(value)}</strong></p>`,
      `<p>Möglich nach der Oxidationszahl: <strong>${role(value)}</strong></p>`,
    ];
    if (claus.checked) {
      rows.push(
        '<p>2 H₂S (−II) + SO₂ (+IV) → 3/8 S₈ (0) + 2 H₂O: Die 4 abgegebenen Elektronen der zwei H₂S werden vom SO₂ aufgenommen, das ist eine Komproportionierung.</p>',
      );
    }
    results.innerHTML = rows.join('');
  }

  [species.select, claus].forEach((element) => element.addEventListener('input', draw));
  window.addEventListener('resize', draw);
  draw();
}
