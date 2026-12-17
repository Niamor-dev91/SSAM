import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CAMERA_FOV, CAMERA_NEAR, CAMERA_FAR, CAMERA_START_POSITION } from '../config/constants.js';

/**
 * Perspective camera + orbit controls.
 * Exposes reset() to go back to the initial viewpoint.
 */
export class CameraRig {
  constructor(container) {
    this.camera = new THREE.PerspectiveCamera(
      CAMERA_FOV,
      container.clientWidth / container.clientHeight,
      CAMERA_NEAR,
      CAMERA_FAR
    );
    this.camera.position.set(...CAMERA_START_POSITION);

    this.controls = new OrbitControls(this.camera, container);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.minDistance = 5;
    this.controls.maxDistance = 400;

    this.initialPosition = this.camera.position.clone();
    this.initialTarget = new THREE.Vector3(0, 0, 0);

    this.handleResize = this.handleResize.bind(this);
    window.addEventListener('resize', this.handleResize);
  }

  handleResize() {
    // aspect is updated by App via setAspect on resize
  }

  setAspect(width, height) {
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  update() {
    this.controls.update();
  }

  reset() {
    this.camera.position.copy(this.initialPosition);
    this.controls.target.copy(this.initialTarget);
    this.controls.update();
  }
}
