import { REAL_TIME_DAYS_PER_SECOND } from '../config/constants.js';

/**
 * Simulated days elapsed for a real elapsed time and a speed multiplier.
 * multiplier = 1 means real time (1 real second = 1 simulated second).
 */
export function daysElapsed(deltaMs, multiplier) {
  return (deltaMs / 1000) * REAL_TIME_DAYS_PER_SECOND * multiplier;
}
