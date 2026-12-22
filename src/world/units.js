import { UNITS_PER_AU, SUN_RADIUS_UNITS, MIN_VISIBLE_RADIUS } from '../config/constants.js';
import { SUN } from '../config/planets.data.js';

/** Convert a distance in AU to scene units (compressed orbital scale). */
export function auToUnits(distanceAU) {
  return distanceAU * UNITS_PER_AU;
}

/**
 * Real size ratio against the sun, in scene units.
 * radiusUnits = SUN_RADIUS_UNITS * radiusKm / SUN.radiusKm
 * so the sun/planet size ratios are physically correct.
 */
export function sunRelativeRadius(radiusKm) {
  return Math.max((SUN_RADIUS_UNITS * radiusKm) / SUN.radiusKm, MIN_VISIBLE_RADIUS);
}

/** Convert a real distance in km to scene units using the sun-relative scale. */
export function sunRelativeDistance(distanceKm) {
  return (SUN_RADIUS_UNITS * distanceKm) / SUN.radiusKm;
}

/**
 * Orbital angle (radians) at a given elapsed time.
 * angle = 2π * elapsedDays / orbitalPeriodDays
 */
export function orbitalAngle(elapsedDays, orbitalPeriodDays) {
  return (2 * Math.PI * elapsedDays) / orbitalPeriodDays;
}

export function solveKeplerEquation(meanAnomaly, eccentricity) {
  const fullCircle = 2 * Math.PI;
  const normalizedMean = ((meanAnomaly % fullCircle) + fullCircle) % fullCircle;
  let anomaly = normalizedMean;

  for (let i = 0; i < 10; i++) {
    const delta =
      (anomaly - eccentricity * Math.sin(anomaly) - normalizedMean) /
      (1 - eccentricity * Math.cos(anomaly));
    anomaly -= delta;
    if (Math.abs(delta) < 1e-10) {
      break;
    }
  }

  return anomaly;
}

export function ellipsePoint(distanceAU, eccentricity, eccentricAnomaly) {
  const semiMajorAxis = auToUnits(distanceAU);
  return {
    x: semiMajorAxis * (Math.cos(eccentricAnomaly) - eccentricity),
    z:
      semiMajorAxis *
      Math.sqrt(1 - eccentricity ** 2) *
      Math.sin(eccentricAnomaly),
  };
}

/** Position on an elliptical orbit in the XZ plane, with the Sun at one focus. */
export function orbitPosition(data, elapsedDays) {
  const eccentricity = data.eccentricity ?? 0;
  const meanAnomaly = orbitalAngle(elapsedDays, data.orbitalPeriodDays);
  const eccentricAnomaly = solveKeplerEquation(meanAnomaly, eccentricity);
  return ellipsePoint(data.distanceAU, eccentricity, eccentricAnomaly);
}

/** Rotation angle (radians) of a body spinning on its axis. */
export function rotationAngle(elapsedDays, rotationPeriodDays) {
  return (2 * Math.PI * elapsedDays) / rotationPeriodDays;
}
