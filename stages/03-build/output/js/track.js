import * as THREE from 'three';
import { COLORS, STEP_HEIGHT, STEP_DEPTH, TRACK_HALF_WIDTH, ISLANDS, ISLAND_EVERY, LEVEL_DISTANCE } from './constants.js';
import { Castle, CASTLE_COLS, CASTLE_ROWS } from './castle.js';

export const treadY = (z) => (z < 0 ? 0 : -Math.floor(z / STEP_DEPTH) * STEP_HEIGHT);
export const stepIndex = (z) => Math.floor(z / STEP_DEPTH);

const CASTLE_EVERY = 26; // steps between castles

// A grey "alive" face: eyes + worried mouth on a grey background.
function makeFaceTexture() {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const x = c.getContext('2d');
  x.fillStyle = '#8a8f99'; x.fillRect(0, 0, 128, 128);
  // eye whites
  x.fillStyle = '#fff';
  x.beginPath(); x.arc(46, 52, 16, 0, 7); x.fill();
  x.beginPath(); x.arc(86, 52, 16, 0, 7); x.fill();
  // pupils
  x.fillStyle = '#222';
  x.beginPath(); x.arc(49, 55, 7, 0, 7); x.fill();
  x.beginPath(); x.arc(89, 55, 7, 0, 7); x.fill();
  // small worried mouth
  x.strokeStyle = '#3a3d44'; x.lineWidth = 5; x.lineCap = 'round';
  x.beginPath(); x.arc(64, 104, 16, Math.PI * 1.15, Math.PI * 1.85); x.stroke();
  return new THREE.CanvasTexture(c);
}

export class Track {
  constructor(scene) {
    this.scene = scene;
    this.root = new THREE.Group();
    scene.add(this.root);
    this.steps = new Map();      // index -> group
    this.blocks = [];            // {mesh, alive, box, baseY, phase}
    this.obstacles = [];         // {mesh, box} — red hazards; hitting one crashes the run
    this.lo = 0; this.hi = -1;
    this._stepGeo = new THREE.BoxGeometry(TRACK_HALF_WIDTH * 2, 1.0, STEP_DEPTH);
    this._matBlue = new THREE.MeshStandardMaterial({ color: COLORS.stepBlue, roughness: 0.85 });
    this._matOrange = new THREE.MeshStandardMaterial({ color: COLORS.stepOrange, roughness: 0.85 });
    this._railGeo = new THREE.BoxGeometry(0.25, 0.5, STEP_DEPTH * 1.02);
    this._railGreen = new THREE.MeshStandardMaterial({ color: COLORS.neonGreen, emissive: COLORS.neonGreen, emissiveIntensity: 1.2 });
    this._railPink = new THREE.MeshStandardMaterial({ color: COLORS.neonPink, emissive: COLORS.neonPink, emissiveIntensity: 1.2 });
    // shared materials for "alive" grey blocks: eyes face on -Z (toward the player)
    const grey = new THREE.MeshStandardMaterial({ color: COLORS.greyBlock, roughness: 0.95 });
    const faceMat = new THREE.MeshStandardMaterial({ map: makeFaceTexture(), roughness: 0.9 });
    this._blockMats = [grey, grey, grey, grey, grey, faceMat];
    this._blockGeo = new THREE.BoxGeometry(1, 1, 1);
    // hazard obstacles: low full-width bar (JUMP over) and tall side pillar (STEER around)
    this._hazMat = new THREE.MeshStandardMaterial({ color: 0xff3322, emissive: 0xff2200, emissiveIntensity: 0.65, roughness: 0.6 });
    this._barGeo = new THREE.BoxGeometry(TRACK_HALF_WIDTH * 2 - 0.6, 1.0, 0.7);
    this._pillarGeo = new THREE.BoxGeometry(1.8, 3.2, 1.0);
    // spike trap: a cluster of metallic cones — jump over or steer around. Count grows each level.
    this._spikeGeo = new THREE.ConeGeometry(0.42, 1.4, 6);
    this._spikeMat = new THREE.MeshStandardMaterial({ color: 0xc4c8d0, metalness: 0.6, roughness: 0.3, emissive: 0xff2200, emissiveIntensity: 0.28, flatShading: true });
  }

  islandFor(index) {
    const level = Math.floor((index * STEP_DEPTH) / 250);
    return ISLANDS[Math.floor(level / ISLAND_EVERY) % ISLANDS.length];
  }

  // Add one alive grey block to `group`, registered for collision + animation.
  _addBlock(group, x, y, z, size = 1) {
    const m = new THREE.Mesh(this._blockGeo, this._blockMats);
    m.scale.setScalar(size);
    m.position.set(x, y, z);
    group.add(m);
    const entry = { mesh: m, alive: true, box: new THREE.Box3().setFromObject(m), baseY: y, phase: Math.random() * 6.28 };
    this.blocks.push(entry);
    group.userData.blockEntries.push(entry);
  }

