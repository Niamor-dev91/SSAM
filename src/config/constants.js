// Global simulation constants.
// Real astronomical scales are unusable on screen, so distances and sizes
// are compressed. The scale factors are documented here on purpose.
//
// Sizes use the REAL ratio against the sun (see sunRelativeRadius), with the
// whole sun-relative scale boosted x20 so small bodies stay visible:
//   1 scene unit = SUN_RADIUS_KM / SUN_RADIUS_UNITS = 8704 km.

/** Scene units per astronomical unit (AU). Distances stay compressed. 1 AU = 240 units. */
export const UNITS_PER_AU = 240;

/**
 * The sun is rendered at this radius; every other body uses the REAL size
 * ratio against the sun (sunRelativeRadius), boosted by the same factor.
 */
export const SUN_RADIUS_UNITS = 80;

/** Picking floor: below this a body is a dot, but still hoverable. */
export const MIN_VISIBLE_RADIUS = 0.05;

/**
 * Real-time base: 1 real second = 1 real second = 1/86400 of a day.
 * The UI speed multiplier is applied on top of this.
 */
export const REAL_TIME_DAYS_PER_SECOND = 1 / 86400;

/** Speed multipliers offered in the UI (relative to real time). */
export const SPEED_MULTIPLIERS = [1, 10, 100, 1000, 10000, 100000];

/** Default speed multiplier on load. */
export const DEFAULT_SPEED_MULTIPLIER = 1000;

/** Star field density. */
export const STAR_COUNT = 4000;

/** Camera defaults. */
export const CAMERA_FOV = 55;
export const CAMERA_NEAR = 1;
export const CAMERA_FAR = 50000;
export const CAMERA_START_POSITION = [0, 5000, 10000];

/** OrbitControls tuning: wide zoom range + fast movement. */
export const CONTROLS_MIN_DISTANCE = 5;
export const CONTROLS_MAX_DISTANCE = 12000;
export const CONTROLS_ZOOM_SPEED = 1.4;
export const CONTROLS_ROTATE_SPEED = 1.0;
export const CONTROLS_PAN_SPEED = 2.0;
export const CONTROLS_KEY_PAN_SPEED = 30;

/** Renderer clear color (deep space). */
export const CLEAR_COLOR = 0x050510;
