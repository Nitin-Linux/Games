import * as THREE from 'three';
import { RoomEnvironment } from './examples/RoomEnvironment.js';

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.setSize(innerWidth, innerHeight, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.1;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x2a1610);
scene.fog = new THREE.Fog(0x2a1610, 26, 70);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.35;

const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 120);
camera.position.set(0, 5, 14);
camera.lookAt(0, 1.5, 0);

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight, false);
});

scene.add(new THREE.HemisphereLight(0xff9a5c, 0x30180a, 0.7));
const sun = new THREE.DirectionalLight(0xff8845, 1.8);
sun.position.set(-14, 12, -8);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.bias = -0.0004;
Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 60 });
scene.add(sun);

function canvasTexture(draw, w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

const groundTex = canvasTexture((g, w, h) => {
  g.fillStyle = '#5e4426'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 2600; i++) {
    const v = Math.random();
    g.fillStyle = v > 0.7 ? 'rgba(30,70,25,0.35)' : v > 0.4 ? 'rgba(110,80,40,0.3)' : 'rgba(40,26,12,0.3)';
    g.fillRect(Math.random() * w, Math.random() * h, 3 + Math.random() * 5, 3 + Math.random() * 4);
  }
  g.strokeStyle = 'rgba(30,20,10,0.5)'; g.lineWidth = 2;
  for (let i = 0; i < 40; i++) {
    g.beginPath();
    const x = Math.random() * w, y = Math.random() * h;
    g.moveTo(x, y);
    g.quadraticCurveTo(x + 20, y + 10, x + 40, y + Math.random() * 20);
    g.stroke();
  }
}, 256, 256);
groundTex.wrapS = groundTex.wrapT = THREE.RepeatWrapping;
groundTex.repeat.set(10, 10);

const stoneTex = canvasTexture((g, w, h) => {
  g.fillStyle = '#4a4038'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1200; i++) {
    g.fillStyle = `rgba(${60 + Math.random() * 60},${50 + Math.random() * 50},${40 + Math.random() * 40},0.4)`;
    g.fillRect(Math.random() * w, Math.random() * h, 4, 4);
  }
}, 128, 128);
stoneTex.wrapS = stoneTex.wrapT = THREE.RepeatWrapping;

function stdMat(color, roughness, metalness, extra) {
  return new THREE.MeshStandardMaterial(Object.assign({ color, roughness: roughness === undefined ? 0.8 : roughness, metalness: metalness || 0 }, extra || {}));
}

const SKIN_BLUE = stdMat(0x3a5ba8, 0.55);
const SKIN_GREEN = stdMat(0x4a6b35, 0.6);
const SKIN_DARK = stdMat(0x5a4a3a, 0.6);
const DHOTI = stdMat(0xe8b923, 0.75);
const DHOTI_RED = stdMat(0x8a1a10, 0.8);
const ARMOR_GOLD = stdMat(0xc8961e, 0.35, 0.8);
const ARMOR_DARK = stdMat(0x2a2420, 0.6, 0.3);
const HAIR_M = stdMat(0x14100c, 0.5);
const BONE = stdMat(0xe8e2d0, 0.5);
const EYE_WHITE = new THREE.MeshStandardMaterial({ color: 0xf4f2ee, roughness: 0.25 });
const EYE_RED = new THREE.MeshBasicMaterial({ color: 0xff2020 });
const GOLD = stdMat(0xd4af37, 0.3, 0.85);
const WOOD = stdMat(0x6a4a28, 0.8);

const ARENA = 34;

const ground = new THREE.Mesh(new THREE.CircleGeometry(ARENA + 8, 40), stdMat(0xffffff, 0.9, 0, { map: groundTex }));
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const rockMat = stdMat(0xffffff, 0.9, 0, { map: stoneTex });
for (let i = 0; i < 26; i++) {
  const a = (i / 26) * Math.PI * 2;
  const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(1.6 + Math.random() * 1.8, 0), rockMat);
  rock.position.set(Math.cos(a) * (ARENA + 4), 0.6, Math.sin(a) * (ARENA + 4));
  rock.rotation.set(Math.random() * 3, Math.random() * 3, Math.random() * 3);
  rock.castShadow = true;
  scene.add(rock);
}

for (let i = 0; i < 14; i++) {
  const a = Math.random() * Math.PI * 2;
  const r = ARENA * (0.55 + Math.random() * 0.4);
  const trunk = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.4, 4.5, 7), WOOD);
  trunk.position.set(Math.cos(a) * r, 2.25, Math.sin(a) * r);
  trunk.castShadow = true;
  const crown = new THREE.Mesh(new THREE.IcosahedronGeometry(2.2 + Math.random(), 0), stdMat(0x2a4a18, 0.9));
  crown.position.set(trunk.position.x, 5.4, trunk.position.z);
  crown.castShadow = true;
  scene.add(trunk, crown);
}

const emberGeo = new THREE.BufferGeometry();
const emberCount = 200;
const emberPos = new Float32Array(emberCount * 3);
for (let i = 0; i < emberCount; i++) {
  emberPos[i * 3] = (Math.random() - 0.5) * 60;
  emberPos[i * 3 + 1] = Math.random() * 8;
  emberPos[i * 3 + 2] = (Math.random() - 0.5) * 60;
}
emberGeo.setAttribute('position', new THREE.BufferAttribute(emberPos, 3));
const embers = new THREE.Points(emberGeo, new THREE.PointsMaterial({ color: 0xff7733, size: 0.09, transparent: true, opacity: 0.7, depthWrite: false }));
scene.add(embers);

