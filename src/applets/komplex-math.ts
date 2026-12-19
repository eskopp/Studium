/** Komplexe Zahlen in der Gaußschen Ebene. Der Winkel ist der Hauptwert in (−180°, 180°]. */
export interface Complex {
  re: number;
  im: number;
}

export const modulus = (z: Complex): number => Math.hypot(z.re, z.im);

/** Hauptwert des Winkels in Grad aus (−180, 180]. Für z = 0 ist der Winkel nicht definiert, hier 0. */
export function argumentDegrees(z: Complex): number {
  if (z.re === 0 && z.im === 0) return 0;
  return (Math.atan2(z.im, z.re) * 180) / Math.PI;
}

export const multiply = (z: Complex, w: Complex): Complex => ({
  re: z.re * w.re - z.im * w.im,
  im: z.re * w.im + z.im * w.re,
});

/** Bringt einen Winkel in Grad in den Hauptwertbereich (−180, 180]. */
export function principalDegrees(angle: number): number {
  let value = ((((angle + 180) % 360) + 360) % 360) - 180;
  if (value === -180) value = 180;
  return value;
}

export const fromPolar = (r: number, degrees: number): Complex => ({
  re: r * Math.cos((degrees * Math.PI) / 180),
  im: r * Math.sin((degrees * Math.PI) / 180),
});
