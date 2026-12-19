import { CODOMAIN_NAMES, DOMAIN_NAMES, classify, inverse } from './funktionen-math';
import { COLOR_NEGATIVE, COLOR_POSITIVE, el, fitCanvas, slider, textColor } from './lib';

const HEIGHT = 240;

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const domainSize = slider('Elemente in A', 2, 5, 1, 4);
  const codomainSize = slider('Elemente in B', 2, 5, 1, 4);
  const mapping = [0, 1, 1, 2, 3];
  const controls = el('div', { class: 'sa-controls' });
  controls.append(domainSize.box, codomainSize.box);
  const selects = el('div', { class: 'sa-controls', role: 'group', 'aria-label': 'Funktionswerte' });
  const canvas = el('canvas', { role: 'img', 'aria-label': 'Pfeildiagramm der Abbildung von A nach B' });
  const legend = el(
    'p',
    { class: 'sa-legend' },
    `<span class="sa-key" style="background:${COLOR_NEGATIVE}"></span> Elemente von B mit zwei oder mehr Pfeilen (Kollision) &nbsp; <span class="sa-key" style="background:#eab308"></span> Elemente von B ohne Pfeil (nicht getroffen)`,
  );
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Wähle für jedes Element von A, auf welches Element von B es abgebildet wird. Eine Funktion schickt jedes Element von A auf genau ein Element von B. Injektiv: keine zwei Pfeile enden im selben Punkt. Surjektiv: jeder Punkt von B wird getroffen. Bijektiv: beides.',
  );
  root.append(controls, selects, canvas, legend, results, note);

  function rebuildSelects(): void {
    const n = +domainSize.input.value;
    const m = +codomainSize.input.value;
    selects.innerHTML = '';
    for (let i = 0; i < n; i += 1) {
      mapping[i] = Math.min(mapping[i] ?? 0, m - 1);
      const box = el('label');
      box.append(el('span', {}, `f(${DOMAIN_NAMES[i]}) =`));
      const select = el('select', { 'aria-label': `Funktionswert von ${DOMAIN_NAMES[i]}` });
      for (let k = 0; k < m; k += 1) select.append(el('option', { value: String(k) }, CODOMAIN_NAMES[k] ?? ''));
      select.value = String(mapping[i]);
      select.addEventListener('input', () => {
        mapping[i] = +select.value;
        draw();
      });
      box.append(select);
      selects.append(box);
    }
  }

  function draw(): void {
    const n = +domainSize.input.value;
    const m = +codomainSize.input.value;
    domainSize.out.textContent = String(n);
    codomainSize.out.textContent = String(m);
    const current = mapping.slice(0, n);
    const result = classify(current, m);
    const text = textColor(root);
    const ctx = fitCanvas(canvas, HEIGHT);
    const width = canvas.clientWidth || 320;
    ctx.clearRect(0, 0, width, HEIGHT);
    const leftX = width * 0.28;
    const rightX = width * 0.72;
    const y = (count: number, index: number) => 30 + ((HEIGHT - 60) * (index + 0.5)) / count;
    const counts = new Array<number>(m).fill(0);
    current.forEach((target) => (counts[target] = (counts[target] ?? 0) + 1));

    ctx.lineWidth = 2;
    current.forEach((target, i) => {
      const collides = (counts[target] ?? 0) > 1;
      ctx.strokeStyle = collides ? COLOR_NEGATIVE : COLOR_POSITIVE;
      ctx.beginPath();
      ctx.moveTo(leftX + 12, y(n, i));
      ctx.lineTo(rightX - 12, y(m, target));
      ctx.stroke();
      const angle = Math.atan2(y(m, target) - y(n, i), rightX - leftX - 24);
      ctx.fillStyle = ctx.strokeStyle;
      ctx.beginPath();
      ctx.moveTo(rightX - 12, y(m, target));
      ctx.lineTo(rightX - 12 - 9 * Math.cos(angle - 0.4), y(m, target) - 9 * Math.sin(angle - 0.4));
      ctx.lineTo(rightX - 12 - 9 * Math.cos(angle + 0.4), y(m, target) - 9 * Math.sin(angle + 0.4));
      ctx.closePath();
      ctx.fill();
    });
    ctx.font = '15px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < n; i += 1) {
      ctx.fillStyle = text;
      ctx.beginPath();
      ctx.arc(leftX, y(n, i), 11, 0, Math.PI * 2);
      ctx.strokeStyle = text;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillText(DOMAIN_NAMES[i] ?? '', leftX, y(n, i));
    }
    for (let k = 0; k < m; k += 1) {
      ctx.beginPath();
      ctx.arc(rightX, y(m, k), 11, 0, Math.PI * 2);
      ctx.fillStyle = result.missing.includes(k) ? 'rgba(234,179,8,.45)' : (counts[k] ?? 0) > 1 ? 'rgba(220,38,38,.25)' : 'transparent';
      ctx.fill();
      ctx.strokeStyle = text;
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.fillStyle = text;
      ctx.fillText(CODOMAIN_NAMES[k] ?? '', rightX, y(m, k));
    }
    ctx.fillText('A', leftX, 12);
    ctx.fillText('B', rightX, 12);

    const yes = (value: boolean) => (value ? 'ja' : 'nein');
    const lines = [
      `<p>Injektiv: <strong>${yes(result.injective)}</strong>${result.collisions.length ? ` (z. B. f(${DOMAIN_NAMES[result.collisions[0]![0]]}) = f(${DOMAIN_NAMES[result.collisions[0]![1]]}) = ${CODOMAIN_NAMES[current[result.collisions[0]![0]]!]})` : ''}</p>`,
      `<p>Surjektiv: <strong>${yes(result.surjective)}</strong>${result.missing.length ? ` (nicht getroffen: ${result.missing.map((k) => CODOMAIN_NAMES[k]).join(', ')})` : ''}</p>`,
      `<p>Bijektiv: <strong>${yes(result.bijective)}</strong></p>`,
    ];
    if (result.bijective) {
      const back = inverse(current);
      if (back) lines.push(`<p>Umkehrfunktion: ${back.map((from, k) => `f⁻¹(${CODOMAIN_NAMES[k]}) = ${DOMAIN_NAMES[from]}`).join(', ')}</p>`);
    } else if (n > m) {
      lines.push(`<p>Mit ${n} Elementen in A und nur ${m} in B kann f nicht injektiv sein (Schubfachprinzip).</p>`);
    } else if (n < m) {
      lines.push(`<p>Mit ${n} Elementen in A und ${m} in B kann f nicht surjektiv sein.</p>`);
    }
    results.innerHTML = lines.join('');
  }

  [domainSize.input, codomainSize.input].forEach((input) =>
    input.addEventListener('input', () => {
      rebuildSelects();
      draw();
    }),
  );
  window.addEventListener('resize', draw);
  rebuildSelects();
  draw();
}
