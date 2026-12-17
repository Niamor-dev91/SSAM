import { describe, it, expect } from 'vitest';
import { daysElapsed } from './timeScale.js';
import { REAL_TIME_DAYS_PER_SECOND } from '../config/constants.js';

describe('daysElapsed', () => {
  it('at multiplier 1, 1 real second = 1 real second (1/86400 day)', () => {
    expect(daysElapsed(1000, 1)).toBeCloseTo(REAL_TIME_DAYS_PER_SECOND);
  });

  it('at multiplier 1000, 1 real second = 1000 simulated seconds', () => {
    expect(daysElapsed(1000, 1000)).toBeCloseTo((1000 / 86400));
  });

  it('scales linearly with deltaMs', () => {
    expect(daysElapsed(2000, 1)).toBeCloseTo(2 * daysElapsed(1000, 1));
  });

  it('is 0 for 0 ms', () => {
    expect(daysElapsed(0, 1000)).toBe(0);
  });
});