function capsule(r, len, mat) {
  const m = new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 3, 10), mat);
  m.castShadow = true;
  return m;
}
function sphere(r, mat, w, h) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, w || 12, h || 10), mat);
  m.castShadow = true;
  return m;
}
function boxMesh(w, h, d, mat) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
  m.castShadow = true;
  return m;
}

function makeWarrior(o) {
  const root = new THREE.Group();
  const refs = { group: root };
  const skin = o.skin, cloth = o.cloth;

  if (o.sareeLike) {
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.32, 0.92, 12), cloth);
    skirt.position.y = 0.46; skirt.castShadow = true;
    root.add(skirt);
    refs.legL = null; refs.legR = null;
  } else {
    const mkLeg = (side) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.095, 0.92, 0);
      const upper = capsule(0.066, 0.3, cloth); upper.position.y = -0.24;
      hip.add(upper);
      const knee = new THREE.Group(); knee.position.y = -0.46;
      const lower = capsule(0.055, 0.28, cloth); lower.position.y = -0.21;
      knee.add(lower);
      const foot = boxMesh(0.1, 0.07, 0.22, ARMOR_DARK); foot.position.set(0, -0.42, 0.045);
      knee.add(foot);
      hip.add(knee);
      root.add(hip);
      return { hip, knee };
    };
    refs.legL = mkLeg(-1); refs.legR = mkLeg(1);
  }

  const torso = new THREE.Group();
  torso.position.y = 0.98;
  root.add(torso);
  refs.torso = torso;
  const chest = capsule(0.15, 0.3, skin); chest.position.y = 0.24;
  torso.add(chest);
  const armor = boxMesh(0.42, 0.3, 0.3, o.armor || ARMOR_DARK); armor.position.y = 0.3;
  torso.add(armor);
  const belt = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.03, 6, 14), GOLD);
  belt.position.y = 0.05; belt.rotation.x = Math.PI / 2;
  torso.add(belt);
  const neck = capsule(0.045, 0.04, skin); neck.position.y = 0.47;
  torso.add(neck);

  const mkArm = (side) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.22, 0.42, 0);
    const upper = capsule(0.05, 0.22, skin); upper.position.y = -0.17;
    shoulder.add(upper);
    const elbow = new THREE.Group(); elbow.position.y = -0.33;
    const forearm = capsule(0.045, 0.2, skin); forearm.position.y = -0.15;
    elbow.add(forearm);
    const hand = sphere(0.05, skin, 10, 8); hand.position.y = -0.31;
    elbow.add(hand);
    shoulder.add(elbow);
    torso.add(shoulder);
    return { shoulder, elbow };
  };
  refs.armL = mkArm(-1);
  refs.armR = mkArm(1);

  const head = new THREE.Group();
  head.position.y = 0.58;
  torso.add(head);
  refs.head = head;
  const skull = sphere(0.115, skin, 14, 12); skull.position.y = 0.1;
  head.add(skull);
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.125, 14, 10, 0, Math.PI * 2, 0, 1.9), HAIR_M);
  hairCap.position.set(0, 0.112, -0.015); hairCap.rotation.x = -0.25;
  head.add(hairCap);
  if (o.tusks) {
    for (const side of [-1, 1]) {
      const tusk = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.06, 5), BONE);
      tusk.position.set(side * 0.045, 0.045, 0.105);
      tusk.rotation.x = Math.PI;
      head.add(tusk);
    }
  }
  if (o.horns) {
    for (const side of [-1, 1]) {
      const horn = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.14, 5), BONE);
      horn.position.set(side * 0.09, 0.2, -0.02);
      horn.rotation.z = side * -0.5;
      head.add(horn);
    }
  }
  const eyeMat = o.demon ? EYE_RED : EYE_WHITE;
  const eyeGeo = o.demon ? sphere(0.018, eyeMat, 6, 5) : sphere(0.021, eyeMat, 8, 6);
  const eL = eyeGeo.clone(); eL.position.set(-0.043, 0.115, 0.1);
  const eR = eyeGeo.clone(); eR.position.x = 0.043;
  head.add(eL, eR);
  if (!o.demon) {
    const pupL = sphere(0.011, new THREE.MeshBasicMaterial({ color: 0x14100c }), 6, 5); pupL.position.set(-0.043, 0.113, 0.117);
    const pupR = pupL.clone(); pupR.position.x = 0.043;
    head.add(pupL, pupR);
    refs.pupilMat = pupL.material;
    refs.pupils = [pupL, pupR];
  }
  if (o.crown) {
    const mukut = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.14, 10), GOLD);
    mukut.position.y = 0.24;
    head.add(mukut);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.015, 6, 14), GOLD);
    band.position.y = 0.15; band.rotation.x = Math.PI / 2;
    head.add(band);
  }
  refs.headGroup = head;
  return refs;
}

function addBow(refs) {
  const bow = new THREE.Group();
  const arc = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.014, 6, 20, Math.PI * 1.15), stdMat(0x8a5a28, 0.7));
  arc.rotation.z = Math.PI * 0.42;
  bow.add(arc);
  const tips = [-0.37, 0.37];
  const strGeo = new THREE.CylinderGeometry(0.004, 0.004, 0.74, 4);
  const str = new THREE.Mesh(strGeo, stdMat(0xe8e2d0, 0.6));
  str.position.y = 0;
  bow.add(str);
  bow.position.set(0, -0.31, 0.05);
  bow.rotation.z = Math.PI / 2;
  refs.armL.elbow.add(bow);
  refs.bow = bow;
}
function addGada(refs, big) {
  const gada = new THREE.Group();
  const handle = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.025, big ? 0.55 : 0.42, 6), WOOD);
  handle.position.y = big ? -0.28 : -0.21;
  gada.add(handle);
  const head = sphere(big ? 0.13 : 0.09, GOLD, 10, 8);
  head.position.y = big ? -0.6 : -0.46;
  gada.add(head);
  gada.position.y = -0.31;
  refs.armR.elbow.add(gada);
  refs.gada = gada;
}
function addQuiver(refs) {
  const q = boxMesh(0.09, 0.34, 0.09, stdMat(0x5a3a18, 0.8));
  q.position.set(-0.2, 0.25, -0.14);
  q.rotation.z = 0.35;
  refs.torso.add(q);
  for (let i = 0; i < 3; i++) {
    const arr = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.4, 4), WOOD);
    arr.position.set(-0.2 + i * 0.025, 0.48, -0.14);
    arr.rotation.z = 0.35;
    refs.torso.add(arr);
  }
}

