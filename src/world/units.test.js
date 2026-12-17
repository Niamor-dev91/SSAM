import { describe, it, expect } from 'vitest';
import { auToUnits, kmToRadius, orbitalAngle, orbitPosition, rotationAngle } from './units.js';
import { UNITS_PER_AU, RADIUS_SCALE, MIN_VISIBLE_RADIUS } from '../config/constants.js';

describe('auToUnits', () => {
  it('converts 1 AU using the scale factor', () => {
    expect(auToUnits(1)).toBeCloseTo(UNITS_PER_AU);
  });

  it('converts 0 AU to 0', () => {
    expect(auToUnits(0)).toBe(0);
  });
});

describe('kmToRadius', () => {
  it('scales km by RADIUS_SCALE', () => {
    expect(kmToRadius(20000)).toBeCloseTo(20000 * RADIUS_SCALE);
  });

  it('never goes below the visibility floor', () => {
    expect(kmToRadius(1)).toBe(MIN_VISIBLE_RADIUS);
  });
});

describe('orbitalAngle', () => {
  it('is 0 at t=0', () => {
    expect(orbitalAngle(0, 365)).toBe(0);
  });

  it('is 2π after one full period', () => {
    expect(orbitalAngle(365, 365)).toBeCloseTo(2 * Math.PI);
  });

  it('is π after half a period', () => {
    expect(orbitalAngle(182.5, 365)).toBeCloseTo(Math.PI);
  });
});

describe('orbitPosition', () => {
  it('starts on the +X axis at t=0', () => {
    const pos = orbitPosition(1, 0, 365);
    expect(pos.x).toBeCloseTo(auToUnits(1));
    expect(pos.z).toBeCloseTo(0);
  });

  it('is on the -X axis after half a period', () => {
    const pos = orbitPosition(1, 182.5, 365);
    expect(pos.x).toBeCloseTo(-auToUnits(1));
    expect(pos.z).toBeCloseTo(0, 5);
  });
});

describe('rotationAngle', () => {
  it('is 2π after one rotation period', () => {
    expect(rotationAngle(1, 1)).toBeCloseTo(2 * Math.PI);
  });
});
