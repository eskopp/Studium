import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { angleDegrees, balancing, fromMagnitudeAndAngle, magnitude, resultant } from './kraft-math.ts';

const near = (a: number, b: number, eps = 1e-9) => assert.ok(Math.abs(a - b) < eps, `${a} != ${b}`);

describe('Kräfte als Vektoren', () => {
  it('Beispiel des Artikels: 3 N nach rechts und 4 N nach oben ergeben 5 N', () => {
    const sum = resultant([fromMagnitudeAndAngle(3, 0), fromMagnitudeAndAngle(4, 90)]);
    near(magnitude(sum), 5);
    near(angleDegrees(sum), (Math.atan2(4, 3) * 180) / Math.PI);
  });

  it('gleich große entgegengesetzte Kräfte heben sich auf', () => {
    const sum = resultant([fromMagnitudeAndAngle(7, 30), fromMagnitudeAndAngle(7, 210)]);
    near(magnitude(sum), 0);
  });

  it('die Gleichgewichtskraft macht die Summe null', () => {
    const forces = [fromMagnitudeAndAngle(5, 20), fromMagnitudeAndAngle(8, 140)];
    const sum = resultant([...forces, balancing(forces)]);
    near(sum.x, 0);
    near(sum.y, 0);
  });

  it('die Reihenfolge der Kräfte ändert die Summe nicht', () => {
    const a = fromMagnitudeAndAngle(2, 10);
    const b = fromMagnitudeAndAngle(6, 250);
    const c = fromMagnitudeAndAngle(4, 100);
    near(resultant([a, b, c]).x, resultant([c, a, b]).x);
    near(resultant([a, b, c]).y, resultant([c, a, b]).y);
  });

  it('der Winkel liegt in [0°, 360°)', () => {
    near(angleDegrees({ x: 1, y: -1 }), 315);
    near(angleDegrees({ x: -1, y: 0 }), 180);
  });
});
