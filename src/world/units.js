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

/** Position on a circular orbit in the XZ plane. */
export function orbitPosition(distanceAU, elapsedDays, orbitalPeriodDays) {
  const angle = orbitalAngle(elapsedDays, orbitalPeriodDays);
  const r = auToUnits(distanceAU);
  return { x: r * Math.cos(angle), z: r * Math.sin(angle) };
}

/** Rotation angle (radians) of a body spinning on its axis. */
export function rotationAngle(elapsedDays, rotationPeriodDays) {
  return (2 * Math.PI * elapsedDays) / rotationPeriodDays;
}
