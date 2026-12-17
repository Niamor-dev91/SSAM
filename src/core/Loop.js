import { TIME_SCALE } from '../config/constants.js';

/**
 * Animation loop with pause and adjustable time speed.
 * Calls tick(deltaDays, elapsedDays) every frame.
 * deltaDays = simulated days elapsed since previous frame.
 */
export class Loop {
  constructor(tick) {
    this.tick = tick;
    this.paused = false;
    this.speed = 1; // user multiplier on top of TIME_SCALE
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
      deltaDays = (deltaMs / 1000) * TIME_SCALE * this.speed;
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
