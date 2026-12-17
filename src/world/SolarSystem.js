import * as THREE from 'three';
import { SUN, PLANETS, MOON } from '../config/planets.data.js';
import { SUN_RADIUS_UNITS } from '../config/constants.js';
import { CelestialBody } from './CelestialBody.js';
import { OrbitLine } from './OrbitLine.js';
import { orbitPosition, rotationAngle, orbitalAngle, sunRelativeDistance } from './units.js';

/** Real Earth-Moon distance converted with the sun-relative scale. */
const MOON_ORBIT_RADIUS = sunRelativeDistance(MOON.distanceKm);

/**
 * Builds and animates the whole solar system.
 * Owns the sun, the planets, orbit lines and the moon.
 */
export class SolarSystem {
  constructor() {
    this.group = new THREE.Group();
    this.group.name = 'solar-system';
    this.planets = []; // { body, data, moon? }

    this.sun = new CelestialBody(SUN, { emissive: true, radiusOverride: SUN_RADIUS_UNITS });
    this.group.add(this.sun.mesh);
    this.addLights();

    for (const planetData of PLANETS) {
      this.addPlanet(planetData);
    }
  }

  addLights() {
    const pointLight = new THREE.PointLight(0xfff2cc, 2.5, 0, 0);
    this.group.add(pointLight);
    const ambient = new THREE.AmbientLight(0x334466, 0.6);
    this.group.add(ambient);
  }

  addPlanet(data) {
    const body = new CelestialBody(data, { ring: data.hasRings });
    const orbit = new OrbitLine(data.distanceAU);
    this.group.add(orbit.line);
    this.group.add(body.mesh);

    const entry = { body, data, moon: null };
    if (data.hasMoon) {
      entry.moon = this.createMoon(body);
    }
    this.planets.push(entry);
  }

  createMoon(planetBody) {
    const moon = new CelestialBody(MOON);
    const pivot = new THREE.Group();
    pivot.add(moon.mesh);
    moon.mesh.position.set(MOON_ORBIT_RADIUS, 0, 0);
    planetBody.mesh.add(pivot);
    return { body: moon, pivot };
  }

  /** Advance every body by the simulated elapsed time. */
  update(_deltaDays, elapsedDays) {
    this.sun.spin(rotationAngle(elapsedDays, SUN.rotationPeriodDays));

    for (const entry of this.planets) {
      const pos = orbitPosition(entry.data.distanceAU, elapsedDays, entry.data.orbitalPeriodDays);
      entry.body.mesh.position.set(pos.x, 0, pos.z);
      entry.body.spin(rotationAngle(elapsedDays, entry.data.rotationPeriodDays));

      if (entry.moon) {
        const angle = orbitalAngle(elapsedDays, MOON.orbitalPeriodDays);
        entry.moon.pivot.rotation.y = angle;
      }
    }
  }

  /** All pickable meshes (sun + planets). */
  getPickables() {
    return [this.sun.mesh, ...this.planets.map((p) => p.body.mesh)];
  }

  /**
   * Focus targets in cycling order: sun first (overview), then planets from
   * closest to farthest, each followed by its moon if any. `anchor` is the
   * body the camera looks past (sun for planets, parent planet for moons).
   */
  getFocusTargets() {
    const targets = [{ mesh: this.sun.mesh, anchor: null, label: 'Sun' }];
    for (const entry of this.planets) {
      targets.push({ mesh: entry.body.mesh, anchor: this.sun.mesh, label: entry.data.name });
      if (entry.moon) {
        targets.push({
          mesh: entry.moon.body.mesh,
          anchor: entry.body.mesh,
          label: `${entry.data.name} — Moon`,
        });
      }
    }
    return targets;
  }
}