const rama = makeWarrior({ skin: SKIN_BLUE, cloth: DHOTI, armor: ARMOR_GOLD, crown: true });
addBow(rama);
addQuiver(rama);
scene.add(rama.group);

const state = {
  mode: 'MENU',
  hp: 100, maxHp: 100,
  dharma: 0,
  score: 0, wave: 0,
  weapon: 'bow',
  player: { x: 0, z: 8, yaw: 0, phase: 0 },
  camYaw: 0, camPitch: -0.3,
  enemies: [], arrows: [], fireballs: [], particles: [],
  spawnQueue: 0, spawnTimer: 0, waveBreak: 2, boss: null,
  charge: 0, charging: false, fireCD: 0, meleeCD: 0, swingT: 0,
  stepT: 0, shake: 0,
  agneyastraReady: false
};

const input = { stick: null, jx: 0, jy: 0, keys: {}, fireHeld: false };

canvas.addEventListener('touchstart', e => {
  e.preventDefault();
  for (const t of e.changedTouches) {
    if (t.clientX < innerWidth * 0.45 && input.stick === null) {
      input.stick = t.identifier;
      const base = document.getElementById('stickBase');
      base.style.display = 'block';
      base.style.left = (t.clientX - 66) + 'px';
      base.style.top = (t.clientY - 66) + 'px';
      base.dataset.cx = t.clientX; base.dataset.cy = t.clientY;
    } else if (input.look === undefined) {
      input.look = t.identifier;
      input.lx = t.clientX; input.ly = t.clientY;
    }
  }
}, { passive: false });

canvas.addEventListener('touchmove', e => {
  e.preventDefault();
  for (const t of e.changedTouches) {
    if (t.identifier === input.stick) {
      const dx = t.clientX - (+document.getElementById('stickBase').dataset.cx);
      const dy = t.clientY - (+document.getElementById('stickBase').dataset.cy);
      const len = Math.hypot(dx, dy);
      const cl = Math.min(len, 56);
      let m = len > 0 ? cl / 56 : 0;
      const dz = 0.14;
      m = m < dz ? 0 : (m - dz) / (1 - dz);
      const nx = len ? dx / len : 0, ny = len ? dy / len : 0;
      document.getElementById('stickKnob').style.left = (44 + nx * cl) + 'px';
      document.getElementById('stickKnob').style.top = (44 + ny * cl) + 'px';
      input.jx = nx * m;
      input.jy = -ny * m;
    } else if (t.identifier === input.look) {
      state.camYaw -= (t.clientX - input.lx) * 0.006;
      state.camPitch = clamp(state.camPitch + (t.clientY - input.ly) * 0.004, -0.9, 0.35);
      input.lx = t.clientX; input.ly = t.clientY;
    }
  }
}, { passive: false });

function touchEnd(e) {
  for (const t of e.changedTouches) {
    if (t.identifier === input.stick) {
      input.stick = null; input.jx = 0; input.jy = 0;
      document.getElementById('stickBase').style.display = 'none';
      document.getElementById('stickKnob').style.left = '44px';
      document.getElementById('stickKnob').style.top = '44px';
    }
    if (t.identifier === input.look) input.look = undefined;
  }
}
canvas.addEventListener('touchend', touchEnd);
canvas.addEventListener('touchcancel', touchEnd);

let mouseDown = false;
canvas.addEventListener('mousedown', e => { mouseDown = true; input.lx = e.clientX; input.ly = e.clientY; });
addEventListener('mouseup', () => { mouseDown = false; });
addEventListener('mousemove', e => {
  if (!mouseDown) return;
  state.camYaw -= e.movementX * 0.005;
  state.camPitch = clamp(state.camPitch + e.movementY * 0.004, -0.9, 0.35);
});

addEventListener('keydown', e => {
  const k = e.key.toLowerCase();
  input.keys[k] = true;
  if (k === ' ') { input.fireHeld = true; e.preventDefault(); }
  if (k === 'e') doMelee();
  if (k === 'q') swapWeapon();
  if (k === '1') castPower('agneyastra');
  if (k === '2') castPower('vayavastra');
  if (k === '3') castPower('brahmastra');
});
addEventListener('keyup', e => {
  input.keys[e.key.toLowerCase()] = false;
  if (e.key === ' ') input.fireHeld = false;
});

const el = id => document.getElementById(id);
const ui = {
  hud: el('hud'), menu: el('menu'), over: el('over'),
  wave: el('wave'), score: el('score'), hpBar: el('hpBar'), dhBar: el('dhBar'),
  bossWrap: el('bossWrap'), bossBar: el('bossBar'),
  toast: el('toast'), weapon: el('weapon'), danger: el('danger'),
  fire: el('fire'), melee: el('melee'), swap: el('swap'),
  pw1: el('pw1'), pw2: el('pw2'), pw3: el('pw3'),
  overTitle: el('overTitle'), overSub: el('overSub'), scoreEnd: el('finalScore')
};

