import { daysElapsed } from './timeScale.js';
import { DEFAULT_SPEED_MULTIPLIER } from '../config/constants.js';

/**
 * Animation loop with pause and adjustable time speed.
 * Calls tick(deltaDays, elapsedDays) every frame.
 * deltaDays = simulated days elapsed since previous frame.
 */
export class Loop {
  constructor(tick) {
    this.tick = tick;
    this.paused = false;
    this.speed = DEFAULT_SPEED_MULTIPLIER; // multiplier on top of real time
    this.elapsedDays = 0;
    this.lastTime = null;
    this.rafId = null;
    this.boundFrame = this.frame.bind(this);
  }

  start() {
    this.lastTime = performance.now();
    this.rafId = requestAnimationFrame(this.boundFrame);
  }

  stop() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  frame(now) {
    const deltaMs = now - this.lastTime;
    this.lastTime = now;

    let deltaDays = 0;
    if (!this.paused) {
      deltaDays = daysElapsed(deltaMs, this.speed);
      this.elapsedDays += deltaDays;
    }

    this.tick(deltaDays, this.elapsedDays);
    this.rafId = requestAnimationFrame(this.boundFrame);
  }

  togglePause() {
    this.paused = !this.paused;
    return this.paused;
  }

  setSpeed(multiplier) {
    this.speed = multiplier;
  }
}
