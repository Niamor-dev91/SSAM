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
 * Can follow a focus object (planet): the camera tracks it and keeps the
 * sun in the background on focus.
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

    this.focusObject = null;
    this.lastFocusPos = null;
  }

  /**
   * Focus on an object: place the camera on the side opposite the sun
   * (sun at origin) so the sun appears behind the object, then track it.
   */
  focusOn(object) {
    this.focusObject = object;
    this.lastFocusPos = null;

    const objPos = object.position;
    const dist = this.focusDistance(object);
    if (objPos.lengthSq() > 1e-6) {
      const awayFromSun = objPos.clone().normalize(); // object -> away from sun
      this.camera.position.copy(objPos).addScaledVector(awayFromSun, dist);
    } else {
      this.camera.position.copy(this.initialPosition);
    }
    this.controls.target.copy(objPos);
    this.controls.update();
  }

  focusDistance(object) {
    const radius = object.userData?.body?.radius ?? 10;
    return Math.max(radius * 12, 30);
  }

  clearFocus() {
    this.focusObject = null;
    this.lastFocusPos = null;
  }

  setAspect(width, height) {
    this.camera.aspect = width / height;
    this.camera.updateProjectionMatrix();
  }

  update() {
    if (this.focusObject) {
      const objPos = this.focusObject.position;
      if (this.lastFocusPos) {
        // Follow the object's translation, keeping the user's viewing offset.
        const delta = objPos.clone().sub(this.lastFocusPos);
        this.camera.position.add(delta);
      }
      this.lastFocusPos = objPos.clone();
      this.controls.target.copy(objPos);
    }
    this.controls.update();
  }

  reset() {
    this.clearFocus();
    this.camera.position.copy(this.initialPosition);
    this.controls.target.copy(this.initialTarget);
    this.controls.update();
  }

  dispose() {
    this.controls.dispose();
  }
}