let toastTimer = null;
function showToast(msg, dur) {
  ui.toast.textContent = msg;
  ui.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ui.toast.classList.remove('show'), dur || 2200);
}

ui.fire.addEventListener('pointerdown', e => { e.preventDefault(); input.fireHeld = true; });
ui.fire.addEventListener('pointerup', () => { input.fireHeld = false; });
ui.fire.addEventListener('pointerleave', () => { input.fireHeld = false; });
ui.melee.addEventListener('pointerdown', e => { e.preventDefault(); doMelee(); });
ui.swap.addEventListener('pointerdown', e => { e.preventDefault(); swapWeapon(); });
ui.pw1.addEventListener('pointerdown', e => { e.preventDefault(); castPower('agneyastra'); });
ui.pw2.addEventListener('pointerdown', e => { e.preventDefault(); castPower('vayavastra'); });
ui.pw3.addEventListener('pointerdown', e => { e.preventDefault(); castPower('brahmastra'); });

function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
function lerpAngle(a, b, t) {
  let d = (b - a) % (Math.PI * 2);
  if (d > Math.PI) d -= Math.PI * 2;
  if (d < -Math.PI) d += Math.PI * 2;
  return a + d * t;
}
function dist2D(ax, az, bx, bz) { return Math.hypot(ax - bx, az - bz); }

function moveInput() {
  if (input.stick !== null) return { x: input.jx, y: input.jy, mag: Math.hypot(input.jx, input.jy) };
  let x = 0, y = 0;
  if (input.keys['w'] || input.keys['arrowup']) y += 1;
  if (input.keys['s'] || input.keys['arrowdown']) y -= 1;
  if (input.keys['d'] || input.keys['arrowright']) x += 1;
  if (input.keys['a'] || input.keys['arrowleft']) x -= 1;
  const mag = Math.hypot(x, y);
  return { x, y, mag: Math.min(mag, 1) };
}

function swapWeapon() {
  if (state.mode !== 'PLAY') return;
  state.weapon = state.weapon === 'bow' ? 'gada' : 'bow';
  ui.weapon.textContent = state.weapon === 'bow' ? '🏹 TEER-KAMAAN' : '🔱 GADA';
  AudioFX.swing();
  state.swingT = 0.3;
}

function spawnParticles(x, y, z, color, count, speed) {
  for (let i = 0; i < count; i++) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(0.06, 6, 5), new THREE.MeshBasicMaterial({ color, transparent: true }));
    m.position.set(x, y, z);
    scene.add(m);
    state.particles.push({
      mesh: m, life: 0.6,
      vx: (Math.random() - 0.5) * speed, vy: Math.random() * speed * 0.8, vz: (Math.random() - 0.5) * speed
    });
  }
}

function spawnArrow(x, y, z, dir, charge, divine) {
  const g = new THREE.Group();
  const shaft = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.014, 0.7, 5), WOOD);
  shaft.rotation.x = Math.PI / 2;
  g.add(shaft);
  const tip = new THREE.Mesh(new THREE.ConeGeometry(0.025, 0.09, 5), divine ? new THREE.MeshBasicMaterial({ color: 0xff7722 }) : GOLD);
  tip.position.z = 0.38; tip.rotation.x = Math.PI / 2;
  g.add(tip);
  if (divine) {
    const glow = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), new THREE.MeshBasicMaterial({ color: 0xffaa33, transparent: true, opacity: 0.6 }));
    glow.position.z = 0.3;
    g.add(glow);
  }
  g.position.set(x, y, z);
  scene.add(g);
  state.arrows.push({
    mesh: g, x, y, z,
    vx: dir.x * (10 + charge * 12), vy: dir.y * (10 + charge * 12) + charge * 1.2, vz: dir.z * (10 + charge * 12),
    dmg: 22 + charge * 38, divine: !!divine, life: 3
  });
}

function aimDir() {
  const f = { x: Math.sin(state.camYaw), z: Math.cos(state.camYaw) };
  let best = null, bestScore = 0.94;
  for (const e of state.enemies) {
    const dx = e.x - state.player.x, dz = e.z - state.player.z;
    const d = Math.hypot(dx, dz);
    if (d < 1.5) continue;
    const dot = (dx / d) * f.x + (dz / d) * f.z;
    if (dot > bestScore) { bestScore = dot; best = e; }
  }
  if (state.boss) {
    const dx = state.boss.x - state.player.x, dz = state.boss.z - state.player.z;
    const d = Math.hypot(dx, dz);
    if (d > 1.5) {
      const dot = (dx / d) * f.x + (dz / d) * f.z;
      if (dot > bestScore) best = state.boss;
    }
  }
  if (best) {
    const dx = best.x - state.player.x, dy = 1.1, dz = best.z - state.player.z;
    const l = Math.hypot(dx, dy, dz);
    return { x: dx / l, y: dy / l, z: dz / l };
  }
  return { x: f.x, y: Math.sin(-state.camPitch) * 0.6, z: f.z };
}

function releaseArrow() {
  const charge = state.charge;
  const dir = aimDir();
  const p = state.player;
  spawnArrow(p.x + dir.x * 0.5, 1.25 + dir.y * 0.5, p.z + dir.z * 0.5, dir, charge, state.agneyastraReady);
  if (state.agneyastraReady) {
    state.agneyastraReady = false;
    ui.pw1.classList.remove('ready');
  }
  AudioFX.bowRelease();
  state.charge = 0;
  state.fireCD = 0.35;
  state.swingT = 0.25;
}

