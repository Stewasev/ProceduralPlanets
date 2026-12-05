import { Vector3, Euler, Quaternion } from 'three';
import { AXES, MIN_SPEED, SECTOR_SIZE, clearanceRadius, length, relative, translate } from './world.js';

// Metres, stored in the exploration kilometre frame.
export const HOVER_KM = 0.0004;
export const APPROACH_CLEARANCE_KM = 12;
const _q = new Quaternion();
const _forward = new Vector3();
const _right = new Vector3();
const _up = new Vector3();
const _worldUp = new Vector3(0, 1, 0);

// No travel-speed policy ceiling. Saturate only at IEEE-754 finite range;
// spatial steps have a separate safe-integer coordinate boundary below.
export const clampSpeed = speed => Number.isNaN(Number(speed)) ? MIN_SPEED : Math.min(Number.MAX_VALUE, Math.max(MIN_SPEED, Number(speed)));
export const wheelSpeed = (speed, delta) => clampSpeed(speed * Math.pow(2, -Math.max(-4, Math.min(4, delta / 120))));
export function coordinateTravelBudget(player, direction) {
  let budget = Infinity;
  // Keep neighbouring-sector discovery representable as well. The margin
  // also protects the normalisation arithmetic at the last integer cell.
  const limit = Number.MAX_SAFE_INTEGER - 16;
  for (const axis of AXES) {
    const d = direction[axis];
    if (!d) continue;
    const sectors = d > 0 ? limit - player.sector[axis] : limit + player.sector[axis];
    const available = Math.max(0, sectors * SECTOR_SIZE - Math.sign(d) * player.offset[axis]);
    budget = Math.min(budget, available / Math.abs(d));
  }
  return budget * (1 - Number.EPSILON * 8);
}
export function movement(keys, layout = 'wasd') {
  return new Vector3(
    Number(keys.has('KeyD')) - Number(keys.has(layout === 'azerty' ? 'KeyQ' : 'KeyA')),
    Number(keys.has('Space')) - Number(keys.has('ControlLeft') || keys.has('ControlRight')),
    Number(keys.has('KeyS')) - Number(keys.has(layout === 'azerty' ? 'KeyZ' : 'KeyW')),
  ).normalize();
}
// First positive entry into a sphere centred on the origin, along
// origin + direction * t. Null when the segment misses it. 0 when already inside.
export function sphereEnter(origin, direction, maxDist, radius) {
  const b = origin.x * direction.x + origin.y * direction.y + origin.z * direction.z;
  const c = origin.x * origin.x + origin.y * origin.y + origin.z * origin.z - radius * radius;
  if (c <= 0) return 0;
  const disc = b * b - c;
  if (disc < 0) return null;
  const enter = -b - Math.sqrt(disc);
  const exit = -b + Math.sqrt(disc);
  if (exit < 0 || enter > maxDist) return null;
  return Math.max(0, enter);
}

function sphereClip(centreFromPlayer, direction, travel, radius) {
  const d = centreFromPlayer.length();
  const projection = centreFromPlayer.dot(direction);
  if (d < radius && projection > 0) return 0;
  const perpendicular = centreFromPlayer.clone().addScaledVector(direction, -projection);
  const discriminant = radius * radius - perpendicular.lengthSq();
  if (discriminant < 0 || projection < 0) return travel;
  const hit = projection - Math.sqrt(discriminant);
  if (hit < 0) return travel;
  return Math.min(travel, Math.max(0, hit - 0.001));
}

// Shorten a step so it stays above a sampled radial surface. Long steps stop
// at the relief envelope (nothing is taller); the last kilometres are sampled
// so valleys stay open. `surface(x, y, z)` takes a unit direction from the
// body centre and returns a radius in kilometres.
export function terrainTravel(origin, direction, distance, surface, envelope, hover = HOVER_KM) {
  if (distance <= 0) return 0;
  const enter = sphereEnter(origin, direction, distance, envelope);
  let limit = distance;
  if (distance > 24) {
    if (enter == null) return distance;
    if (enter > 0.05) return Math.min(distance, enter - 0.05);
    limit = Math.min(distance, 8);
  } else if (enter != null && enter < distance) {
    limit = Math.min(distance, Math.max(enter, 0) + 10);
  }
  const samples = 8;
  let previous = 0;
  for (let i = 1; i <= samples; i++) {
    const t = limit * (i / samples);
    const x = origin.x + direction.x * t;
    const y = origin.y + direction.y * t;
    const z = origin.z + direction.z * t;
    const r = Math.hypot(x, y, z);
    if (r < 1e-8) return previous;
    const ground = surface(x / r, y / r, z / r) + hover;
    if (r < ground) {
      let lo = previous, hi = t;
      for (let k = 0; k < 6; k++) {
        const mid = (lo + hi) / 2;
        const mx = origin.x + direction.x * mid;
        const my = origin.y + direction.y * mid;
        const mz = origin.z + direction.z * mid;
        const mr = Math.hypot(mx, my, mz);
        const mg = mr < 1e-8 ? ground : surface(mx / mr, my / mr, mz / mr) + hover;
        if (mr >= mg) lo = mid;
        else hi = mid;
      }
      return Math.max(0, lo);
    }
    previous = t;
  }
  return limit;
}

