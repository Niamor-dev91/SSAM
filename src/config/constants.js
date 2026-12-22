// Global simulation constants.
// Real scale: sizes and distances share one conversion from km/AU to scene units.
// 1 scene unit = AU_KM / UNITS_PER_AU = 249329.78 km.

export const AU_KM = 149597870.7;

/** Scene units per astronomical unit (AU). 1 AU = 600 units. */
export const UNITS_PER_AU = 600;

/**
 * Real-time base: 1 real second = 1 real second = 1/86400 of a day.
 * The UI speed multiplier is applied on top of this.
 */
export const REAL_TIME_DAYS_PER_SECOND = 1 / 86400;

/** Speed multipliers offered in the UI (relative to real time). */
export const SPEED_MULTIPLIERS = [1, 10, 100, 1000, 10000, 100000];

/** Default speed multiplier on load. */
export const DEFAULT_SPEED_MULTIPLIER = 1000;

/** Camera defaults. */
export const CAMERA_FOV = 55;
export const CAMERA_NEAR = 0.001;
export const CAMERA_FAR = 100000;
export const CAMERA_START_POSITION = [0, 1000, 2000];

/** OrbitControls tuning: wide zoom range + fast movement. */
export const CONTROLS_MIN_DISTANCE = 0.05;
export const CONTROLS_MAX_DISTANCE = 40000;
export const CONTROLS_ZOOM_SPEED = 1.4;
export const CONTROLS_ROTATE_SPEED = 1.0;
export const CONTROLS_PAN_SPEED = 2.0;
export const CONTROLS_KEY_PAN_SPEED = 30;

/** Renderer clear color (deep space). */
export const CLEAR_COLOR = 0x050510;