function doMelee() {
  if (state.mode !== 'PLAY' || state.meleeCD > 0) return;
  state.meleeCD = 0.6;
  state.swingT = 0.35;
  AudioFX.swing();
  const f = fwdXZ(state.player.yaw);
  const hitIn = (e) => {
    const d = dist2D(e.x, e.z, state.player.x, state.player.z);
    const ang = Math.atan2(e.x - state.player.x, e.z - state.player.z);
    let diff = Math.abs(ang - state.player.yaw) % (Math.PI * 2);
    if (diff > Math.PI) diff = Math.PI * 2 - diff;
    return d < 2.3 && diff < 1.2;
  };
  let hitAny = false;
  for (const e of state.enemies) {
    if (hitIn(e)) { damageEnemy(e, 45); hitAny = true; }
  }
  if (state.boss && hitIn(state.boss)) { damageBoss(30); hitAny = true; }
  if (hitAny) { AudioFX.hit(); state.dharma = Math.min(100, state.dharma + 2); }
}

function fwdXZ(a) { return { x: Math.sin(a), z: Math.cos(a) }; }

function castPower(type) {
  if (state.mode !== 'PLAY') return;
  if (type === 'agneyastra' && state.dharma >= 30) {
    state.dharma -= 30;
    state.agneyastraReady = true;
    ui.pw1.classList.add('ready');
    showToast('🔥 AGNEYASTRA ready — agla teer jalega!', 1800);
    AudioFX.divine();
  } else if (type === 'vayavastra' && state.dharma >= 50) {
    state.dharma -= 50;
    AudioFX.boom();
    spawnParticles(state.player.x, 1.2, state.player.z, 0x88ccff, 26, 9);
    state.shake = 0.5;
    for (const e of state.enemies) {
      const d = dist2D(e.x, e.z, state.player.x, state.player.z);
      if (d < 7) {
        const dx = (e.x - state.player.x) / d, dz = (e.z - state.player.z) / d;
        e.x += dx * 4; e.z += dz * 4;
        damageEnemy(e, 55);
      }
    }
    if (state.boss && dist2D(state.boss.x, state.boss.z, state.player.x, state.player.z) < 8) damageBoss(40);
    showToast('🌪️ VAYAVASTRA!', 1500);
  } else if (type === 'brahmastra' && state.dharma >= 100) {
    state.dharma = 0;
    AudioFX.divine();
    AudioFX.boom();
    state.shake = 1.2;
    spawnParticles(state.player.x, 2, state.player.z, 0xffdd66, 60, 14);
    for (const e of state.enemies.slice()) {
      if (dist2D(e.x, e.z, state.player.x, state.player.z) < 14) damageEnemy(e, 999);
    }
    if (state.boss) damageBoss(150);
    showToast('✨ BRAHMASTRA! Sarvanaashak!', 2200);
  }
  updatePowerButtons();
}

function updatePowerButtons() {
  ui.pw1.classList.toggle('ready', state.dharma >= 30 || state.agneyastraReady);
  ui.pw2.classList.toggle('ready', state.dharma >= 50);
  ui.pw3.classList.toggle('ready', state.dharma >= 100);
}

function damageEnemy(e, dmg) {
  e.hp -= dmg;
  e.punch = 0.2;
  spawnParticles(e.x, 1.2, e.z, 0xff5533, 5, 4);
  if (e.hp <= 0) {
    spawnParticles(e.x, 1.1, e.z, 0xffcc44, 14, 6);
    scene.remove(e.refs.group);
    state.enemies.splice(state.enemies.indexOf(e), 1);
    state.dharma = Math.min(100, state.dharma + 8);
    state.score += 100;
    AudioFX.monster();
    updatePowerButtons();
  }
}

function damageBoss(dmg) {
  const b = state.boss;
  if (!b) return;
  b.hp -= dmg;
  b.punch = 0.2;
  state.score += dmg;
  spawnParticles(b.x, 1.6, b.z, 0xff5533, 6, 4);
  if (b.hp <= b.maxHp * 0.75 && !b.spawned75) {
    b.spawned75 = true;
    spawnRakshasas(3);
    showToast('Ravana rakshasa bula raha hai!', 1800);
  }
  if (b.hp <= b.maxHp * 0.4 && !b.spawned40) {
    b.spawned40 = true;
    spawnRakshasas(4);
    showToast('Ravana krodhit hai!', 1800);
  }
  if (b.hp <= 0) {
    AudioFX.victory();
    AudioFX.boom();
    state.shake = 1;
    spawnParticles(b.x, 2, b.z, 0xffdd66, 50, 12);
    scene.remove(b.refs.group);
    state.score += 1500;
    state.boss = null;
    ui.bossWrap.classList.add('hidden');
    showToast('👑 RAVANA VADH! Jai Shri Ram!', 3000);
  }
}

function spawnRakshasa(type) {
  const a = Math.random() * Math.PI * 2;
  const r = ARENA - 3;
  const refs = makeWarrior(type === 'archer'
    ? { skin: SKIN_DARK, cloth: DHOTI_RED, armor: ARMOR_DARK, demon: true, tusks: true }
    : { skin: SKIN_GREEN, cloth: DHOTI_RED, armor: ARMOR_DARK, demon: true, tusks: true, horns: true });
  addGada(refs, false);
  refs.group.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
  refs.group.scale.setScalar(type === 'brute' ? 1.25 : 1);
  scene.add(refs.group);
  const e = {
    refs, x: refs.group.position.x, z: refs.group.position.z, yaw: 0,
    hp: type === 'brute' ? 90 : type === 'archer' ? 50 : 65,
    speed: type === 'brute' ? 1.6 : type === 'archer' ? 1.3 : 2.4,
    type, phase: Math.random() * 6, atkCD: Math.random() + 1, punch: 0
  };
  state.enemies.push(e);
}

