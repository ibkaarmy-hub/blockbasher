import * as THREE from 'three';
import {
  COLORS, ISLANDS, ISLAND_EVERY, LEVEL_DISTANCE, LEVEL_SPEED_MULT,
  LAUNCH_POWER_MIN, LAUNCH_POWER_MAX, BASH_SCORE, BASH_SPEED_BOOST, MAX_FORWARD,
} from './constants.js';
import { Track, treadY } from './track.js';
import { createPlayer, updatePlayerVisual, triggerRainbow, applySkin } from './player.js';
import { stepPhysics } from './physics.js';
import { HUD } from './hud.js';
import { Store, renderStore } from './store.js';
import { skinById } from './skins.js';
import { renderBuilder, Castle } from './castle.js';
import { customSkin, renderDesigner } from './designer.js';

const STATE = { AIM: 'aim', RUN: 'run', END: 'end' };

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setSize(innerWidth, innerHeight);
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
document.getElementById('game').appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(COLORS.canyonPeach, 40, 140);

const camera = new THREE.PerspectiveCamera(62, innerWidth / innerHeight, 0.1, 400);
camera.position.set(0, 6, -10);

scene.add(new THREE.HemisphereLight(0xffffff, COLORS.canyonPeach, 0.9));
const sun = new THREE.DirectionalLight(0xffffff, 1.1);
sun.position.set(-8, 20, -6);
scene.add(sun);

// canyon floor far below for depth (fades into fog)
const floor = new THREE.Mesh(
  new THREE.PlaneGeometry(400, 2000),
  new THREE.MeshStandardMaterial({ color: COLORS.canyonPeach, roughness: 1 })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -60;
scene.add(floor);

// a cozy low-poly house (for Claude to live in) — sits on the floating islands
function makeHouse() {
  const h = new THREE.Group();
  const walls = new THREE.Mesh(new THREE.BoxGeometry(2, 1.5, 2),
    new THREE.MeshStandardMaterial({ color: 0xf3e2c0, roughness: 0.9, flatShading: true }));
  walls.position.y = 0.75;
  const roof = new THREE.Mesh(new THREE.ConeGeometry(1.75, 1.3, 4),
    new THREE.MeshStandardMaterial({ color: 0xc0392b, roughness: 0.85, flatShading: true }));
  roof.position.y = 2.15; roof.rotation.y = Math.PI / 4;
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.85, 0.12),
    new THREE.MeshStandardMaterial({ color: 0x6b4226, roughness: 0.9 }));
  door.position.set(-0.4, 0.42, 1.0);
  const win = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.55, 0.12),
    new THREE.MeshStandardMaterial({ color: 0x27e1ff, emissive: 0x27e1ff, emissiveIntensity: 0.6 }));
  win.position.set(0.45, 0.95, 1.0);
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.7, 0.35),
    new THREE.MeshStandardMaterial({ color: 0x8a5a2b, roughness: 0.9 }));
  chimney.position.set(0.6, 2.1, -0.4);
  h.add(walls, roof, door, win, chimney);
  return h;
}

// floating background islands — drift + bob, recolor on island change, recycle ahead
const floatIslands = [];
for (let i = 0; i < 7; i++) {
  const g = new THREE.Group();
  const mat = new THREE.MeshStandardMaterial({ color: COLORS.canyonPeach, flatShading: true, roughness: 1 });
  const base = new THREE.Mesh(new THREE.IcosahedronGeometry(3 + Math.random() * 2, 0), mat);
  base.scale.set(1, 0.45, 1);
  const hill = new THREE.Mesh(new THREE.ConeGeometry(1.8, 1.6, 5), mat);
  hill.position.set(-1.7, 0.7, -0.9);
  const house = makeHouse();
  house.position.set(0.4, 0.6, 0.5);
  house.scale.setScalar(1.15);
  g.add(base, hill, house);
  g.userData = {
    mat, side: i % 2 ? 1 : -1,
    x: (i % 2 ? 1 : -1) * (22 + Math.random() * 16),
    y: 5 + Math.random() * 16, bob: Math.random() * 6.28,
    z: 30 + i * 34, span: 7 * 34,
  };
  scene.add(g);
  floatIslands.push(g);
}

// rustic wooden toy cannon at the launch point
const cannon = new THREE.Group();
{
  const wood = new THREE.MeshStandardMaterial({ color: 0x8a5a2b, roughness: 0.9 });
  const barrel = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 0.85, 2.4, 12), wood);
  barrel.rotation.x = Math.PI / 2; barrel.position.set(0, 1.1, -0.6);
  const base = new THREE.Mesh(new THREE.BoxGeometry(1.8, 1.0, 1.6), wood);
  base.position.set(0, 0.5, -1.4);
  cannon.add(barrel, base);
  scene.add(cannon);
}

