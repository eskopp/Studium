/** Kräfte in der Ebene als Vektoren. Winkel in Grad, gegen die x-Achse im mathematisch positiven Sinn. */
export interface Force {
  x: number;
  y: number;
}

export function fromMagnitudeAndAngle(magnitude: number, degrees: number): Force {
  const angle = (degrees * Math.PI) / 180;
  return { x: magnitude * Math.cos(angle), y: magnitude * Math.sin(angle) };
}

/** Superpositionsprinzip: Die resultierende Kraft ist die Vektorsumme, komponentenweise gerechnet. */
export function resultant(forces: readonly Force[]): Force {
  return forces.reduce((sum, force) => ({ x: sum.x + force.x, y: sum.y + force.y }), { x: 0, y: 0 });
}

export const magnitude = (force: Force): number => Math.hypot(force.x, force.y);

/** Winkel in Grad aus [0, 360). Für die Nullkraft nicht definiert, hier 0. */
export function angleDegrees(force: Force): number {
  if (force.x === 0 && force.y === 0) return 0;
  const degrees = (Math.atan2(force.y, force.x) * 180) / Math.PI;
  return degrees < 0 ? degrees + 360 : degrees;
}

/** Die Kraft, die zusammen mit den gegebenen Kräften das Gleichgewicht herstellt. */
export const balancing = (forces: readonly Force[]): Force => {
  const sum = resultant(forces);
  return { x: -sum.x, y: -sum.y };
};