function spawnRakshasas(n) {
  for (let i = 0; i < n; i++) {
    const r = Math.random();
    spawnRakshasa(r < 0.25 && state.wave >= 3 ? 'archer' : r < 0.4 && state.wave >= 4 ? 'brute' : 'melee');
  }
}

function spawnBoss() {
  const refs = makeWarrior({ skin: SKIN_GREEN, cloth: DHOTI_RED, armor: ARMOR_GOLD, demon: true, tusks: true, crown: true, sareeLike: false });
  addGada(refs, true);
  for (let i = 0; i < 9; i++) {
    const ang = (i / 8) * Math.PI - Math.PI / 2;
    const extraHead = sphere(0.075, SKIN_GREEN, 10, 8);
    extraHead.position.set(Math.sin(ang) * 0.22, 0.1 + Math.cos(ang * 2) * 0.06, -Math.cos(ang) * 0.14);
    refs.headGroup.add(extraHead);
  }
  refs.group.position.set(0, 0, -ARENA + 6);
  refs.group.scale.setScalar(1.7);
  scene.add(refs.group);
  state.boss = {
    refs, x: refs.group.position.x, z: refs.group.position.z, yaw: 0,
    hp: 350 + state.wave * 40, maxHp: 350 + state.wave * 40,
    speed: 1.7, phase: 0, atkCD: 2, punch: 0, fireCD: 2
  };
  ui.bossWrap.classList.remove('hidden');
  AudioFX.horn();
  showToast('👑 RAVANA aagaya! Uska sar grahan karo!', 3000);
}

function nextWave() {
  state.wave++;
  AudioFX.conch();
  if (state.wave % 5 === 0) {
    spawnBoss();
  } else {
    state.spawnQueue = 3 + state.wave * 2;
    state.spawnTimer = 0.5;
    showToast('🌅 WAVE ' + state.wave + ' — ' + state.spawnQueue + ' rakshasa aa rahe hain!', 2500);
  }
  ui.wave.textContent = '⚔️ WAVE ' + state.wave;
  if (state.wave > 1) {
    state.hp = Math.min(state.maxHp, state.hp + 20);
    showToast(state.wave % 5 === 0 ? 'BOSS WAVE!' : 'Wave clear! +20 HP', 1600);
  }
}

function updatePlayer(dt) {
  const p = state.player;
  const mi = moveInput();
  if (mi.mag > 0.05) {
    const speed = 3.4 + 2.6 * mi.mag;
    const c = Math.cos(state.camYaw), s = Math.sin(state.camYaw);
    let dx = s * mi.y + c * mi.x;
    let dz = c * mi.y - s * mi.x;
    const l = Math.hypot(dx, dz) || 1;
    dx /= l; dz /= l;
    p.x += dx * speed * dt;
    p.z += dz * speed * dt;
    const r = Math.hypot(p.x, p.z);
    if (r > ARENA) { p.x *= ARENA / r; p.z *= ARENA / r; }
    p.yaw = lerpAngle(p.yaw, Math.atan2(dx, dz), 0.25);
    p.phase += dt * speed * 2.4;
    state.stepT -= dt * speed;
    if (state.stepT <= 0) state.stepT = 0.55;
  }
  if (input.fireHeld && state.weapon === 'bow' && state.fireCD <= 0) {
    if (state.charge === 0) AudioFX.bowDraw();
    state.charge = Math.min(1, state.charge + dt / 1.1);
  } else if (state.charge > 0 && state.weapon === 'bow') {
    if (state.fireCD <= 0) releaseArrow();
    else state.charge = 0;
  }
  state.fireCD = Math.max(0, state.fireCD - dt);
  state.meleeCD = Math.max(0, state.meleeCD - dt);
  state.swingT = Math.max(0, state.swingT - dt);
  if (input.fireHeld && state.weapon === 'gada' && state.meleeCD <= 0) doMelee();
}