// Stop at the first sphere along the entire travel segment, including at warp
// speeds. Testing only the final position would allow tunnelling through stars.
// `surface(body, dir) -> km | null` replaces the relief envelope with the
// ground (land or sea) under that direction for bodies that have one loaded.
export function safeTravel(player, delta, bodies, surface = null) {
  const distance = length(delta);
  if (!distance) return player;
  const direction = new Vector3(delta.x, delta.y, delta.z).divideScalar(distance);
  let travel = distance;
  for (const body of bodies) {
    const centre = relative(body.position, player);
    const v = new Vector3(centre.x, centre.y, centre.z);
    const origin = v.clone().multiplyScalar(-1);
    const radial = origin.length();
    const probed = surface && body.type === 'terrestrial' && radial > 1e-6
      ? surface(body, { x: origin.x / radial, y: origin.y / radial, z: origin.z / radial })
      : null;
    if (probed == null) {
      travel = Math.min(travel, sphereClip(v, direction, travel, clearanceRadius(body)));
      continue;
    }
    const envelope = clearanceRadius(body);
    const core = body.radius * 0.97;
    travel = Math.min(travel, sphereClip(v, direction, travel, core));
    travel = Math.min(travel, terrainTravel(origin, direction, travel, (x, y, z) => {
      const sampled = surface(body, { x, y, z });
      return sampled == null ? envelope : sampled;
    }, envelope));
  }
  return translate(player, Object.fromEntries(AXES.map(a => [a, direction[a] * travel])));
}

