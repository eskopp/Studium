import { OPERATIONS, apply, highlightedRegions, listing, nextState, regionOf, type Operation, type Region } from './mengen-math';
import { choice, el, fitCanvas, textColor } from './lib';

const UNIVERSE = [1, 2, 3, 4, 5, 6, 7, 8];
const HEIGHT = 250;

export function mount(root: HTMLElement): void {
  root.classList.add('sa');
  root.innerHTML = '';
  const state = new Map<number, Region>(UNIVERSE.map((x) => [x, x <= 2 ? 'onlyA' : x <= 4 ? 'both' : x === 5 ? 'onlyB' : 'outside']));
  const operation = choice('Operation', OPERATIONS.map((o) => ({ value: o.id, label: `${o.label}: ${o.formula}` })), 'union');
  const controls = el('div', { class: 'sa-controls' });
  controls.append(operation.box);
  const chips = el('div', { class: 'sa-controls', role: 'group', 'aria-label': 'Elemente der Grundmenge' });
  const buttons = UNIVERSE.map((x) => {
    const button = el('button', { type: 'button' });
    button.style.cssText = 'padding:0.3rem 0.5rem;border:1px solid rgba(128,128,128,.5);border-radius:0.4rem;background:transparent;color:inherit;cursor:pointer;';
    button.addEventListener('click', () => {
      state.set(x, nextState(state.get(x) ?? 'outside'));
      draw();
    });
    chips.append(button);
    return button;
  });
  const canvas = el('canvas', { role: 'img', 'aria-label': 'Venn-Diagramm mit zwei Mengen A und B und der hervorgehobenen Ergebnismenge' });
  const results = el('div', { class: 'sa-results', 'aria-live': 'polite' });
  const note = el(
    'p',
    { class: 'sa-note' },
    'Klicke auf eine Zahl, um sie zwischen „in keiner Menge“, „nur in A“, „in A und B“ und „nur in B“ weiterzuschalten. Die Grundmenge ist {1, …, 8}. Das Komplement hängt von der Grundmenge ab und ist nur dort sinnvoll.',
  );
  root.append(controls, chips, canvas, results, note);

  function draw(): void {
    const sets = { a: new Set<number>(), b: new Set<number>() };
    for (const [x, region] of state) {
      if (region === 'onlyA' || region === 'both') sets.a.add(x);
      if (region === 'onlyB' || region === 'both') sets.b.add(x);
    }
    const op = operation.select.value as Operation;
    const info = OPERATIONS.find((o) => o.id === op) ?? OPERATIONS[0]!;
    const marked = highlightedRegions(op);
    buttons.forEach((button, index) => {
      const x = UNIVERSE[index]!;
      const region = state.get(x) ?? 'outside';
      button.textContent = String(x);
      const inA = region === 'onlyA' || region === 'both';
      const inB = region === 'onlyB' || region === 'both';
      button.setAttribute('aria-label', `${x}: ${inA ? 'in A' : 'nicht in A'}, ${inB ? 'in B' : 'nicht in B'}`);
      button.style.background = region === 'outside' ? 'transparent' : region === 'both' ? 'rgba(147,51,234,.25)' : region === 'onlyA' ? 'rgba(37,99,235,.25)' : 'rgba(220,38,38,.25)';
    });

    const text = textColor(root);
    const ctx = fitCanvas(canvas, HEIGHT);
    const width = canvas.clientWidth || 320;
    ctx.clearRect(0, 0, width, HEIGHT);
    const radius = Math.min(HEIGHT * 0.34, width * 0.2);
    const cy = HEIGHT / 2 + 4;
    const ax = width / 2 - radius * 0.6;
    const bx = width / 2 + radius * 0.6;
    const box = { x: 8, y: 8, w: width - 16, h: HEIGHT - 16 };

    const inCircle = (px: number, py: number, cx: number) => (px - cx) ** 2 + (py - cy) ** 2 <= radius * radius;
    const regionAt = (px: number, py: number): Region => regionOf(inCircle(px, py, ax), inCircle(px, py, bx));
    const step = 3;
    ctx.fillStyle = 'rgba(234,179,8,0.38)';
    for (let px = box.x; px < box.x + box.w; px += step) {
      for (let py = box.y; py < box.y + box.h; py += step) {
        if (marked.includes(regionAt(px, py))) ctx.fillRect(px, py, step, step);
      }
    }
    ctx.strokeStyle = 'rgba(128,128,128,.7)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(box.x, box.y, box.w, box.h);
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = '#2563eb';
    ctx.beginPath();
    ctx.arc(ax, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#dc2626';
    ctx.beginPath();
    ctx.arc(bx, cy, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = text;
    ctx.font = 'bold 14px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('A', ax - radius * 0.75, cy - radius - 6);
    ctx.fillText('B', bx + radius * 0.75, cy - radius - 6);
    ctx.fillText('U', box.x + 12, box.y + 18);

    const anchors: Record<Region, { x: number; y: number }> = {
      onlyA: { x: ax - radius * 0.6, y: cy },
      both: { x: width / 2, y: cy },
      onlyB: { x: bx + radius * 0.6, y: cy },
      outside: { x: box.x + 30, y: box.y + 40 },
    };
    const counts: Record<Region, number> = { onlyA: 0, both: 0, onlyB: 0, outside: 0 };
    ctx.font = '15px system-ui, sans-serif';
    for (const x of UNIVERSE) {
      const region = state.get(x) ?? 'outside';
      const index = counts[region]++;
      const anchor = anchors[region];
      const column = region === 'outside' ? index % 6 : index % 2;
      const row = region === 'outside' ? Math.floor(index / 6) : Math.floor(index / 2);
      const px = region === 'outside' ? anchor.x + column * 26 : anchor.x + (column - 0.5) * 22;
      const py = region === 'outside' ? anchor.y + row * 22 : anchor.y + (row - 1) * 22;
      ctx.fillText(String(x), px, py);
    }

    const result = apply(op, sets.a, sets.b, UNIVERSE);
    results.innerHTML = [
      `<p>A = <strong>${listing([...sets.a].sort((p, q) => p - q))}</strong></p>`,
      `<p>B = <strong>${listing([...sets.b].sort((p, q) => p - q))}</strong></p>`,
      `<p>${info.formula} = <strong>${listing(result)}</strong> (${result.length} Elemente)</p>`,
      `<p>|A ∪ B| = |A| + |B| − |A ∩ B|: ${apply('union', sets.a, sets.b, UNIVERSE).length} = ${sets.a.size} + ${sets.b.size} − ${apply('intersection', sets.a, sets.b, UNIVERSE).length}</p>`,
    ].join('');
  }

  operation.select.addEventListener('input', draw);
  window.addEventListener('resize', draw);
  draw();
}
