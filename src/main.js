import './styles/main.css';
import { App } from './core/App.js';
import { SolarSystem } from './world/SolarSystem.js';
import { FocusCycler } from './core/FocusCycler.js';
import { Hud } from './ui/Hud.js';
import { Controls } from './ui/Controls.js';
import { Picker } from './ui/Picker.js';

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

  new Controls(controlsElement, {
    onTogglePause: () => app.loop.togglePause(),
    onSpeedChange: (speed) => app.loop.setSpeed(speed),
    onResetCamera: () => {
      app.cameraRig.reset();
      cycler.reset();
      hud.setFocus('Sun (overview) — press Space to focus a planet');
    },
  });

  // Space cycles the camera focus: Sun -> Mercury -> ... -> Neptune -> Sun.
  const cycler = new FocusCycler(solarSystem.getFocusables());
  window.addEventListener('keydown', (event) => {
    if (event.code !== 'Space') {
      return;
    }
    const tag = event.target?.tagName;
    if (tag === 'SELECT' || tag === 'BUTTON' || tag === 'INPUT') {
      return;
    }
    event.preventDefault();
    const target = cycler.next();
    if (target === solarSystem.sun.mesh) {
      app.cameraRig.reset();
      hud.setFocus('Sun (overview) — press Space to focus a planet');
    } else {
      app.cameraRig.focusOn(target);
      hud.setFocus(`${target.name} — Space for next`);
    }
  });

  app.start();

  // Exposed for debugging in devtools; not used by the app itself.
  window.__ssam = { app, solarSystem, picker, cycler };
}

bootstrap();