function activeSkin() {
  if (Store.selected() === 'custom') { const c = customSkin(); if (c) return c; }
  return skinById(Store.selected());
}

const track = new Track(scene);
const player = createPlayer(activeSkin());
scene.add(player);

// particle pool for bash explosions
const particles = [];
const pMat = new THREE.MeshStandardMaterial({ color: COLORS.greyBlock, roughness: 1 });
for (let i = 0; i < 120; i++) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.25, 0.25), pMat);
  m.visible = false; m.userData = { life: 0, vel: new THREE.Vector3() };
  scene.add(m); particles.push(m);
}
function explode(pos) {
  let made = 0;
  for (const m of particles) {
    if (m.userData.life > 0) continue;
    m.position.copy(pos);
    m.userData.vel.set((Math.random() - 0.5) * 10, Math.random() * 9 + 2, (Math.random() - 0.5) * 10);
    m.userData.life = 0.7; m.visible = true; m.scale.setScalar(1);
    if (++made >= 14) break;
  }
}

// ---- game state ----
let state = STATE.AIM;
let mult = 1, level = 0, bashScore = 0, island = -1;
let charge = 0, chargeDir = 1, charging = false;
let steer = 0; // -1..1 from pointer drag
let jumpRequested = false;
const keys = new Set();
let best = +(localStorage.getItem('bb_best') || 0);

function resetRun() {
  player.position.set(0, 1.2, 0.6);
  player.userData.vel.set(0, 0, 0);
  player.userData.onRail = false;
  player.userData.lastSkimZ = 0;
  player.userData.jumping = false;
  track.reset();
  track.update(player.position.z);
  mult = 1; level = 0; bashScore = 0; charge = 0;
  HUD.setScore(0); HUD.setLevel(0); HUD.setDistance(0); HUD.hideRunEnd();
  setIsland(0);
  state = STATE.AIM;
  HUD.setHint('HOLD to charge power — release to LAUNCH');
  document.getElementById('make-castle').classList.add('show');
  document.getElementById('design-block').classList.add('show');
}

function setIsland(idx) {
  if (idx === island) return;
  island = idx;
  const isl = ISLANDS[idx % ISLANDS.length];
  scene.fog.color.setHex(isl.ground);
  floor.material.color.setHex(isl.ground);
  for (const g of floatIslands) g.userData.mat.color.setHex(isl.ground);
  const root = document.documentElement.style;
  root.setProperty('--sky-top', '#' + isl.skyTop.toString(16).padStart(6, '0'));
  root.setProperty('--sky-bottom', '#' + isl.skyBottom.toString(16).padStart(6, '0'));
}

function launch() {
  const power = LAUNCH_POWER_MIN + (LAUNCH_POWER_MAX - LAUNCH_POWER_MIN) * charge;
  player.userData.vel.set(0, power * 0.22, power);
  state = STATE.RUN;
  HUD.setPower(0, false);
  document.getElementById('make-castle').classList.remove('show');
  document.getElementById('design-block').classList.remove('show');
  HUD.setHint('STEER ←/→ · SPACE to JUMP · bash the blocks!');
  setTimeout(() => HUD.setHint(''), 2600);
}

function endRun() {
  state = STATE.END;
  const total = bashScore + Math.floor(player.position.z);
  if (total > best) { best = total; localStorage.setItem('bb_best', best); }
  const earned = Math.floor(total / 8);
  Store.addCoins(earned);
  HUD.showRunEnd(total, best, earned, Store.coins());
}

// ---- input ----
addEventListener('keydown', e => {
  keys.add(e.key.toLowerCase());
  if (e.key === ' ' || e.key === 'ArrowUp' || e.key.toLowerCase() === 'w') { jumpRequested = true; e.preventDefault(); }
});
addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));

const dom = renderer.domElement;
dom.addEventListener('pointerdown', e => {
  if (state === STATE.AIM) { charging = true; }
  else if (state === STATE.RUN) { steer = ((e.clientX / innerWidth) * 2 - 1); }
});
dom.addEventListener('pointermove', e => {
  if (state === STATE.RUN && e.buttons) steer = ((e.clientX / innerWidth) * 2 - 1);
});
dom.addEventListener('pointerup', () => {
  if (state === STATE.AIM && charging) { charging = false; launch(); }
  steer = 0;
});

document.getElementById('cmd-rocket').onclick = () => {
  if (state === STATE.AIM && charging) { charging = false; launch(); }
  else if (state === STATE.RUN) player.userData.vel.z = Math.min(MAX_FORWARD, player.userData.vel.z + BASH_SPEED_BOOST * 0.5 * mult);
};
let paused = false;
document.getElementById('cmd-gear').onclick = () => { paused = !paused; HUD.setHint(paused ? 'PAUSED — tap gear to resume' : ''); };
document.getElementById('relaunch').onclick = () => resetRun();

