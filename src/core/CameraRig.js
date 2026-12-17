import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import {
  CAMERA_FOV,
  CAMERA_NEAR,
  CAMERA_FAR,
  CAMERA_START_POSITION,
  CONTROLS_MIN_DISTANCE,
  CONTROLS_MAX_DISTANCE,
  CONTROLS_ZOOM_SPEED,
  CONTROLS_ROTATE_SPEED,
  CONTROLS_PAN_SPEED,
  CONTROLS_KEY_PAN_SPEED,
} from '../config/constants.js';

/**
 * Perspective camera + orbit controls.
 * Wide zoom range, fast rotate/zoom/pan, arrow keys to pan.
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
    this.controls.minDistance = CONTROLS_MIN_DISTANCE;
    this.controls.maxDistance = CONTROLS_MAX_DISTANCE;
    this.controls.zoomSpeed = CONTROLS_ZOOM_SPEED;
    this.controls.rotateSpeed = CONTROLS_ROTATE_SPEED;
    this.controls.panSpeed = CONTROLS_PAN_SPEED;
    this.controls.screenSpacePanning = false;

    // Arrow keys pan the camera quickly.
    this.controls.listenToKeyEvents(window);
    this.controls.keyPanSpeed = CONTROLS_KEY_PAN_SPEED;

    this.initialPosition = this.camera.position.clone();
    this.initialTarget = new THREE.Vector3(0, 0, 0);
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

  dispose() {
    this.controls.dispose();
  }
}
