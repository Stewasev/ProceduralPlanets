import { AU, position, translate } from './world.js';
import { SIM_KM_RANGE, SIM_SEA_LEVEL } from '../engine/sim/simBake.js';
import site from './worlds/meridian-site.js';

// Meridian is the charted first world: one shipped tectonic bake, not a
// per-visit simulation. Sector 1/0/0 keeps it a neighbour of the Solar System
// without replacing that catalogue.
export const HOME_SECTOR = Object.freeze({ x: 1, y: 0, z: 0 });
export const HOME_RADIUS = 6371;
export const HOME_ORBIT_ALTITUDE = 11000;
export const HOME_NAME = 'Meridian';
export const BEACON_NAME = site.name;
export const BEACON_LAT = site.lat;
export const BEACON_LON = site.lon;
export const SIM_SEA = SIM_SEA_LEVEL;

// Map height 0..1 spans SIM_KM_RANGE kilometres. Exploration's local radius
// is 2000, so this heightScale makes valleys and peaks the bake's real km.
export const HOME_HEIGHT_SCALE = SIM_KM_RANGE * 2000 / HOME_RADIUS;

export const HOME_SIM = Object.freeze({
  seed: 2048,
  plates: 14,
  duration: 420,
  land: 0.36,
  plateSpeed: 1,
  erosion: 1.15,
  temperature: 1,
  rainfall: 1.1,
  quality: 'standard',
});

export const homeSectorKey = () => `${HOME_SECTOR.x}:${HOME_SECTOR.y}:${HOME_SECTOR.z}`;

export function directionFromLatLon(lat, lon) {
  const cl = Math.cos(lat);
  return { x: cl * Math.cos(lon), y: Math.sin(lat), z: cl * Math.sin(lon) };
}

export function homeSystem() {
  const starPos = position(HOME_SECTOR);
  const orbit = 0.72 * AU;
  const star = {
    id: 'meridian/star', name: 'Aurel', type: 'star', preset: 'sun',
    radius: 696_340, position: starPos, seed: 2048,
    params: { starTemperature: 5600, starBloom: 0.25 },
  };
  const planet = {
    id: 'meridian/planet', name: HOME_NAME, type: 'terrestrial', preset: 'terran',
    radius: HOME_RADIUS, orbit, home: true,
    beacon: { name: BEACON_NAME, lat: BEACON_LAT, lon: BEACON_LON },
    simulation: HOME_SIM,
    position: translate(starPos, { x: orbit, y: 0, z: 0 }),
    seed: 2048,
    params: {
      heightScale: HOME_HEIGHT_SCALE,
      seaLevel: SIM_SEA_LEVEL,
      waterClarity: 0.02,
      biomeNatural: 1,
      riverWidth: 1,
      treesEnabled: true,
      treeDensity: 0.9,
      // The shell cannot be thinner than 0.0005 of the radius (~3 km here).
      // A low base and a broken deck, so 5 km up is above the clouds and the
      // coast shows through.
      cloudCoverage: 0.22,
      cloudAltitude: 0.5 / HOME_RADIUS,
      cloudThickness: 0.0005,
      // Finer mesh than the exploration default: at eye height the default
      // depth leaves hundred-metre facets, and the walk stands on the real
      // surface, so the camera ends up inside them.
      maxDepth: 13,
      chunkRes: 64,
      // Trees start drawing, and baking, well above the deck.
      treeDistance: 9000,
      ambient: 0.09,
      tempBias: 0,
    },
  };
  return { id: 'meridian', key: homeSectorKey(), sector: { ...HOME_SECTOR }, star, bodies: [star, planet] };
}