function updateEnemies(dt) {
  const p = state.player;
  for (const e of state.enemies) {
    const dx = p.x - e.x, dz = p.z - e.z;
    const d = Math.hypot(dx, dz) || 1;
    e.yaw = lerpAngle(e.yaw, Math.atan2(dx, dz), 0.1);
    e.punch = Math.max(0, e.punch - dt);
    const range = e.type === 'archer' ? 9 : 1.7;
    if (d > range) {
      e.x += (dx / d) * e.speed * dt;
      e.z += (dz / d) * e.speed * dt;
      e.phase += dt * e.speed * 2.4;
    } else {
      e.atkCD -= dt;
      if (e.atkCD <= 0) {
        e.atkCD = e.type === 'archer' ? 2.8 : 1.4;
        if (e.type === 'archer') {
          const l = Math.hypot(dx, 0.3, dz);
          const m = new THREE.Mesh(new THREE.SphereGeometry(0.1, 6, 5), new THREE.MeshBasicMaterial({ color: 0x88ff44 }));
          m.position.set(e.x, 1.3, e.z);
          scene.add(m);
          state.fireballs.push({ mesh: m, x: e.x, y: 1.3, z: e.z, vx: dx / l * 8, vy: 0.3 / l * 8, vz: dz / l * 8, dmg: 8, life: 3, enemy: true });
        } else {
          if (d < 2.1) hurtPlayer(e.type === 'brute' ? 14 : 9);
          AudioFX.swing();
        }
      }
    }
    e.refs.group.position.set(e.x, 0, e.z);
    e.refs.group.rotation.y = e.yaw;
    e.refs.group.scale.setScalar((e.type === 'brute' ? 1.25 : 1) * (1 + e.punch * 0.5));
    if (e.refs.legL) {
      e.refs.legL.hip.rotation.x = Math.sin(e.phase) * 0.55;
      e.refs.legR.hip.rotation.x = Math.sin(e.phase + Math.PI) * 0.55;
      e.refs.legL.knee.rotation.x = Math.max(0, Math.sin(e.phase + 2.2)) * -0.7;
      e.refs.legR.knee.rotation.x = Math.max(0, Math.sin(e.phase + 2.2 + Math.PI)) * -0.7;
    }
    e.refs.armL.shoulder.rotation.x = Math.sin(e.phase + Math.PI) * 0.4 - 0.05;
    e.refs.armR.shoulder.rotation.x = Math.sin(e.phase) * 0.4 - 0.05;
  }
  const b = state.boss;
  if (b) {
    const dx = p.x - b.x, dz = p.z - b.z;
    const d = Math.hypot(dx, dz) || 1;
    b.yaw = lerpAngle(b.yaw, Math.atan2(dx, dz), 0.08);
    b.punch = Math.max(0, b.punch - dt);
    if (d > 2.6) {
      b.x += (dx / d) * b.speed * dt;
      b.z += (dz / d) * b.speed * dt;
      b.phase += dt * b.speed * 2;
    } else {
      b.atkCD -= dt;
      if (b.atkCD <= 0) {
        b.atkCD = 1.8;
        if (d < 3.4) hurtPlayer(20);
        AudioFX.boom();
        state.shake = 0.4;
      }
    }
    b.fireCD -= dt;
    if (b.fireCD <= 0 && d > 4) {
      b.fireCD = 2.2;
      const l = Math.hypot(dx, 0.2, dz);
      const m = new THREE.Mesh(new THREE.SphereGeometry(0.18, 8, 6), new THREE.MeshBasicMaterial({ color: 0xff5522 }));
      m.position.set(b.x, 1.8, b.z);
      scene.add(m);
      state.fireballs.push({ mesh: m, x: b.x, y: 1.8, z: b.z, vx: dx / l * 9, vy: 0.2 / l * 9, vz: dz / l * 9, dmg: 14, life: 4, enemy: true });
      AudioFX.monster();
    }
    b.refs.group.position.set(b.x, 0, b.z);
    b.refs.group.rotation.y = b.yaw;
    b.refs.group.scale.setScalar(1.7 * (1 + b.punch * 0.4));
    animLegs(b.refs, b.phase);
    ui.bossBar.style.width = clamp(b.hp / b.maxHp * 100, 0, 100) + '%';
  }
}

function animLegs(refs, phase) {
  if (refs.legL) {
    refs.legL.hip.rotation.x = Math.sin(phase) * 0.5;
    refs.legR.hip.rotation.x = Math.sin(phase + Math.PI) * 0.5;
    refs.legL.knee.rotation.x = Math.max(0, Math.sin(phase + 2.2)) * -0.7;
    refs.legR.knee.rotation.x = Math.max(0, Math.sin(phase + 2.2 + Math.PI)) * -0.7;
  }
  refs.armL.shoulder.rotation.x = Math.sin(phase + Math.PI) * 0.35 - 0.05;
  refs.armR.shoulder.rotation.x = Math.sin(phase) * 0.35 - 0.05;
}

function hurtPlayer(dmg) {
  if (state.mode !== 'PLAY') return;
  state.hp -= dmg;
  state.shake = Math.max(state.shake, 0.4);
  AudioFX.hurt();
  spawnParticles(state.player.x, 1.3, state.player.z, 0xff2222, 8, 5);
  if (state.hp <= 0) {
    state.hp = 0;
    endGame();
  }
}

function updateProjectiles(dt) {
  for (let i = state.arrows.length - 1; i >= 0; i--) {
    const a = state.arrows[i];
    a.vy -= 5 * dt;
    a.x += a.vx * dt; a.y += a.vy * dt; a.z += a.vz * dt;
    a.life -= dt;
    a.mesh.position.set(a.x, a.y, a.z);
    a.mesh.lookAt(a.x + a.vx, a.y + a.vy, a.z + a.vz);
    let dead = a.life <= 0 || a.y < 0.02 || Math.hypot(a.x, a.z) > ARENA + 8;
    if (!dead) {
      for (const e of state.enemies) {
        if (dist2D(e.x, e.z, a.x, a.z) < 0.55 && a.y < 2) {
          damageEnemy(e, a.dmg);
          AudioFX.hit();
          state.dharma = Math.min(100, state.dharma + 2);
          state.score += 10;
          dead = true;
          break;
        }
      }
      if (!dead && state.boss && dist2D(state.boss.x, state.boss.z, a.x, a.z) < 1 && a.y < 3.2) {
        damageBoss(a.dmg);
        AudioFX.hit();
        dead = true;
      }
    }
    if (dead) {
      if (a.divine) {
        AudioFX.boom();
        state.shake = Math.max(state.shake, 0.4);
        spawnParticles(a.x, Math.max(0.4, a.y), a.z, 0xff7722, 22, 8);
        for (const e of state.enemies.slice()) {
          if (dist2D(e.x, e.z, a.x, a.z) < 3) damageEnemy(e, 60);
        }
        if (state.boss && dist2D(state.boss.x, state.boss.z, a.x, a.z) < 3.5) damageBoss(50);
      }
      scene.remove(a.mesh);
      state.arrows.splice(i, 1);
    }
  }
  for (let i = state.fireballs.length - 1; i >= 0; i--) {
    const f = state.fireballs[i];
    f.x += f.vx * dt; f.y += f.vy * dt; f.z += f.vz * dt;
    f.life -= dt;
    f.mesh.position.set(f.x, f.y, f.z);
    let dead = f.life <= 0 || f.y < 0.05;
    if (!dead && dist2D(f.x, f.z, state.player.x, state.player.z) < 0.6 && f.y < 1.8) {
      hurtPlayer(f.dmg);
      dead = true;
    }
    if (dead) {
      spawnParticles(f.x, f.y, f.z, f.enemy ? 0x88ff44 : 0xff5522, 6, 3);
      scene.remove(f.mesh);
      state.fireballs.splice(i, 1);
    }
  }
  for (let i = state.particles.length - 1; i >= 0; i--) {
    const pt = state.particles[i];
    pt.life -= dt;
    pt.vy -= 6 * dt;
    pt.mesh.position.x += pt.vx * dt;
    pt.mesh.position.y += pt.vy * dt;
    pt.mesh.position.z += pt.vz * dt;
    pt.mesh.scale.setScalar(Math.max(0.01, pt.life * 1.6));
    pt.mesh.material.opacity = clamp(pt.life * 2, 0, 1);
    if (pt.life <= 0) {
      scene.remove(pt.mesh);
      state.particles.splice(i, 1);
    }
  }
}

