import { describe, it, expect } from 'vitest';
import { AU_KM, CAMERA_START_POSITION, UNITS_PER_AU } from './constants.js';
import { SUN } from './planets.data.js';

describe('camera defaults', () => {
  it('keeps the Sun visible in the initial view', () => {
    const [x, y, z] = CAMERA_START_POSITION;
    const distance = Math.sqrt(x ** 2 + y ** 2 + z ** 2);
    const sunRadius = (SUN.radiusKm / AU_KM) * UNITS_PER_AU;
    const angularDiameter = 2 * Math.atan(sunRadius / distance);
    expect(angularDiameter).toBeGreaterThan(0.005);
  });
});