  // Add a hazard obstacle. type 'bar' = low + full width (jump it); 'pillar' = tall + offset (dodge it).
  _addObstacle(group, type, top, zc) {
    const geo = type === 'bar' ? this._barGeo : this._pillarGeo;
    const h = type === 'bar' ? 1.0 : 3.2;
    const x = type === 'bar' ? 0 : (Math.random() * 2 - 1) * (TRACK_HALF_WIDTH - 1.6);
    const m = new THREE.Mesh(geo, this._hazMat);
    m.position.set(x, top + h / 2 + 0.05, zc);
    group.add(m);
    const entry = { mesh: m, box: new THREE.Box3().setFromObject(m) };
    this.obstacles.push(entry);
    group.userData.obstacleEntries.push(entry);
  }

  // A spike trap: a short row of cones at a random lane. Hitting it crashes the run.
  _addSpike(group, top, zc) {
    const sp = new THREE.Group();
    for (let k = -1; k <= 1; k++) {
      const cone = new THREE.Mesh(this._spikeGeo, this._spikeMat);
      cone.position.set(k * 0.5, 0.7, 0);
      sp.add(cone);
    }
    const x = (Math.random() * 2 - 1) * (TRACK_HALF_WIDTH - 1.8);
    sp.position.set(x, top, zc);
    group.add(sp);
    const entry = { mesh: sp, box: new THREE.Box3().setFromObject(sp) };
    this.obstacles.push(entry);
    group.userData.obstacleEntries.push(entry);
  }

  // A castle spanning one step, built from the player's saved grid (col,row).
  // Grid col 0..10 -> x = col-5; grid row 0=top..6=bottom -> level = (ROWS-1)-row.
  _buildCastle(group, top, zc) {
    const cells = Castle.cells();
    const mid = (CASTLE_COLS - 1) / 2;
    for (const key of cells) {
      const [c, r] = key.split(',').map(Number);
      const level = (CASTLE_ROWS - 1) - r;
      this._addBlock(group, c - mid, top + 0.5 + level, zc);
    }
  }

  _buildStep(i) {
    const g = new THREE.Group();
    g.userData.blockEntries = [];
    g.userData.obstacleEntries = [];
    const top = treadY(i * STEP_DEPTH);
    const zc = i * STEP_DEPTH + STEP_DEPTH / 2;
    const mesh = new THREE.Mesh(this._stepGeo, i % 2 === 0 ? this._matBlue : this._matOrange);
    mesh.position.set(0, top - 0.5, zc);
    g.add(mesh);
    const railMat = i % 2 === 0 ? this._railGreen : this._railPink;
    for (const sx of [-1, 1]) {
      const r = new THREE.Mesh(this._railGeo, railMat);
      r.position.set(sx * TRACK_HALF_WIDTH, top + 0.25, zc);
      g.add(r);
    }

    if (i > 6 && i % CASTLE_EVERY === 0) {
      this._buildCastle(g, top, zc);
    } else {
      // Spikes scale with level: ~(level + 1) traps spread across each level's steps.
      const level = Math.floor((i * STEP_DEPTH) / LEVEL_DISTANCE);
      const stepsPerLevel = LEVEL_DISTANCE / STEP_DEPTH;
      const spikeChance = (level + 1) / stepsPerLevel;
      if (i > 4 && Math.random() < spikeChance) {
        this._addSpike(g, top, zc);
      } else if (i > 3 && Math.random() < 0.6) {
        const s = 1.0 + Math.random() * 0.4;
        const bx = (Math.random() * 2 - 1) * (TRACK_HALF_WIDTH - 1.2);
        this._addBlock(g, bx, top + s / 2, zc, s);
      }
    }

    if (i > 0 && i % 8 === 0) {
      const isl = this.islandFor(i);
      const arch = new THREE.Mesh(
        new THREE.TorusGeometry(TRACK_HALF_WIDTH * 1.05, 0.2, 8, 24, Math.PI),
        new THREE.MeshStandardMaterial({ color: isl.arch, emissive: isl.arch, emissiveIntensity: 1.0 })
      );
      arch.position.set(0, top + 0.5, zc);
      g.add(arch);
    }
    this.root.add(g);
    this.steps.set(i, g);
  }

  // Clear everything so a new run rebuilds the track from the start.
  reset() {
    for (const [, g] of this.steps) this.root.remove(g);
    this.steps.clear();
    this.blocks.length = 0;
    this.obstacles.length = 0;
    this.lo = 0; this.hi = -1;
  }

  update(playerZ) {
    const center = stepIndex(playerZ);
    const ahead = 70, back = 12;
    const want = center + ahead;
    while (this.hi < want) { this.hi++; this._buildStep(this.hi); }
    const cutoff = center - back;
    while (this.lo < cutoff) {
      const g = this.steps.get(this.lo);
      if (g) {
        for (const e of g.userData.blockEntries) {
          const idx = this.blocks.indexOf(e);
          if (idx >= 0) this.blocks.splice(idx, 1);
        }
        for (const e of g.userData.obstacleEntries) {
          const idx = this.obstacles.indexOf(e);
          if (idx >= 0) this.obstacles.splice(idx, 1);
        }
        this.root.remove(g);
      }
      this.steps.delete(this.lo);
      this.lo++;
    }
  }

  // Idle "alive" wiggle for visible blocks.
  animate(t) {
    for (const b of this.blocks) {
      if (!b.alive) continue;
      const w = Math.sin(t * 3 + b.phase);
      b.mesh.rotation.z = w * 0.12;
      b.mesh.position.y = b.baseY + Math.abs(w) * 0.12;
    }
  }
}
