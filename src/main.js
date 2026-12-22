import './styles/main.css';
import { App } from './core/App.js';
import { SolarSystem } from './world/SolarSystem.js';
import { FocusCycler } from './core/FocusCycler.js';
import { Hud } from './ui/Hud.js';
import { Controls } from './ui/Controls.js';
import { Picker } from './ui/Picker.js';

const DEFAULT_FOCUS_LABEL = 'Sun (overview) — tap Focus next or press Space';

function bootstrap() {
  const container = document.getElementById('scene-container');
  const hudElement = document.getElementById('hud');
  const focusElement = document.getElementById('focus-indicator');
  const controlsElement = document.getElementById('controls');

  const app = new App(container);
  const solarSystem = new SolarSystem();
  app.sceneManager.add(solarSystem.group);
  app.setWorld(solarSystem);

  const hud = new Hud(hudElement, focusElement);
  const picker = new Picker(
    app.cameraRig.camera,
    app.renderer.renderer.domElement,
    solarSystem.getPickables(),
    (mesh) => {
      if (mesh) {
        hud.showBody(mesh);
      } else {
        hud.clear();
      }
    }
  );

  // Space cycles the camera focus: Sun -> Mercury -> ... -> Earth -> Moon ->
  // Mars -> ... -> Neptune -> Sun.
  const cycler = new FocusCycler(solarSystem.getFocusTargets());
  const focusNext = () => {
    const target = cycler.next();
    if (target.anchor === null) {
      app.cameraRig.reset();
      hud.setFocus(DEFAULT_FOCUS_LABEL);
    } else {
      app.cameraRig.focusOn(target);
      hud.setFocus(`${target.label} — tap Focus next or press Space`);
    }
  };

  new Controls(controlsElement, {
    onTogglePause: () => app.loop.togglePause(),
    onSpeedChange: (speed) => app.loop.setSpeed(speed),
    onFocusNext: focusNext,
    onResetCamera: () => {
      app.cameraRig.reset();
      cycler.reset();
      hud.setFocus(DEFAULT_FOCUS_LABEL);
    },
  });

  window.addEventListener('keydown', (event) => {
    if (event.code !== 'Space') {
      return;
    }
    const tag = event.target?.tagName;
    if (tag === 'SELECT' || tag === 'BUTTON' || tag === 'INPUT') {
      return;
    }
    event.preventDefault();
    focusNext();
  });

  app.start();

  // Exposed for debugging in devtools; not used by the app itself.
  window.__ssam = { app, solarSystem, picker, cycler };
}

bootstrap();
