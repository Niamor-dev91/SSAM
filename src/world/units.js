import { UNITS_PER_AU, RADIUS_SCALE, MIN_VISIBLE_RADIUS } from '../config/constants.js';

/** Convert a distance in AU to scene units. */
export function auToUnits(distanceAU) {
  return distanceAU * UNITS_PER_AU;
}

/** Convert a radius in km to scene units, with a visibility floor. */
export function kmToRadius(radiusKm) {
  return Math.max(radiusKm * RADIUS_SCALE, MIN_VISIBLE_RADIUS);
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
