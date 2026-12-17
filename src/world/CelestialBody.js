import * as THREE from 'three';
import { sunRelativeRadius } from './units.js';

/**
 * A 3D celestial body: sphere mesh with optional texture, emissive material
 * and rings. Sizes use the real ratio against the sun.
 * Motion is applied by SolarSystem.
 */
export class CelestialBody {
  constructor(data, { emissive = false, ring = false, radiusOverride = null } = {}) {
    this.data = data;
    this.radius = radiusOverride ?? sunRelativeRadius(data.radiusKm);

    const material = emissive
      ? new THREE.MeshBasicMaterial({ color: data.color })
      : new THREE.MeshStandardMaterial({
          color: data.color,
          roughness: 0.75,
          metalness: 0.05,
        });

    if (data.texture) {
      const texture = new THREE.TextureLoader().load(data.texture);
      texture.colorSpace = THREE.SRGBColorSpace;
      material.map = texture;
      material.color = new THREE.Color(0xffffff); // texture carries the colors
      material.needsUpdate = true;
    }

    this.mesh = new THREE.Mesh(new THREE.SphereGeometry(this.radius, 64, 48), material);
    this.mesh.name = data.name;
    this.mesh.userData.body = this;

    if (data.axialTiltDeg) {
      this.mesh.rotation.z = THREE.MathUtils.degToRad(data.axialTiltDeg);
    }

    if (ring) {
      this.addRings();
    }
  }

  addRings() {
    const inner = this.radius * 1.4;
    const outer = this.radius * 2.2;
    const geometry = new THREE.RingGeometry(inner, outer, 64);
    const material = new THREE.MeshBasicMaterial({
      color: 0xcccccc,
      side: THREE.DoubleSide,
      transparent: true,
      opacity: 0.6,
    });
    const ringMesh = new THREE.Mesh(geometry, material);
    ringMesh.rotation.x = Math.PI / 2 - 0.4;
    this.mesh.add(ringMesh);
  }

  /** Rotate the body on its Y axis according to its rotation period. */
  spin(rotationRadians) {
    this.mesh.rotation.y = rotationRadians;
  }
}
