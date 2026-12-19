import './applet.css';
/** Number with the German decimal comma. */
export function fmt(value: number, digits: number): string {
  return value.toLocaleString('de-DE', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attributes: Record<string, string> = {},
  html = '',
): HTMLElementTagNameMap[K] {
  const element = document.createElement(tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, value);
  if (html) element.innerHTML = html;
  return element;
}

/** Sizes a canvas to its CSS width and the device pixel ratio and returns its context. */
export function fitCanvas(canvas: HTMLCanvasElement, height: number): CanvasRenderingContext2D {
  const ratio = window.devicePixelRatio || 1;
  const width = canvas.clientWidth || 320;
  canvas.width = Math.round(width * ratio);
  canvas.height = Math.round(height * ratio);
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Canvas is not available');
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  return ctx;
}

export const COLOR_POSITIVE = '#2563eb';
export const COLOR_NEGATIVE = '#dc2626';

export function slider(label: string, min: number, max: number, step: number, value: number) {
  const box = el('label');
  const out = el('output');
  const text = el('span', {}, `${label}: `);
  text.append(out);
  const input = el('input', { type: 'range', min: String(min), max: String(max), step: String(step), value: String(value) });
  box.append(text, input);
  return { box, input, out };
}

export function choice(label: string, options: readonly { value: string; label: string }[], value: string) {
  const box = el('label');
  box.append(el('span', {}, label));
  const select = el('select', { 'aria-label': label });
  for (const option of options) select.append(el('option', { value: option.value }, option.label));
  select.value = value;
  box.append(select);
  return { box, select };
}

/** Colour of the surrounding text, so that drawings follow the light and dark theme. */
export const textColor = (element: HTMLElement): string => getComputedStyle(element).color;

