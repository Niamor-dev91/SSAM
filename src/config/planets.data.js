// Pure data describing the solar system bodies.
// Semi-major axes in AU, eccentricities dimensionless, radii in km, periods in Earth days.
// Textures are real equirectangular 2048x1024 maps served from /public/textures
// (Solar System Scope, CC BY 4.0; Earth map from three.js examples, MIT).

export const SUN = {
  name: 'Sun',
  radiusKm: 696340,
  color: 0xffd54a,
  texture: 'textures/sun.jpg',
  emissive: 0xffaa00,
  rotationPeriodDays: 25.4,
};

export const PLANETS = [
  {
    name: 'Mercury',
    distanceAU: 0.39,
    eccentricity: 0.2056,
    radiusKm: 2439.7,
    color: 0xb0a79f,
    texture: 'textures/mercury.jpg',
    orbitalPeriodDays: 88,
    rotationPeriodDays: 58.6,
  },
  {
    name: 'Venus',
    distanceAU: 0.72,
    eccentricity: 0.0068,
    radiusKm: 6051.8,
    color: 0xe8c47c,
    texture: 'textures/venus.jpg',
    axialTiltDeg: 177.4, // retrograde rotation
    orbitalPeriodDays: 224.7,
    rotationPeriodDays: 243,
  },
  {
    name: 'Earth',
    distanceAU: 1.0,
    eccentricity: 0.0167,
    radiusKm: 6371,
    color: 0x4f8fdd,
    texture: 'textures/earth.jpg',
    axialTiltDeg: 23.4,
    orbitalPeriodDays: 365.25,
    rotationPeriodDays: 1,
    hasMoon: true,
  },
  {
    name: 'Mars',
    distanceAU: 1.52,
    eccentricity: 0.0934,
    radiusKm: 3389.5,
    color: 0xd1603d,
    texture: 'textures/mars.jpg',
    axialTiltDeg: 25.2,
    orbitalPeriodDays: 687,
    rotationPeriodDays: 1.03,
  },
  {
    name: 'Jupiter',
    distanceAU: 5.2,
    eccentricity: 0.0489,
    radiusKm: 69911,
    color: 0xd8b28c,
    texture: 'textures/jupiter.jpg',
    axialTiltDeg: 3.1,
    orbitalPeriodDays: 4332.6,
    rotationPeriodDays: 0.41,
  },
  {
    name: 'Saturn',
    distanceAU: 9.58,
    eccentricity: 0.0565,
    radiusKm: 58232,
    color: 0xe6d3a3,
    texture: 'textures/saturn.jpg',
    axialTiltDeg: 26.7,
    orbitalPeriodDays: 10759,
    rotationPeriodDays: 0.45,
    hasRings: true,
  },
  {
    name: 'Uranus',
    distanceAU: 19.2,
    eccentricity: 0.0463,
    radiusKm: 25362,
    color: 0x9fe3e8,
    texture: 'textures/uranus.jpg',
    axialTiltDeg: 97.8, // rolls on its side
    orbitalPeriodDays: 30688,
    rotationPeriodDays: 0.72,
  },
  {
    name: 'Neptune',
    distanceAU: 30.05,
    eccentricity: 0.0097,
    radiusKm: 24622,
    color: 0x5a7bd8,
    texture: 'textures/neptune.jpg',
    axialTiltDeg: 28.3,
    orbitalPeriodDays: 60182,
    rotationPeriodDays: 0.67,
  },
];

export const MOON = {
  name: 'Moon',
  radiusKm: 1737.4,
  color: 0xcfcfcf,
  texture: 'textures/moon.jpg',
  distanceKm: 384400, // real Earth-Moon distance, converted with the sun-relative scale
  orbitalPeriodDays: 27.3,
};
