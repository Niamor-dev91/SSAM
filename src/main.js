import './styles/main.css';
import { App } from './core/App.js';
import { SolarSystem } from './world/SolarSystem.js';
import { Hud } from './ui/Hud.js';
import { Controls } from './ui/Controls.js';
import { Picker } from './ui/Picker.js';

function bootstrap() {
  const container = document.getElementById('scene-container');
  const hudElement = document.getElementById('hud');
  const controlsElement = document.getElementById('controls');

  const app = new App(container);
  const solarSystem = new SolarSystem();
  app.sceneManager.add(solarSystem.group);
  app.setWorld(solarSystem);

  const hud = new Hud(hudElement);
  const picker = new Picker(app.cameraRig.camera, app.renderer.renderer.domElement, solarSystem.getPickables(), (mesh) => {
    if (mesh) {
      hud.showBody(mesh);
    } else {
      hud.clear();
    }
  });

  new Controls(controlsElement, {
    onTogglePause: () => app.loop.togglePause(),
    onSpeedChange: (speed) => app.loop.setSpeed(speed),
    onResetCamera: () => app.cameraRig.reset(),
  });

  app.start();

  // Exposed for debugging in devtools; not used by the app itself.
  window.__ssam = { app, solarSystem, picker };
}

bootstrap();