export class Flight {
  constructor(player, camera) {
    this.position = player;
    this.camera = camera;
    this.speed = 100;
    this.actualSpeed = 0;
    this.keys = new Set();
    this.layout = 'wasd';
    this.look = new Euler(0, 0, 0, 'YXZ');
    this.approaching = null;
    this.limited = false;
    this.blocked = false;
    this.coordinateLimited = false;
    // (body, unit dir from the body centre) => surface radius km, or null.
    this.surface = null;
    this.surfaceUp = null;
  }
  aim(body) {
    const v = relative(body.position, this.position);
    this.camera.lookAt(v.x, v.y, v.z);
    this.look.setFromQuaternion(this.camera.quaternion, 'YXZ');
  }
  // Keep the horizon level with `up` (radial, near a world). Null eases back
  // to world up. Call once a frame; mouse look uses the same axis.
  align(up) {
    if (!up) {
      if (!this.surfaceUp) return;
      if (this.camera.up.distanceToSquared(_worldUp) < 4e-4) {
        this.surfaceUp = null;
        this.camera.up.copy(_worldUp);
        return;
      }
      up = _worldUp;
    }
    this.surfaceUp = this.camera.up.clone().lerp(up, 0.18).normalize();
    this.camera.up.copy(this.surfaceUp);
    this._relevel();
  }
  _relevel() {
    if (!this.surfaceUp) return;
    this.camera.getWorldDirection(_forward);
    if (Math.abs(_forward.dot(this.surfaceUp)) > 0.992) {
      this.look.setFromQuaternion(this.camera.quaternion, 'YXZ');
      return;
    }
    this.camera.up.copy(this.surfaceUp);
    this.camera.lookAt(_forward);
    this.look.setFromQuaternion(this.camera.quaternion, 'YXZ');
  }
  mouse(dx, dy) {
    this.approaching = null;
    if (!this.surfaceUp) {
      this.look.y -= dx * 0.002;
      this.look.x = Math.max(-Math.PI / 2 + 0.01, Math.min(Math.PI / 2 - 0.01, this.look.x - dy * 0.002));
      this.camera.quaternion.setFromEuler(this.look);
      return;
    }
    this.camera.quaternion.premultiply(_q.setFromAxisAngle(this.surfaceUp, -dx * 0.002));
    _right.set(1, 0, 0).applyQuaternion(this.camera.quaternion);
    this.camera.getWorldDirection(_forward);
    const elev = Math.asin(Math.max(-1, Math.min(1, _forward.dot(this.surfaceUp))));
    const applied = Math.max(-1.45, Math.min(1.45, elev - dy * 0.002)) - elev;
    this.camera.quaternion.premultiply(_q.setFromAxisAngle(_right, applied));
    this._relevel();
  }
  clear() { this.keys.clear(); this.actualSpeed = 0; this.approaching = null; }
  step(dt, bodies) {
    dt = Math.min(0.05, Math.max(0, dt));
    this.actualSpeed = 0;
    this.limited = false;
    this.blocked = false;
    this.coordinateLimited = false;
    if (!dt) return;
    const manual = movement(this.keys, this.layout);
    if (manual.lengthSq()) this.approaching = null;
    let delta;
    if (this.approaching) {
      const body = this.approaching;
      const vector = relative(body.position, this.position);
      const distance = length(vector);
      const away = distance > 1e-9 ? { x: -vector.x / distance, y: -vector.y / distance, z: -vector.z / distance } : { x: 0, y: 1, z: 0 };
      const sampled = body.type === 'terrestrial' ? this.surface?.(body, away) : null;
      const stop = sampled != null ? sampled + APPROACH_CLEARANCE_KM : body.radius * (body.type === 'star' ? 5 : 2.6);
      const remaining = Math.max(0, distance - stop);
      if (remaining < Math.max(0.001, stop * 0.001)) { this.approaching = null; return; }
      this.aim(body);
      const travel = remaining * (1 - Math.exp(-dt * 1.5));
      delta = new Vector3(vector.x, vector.y, vector.z).multiplyScalar(travel / distance);
    } else {
      if (!manual.lengthSq()) return;
      const boost = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');
      const requested = clampSpeed(this.speed * (boost ? 20 : 1));
      const direction = manual.applyQuaternion(this.camera.quaternion);
      let speed = requested;
      let surfaceBody = null;
      if (this.surface) {
        let nearest = null;
        for (const body of bodies) {
          if (body.type !== 'terrestrial') continue;
          const toBody = relative(body.position, this.position);
          const distance = length(toBody);
          if (distance > body.radius * 6 || distance < 1e-6) continue;
          const away = { x: -toBody.x / distance, y: -toBody.y / distance, z: -toBody.z / distance };
          const sampled = this.surface(body, away);
          if (sampled == null) continue;
          const alt = distance - sampled;
          if (!nearest || alt < nearest.alt) nearest = { body, alt, up: away };
        }
        if (nearest) {
          surfaceBody = nearest.body.id;
          const scale = boost ? 3 : 1;
          const maxIn = Math.max(MIN_SPEED, nearest.alt * 0.55) * scale;
          const maxTan = Math.max(0.028, nearest.alt * 1.6) * scale;
          _up.set(nearest.up.x, nearest.up.y, nearest.up.z);
          const descent = Math.max(0, -direction.dot(_up));
          const tangent = Math.sqrt(Math.max(0, 1 - descent * descent));
          const vIn = Math.min(requested * descent, maxIn);
          const vTan = Math.min(requested * tangent, maxTan);
          const tanDir = direction.clone().addScaledVector(_up, descent);
          direction.copy(_up).multiplyScalar(-vIn);
          if (tanDir.lengthSq() > 1e-10) direction.addScaledVector(tanDir.normalize(), vTan);
          speed = direction.length();
          if (speed > 1e-9) direction.multiplyScalar(1 / speed);
        }
      }
      if (!boost) for (const body of bodies) {
        if (body.id === surfaceBody) continue;
        const distance = length(relative(body.position, this.position));
        if (distance < body.radius * 100) {
          speed = Math.min(speed, Math.max(MIN_SPEED, (distance - clearanceRadius(body)) * 0.5));
        }
      }
      this.limited = speed < requested - 1e-6;
      const travel = Math.min(speed * dt, coordinateTravelBudget(this.position, direction));
      this.coordinateLimited = travel < speed * dt;
      delta = direction.multiplyScalar(travel);
    }
    const target = this.approaching;
    const next = safeTravel(this.position, delta, bodies, this.surface);
    const travelled = length(relative(next, this.position));
    this.blocked = travelled < delta.length() * 0.999;
    // A long step into the target's own shell is metered, not cancelled.
    // Another body in the way still aborts the approach.
    if (this.blocked && target && this.surface) {
      const distance = length(relative(target.position, next));
      const clear = bodies.every(body => body === target || length(relative(body.position, next)) >= clearanceRadius(body) - 0.05);
      const dir = relative(next, target.position);
      const radial = length(dir) || 1;
      const sampled = target.type === 'terrestrial' ? this.surface(target, { x: dir.x / radial, y: dir.y / radial, z: dir.z / radial }) : null;
      const stop = sampled != null ? sampled + APPROACH_CLEARANCE_KM : target.radius * (target.type === 'star' ? 5 : 2.6);
      if (!(clear && distance > stop + 0.5)) this.approaching = null;
    } else if (this.blocked) this.approaching = null;
    this.actualSpeed = travelled / dt;
    this.position = next;
  }
}

