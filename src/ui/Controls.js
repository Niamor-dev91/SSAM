import { SPEED_MULTIPLIERS, DEFAULT_SPEED_MULTIPLIER } from '../config/constants.js';

/**
 * Bottom control bar: pause/play, time speed, camera focus and reset.
 */
export class Controls {
  constructor(container, { onTogglePause, onSpeedChange, onFocusNext, onResetCamera }) {
    this.onTogglePause = onTogglePause;
    this.onSpeedChange = onSpeedChange;
    this.onFocusNext = onFocusNext;
    this.onResetCamera = onResetCamera;

    container.appendChild(this.buildPauseButton());
    container.appendChild(this.buildSpeedSelect());
    container.appendChild(this.buildFocusButton());
    container.appendChild(this.buildResetButton());
  }

  buildPauseButton() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'controls__btn';
    btn.textContent = '⏸ Pause';
    btn.addEventListener('click', () => {
      const paused = this.onTogglePause();
      btn.textContent = paused ? '▶ Play' : '⏸ Pause';
    });
    return btn;
  }

  buildSpeedSelect() {
    const select = document.createElement('select');
    select.className = 'controls__select';
    select.setAttribute('aria-label', 'Time speed');
    const speeds = SPEED_MULTIPLIERS.map((m) => [
      m,
      m === 1 ? '1× (real time)' : `${m.toLocaleString('en-US')}×`,
    ]);
    for (const [value, label] of speeds) {
      const option = document.createElement('option');
      option.value = String(value);
      option.textContent = label;
      if (value === DEFAULT_SPEED_MULTIPLIER) {
        option.selected = true;
      }
      select.appendChild(option);
    }
    select.addEventListener('change', () => this.onSpeedChange(Number(select.value)));
    return select;
  }

  buildFocusButton() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'controls__btn';
    btn.textContent = '🎯 Focus next';
    btn.setAttribute('aria-label', 'Focus next celestial body');
    btn.addEventListener('click', () => this.onFocusNext());
    return btn;
  }

  buildResetButton() {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'controls__btn';
    btn.textContent = '🎥 Reset camera';
    btn.addEventListener('click', () => this.onResetCamera());
    return btn;
  }
}