function updateWaves(dt) {
  if (state.boss) return;
  if (state.spawnQueue > 0) {
    state.spawnTimer -= dt;
    if (state.spawnTimer <= 0) {
      state.spawnTimer = 0.8;
      state.spawnQueue--;
      let type = 'melee';
      const r = Math.random();
      if (state.wave >= 3 && r < 0.28) type = 'archer';
      else if (state.wave >= 4 && r < 0.45) type = 'brute';
      spawnRakshasa(type);
    }
  } else if (state.enemies.length === 0) {
    state.waveBreak -= dt;
    if (state.waveBreak <= 0) {
      state.waveBreak = 3;
      nextWave();
    }
  }
}

function update(dt) {
  updatePlayer(dt);
  updateEnemies(dt);
  updateProjectiles(dt);
  updateWaves(dt);
  state.shake = Math.max(0, state.shake - dt);
  ui.hpBar.style.width = clamp(state.hp / state.maxHp * 100, 0, 100) + '%';
  ui.dhBar.style.width = state.dharma + '%';
  ui.score.textContent = '🏁 ' + state.score;
  ui.danger.style.opacity = clamp((1 - state.hp / state.maxHp) * 0.7, 0, 0.7);
  const camF = fwdXZ(state.camYaw);
  const tx = state.player.x - camF.x * 5, tz = state.player.z - camF.z * 5;
  camera.position.lerp(new THREE.Vector3(tx, 3.1, tz), 0.14);
  if (state.shake > 0) {
    const s = state.shake * 0.15;
    camera.position.x += (Math.random() - 0.5) * s;
    camera.position.y += (Math.random() - 0.5) * s;
  }
  camera.lookAt(state.player.x, 1.3, state.player.z);
}

function renderScene(t) {
  const p = state.player;
  rama.group.position.set(p.x, 0, p.z);
  rama.group.rotation.y = p.yaw;
  animLegs(rama, p.phase);
  if (state.weapon === 'bow') {
    rama.armL.shoulder.rotation.x = -1.3;
    rama.armL.elbow.rotation.x = -0.4;
    const c = state.charge;
    rama.armR.shoulder.rotation.x = -0.6 - c * 0.7;
    rama.armR.elbow.rotation.x = -1.4 - c * 0.6;
    rama.bow.scale.setScalar(1);
  } else {
    const swing = state.swingT > 0 ? Math.sin((0.35 - state.swingT) / 0.35 * Math.PI) : 0;
    rama.armR.shoulder.rotation.x = -1.8 + swing * 2.6;
    rama.armR.elbow.rotation.x = -0.3;
    rama.armL.shoulder.rotation.x = -0.3;
    rama.armL.elbow.rotation.x = -0.9;
  }
  embers.rotation.y = t / 20000;
  embers.position.y = Math.sin(t / 3000) * 0.4;
  renderer.render(scene, camera);
}

function endGame() {
  state.mode = 'OVER';
  AudioFX.death();
  ui.hud.classList.add('hidden');
  ui.over.classList.remove('hidden');
  ui.overTitle.textContent = 'VEERGATI 💀';
  ui.overSub.textContent = 'Wave ' + state.wave + ' tak lade... Ravana abhi zinda hai.';
  let hi = 0;
  try {
    hi = parseInt(localStorage.getItem('ry_hiscore') || '0', 10);
    if (state.score > hi) { hi = state.score; localStorage.setItem('ry_hiscore', String(state.score)); }
  } catch (e) {}
  ui.scoreEnd.textContent = 'SCORE: ' + state.score + ' | HIGH: ' + hi;
}

let lastT = performance.now();
function loop(now) {
  const dt = clamp((now - lastT) / 1000, 0, 0.05);
  lastT = now;
  if (state.mode === 'PLAY') update(dt);
  if (state.mode !== 'OVER') renderScene(now);
  requestAnimationFrame(loop);
}

el('playBtn').addEventListener('click', () => {
  AudioFX.init();
  AudioFX.conch();
  ui.menu.classList.add('hidden');
  ui.hud.classList.remove('hidden');
  state.mode = 'PLAY';
  nextWave();
  updatePowerButtons();
});

el('restartBtn').addEventListener('click', () => location.reload());

requestAnimationFrame(loop);
