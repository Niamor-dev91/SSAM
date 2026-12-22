import { describe, it, expect } from 'vitest';
import {
  auToUnits,
  sunRelativeRadius,
  sunRelativeDistance,
  orbitalAngle,
  ellipsePoint,
  solveKeplerEquation,
  orbitPosition,
  rotationAngle,
} from './units.js';
import { UNITS_PER_AU, SUN_RADIUS_UNITS, MIN_VISIBLE_RADIUS } from '../config/constants.js';
import { SUN, PLANETS, MOON } from '../config/planets.data.js';

describe('auToUnits', () => {
  it('converts 1 AU using the scale factor', () => {
    expect(auToUnits(1)).toBeCloseTo(UNITS_PER_AU);
  });

  it('converts 0 AU to 0', () => {
    expect(auToUnits(0)).toBe(0);
  });
});

describe('sunRelativeRadius', () => {
  it('keeps the real ratio against the sun', () => {
    // Jupiter's real radius is ~10% of the sun's.
    const jupiter = PLANETS.find((p) => p.name === 'Jupiter');
    const ratio = jupiter.radiusKm / SUN.radiusKm;
    expect(sunRelativeRadius(jupiter.radiusKm)).toBeCloseTo(SUN_RADIUS_UNITS * ratio);
  });

  it('gives the sun itself SUN_RADIUS_UNITS', () => {
    expect(sunRelativeRadius(SUN.radiusKm)).toBeCloseTo(SUN_RADIUS_UNITS);
  });

  it('never goes below the picking floor', () => {
    expect(sunRelativeRadius(1)).toBe(MIN_VISIBLE_RADIUS);
  });

  it('orders planets by real size (Jupiter > Earth > Mercury)', () => {
    const byName = Object.fromEntries(PLANETS.map((p) => [p.name, p.radiusKm]));
    expect(sunRelativeRadius(byName.Jupiter)).toBeGreaterThan(sunRelativeRadius(byName.Earth));
    expect(sunRelativeRadius(byName.Earth)).toBeGreaterThanOrEqual(sunRelativeRadius(byName.Mercury));
  });
});

describe('sunRelativeDistance', () => {
  it('converts the Earth-Moon distance with the sun scale', () => {
    const expected = (SUN_RADIUS_UNITS * MOON.distanceKm) / SUN.radiusKm;
    expect(sunRelativeDistance(MOON.distanceKm)).toBeCloseTo(expected);
  });

  it('puts the moon at the real Earth-Moon distance ratio (~60 Earth radii)', () => {
    const moonDist = sunRelativeDistance(MOON.distanceKm);
    const earthRadius = sunRelativeRadius(6371);
    expect(moonDist / earthRadius).toBeCloseTo(MOON.distanceKm / 6371, 1);
    expect(moonDist / earthRadius).toBeCloseTo(60.3, 0);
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

describe('solveKeplerEquation', () => {
  it('returns the mean anomaly for a circular orbit', () => {
    expect(solveKeplerEquation(1.2, 0)).toBeCloseTo(1.2);
  });

  it('solves Kepler equation for an elliptical orbit', () => {
    const meanAnomaly = 1.2;
    const eccentricity = 0.2;
    const anomaly = solveKeplerEquation(meanAnomaly, eccentricity);
    expect(anomaly - eccentricity * Math.sin(anomaly)).toBeCloseTo(meanAnomaly);
  });
});

describe('ellipsePoint', () => {
  it('places the Sun at a focus of the ellipse', () => {
    const pos = ellipsePoint(1, 0.5, 0);
    expect(pos.x).toBeCloseTo(auToUnits(0.5));
    expect(pos.z).toBeCloseTo(0);
  });

  it('uses the semi-minor axis on the Z axis', () => {
    const pos = ellipsePoint(1, 0.5, Math.PI / 2);
    expect(pos.x).toBeCloseTo(-auToUnits(0.5));
    expect(pos.z).toBeCloseTo(auToUnits(Math.sqrt(1 - 0.5 ** 2)));
  });
});

describe('orbitPosition', () => {
  it('starts on the +X axis at t=0 for a circular orbit', () => {
    const pos = orbitPosition({ distanceAU: 1, eccentricity: 0, orbitalPeriodDays: 365 }, 0);
    expect(pos.x).toBeCloseTo(auToUnits(1));
    expect(pos.z).toBeCloseTo(0);
  });

  it('is on the -X axis after half a period for a circular orbit', () => {
    const pos = orbitPosition({ distanceAU: 1, eccentricity: 0, orbitalPeriodDays: 365 }, 182.5);
    expect(pos.x).toBeCloseTo(-auToUnits(1));
    expect(pos.z).toBeCloseTo(0, 5);
  });

  it('reaches perihelion and aphelion at half-period intervals', () => {
    const data = { distanceAU: 1, eccentricity: 0.5, orbitalPeriodDays: 365 };
    const perihelion = orbitPosition(data, 0);
    const aphelion = orbitPosition(data, 182.5);
    expect(perihelion.x).toBeCloseTo(auToUnits(0.5));
    expect(aphelion.x).toBeCloseTo(-auToUnits(1.5));
  });

  it('returns to the same position after one period', () => {
    const data = { distanceAU: 1, eccentricity: 0.2, orbitalPeriodDays: 365 };
    const start = orbitPosition(data, 0);
    const end = orbitPosition(data, 365);
    expect(end.x).toBeCloseTo(start.x);
    expect(end.z).toBeCloseTo(start.z);
  });
});

describe('planet orbital data', () => {
  it('defines a valid eccentricity for every planet', () => {
    for (const planet of PLANETS) {
      expect(planet.eccentricity).toBeGreaterThanOrEqual(0);
      expect(planet.eccentricity).toBeLessThan(1);
    }
  });

  it('keeps every planet outside the sun at perihelion', () => {
    for (const planet of PLANETS) {
      const perihelionUnits = planet.distanceAU * (1 - planet.eccentricity) * UNITS_PER_AU;
      expect(perihelionUnits).toBeGreaterThan(SUN_RADIUS_UNITS);
    }
  });
});

describe('rotationAngle', () => {
  it('is 2π after one rotation period', () => {
    expect(rotationAngle(1, 1)).toBeCloseTo(2 * Math.PI);
  });
});