// store / skins
function openStore() { renderStore(s => applySkin(player, s)); document.getElementById('store').classList.add('show'); paused = true; }
function closeStore() { document.getElementById('store').classList.remove('show'); paused = false; }
document.getElementById('cmd-shop').onclick = openStore;
document.getElementById('store-close').onclick = closeStore;
document.getElementById('end-shop').onclick = openStore;

// stop: end the current run and show results
document.getElementById('cmd-stop').onclick = () => { if (state === STATE.RUN) endRun(); };

// castle builder
function openBuilder() {
  document.getElementById('builder').classList.add('show');
  paused = true;
  Castle._onClose = () => { paused = false; };
  renderBuilder();
}
document.getElementById('cmd-build').onclick = openBuilder;
document.getElementById('end-build').onclick = openBuilder;
document.getElementById('make-castle').onclick = openBuilder;

// block designer
function openDesigner() {
  document.getElementById('designer').classList.add('show');
  paused = true;
  renderDesigner(s => applySkin(player, s), () => { paused = false; });
}
document.getElementById('design-block').onclick = openDesigner;
document.getElementById('end-design').onclick = openDesigner;

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// ---- loop ----
const clock = new THREE.Clock();
function tick() {
  requestAnimationFrame(tick);
  let dt = Math.min(clock.getDelta(), 0.033);
  if (paused) { renderer.render(scene, camera); return; }

  if (state === STATE.AIM) {
    if (charging) { charge += chargeDir * dt * 0.9; if (charge > 1) { charge = 1; chargeDir = -1; } if (charge < 0) { charge = 0; chargeDir = 1; } }
    HUD.setPower(charge, charging);
    player.position.y = 1.2 + Math.sin(performance.now() / 300) * 0.05;
  }

  if (state === STATE.RUN) {
    let dir = steer;
    if (keys.has('arrowleft') || keys.has('a')) dir = -1;
    if (keys.has('arrowright') || keys.has('d')) dir = 1;
    const ev = stepPhysics(player, track, dt, dir, mult, jumpRequested);
    jumpRequested = false;

    if (ev.bashed.length) {
      for (const b of ev.bashed) { explode(b.mesh.position); b.mesh.visible = false; bashScore += BASH_SCORE; }
    }
    if (ev.railHit) player.userData.vel.x += (Math.random() - 0.5) * 4; // wobble

    track.update(player.position.z);

    // level / island
    const dist = player.position.z;
    const newLevel = Math.floor(dist / LEVEL_DISTANCE);
    if (newLevel > level) {
      level = newLevel; mult *= LEVEL_SPEED_MULT;
      triggerRainbow(player, 1.0); HUD.showLevelUp(); HUD.setLevel(level);
      setIsland(Math.floor(level / ISLAND_EVERY));
    }
    HUD.setScore(bashScore + Math.floor(dist));
    HUD.setDistance(dist);

    // run ends on a hazard crash, knocked off the side, or dropped well below the tread
    if (ev.crashed || ev.fell || player.position.y < treadY(player.position.z) - 8) endRun();
  }

  updatePlayerVisual(player, dt);
  track.animate(performance.now() / 1000);

  // particles
  for (const m of particles) {
    if (m.userData.life <= 0) continue;
    m.userData.life -= dt;
    m.userData.vel.y -= 30 * dt;
    m.position.addScaledVector(m.userData.vel, dt);
    m.scale.setScalar(Math.max(0.01, m.userData.life / 0.7));
    if (m.userData.life <= 0) m.visible = false;
  }

  // camera: rear-high eased follow
  const target = new THREE.Vector3(player.position.x * 0.4, player.position.y + 5, player.position.z - 9);
  camera.position.lerp(target, 1 - Math.pow(0.001, dt));
  camera.lookAt(player.position.x * 0.5, player.position.y + 1, player.position.z + 6);

  // keep the canyon floor below the descending track
  floor.position.z = player.position.z + 200;
  floor.position.y = treadY(player.position.z) - 45;

  // moving islands: drift, bob, and recycle ahead as the player advances
  const it = performance.now() / 1000;
  const baseY = treadY(player.position.z);
  for (const g of floatIslands) {
    const u = g.userData;
    if (player.position.z > u.z + 25) u.z += u.span;
    g.position.set(u.x + Math.sin(it * 0.4 + u.bob) * 5, baseY + u.y + Math.sin(it * 0.7 + u.bob) * 1.6, u.z);
    g.rotation.y = it * 0.1 + u.bob;
  }
  renderer.render(scene, camera);
}

resetRun();
tick();
