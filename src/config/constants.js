// Global simulation constants.
// Real astronomical scales are unusable on screen, so distances and sizes
// are compressed. The scale factors are documented here on purpose.

/** Scene units per astronomical unit (AU). 1 AU = 6 scene units. */
export const UNITS_PER_AU = 6;

/** Size compression factor applied to planet radii (km -> scene units). */
export const RADIUS_SCALE = 1 / 12000;

/** Minimum visible radius so tiny planets stay clickable. */
export const MIN_VISIBLE_RADIUS = 0.45;

/** The sun is rendered at a fixed radius (real one would swallow everything). */
export const SUN_RADIUS_UNITS = 2;

/** Base time speed: 1 real second = TIME_SCALE simulation days. */
export const TIME_SCALE = 2;

/** Star field density. */
export const STAR_COUNT = 4000;

/** Camera defaults. */
export const CAMERA_FOV = 55;
export const CAMERA_NEAR = 0.1;
export const CAMERA_FAR = 4000;
export const CAMERA_START_POSITION = [0, 80, 160];

/** OrbitControls tuning: wide zoom range + fast movement. */
export const CONTROLS_MIN_DISTANCE = 1;
export const CONTROLS_MAX_DISTANCE = 600;
export const CONTROLS_ZOOM_SPEED = 1.4;
export const CONTROLS_ROTATE_SPEED = 1.0;
export const CONTROLS_PAN_SPEED = 2.0;
export const CONTROLS_KEY_PAN_SPEED = 30;

/** Renderer clear color (deep space). */
export const CLEAR_COLOR = 0x050510;
