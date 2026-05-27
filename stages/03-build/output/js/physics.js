import * as THREE from 'three';
import {
  GRAVITY, BOUNCE_RESTITUTION, HOP_MIN, HOP_MAX, MAX_HOVER, JUMP_VELOCITY, BOUNCE_SPEED_GAIN, BASH_SPEED_BOOST,
  RAIL_PENALTY, MAX_STRAFE, STRAFE_RESPONSE, CUBE_SIZE, STEP_DEPTH, TRACK_HALF_WIDTH, MAX_FORWARD,
} from './constants.js';
import { treadY } from './track.js';

const _cubeBox = new THREE.Box3();
const _size = new THREE.Vector3();
const FALL_LIMIT = TRACK_HALF_WIDTH + 2.5;

// Advance the player one frame. Returns events for the game loop to react to.
export function stepPhysics(player, track, dt, steerDir, mult, jump) {
  const d = player.userData;
  const v = d.vel;
  const ev = { bounced: false, bashed: [], railHit: false, fell: false, crashed: false, jumped: false };

  // current cube size (grows on level-up) drives all collision extents
  const size = d.size || CUBE_SIZE;
  const halfSize = size / 2;
  const RAIL_LIMIT = TRACK_HALF_WIDTH - halfSize;

  // forward + gravity
  v.y += GRAVITY * dt;
  v.z = Math.min(v.z, MAX_FORWARD);

  // jump — only when grounded/skimming; breaks the skim ceiling until it lands
  if (jump && !d.jumping) {
    const groundCeil = treadY(player.position.z) + halfSize + MAX_HOVER;
    if (player.position.y <= groundCeil + 0.15) { v.y = JUMP_VELOCITY; d.jumping = true; ev.jumped = true; }
  }

  // lateral steering — ease toward a target strafe speed (crisp, controllable).
  // Negated: +X renders to screen-left under this camera, so steerDir must flip.
  const targetVx = -steerDir * MAX_STRAFE;
  v.x += (targetVx - v.x) * Math.min(1, STRAFE_RESPONSE * dt);

  player.position.x += v.x * dt;
  player.position.y += v.y * dt;
  player.position.z += v.z * dt;

  // Keep the cube hugging the descending steps. It bounces on the tread, and a
  // skim ceiling (which tracks the slope) stops it floating above fast-dropping stairs.
  const ty = treadY(player.position.z);
  const floorY = ty + halfSize;
  const ceilY = floorY + MAX_HOVER;
  if (d.lastSkimZ === undefined) d.lastSkimZ = 0;
  if (player.position.y <= floorY && v.y < 0) {
    player.position.y = floorY;
    v.y = -v.y * BOUNCE_RESTITUTION;
    if (v.y < HOP_MIN) v.y = HOP_MIN;       // always hops
    if (v.y > HOP_MAX) v.y = HOP_MAX;       // never flies over the blocks
    v.z += BOUNCE_SPEED_GAIN * mult;
    ev.bounced = true;
    d.jumping = false;                      // landed
  } else if (!d.jumping && player.position.y > ceilY) {
    player.position.y = ceilY;              // pin to skim height -> follows the slope
    if (v.y > 0) v.y = 0;
    if (player.position.z - d.lastSkimZ > STEP_DEPTH) {  // throttle skim speed-gain to ~1/step
      v.z += BOUNCE_SPEED_GAIN * mult;
      ev.bounced = true;
      d.lastSkimZ = player.position.z;
    }
  }
  // a jump re-enters the skim band on the way down -> resume hugging the steps
  if (d.jumping && v.y <= 0 && player.position.y <= ceilY) d.jumping = false;

  // rails: graze penalty + inward wobble; slip past = fall off (run end)
  const ax = Math.abs(player.position.x);
  if (ax > RAIL_LIMIT) {
    if (!d.onRail) { v.z = Math.max(0, v.z - RAIL_PENALTY); ev.railHit = true; d.onRail = true; }
    v.x += -Math.sign(player.position.x) * 14 * dt; // nudge inward (wobble)
    if (ax > FALL_LIMIT) ev.fell = true;
  } else {
    d.onRail = false;
  }

  // grey-block collisions
  _size.set(size, size, size);
  _cubeBox.setFromCenterAndSize(player.position, _size);
  for (const b of track.blocks) {
    if (b.alive && _cubeBox.intersectsBox(b.box)) {
      b.alive = false;
      v.z = Math.min(MAX_FORWARD, v.z + BASH_SPEED_BOOST * mult);
      ev.bashed.push(b);
    }
  }

  // hazard obstacles — hitting one crashes the run (jump bars, dodge pillars)
  for (const o of track.obstacles) {
    if (_cubeBox.intersectsBox(o.box)) { ev.crashed = true; break; }
  }
  return ev;
}
