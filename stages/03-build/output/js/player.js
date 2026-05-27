import * as THREE from 'three';
import { CUBE_SIZE } from './constants.js';

// Smiley face texture on a canvas, with the skin color as the background.
function makeSmileyTexture(bgHex) {
  const c = document.createElement('canvas');
  c.width = c.height = 256;
  const x = c.getContext('2d');
  x.fillStyle = '#' + bgHex.toString(16).padStart(6, '0');
  x.fillRect(0, 0, 256, 256);
  x.fillStyle = '#ffffff';
  x.beginPath(); x.arc(92, 100, 22, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.arc(164, 100, 22, 0, Math.PI * 2); x.fill();
  x.lineWidth = 18; x.strokeStyle = '#ffffff'; x.lineCap = 'round';
  x.beginPath(); x.arc(128, 140, 56, 0.15 * Math.PI, 0.85 * Math.PI); x.stroke();
  const tex = new THREE.CanvasTexture(c);
  tex.anisotropy = 4;
  return tex;
}

export function createPlayer(skin) {
  const group = new THREE.Group();
  const geo = new THREE.BoxGeometry(CUBE_SIZE, CUBE_SIZE, CUBE_SIZE);
  const baseMat = new THREE.MeshStandardMaterial({ roughness: 0.4, metalness: 0.1 });
  const faceMat = new THREE.MeshStandardMaterial({ roughness: 0.5 });
  const cube = new THREE.Mesh(geo, [baseMat, baseMat, baseMat, baseMat, faceMat, baseMat]);
  group.add(cube);

  const edges = new THREE.LineSegments(
    new THREE.EdgesGeometry(geo),
    new THREE.LineBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.9 })
  );
  edges.scale.setScalar(1.04);
  group.add(edges);

  group.userData = {
    cube, edges, baseMat, faceMat,
    vel: new THREE.Vector3(0, 0, 0),
    rainbow: 0, skin: null,
    growth: 1, size: CUBE_SIZE,
  };
  applySkin(group, skin);
  return group;
}

export function applySkin(player, skin) {
  const d = player.userData;
  d.skin = skin;
  d.baseMat.map = null;
  d.baseMat.color.setHex(skin.color);
  d.baseMat.emissive.setHex(skin.emissive);
  d.baseMat.metalness = skin.metalness ?? 0.1;
  d.baseMat.roughness = skin.roughness ?? 0.4;
  d.faceMat.map = makeSmileyTexture(skin.color);
  d.faceMat.emissive.setHex(skin.emissive);
  d.faceMat.needsUpdate = true;
  d.baseMat.needsUpdate = true;
}

const _hsl = new THREE.Color();
export function updatePlayerVisual(player, dt) {
  const d = player.userData;
  d.cube.rotation.x -= dt * (1 + d.vel.z * 0.05);
  const rainbowing = d.rainbow > 0 || d.skin?.rainbow;
  if (d.rainbow > 0) d.rainbow -= dt;
  if (rainbowing) {
    const h = (performance.now() % 1000) / 1000;
    _hsl.setHSL(h, 1, 0.55);
    d.baseMat.emissive.copy(_hsl);
    d.faceMat.emissive.copy(_hsl);
    d.baseMat.emissiveIntensity = 0.9;
  } else {
    d.baseMat.emissive.setHex(d.skin.emissive);
    d.faceMat.emissive.setHex(d.skin.emissive);
    d.baseMat.emissiveIntensity = 0.35;
  }
}

export function triggerRainbow(player, seconds = 1.0) {
  player.userData.rainbow = seconds;
}

// Grow the cube by `factor` (clamped to `max`). Physics reads userData.size for collisions.
export function growPlayer(player, factor, max) {
  const d = player.userData;
  d.growth = Math.min(max, d.growth * factor);
  d.size = CUBE_SIZE * d.growth;
  player.scale.setScalar(d.growth);
}

export function resetPlayerSize(player) {
  const d = player.userData;
  d.growth = 1;
  d.size = CUBE_SIZE;
  player.scale.setScalar(1);
}