// All input belongs to the captured canvas. Unlocking, blurring or hiding the
// tab cancels movement/approach so a missed keyup cannot leave the ship flying.
export function bindFlightInput(canvas, flight, { enabled = () => true, onLock = () => {}, onSpeed = () => {}, onPick = () => {}, onTeleport = () => {}, onError = () => {} } = {}) {
  const doc = canvas.ownerDocument;
  const win = doc.defaultView;
  const locked = () => doc.pointerLockElement === canvas;
  const key = event => {
    if (!enabled()) return;
    if (event.code === 'Escape' && event.type === 'keydown') {
      flight.clear();
      if (locked()) doc.exitPointerLock();
      return;
    }
    if (!locked()) return;
    // KeyboardEvent.code names the physical QWERTY position even on AZERTY.
    // Letter keys follow the explicitly selected layout; modifiers use code.
    const letter = event.key?.toLowerCase();
    const code = ['w', 'a', 's', 'd', 'z', 'q'].includes(letter) ? `Key${letter.toUpperCase()}` : event.code;
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'KeyZ', 'KeyQ', 'Space', 'ControlLeft', 'ControlRight', 'ShiftLeft', 'ShiftRight'].includes(code)) {
      event.preventDefault();
      if (event.type === 'keydown') flight.keys.add(code);
      else flight.keys.delete(code);
    }
    if (event.code === 'KeyF' && event.type === 'keydown' && !event.repeat) onPick();
  };
  const mouse = event => { if (enabled() && locked()) flight.mouse(event.movementX, event.movementY); };
  const wheel = event => {
    if (!enabled()) return;
    event.preventDefault();
    flight.speed = wheelSpeed(flight.speed, event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? canvas.clientHeight : 1));
    onSpeed(flight.speed);
  };
  const lock = () => { flight.clear(); onLock(locked()); };
  const blur = () => { flight.clear(); if (locked()) doc.exitPointerLock(); };
  const visibility = () => { if (doc.hidden) blur(); };
  const error = () => onError('Mouse capture unavailable. Try clicking the flight view again.');
  let clickedBody;
  const click = event => {
    if (!enabled()) return;
    // Retain the first click's body: acquiring pointer lock recentres the
    // cursor before the second click of an unlocked double-click.
    if (event.detail !== 2) clickedBody = onPick(locked() ? undefined : event);
    if (!locked()) {
      try { canvas.requestPointerLock()?.catch(error); } catch { error(); }
    }
  };
  const doubleClick = event => {
    if (!enabled()) return;
    const body = clickedBody === undefined ? onPick(locked() ? undefined : event) : clickedBody;
    if (body) onTeleport(body);
    clickedBody = undefined;
  };
  const listeners = [[doc, 'keydown', key], [doc, 'keyup', key], [doc, 'mousemove', mouse],
    [doc, 'pointerlockchange', lock], [doc, 'pointerlockerror', error], [doc, 'visibilitychange', visibility],
    [win, 'blur', blur], [canvas, 'wheel', wheel, { passive: false }], [canvas, 'click', click], [canvas, 'dblclick', doubleClick]];
  for (const [node, type, callback, options] of listeners) node.addEventListener(type, callback, options);
  return () => {
    for (const [node, type, callback, options] of listeners) node.removeEventListener(type, callback, options);
    blur();
  };
}
