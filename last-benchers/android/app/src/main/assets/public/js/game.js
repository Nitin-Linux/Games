import * as THREE from 'three';
import { RoomEnvironment } from './examples/RoomEnvironment.js';

const canvas = document.getElementById('c');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
renderer.setSize(innerWidth, innerHeight, false);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.05;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x2b2e3a);
scene.fog = new THREE.Fog(0x2b2e3a, 30, 60);

const pmrem = new THREE.PMREMGenerator(renderer);
scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
scene.environmentIntensity = 0.45;

const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 100);
camera.position.set(0, 3.4, 13.5);
camera.lookAt(0, 1, -2);

addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight, false);
});

scene.add(new THREE.HemisphereLight(0xfff2dd, 0x5a5248, 0.55));
const sun = new THREE.DirectionalLight(0xffe4b8, 2.2);
sun.position.set(12, 13, 5);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.bias = -0.0004;
Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 16, bottom: -16, near: 1, far: 45 });
scene.add(sun);

function canvasTexture(draw, w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const tx = new THREE.CanvasTexture(c);
  tx.colorSpace = THREE.SRGBColorSpace;
  return tx;
}

const floorTex = canvasTexture((g, w, h) => {
  for (let x = 0; x < 4; x++) for (let y = 0; y < 4; y++) {
    const v = 200 + Math.floor(Math.random() * 26);
    g.fillStyle = `rgb(${v},${v - 14},${v - 42})`;
    g.fillRect(x * 64, y * 64, 64, 64);
  }
  g.strokeStyle = 'rgba(90,80,62,0.85)'; g.lineWidth = 2;
  for (let i = 0; i <= 4; i++) {
    g.beginPath(); g.moveTo(i * 64, 0); g.lineTo(i * 64, h); g.stroke();
    g.beginPath(); g.moveTo(0, i * 64); g.lineTo(w, i * 64); g.stroke();
  }
  for (let i = 0; i < 900; i++) {
    g.fillStyle = `rgba(60,52,40,${Math.random() * 0.06})`;
    g.fillRect(Math.random() * w, Math.random() * h, 2, 2);
  }
}, 256, 256);
floorTex.wrapS = floorTex.wrapT = THREE.RepeatWrapping;
floorTex.repeat.set(7, 4.5);

const woodTex = canvasTexture((g, w, h) => {
  g.fillStyle = '#a5713d'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 60; i++) {
    g.strokeStyle = `rgba(70,42,18,${0.12 + Math.random() * 0.2})`;
    g.lineWidth = 1 + Math.random() * 2;
    g.beginPath();
    const y0 = Math.random() * h;
    g.moveTo(0, y0);
    g.bezierCurveTo(w * 0.3, y0 + (Math.random() - 0.5) * 14, w * 0.6, y0 + (Math.random() - 0.5) * 14, w, y0 + (Math.random() - 0.5) * 10);
    g.stroke();
  }
}, 256, 256);
woodTex.wrapS = woodTex.wrapT = THREE.RepeatWrapping;

const wallTex = canvasTexture((g, w, h) => {
  g.fillStyle = '#ded6c4'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 1400; i++) {
    const v = Math.random() * 0.05;
    g.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${v})` : `rgba(60,50,40,${v})`;
    g.fillRect(Math.random() * w, Math.random() * h, 2, 2);
  }
}, 128, 128);
wallTex.wrapS = wallTex.wrapT = THREE.RepeatWrapping;
wallTex.repeat.set(8, 2);

const boardTex = canvasTexture((g, w, h) => {
  g.fillStyle = '#1d4030'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 800; i++) {
    g.fillStyle = `rgba(255,255,255,${Math.random() * 0.03})`;
    g.fillRect(Math.random() * w, Math.random() * h, 2, 2);
  }
  g.strokeStyle = '#8a6b3a'; g.lineWidth = 10; g.strokeRect(5, 5, w - 10, h - 10);
  g.fillStyle = '#f0efe6';
  g.font = 'bold 46px Georgia';
  g.fillText('MATHEMATICS  EXAM', 56, 64);
  g.font = '26px Georgia';
  g.fillText('Time: 3 hours', 60, 104);
  g.strokeStyle = 'rgba(240,239,230,0.85)'; g.lineWidth = 2;
  g.beginPath(); g.moveTo(60, 76); g.lineTo(360, 76); g.stroke();
  g.font = '23px Georgia';
  g.fillText('Q1. x + 7 = 15  =>  x = ?', 390, 98);
  g.fillText('Q2. sin30 + cos60 = ?', 390, 132);
}, 640, 180);

const posterTex = canvasTexture((g, w, h) => {
  g.fillStyle = '#c0392b'; g.fillRect(0, 0, w, h);
  g.fillStyle = '#fff';
  g.font = 'bold 30px Georgia'; g.textAlign = 'center';
  g.fillText('EXAM RULES', w / 2, 44);
  g.font = '20px Georgia';
  g.fillText('NO CHEATING!', w / 2, 86);
  g.fillText('FARRE = RUSTICATION', w / 2, 116);
  g.fillText('KEEP SILENT', w / 2, 146);
}, 256, 170);

const markerTex = canvasTexture((g, w, h) => {
  g.fillStyle = '#ffcf5c';
  g.beginPath();
  g.moveTo(w / 2, 4); g.lineTo(w - 6, h / 2); g.lineTo(w / 2, h - 4); g.lineTo(6, h / 2);
  g.closePath(); g.fill();
  g.fillStyle = '#7a4a00';
  g.font = 'bold 34px Georgia'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText('!', w / 2, h / 2 + 2);
}, 64, 64);

function stdMat(color, roughness, metalness, extra) {
  return new THREE.MeshStandardMaterial(Object.assign({ color, roughness: roughness === undefined ? 0.8 : roughness, metalness: metalness || 0 }, extra || {}));
}

const SKIN = stdMat(0xd9a066, 0.55);
const HAIR = stdMat(0x241c16, 0.5);
const SHIRT = stdMat(0xeef0f2, 0.85);
const PANTS = stdMat(0x2a3b55, 0.85);
const SHOES = stdMat(0x1c1c20, 0.5);
const SAREE = stdMat(0x6e1423, 0.75);
const SAREE_DARK = stdMat(0x520c1a, 0.75);
const EYE_WHITE_MAT = new THREE.MeshStandardMaterial({ color: 0xf4f2ee, roughness: 0.25 });
const TEETH = stdMat(0x8a4438, 0.6);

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

function makeHuman(o) {
  const root = new THREE.Group();
  const refs = { group: root };

  const shirtMat = o.shirt, pantsMat = o.pants;

  if (o.saree) {
    const skirt = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.32, 0.92, 12), pantsMat);
    skirt.position.y = 0.46;
    skirt.castShadow = true;
    root.add(skirt);
    const pallu = boxMesh(0.16, 0.62, 0.03, pantsMat);
    pallu.position.set(-0.06, 1.2, 0.14);
    pallu.rotation.z = 0.18;
    root.add(pallu);
    refs.legL = null; refs.legR = null;
  } else {
    const mkLeg = (side) => {
      const hip = new THREE.Group();
      hip.position.set(side * 0.095, 0.92, 0);
      const upper = capsule(0.066, 0.3, pantsMat);
      upper.position.y = -0.24;
      hip.add(upper);
      const knee = new THREE.Group();
      knee.position.y = -0.46;
      const lower = capsule(0.055, 0.28, o.shorts ? SKIN : pantsMat);
      lower.position.y = -0.21;
      knee.add(lower);
      const shoe = boxMesh(0.1, 0.07, 0.22, SHOES);
      shoe.position.set(0, -0.42, 0.045);
      knee.add(shoe);
      hip.add(knee);
      root.add(hip);
      return { hip, knee };
    };
    const L = mkLeg(-1), R = mkLeg(1);
    refs.legL = L; refs.legR = R;
  }

  const torso = new THREE.Group();
  torso.position.y = 0.98;
  root.add(torso);
  refs.torso = torso;

  const chest = capsule(0.145, 0.3, shirtMat);
  chest.position.y = 0.24;
  torso.add(chest);
  if (o.saree) {
    const waist = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.17, 0.22, 12), pantsMat);
    waist.position.y = 0.02;
    waist.castShadow = true;
    torso.add(waist);
  }
  const neck = capsule(0.045, 0.04, SKIN);
  neck.position.y = 0.47;
  torso.add(neck);

  const mkArm = (side) => {
    const shoulder = new THREE.Group();
    shoulder.position.set(side * 0.21, 0.42, 0);
    const upper = capsule(0.05, 0.22, shirtMat);
    upper.position.y = -0.17;
    shoulder.add(upper);
    const elbow = new THREE.Group();
    elbow.position.y = -0.33;
    const forearm = capsule(0.042, 0.2, o.fullSleeve ? shirtMat : SKIN);
    forearm.position.y = -0.15;
    elbow.add(forearm);
    const hand = sphere(0.05, SKIN, 10, 8);
    hand.position.y = -0.31;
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

  const skull = sphere(0.115, SKIN, 14, 12);
  skull.position.y = 0.1;
  head.add(skull);
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.125, 14, 10, 0, Math.PI * 2, 0, 1.9), HAIR);
  hairCap.position.set(0, 0.112, -0.015);
  hairCap.rotation.x = -0.25;
  hairCap.castShadow = true;
  head.add(hairCap);
  if (o.bun) {
    const bun = sphere(0.06, HAIR, 10, 8);
    bun.position.set(0, 0.16, -0.1);
    head.add(bun);
  }
  const pupilMat = new THREE.MeshBasicMaterial({ color: 0x1a120c });
  const eyeL = sphere(0.021, EYE_WHITE_MAT, 8, 6);
  eyeL.position.set(-0.043, 0.115, 0.1);
  const eyeR = eyeL.clone();
  eyeR.position.x = 0.043;
  const pupL = sphere(0.011, pupilMat, 6, 5);
  pupL.position.set(-0.043, 0.113, 0.117);
  const pupR = pupL.clone();
  pupR.position.x = 0.043;
  head.add(eyeL, eyeR, pupL, pupR);
  refs.pupils = [pupL, pupR];
  refs.pupilMat = pupilMat;
  const browL = boxMesh(0.05, 0.013, 0.012, HAIR);
  browL.position.set(-0.043, 0.155, 0.104);
  const browR = browL.clone();
  browR.position.x = 0.043;
  head.add(browL, browR);
  const nose = boxMesh(0.028, 0.05, 0.035, SKIN);
  nose.position.set(0, 0.085, 0.112);
  head.add(nose);
  const mouth = boxMesh(0.05, 0.012, 0.01, TEETH);
  mouth.position.set(0, 0.028, 0.108);
  head.add(mouth);

  if (o.glasses) {
    const rim = stdMat(0x2c2c30, 0.35, 0.6);
    const gL = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.004, 6, 14), rim);
    gL.position.set(-0.043, 0.115, 0.112);
    const gR = gL.clone();
    gR.position.x = 0.043;
    const bridge = boxMesh(0.03, 0.005, 0.008, rim);
    bridge.position.set(0, 0.12, 0.112);
    head.add(gL, gR, bridge);
  }

  return refs;
}

function poseStand(h) {
  if (h.legL) { h.legL.hip.rotation.x = 0; h.legL.knee.rotation.x = 0; h.legR.hip.rotation.x = 0; h.legR.knee.rotation.x = 0; }
  h.armL.shoulder.rotation.x = 0; h.armL.elbow.rotation.x = -0.25;
  h.armR.shoulder.rotation.x = 0; h.armR.elbow.rotation.x = -0.25;
  h.torso.rotation.x = 0;
}
function poseSit(h, writing) {
  if (h.legL) {
    h.legL.hip.rotation.x = -1.5; h.legL.knee.rotation.x = 1.5;
    h.legR.hip.rotation.x = -1.5; h.legR.knee.rotation.x = 1.5;
  }
  h.torso.rotation.x = 0.06;
  const a = writing ? -1.15 : -0.35;
  h.armL.shoulder.rotation.x = a; h.armL.elbow.rotation.x = writing ? -0.7 : -0.5;
  h.armR.shoulder.rotation.x = a; h.armR.elbow.rotation.x = writing ? -0.7 : -0.5;
}
function animWalk(h, phase, intensity) {
  if (h.legL) {
    h.legL.hip.rotation.x = Math.sin(phase) * 0.55 * intensity;
    h.legR.hip.rotation.x = Math.sin(phase + Math.PI) * 0.55 * intensity;
    h.legL.knee.rotation.x = Math.max(0, Math.sin(phase + 2.2)) * -0.8 * intensity;
    h.legR.knee.rotation.x = Math.max(0, Math.sin(phase + 2.2 + Math.PI)) * -0.8 * intensity;
  } else {
    h.group.rotation.z = Math.sin(phase) * 0.03;
  }
  h.armL.shoulder.rotation.x = Math.sin(phase + Math.PI) * 0.4 * intensity - 0.05;
  h.armR.shoulder.rotation.x = Math.sin(phase) * 0.4 * intensity - 0.05;
  h.armL.elbow.rotation.x = -0.35;
  h.armR.elbow.rotation.x = -0.35;
  h.torso.rotation.x = 0.05 * intensity;
  h.group.position.y = Math.abs(Math.sin(phase)) * 0.035 * intensity;
}

const hall = new THREE.Group();
scene.add(hall);

const floor = new THREE.Mesh(new THREE.PlaneGeometry(28.4, 18.4), stdMat(0xffffff, 0.35, 0.05, { map: floorTex }));
floor.rotation.x = -Math.PI / 2;
floor.receiveShadow = true;
hall.add(floor);

const ceiling = new THREE.Mesh(new THREE.PlaneGeometry(28.4, 18.4), stdMat(0xd8d2c2, 0.95));
ceiling.rotation.x = Math.PI / 2;
ceiling.position.y = 4.2;
hall.add(ceiling);

function wall(w, h, x, y, z, ry, color) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), stdMat(color, 0.9, 0, { map: wallTex }));
  m.position.set(x, y, z);
  m.rotation.y = ry;
  m.receiveShadow = true;
  hall.add(m);
  return m;
}
wall(28.8, 4.2, 0, 2.1, -9.2, 0, 0xffffff);
wall(28.8, 4.2, 0, 2.1, 9.2, Math.PI, 0xffffff);
wall(18.8, 4.2, -14.2, 2.1, 0, Math.PI / 2, 0xf2ede2);
wall(18.8, 4.2, 14.2, 2.1, 0, -Math.PI / 2, 0xf2ede2);
wall(28.8, 1.2, 0, 0.6, -9.19, 0, 0x6e8e60);
wall(28.8, 1.2, 0, 0.6, 9.19, Math.PI, 0x6e8e60);
wall(18.8, 1.2, -14.19, 0.6, 0, Math.PI / 2, 0x6e8e60);
wall(18.8, 1.2, 14.19, 0.6, 0, -Math.PI / 2, 0x6e8e60);

const skMat = stdMat(0x8a7a5c, 0.7);
for (const zz of [-9.14, 9.14]) {
  const sk = boxMesh(28.8, 0.12, 0.06, skMat);
  sk.position.set(0, 0.06, zz);
  sk.castShadow = false;
  hall.add(sk);
}

const winMat = new THREE.MeshBasicMaterial({ color: 0xfff3c4 });
const frameMat = stdMat(0x5c4a34, 0.6);
for (const side of [-1, 1]) {
  for (const zz of [-7.5, -3, 1.5, 6]) {
    const win = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.8), winMat);
    win.position.set(side * 14.15, 2.0, zz);
    win.rotation.y = side * -Math.PI / 2;
    hall.add(win);
    const fTop = boxMesh(0.06, 0.08, 2.5, frameMat);
    fTop.position.set(side * 14.12, 2.95, zz);
    const fBot = fTop.clone(); fBot.position.y = 1.05;
    const fL = boxMesh(0.06, 1.9, 0.08, frameMat);
    fL.position.set(side * 14.12, 2.0, zz - 1.24);
    const fR = fL.clone(); fR.position.z = zz + 1.24;
    const fMid = fL.clone(); fMid.position.z = zz;
    hall.add(fTop, fBot, fL, fR, fMid);
  }
}
const shaftMat = new THREE.MeshBasicMaterial({ color: 0xffe9b0, transparent: true, opacity: 0.16, blending: THREE.AdditiveBlending, depthWrite: false });
for (const zz of [-7.5, -3, 1.5, 6]) {
  const patch = new THREE.Mesh(new THREE.PlaneGeometry(2.9, 3.7), shaftMat);
  patch.rotation.x = -Math.PI / 2;
  patch.rotation.z = 0.18;
  patch.position.set(12.2, 0.02, zz + 0.5);
  hall.add(patch);
}
const lightMat = new THREE.MeshBasicMaterial({ color: 0xfffbe8 });
for (const xx of [-6, 0, 6]) {
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(4.4, 2), lightMat);
  panel.position.set(xx, 4.15, 0);
  panel.rotation.x = Math.PI / 2;
  hall.add(panel);
  const holder = boxMesh(4.6, 0.06, 2.2, stdMat(0x888888, 0.4, 0.7));
  holder.position.set(xx, 4.19, 0);
  holder.castShadow = false;
  hall.add(holder);
}

const board = new THREE.Mesh(new THREE.PlaneGeometry(7, 1.8), stdMat(0xffffff, 0.6, 0, { map: boardTex }));
board.position.set(0, 1.75, -9.14);
hall.add(board);
const tray = boxMesh(7, 0.06, 0.14, stdMat(0x8a6b3a, 0.7, 0, { map: woodTex }));
tray.position.set(0, 0.82, -9.08);
hall.add(tray);
const chalk1 = boxMesh(0.09, 0.025, 0.025, stdMat(0xf5f5f5, 0.5));
chalk1.position.set(-1.4, 0.86, -9.07);
const duster = boxMesh(0.16, 0.05, 0.07, stdMat(0x3a3a40, 0.8));
duster.position.set(1.8, 0.86, -9.07);
hall.add(chalk1, duster);

const poster = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 1.2), stdMat(0xffffff, 0.7, 0, { map: posterTex }));
poster.position.set(4.3, 1.8, -9.13);
hall.add(poster);

const clockFace = new THREE.Mesh(new THREE.CircleGeometry(0.42, 24), stdMat(0xf5f2e8, 0.5));
clockFace.position.set(-4.5, 3.3, 9.13);
clockFace.rotation.y = Math.PI;
hall.add(clockFace);
const clockRim = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.03, 8, 24), stdMat(0x3a2c1c, 0.4, 0.4));
clockRim.position.set(-4.5, 3.3, 9.13);
clockRim.rotation.y = Math.PI;
hall.add(clockRim);
const hourHand = boxMesh(0.03, 0.22, 0.015, stdMat(0x222222, 0.5));
hourHand.geometry.translate(0, 0.11, 0);
hourHand.position.set(-4.5, 3.3, 9.1);
const minHand = boxMesh(0.02, 0.32, 0.015, stdMat(0x222222, 0.5));
minHand.geometry.translate(0, 0.16, 0);
minHand.position.set(-4.5, 3.3, 9.11);
hall.add(hourHand, minHand);

const doorGroup = new THREE.Group();
const doorPanel = boxMesh(1.7, 2.7, 0.08, stdMat(0x6a5238, 0.7, 0, { map: woodTex }));
doorPanel.position.y = 1.35;
const handle = sphere(0.05, stdMat(0xc8a830, 0.3, 0.8), 8, 6);
handle.position.set(-0.65, 1.3, -0.08);
doorGroup.add(doorPanel, handle);
doorGroup.position.set(6, 0, 9.1);
hall.add(doorGroup);

const teacherDesk = new THREE.Group();
const tBody = boxMesh(3.4, 0.85, 1.05, stdMat(0x8a5c30, 0.75, 0, { map: woodTex }));
tBody.position.y = 0.44;
const tTop = boxMesh(3.6, 0.07, 1.25, stdMat(0xa5713d, 0.55, 0, { map: woodTex }));
tTop.position.y = 0.9;
const tChair = new THREE.Group();
const chairSeat = boxMesh(0.46, 0.07, 0.46, stdMat(0x3a3430, 0.85));
const chairBack = boxMesh(0.46, 0.55, 0.06, stdMat(0x3a3430, 0.85));
chairBack.position.set(0, 0.3, -0.2);
chairSeat.add(chairBack);
const chairLegs = boxMesh(0.42, 0.5, 0.42, stdMat(0x2a2a2a, 0.5, 0.3));
chairLegs.position.y = -0.28;
chairSeat.add(chairLegs);
tChair.add(chairSeat);
tChair.position.set(0.9, 0.62, 0.95);
const paperStack = boxMesh(0.35, 0.05, 0.28, stdMat(0xf2efe4, 0.8));
paperStack.position.set(-0.8, 0.96, 0.1);
teacherDesk.add(tBody, tTop, tChair, paperStack);
teacherDesk.position.set(0, 0, -6.6);
hall.add(teacherDesk);

const benchTopMat = stdMat(0xa5713d, 0.6, 0, { map: woodTex });
const benchLegMat = stdMat(0x4a4a52, 0.5, 0.5);
function makeBench() {
  const g = new THREE.Group();
  const top = boxMesh(1.7, 0.07, 0.75, benchTopMat); top.position.y = 0.72;
  const pl = boxMesh(0.08, 0.72, 0.68, benchLegMat); pl.position.set(-0.75, 0.36, 0);
  const pr = pl.clone(); pr.position.x = 0.75;
  const sb = boxMesh(0.55, 0.46, 0.5, benchLegMat); sb.position.set(0, 0.23, 0.62);
  const st = boxMesh(0.6, 0.06, 0.55, benchTopMat); st.position.set(0, 0.49, 0.62);
  g.add(top, pl, pr, sb, st);
  return g;
}
const BENCH_ROWS = [-1.5, 2, 5.5], BENCH_COLS = [-9, -3, 3, 9];
for (const rz of BENCH_ROWS) {
  for (const cx of BENCH_COLS) {
    const b = makeBench();
    b.position.set(cx, 0, rz);
    hall.add(b);
  }
}

const dustbin = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 0.24, 0.75, 12), stdMat(0x5a6272, 0.5, 0.4));
dustbin.position.set(-13.2, 0.375, 8.2);
dustbin.castShadow = true;
hall.add(dustbin);

const dustGeo = new THREE.BufferGeometry();
const dustCount = 260;
const dustPos = new Float32Array(dustCount * 3);
for (let i = 0; i < dustCount; i++) {
  dustPos[i * 3] = (Math.random() - 0.5) * 27;
  dustPos[i * 3 + 1] = 0.4 + Math.random() * 3.4;
  dustPos[i * 3 + 2] = (Math.random() - 0.5) * 17;
}
dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
const dust = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xfff4d8, size: 0.022, transparent: true, opacity: 0.4, depthWrite: false }));
scene.add(dust);

const SEATED_KIDS = [
  { x: -9, z: 6.12 }, { x: -9, z: -0.88 }, { x: 3, z: -0.88 },
  { x: 9, z: 2.62 }, { x: -3, z: -0.88 }, { x: 9, z: -0.88 },
  { x: 9, z: 6.12 }, { x: 3, z: 6.12 }
];
for (const k of SEATED_KIDS) {
  const h = makeHuman({ shirt: SHIRT, pants: PANTS, fullSleeve: true });
  h.group.position.set(k.x, 0.5, k.z);
  h.group.rotation.y = Math.PI;
  poseSit(h, false);
  scene.add(h.group);
}

const PLAYER_SEAT = { x: -3, z: 6.12 };
const PARTNER_SEAT = { x: 3, z: 6.12 };

const playerH = makeHuman({ shirt: SHIRT, pants: PANTS, fullSleeve: true });
scene.add(playerH.group);
const teacherH = makeHuman({ shirt: SAREE, pants: SAREE_DARK, saree: true, bun: true, glasses: true });
teacherH.group.scale.setScalar(1.12);
scene.add(teacherH.group);
const alertSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: markerTex, color: 0xff4444, transparent: true }));
alertSprite.scale.set(0.55, 0.55, 1);
alertSprite.visible = false;
scene.add(alertSprite);

const coneGeo = new THREE.ConeGeometry(5.2, 11, 24, 1, true);
coneGeo.translate(0, -5.5, 0);
coneGeo.rotateX(-Math.PI / 2);
const coneMat = new THREE.MeshBasicMaterial({ color: 0xffe878, transparent: true, opacity: 0.1, side: THREE.DoubleSide, depthWrite: false });
const cone = new THREE.Mesh(coneGeo, coneMat);
cone.position.y = 0.06;
scene.add(cone);

const slipGeo = new THREE.PlaneGeometry(0.34, 0.44);
const slipMat = new THREE.MeshStandardMaterial({ color: 0xfcfaf0, roughness: 0.85, side: THREE.DoubleSide });
const SLIP_POOL = [
  { x: 1.0, y: 0.985, z: -6.4 },
  { x: 13.3, y: 0.08, z: -2.0 },
  { x: 9, y: 0.8, z: -1.5 },
  { x: -9, y: 0.8, z: 2.0 },
  { x: 6, y: 0.985, z: 2.0 },
  { x: -5, y: 0.08, z: 7.6 }
];
const SLIPS = SLIP_POOL.map(p => {
  const s = Object.assign({}, p, { taken: false, active: false });
  s.mesh = new THREE.Mesh(slipGeo, slipMat);
  s.mesh.rotation.x = -Math.PI / 2;
  s.mesh.rotation.z = Math.random() * Math.PI;
  s.mesh.position.set(s.x, s.y, s.z);
  s.mesh.visible = false;
  scene.add(s.mesh);
  s.marker = new THREE.Sprite(new THREE.SpriteMaterial({ map: markerTex, transparent: true }));
  s.marker.scale.set(0.45, 0.45, 1);
  s.marker.position.set(s.x, s.y + 0.8, s.z);
  s.marker.visible = false;
  scene.add(s.marker);
  return s;
});

function activateSlips() {
  SLIPS.forEach((s, i) => {
    s.active = i < state.slipsNeeded;
    s.taken = false;
    s.mesh.visible = s.active;
    s.marker.visible = s.active;
  });
}

const zone = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.4), new THREE.MeshBasicMaterial({ color: 0x3cc878, transparent: true, opacity: 0.25, side: THREE.DoubleSide, depthWrite: false }));
zone.rotation.x = -Math.PI / 2;
zone.position.set(PARTNER_SEAT.x, 0.02, PARTNER_SEAT.z);
zone.visible = false;
scene.add(zone);

const ball = sphere(0.07, stdMat(0xfafaf5, 0.8), 8, 6);
ball.castShadow = true;
ball.visible = false;
scene.add(ball);

const state = {
  mode: 'MENU',
  time: 180,
  level: 1,
  totalScore: 0,
  slipsNeeded: 3,
  event: null,
  buffs: { vision: 0, energy: 0, cap: 0 },
  powerups: [],
  player: { x: -3, z: 7.3, yaw: Math.PI, seated: false, phase: 0 },
  camYaw: Math.PI, camPitch: -0.34, lastDrag: 0,
  progress: 0, delivered: 0, carrying: false,
  noise: 0, exp: 0, warnings: 0,
  teacher: { x: 0, z: -3.5, yaw: Math.PI, state: 'PATROL', wp: 0, lookTimer: 0, lookPos: null, scan: 0, phase: 0, gazeYaw: Math.PI },
  ballState: null, throwCD: 0, stepT: 0, writeT: 0, tickT: 0, shake: 0,
  micOn: false, micLevel: 0, analyser: null, micData: null
};

const POWERUP_TYPES = [
  { type: 'vision', color: 0x3cc8ff, dur: 10, label: '👓 Chashma! Teacher ki nazar kamzor (10s)' },
  { type: 'energy', color: 0xffd23c, dur: 15, label: '⚡ Energy drink! Likhne ki speed x2 (15s)' },
  { type: 'cap', color: 0x7dff68, dur: 10, label: '🧢 Chuppi cap! Teacher shor nahi sunegi (10s)' }
];
const POWERUP_SPOTS = [
  { x: -6, z: 4 }, { x: 6, z: 4 }, { x: 0, z: 0 }, { x: -11, z: 0 },
  { x: 11, z: 0 }, { x: -6, z: -4 }, { x: 6, z: -4 }, { x: 0, z: 6.5 }
];
const powerGeo = new THREE.OctahedronGeometry(0.2);

function diffSpeed() {
  let m = Math.min(1.6, 1 + 0.07 * (state.level - 1));
  if (state.event === 'strict') m *= 1.3;
  if (state.event === 'free') m *= 0.85;
  return m;
}
function diffVision() {
  return Math.min(14, 11 + 0.4 * (state.level - 1)) * (state.buffs.vision > 0 ? 0.5 : 1);
}
function diffExp() {
  return Math.min(2.2, 1 + 0.12 * (state.level - 1));
}

function spawnPowerups() {
  for (const p of state.powerups) {
    scene.remove(p.mesh);
    scene.remove(p.marker);
  }
  state.powerups = [];
  const spots = POWERUP_SPOTS.slice().sort(() => Math.random() - 0.5).slice(0, 2);
  const types = POWERUP_TYPES.slice().sort(() => Math.random() - 0.5);
  for (let i = 0; i < 2; i++) {
    const t = types[i % types.length];
    const sp = spots[i];
    const mesh = new THREE.Mesh(powerGeo, new THREE.MeshBasicMaterial({ color: t.color }));
    mesh.position.set(sp.x, 0.55, sp.z);
    scene.add(mesh);
    const marker = new THREE.Sprite(new THREE.SpriteMaterial({ map: markerTex, color: t.color, transparent: true }));
    marker.scale.set(0.4, 0.4, 1);
    marker.position.set(sp.x, 1.15, sp.z);
    scene.add(marker);
    state.powerups.push({ type: t.type, dur: t.dur, label: t.label, x: sp.x, z: sp.z, mesh, marker });
  }
}

const EVENTS = [
  { key: null, name: 'NORMAL PERIOD' },
  { key: 'strict', name: '⚠️ STRICT PRINCIPAL AA GAYE! (teacher 30% fast)' },
  { key: 'surprise', name: '😱 SURPRISE TEST! (1 extra farra chahiye)' },
  { key: 'free', name: '😌 FREE PERIOD! (teacher chill hai)' }
];

function nextPeriod() {
  const clear = 500 + Math.floor(state.time) * 5 + state.delivered * 100 + (state.warnings === 0 ? 200 : 0);
  state.totalScore += clear;
  state.level++;
  AudioFX.bell();
  AudioFX.win();
  const ev = EVENTS[Math.random() < 0.35 ? 1 + Math.floor(Math.random() * 3) : 0];
  state.event = ev.key;
  state.slipsNeeded = Math.min(6, 2 + state.level) + (state.event === 'surprise' ? 1 : 0);
  state.progress = 0;
  state.delivered = 0;
  state.carrying = false;
  state.warnings = 0;
  state.exp = 0;
  state.noise = 0;
  state.time = Math.max(90, 180 - (state.level - 1) * 15);
  state.player.x = PLAYER_SEAT.x;
  state.player.z = PLAYER_SEAT.z + 0.8;
  state.player.seated = false;
  activateSlips();
  spawnPowerups();
  showToast('🔔 PERIOD ' + state.level + ': ' + ev.name + ' — ' + state.slipsNeeded + ' farre chahiye!', 4200);
}

const WAYPOINTS = [
  { x: -11, z: -3.5 }, { x: -11, z: 7 }, { x: 0, z: 7.8 },
  { x: 11, z: 7 }, { x: 11, z: -3.5 }, { x: 6, z: -3.5 }, { x: -6, z: -3.5 }
];

const BOXES = [];
for (const rz of BENCH_ROWS) for (const cx of BENCH_COLS) {
  BOXES.push({ minx: cx - 0.95, maxx: cx + 0.95, minz: rz - 0.55, maxz: rz + 0.55 });
  BOXES.push({ minx: cx - 0.34, maxx: cx + 0.34, minz: rz + 0.32, maxz: rz + 0.92 });
}
BOXES.push({ minx: -1.8, maxx: 1.8, minz: -7.25, maxz: -5.95 });

const el = id => document.getElementById(id);
const ui = {
  menu: el('menu'), hud: el('hud'), over: el('over'),
  timer: el('timer'), warns: el('warns'), sheetBar: el('sheetBar'),
  noiseBar: el('noiseBar'), suspBar: el('suspBar'), slips: el('slips'),
  toast: el('toast'), action: el('action'), throwBtn: el('throwBtn'),
  overTitle: el('overTitle'), overSub: el('overSub'), score: el('score'),
  micBtn: el('micBtn'), period: el('period'), buffs: el('buffs'), danger: el('danger')
};

let toastTimer = null;
function showToast(msg, dur) {
  ui.toast.textContent = msg;
  ui.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => ui.toast.classList.remove('show'), dur || 2200);
}

const input = { stick: null, jx: 0, jy: 0, keys: {}, actionHeld: false };

canvas.addEventListener('touchstart', e => {
  e.preventDefault();
  for (const t of e.changedTouches) {
    if (t.clientX < innerWidth * 0.45 && input.stick === null) {
      input.stick = t.identifier;
      const base = el('stickBase');
      base.style.display = 'block';
      base.style.left = (t.clientX - 60) + 'px';
      base.style.top = (t.clientY - 60) + 'px';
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
      const base = el('stickBase');
      const dx = t.clientX - (+base.dataset.cx);
      const dy = t.clientY - (+base.dataset.cy);
      const len = Math.hypot(dx, dy);
      const cl = Math.min(len, 56);
      let m = len > 0 ? cl / 56 : 0;
      const dz = 0.14;
      m = m < dz ? 0 : (m - dz) / (1 - dz);
      const nx = len ? dx / len : 0, ny = len ? dy / len : 0;
      el('stickKnob').style.left = (44 + nx * cl) + 'px';
      el('stickKnob').style.top = (44 + ny * cl) + 'px';
      input.jx = nx * m;
      input.jy = -ny * m;
    } else if (t.identifier === input.look) {
      state.camYaw -= (t.clientX - input.lx) * 0.006;
      state.camPitch = clamp(state.camPitch + (t.clientY - input.ly) * 0.004, -1.1, 0.25);
      input.lx = t.clientX; input.ly = t.clientY;
      state.lastDrag = performance.now();
    }
  }
}, { passive: false });

function touchEnd(e) {
  for (const t of e.changedTouches) {
    if (t.identifier === input.stick) {
      input.stick = null; input.jx = 0; input.jy = 0;
      el('stickBase').style.display = 'none';
      el('stickKnob').style.left = '40px'; el('stickKnob').style.top = '40px';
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
  state.camPitch = clamp(state.camPitch + e.movementY * 0.004, -1.1, 0.25);
  state.lastDrag = performance.now();
});

addEventListener('keydown', e => {
  input.keys[e.key.toLowerCase()] = true;
  if (e.key.toLowerCase() === 'e') { input.actionHeld = true; doAction(); }
  if (e.key.toLowerCase() === 't') doThrow();
});
addEventListener('keyup', e => { input.keys[e.key.toLowerCase()] = false; if (e.key.toLowerCase() === 'e') input.actionHeld = false; });

ui.action.addEventListener('pointerdown', e => { e.preventDefault(); input.actionHeld = true; doAction(); });
ui.action.addEventListener('pointerup', () => { input.actionHeld = false; });
ui.action.addEventListener('pointerleave', () => { input.actionHeld = false; });
ui.throwBtn.addEventListener('pointerdown', e => { e.preventDefault(); doThrow(); });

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

function getActionLabel() {
  const p = state.player;
  if (state.carrying && dist2D(p.x, p.z, PARTNER_SEAT.x, PARTNER_SEAT.z) < 1.6) return 'GIVE';
  for (const s of SLIPS) {
    if (!s.taken && s.active && dist2D(p.x, p.z, s.x, s.z) < 1.5) return 'GRAB';
  }
  if (p.seated && state.progress < 100) return 'WRITE';
  return null;
}

function doAction() {
  if (state.mode !== 'PLAY') return;
  const label = getActionLabel();
  const p = state.player;
  if (label === 'GRAB') {
    for (const s of SLIPS) {
      if (!s.taken && s.active && dist2D(p.x, p.z, s.x, s.z) < 1.5) {
        s.taken = true;
        s.mesh.visible = false;
        s.marker.visible = false;
        state.carrying = true;
        AudioFX.pickup();
        showToast('Farra mil gaya! 📜 Ab sahabatchi tak pahuncha...');
      }
    }
  } else if (label === 'GIVE') {
    state.carrying = false;
    state.delivered++;
    AudioFX.give();
    showToast('Farra pass ho gaya! 🤝 (' + state.delivered + '/3)');
  }
}

function doThrow() {
  if (state.mode !== 'PLAY' || state.throwCD > 0 || state.player.seated) return;
  state.throwCD = 1.4;
  const f = { x: Math.sin(state.camYaw), z: Math.cos(state.camYaw) };
  state.ballState = {
    x: state.player.x + f.x * 0.5, y: 1.4, z: state.player.z + f.z * 0.5,
    vx: f.x * 7, vy: 2.6, vz: f.z * 7, landed: false, used: false
  };
  ball.visible = true;
  AudioFX.throwPaper();
  state.noise = Math.min(1, state.noise + 0.35);
}

function collide(px, pz) {
  const r = 0.32;
  for (const b of BOXES) {
    if (px > b.minx - r && px < b.maxx + r && pz > b.minz - r && pz < b.maxz + r) {
      const dxl = px - (b.minx - r), dxr = (b.maxx + r) - px;
      const dzl = pz - (b.minz - r), dzr = (b.maxz + r) - pz;
      const m = Math.min(dxl, dxr, dzl, dzr);
      if (m === dxl) px = b.minx - r;
      else if (m === dxr) px = b.maxx + r;
      else if (m === dzl) pz = b.minz - r;
      else pz = b.maxz + r;
    }
  }
  return { x: clamp(px, -13.4, 13.4), z: clamp(pz, -8.4, 8.4) };
}

function updatePlayer(dt) {
  const p = state.player;
  const mi = moveInput();
  if (p.seated) {
    if (mi.mag > 0.35) {
      p.seated = false;
      p.x = PLAYER_SEAT.x; p.z = PLAYER_SEAT.z + 0.8;
    }
  } else {
    if (dist2D(p.x, p.z, PLAYER_SEAT.x, PLAYER_SEAT.z) < 0.65 && mi.mag < 0.3) {
      p.seated = true;
      p.x = PLAYER_SEAT.x; p.z = PLAYER_SEAT.z;
      showToast('Seat pe baith gaya. Ab likh! 📝', 1200);
    } else if (mi.mag > 0.05) {
      const speed = 2.4 + 3 * mi.mag;
      const c = Math.cos(state.camYaw), s = Math.sin(state.camYaw);
      let dx = s * mi.y + c * mi.x;
      let dz = c * mi.y - s * mi.x;
      const l = Math.hypot(dx, dz) || 1;
      dx /= l; dz /= l;
      const np = collide(p.x + dx * speed * dt, p.z + dz * speed * dt);
      p.x = np.x; p.z = np.z;
      p.yaw = lerpAngle(p.yaw, Math.atan2(dx, dz), 0.25);
      p.phase += dt * speed * 2.6;
      state.noise = Math.min(1, state.noise + dt * (mi.mag > 0.8 ? 0.85 : 0.12));
      state.stepT -= dt * speed;
      if (state.stepT <= 0) { state.stepT = 0.55; AudioFX.step(); }
    }
  }
  if (p.seated && state.progress < 100 && input.actionHeld && getActionLabel() === 'WRITE') {
    state.progress = Math.min(100, state.progress + dt * 16);
    state.writeT -= dt;
    if (state.writeT <= 0) { state.writeT = 0.22; AudioFX.write(); }
  }
}

function updateTeacher(dt) {
  const t = state.teacher, p = state.player;
  const speed = (t.state === 'INVESTIGATE' ? 3.0 : 2.0) * diffSpeed();
  let target = null;
  if (t.state === 'PATROL') {
    target = WAYPOINTS[t.wp];
    if (dist2D(t.x, t.z, target.x, target.z) < 0.5) t.wp = (t.wp + 1) % WAYPOINTS.length;
    t.scan += dt;
  } else if (t.state === 'LOOK') {
    t.lookTimer -= dt;
    if (t.lookTimer <= 0) t.state = 'PATROL';
  } else if (t.state === 'INVESTIGATE') {
    target = t.lookPos;
    if (dist2D(t.x, t.z, target.x, target.z) < 0.6) {
      t.state = 'LOOK'; t.lookTimer = 1.8;
    }
  }
  if (target) {
    const dx = target.x - t.x, dz = target.z - t.z;
    const l = Math.hypot(dx, dz) || 1;
    t.x += dx / l * speed * dt;
    t.z += dz / l * speed * dt;
    t.yaw = lerpAngle(t.yaw, Math.atan2(dx, dz), 0.12);
    t.phase += dt * speed * 2.4;
    t.stepT = (t.stepT || 0) - dt * speed;
    if (t.stepT <= 0) {
      t.stepT = 0.5;
      const d = dist2D(t.x, t.z, state.player.x, state.player.z);
      AudioFX.teacherStep(clamp(0.3 * (1 - d / 16), 0.015, 0.3));
    }
  }
  let gazeYaw = t.yaw;
  if (t.state === 'PATROL') gazeYaw = t.yaw + Math.sin(t.scan * 1.2) * 0.55;
  else if (t.state === 'LOOK' && t.lookPos) gazeYaw = Math.atan2(t.lookPos.x - t.x, t.lookPos.z - t.z);
  t.gazeYaw = gazeYaw;

  let seen = false;
  if (!p.seated && t.state !== 'LOOK') {
    const d = dist2D(t.x, t.z, p.x, p.z);
    if (d < diffVision()) {
      const ang = Math.atan2(p.x - t.x, p.z - t.z);
      let diff = Math.abs(ang - gazeYaw) % (Math.PI * 2);
      if (diff > Math.PI) diff = Math.PI * 2 - diff;
      if (diff < 0.48) {
        seen = true;
        if (state.carrying) { caught('Farra haath me pakda gaya! 💀'); return; }
        if (d < 2.2) { caught('Teacher ke bilkul saamne khada tha! 💀'); return; }
        state.exp += dt * (0.5 + (1 - d / diffVision()) * 0.7 + (moveInput().mag > 0.8 ? 0.5 : 0)) * diffExp();
        if (state.exp >= 1) {
          state.warnings++;
          state.exp = 0.25;
          AudioFX.alert();
          t.state = 'INVESTIGATE'; t.lookPos = { x: p.x, z: p.z };
          state.shake = 0.5;
          if (state.warnings >= 2) { caught('Do baar warn kiya tha! RUSTICATED! 💀'); return; }
          showToast('⚠️ Teacher: BAHAR dekho mujhe! Warning ' + state.warnings + '/2', 2500);
        }
      }
    }
  }
  if (!seen) state.exp = Math.max(0, state.exp - dt * 0.45);

  if (state.noise >= 0.9 && state.buffs.cap <= 0) {
    state.noise = 0.35;
    AudioFX.suspicion();
    t.state = 'INVESTIGATE'; t.lookPos = { x: p.x, z: p.z };
    showToast('🎤 Teacher ne shor suna! KAUN HAI WOH?!', 2200);
  }
  if (state.noise > 0.75 && p.seated && dist2D(t.x, t.z, p.x, p.z) < 7) {
    state.exp += dt * 0.6;
    if (state.exp >= 1) { caught('Baithe-baithe shor machaya! 💀'); return; }
  }

  const b = state.ballState;
  if (b && b.landed && !b.used && dist2D(b.x, b.z, t.x, t.z) < 2.6) {
    b.used = true;
    t.state = 'LOOK'; t.lookTimer = 2.6;
    t.lookPos = { x: b.x, z: b.z };
    showToast('Paper se dhyan bhatka! 😎 Jaldi kar!', 1800);
  }
}

function caught(reason) {
  if (state.mode !== 'PLAY') return;
  AudioFX.caught();
  endGame('RUSTICATED! 💀', reason);
}

function updateBall(dt) {
  const b = state.ballState;
  if (!b || b.used) return;
  if (!b.landed) {
    b.vy -= 9.8 * dt;
    b.x += b.vx * dt; b.y += b.vy * dt; b.z += b.vz * dt;
    if (b.y <= 0.08) { b.y = 0.08; b.landed = true; }
    b.x = clamp(b.x, -13.6, 13.6);
    b.z = clamp(b.z, -8.6, 8.6);
  }
}

function updateMic() {
  if (!state.analyser) return;
  state.analyser.getByteTimeDomainData(state.micData);
  let sum = 0;
  for (let i = 0; i < state.micData.length; i++) {
    const v = (state.micData[i] - 128) / 128;
    sum += v * v;
  }
  const rms = Math.sqrt(sum / state.micData.length);
  state.micLevel = state.micLevel * 0.7 + rms * 2.2 * 0.3;
  if (state.micLevel > 0.04) state.noise = Math.min(1, state.noise + state.micLevel * 0.05);
}

function endGame(title, reason) {
  state.mode = 'OVER';
  AudioFX.setTension(false);
  ui.hud.classList.add('hidden');
  ui.over.classList.remove('hidden');
  ui.overTitle.textContent = title;
  ui.overTitle.classList.remove('win');
  ui.overSub.textContent = reason;
  let hi = 0;
  try {
    hi = parseInt(localStorage.getItem('lb_hiscore') || '0', 10);
    if (state.totalScore > hi) { hi = state.totalScore; localStorage.setItem('lb_hiscore', String(state.totalScore)); }
  } catch (e) {}
  ui.score.textContent = 'PERIOD ' + state.level + ' clear | TOTAL SCORE: ' + state.totalScore + ' | HIGH: ' + hi;
}

function update(dt) {
  state.time -= dt;
  if (state.time <= 30) {
    state.tickT -= dt;
    if (state.tickT <= 0) { state.tickT = 1; AudioFX.tick(); }
  }
  if (state.time <= 0) {
    AudioFX.bell();
    endGame('TIME UP! 📉', 'Bell baj gayi... kaam adhoora reh gaya!');
    return;
  }
  state.throwCD = Math.max(0, state.throwCD - dt);
  state.noise = Math.max(0, state.noise - dt * 1.1);
  state.shake = Math.max(0, state.shake - dt);
  AudioFX.setTension(state.exp > 0.4 || state.warnings > 0);
  for (const k in state.buffs) {
    if (state.buffs[k] > 0) state.buffs[k] = Math.max(0, state.buffs[k] - dt);
  }
  for (let i = state.powerups.length - 1; i >= 0; i--) {
    const pu = state.powerups[i];
    if (dist2D(state.player.x, state.player.z, pu.x, pu.z) < 0.9) {
      state.buffs[pu.type] = pu.dur;
      AudioFX.pickup();
      showToast(pu.label, 2500);
      scene.remove(pu.mesh);
      scene.remove(pu.marker);
      state.powerups.splice(i, 1);
    }
  }
  updatePlayer(dt);
  updateTeacher(dt);
  if (state.mode !== 'PLAY') return;
  updateBall(dt);
  updateMic();
  if (state.progress >= 100 && state.delivered >= state.slipsNeeded) {
    nextPeriod();
    return;
  }
  ui.timer.textContent = String(Math.floor(state.time / 60)).padStart(2, '0') + ':' + String(Math.floor(state.time % 60)).padStart(2, '0');
  ui.timer.classList.toggle('danger', state.time <= 30);
  ui.sheetBar.style.width = state.progress + '%';
  ui.noiseBar.style.width = Math.min(100, state.noise * 100) + '%';
  ui.suspBar.style.width = Math.min(100, state.exp * 100) + '%';
  ui.slips.textContent = '📜 FARRE: ' + state.delivered + '/' + state.slipsNeeded + (state.carrying ? ' (haath me!)' : '');
  ui.warns.textContent = state.warnings > 0 ? '⚠️'.repeat(state.warnings) : '';
  ui.period.textContent = '📚 PERIOD ' + state.level + (state.event ? '' : '');
  let buffTxt = '';
  const icons = { vision: '👓', energy: '⚡', cap: '🧢' };
  for (const k in state.buffs) {
    if (state.buffs[k] > 0) buffTxt += icons[k] + ' ' + Math.ceil(state.buffs[k]) + 's   ';
  }
  ui.buffs.textContent = buffTxt;
  ui.danger.style.opacity = clamp(state.exp * 0.85 + (state.warnings > 0 ? 0.15 : 0), 0, 0.8);
  const label = getActionLabel();
  if (label) {
    ui.action.classList.remove('hidden');
    ui.action.textContent = label;
    ui.action.classList.toggle('ready', label === 'GRAB' || label === 'GIVE');
  } else {
    ui.action.classList.add('hidden');
  }
}

const camTarget = new THREE.Vector3();
const camLook = new THREE.Vector3();
const clockTint = new THREE.Color();

function renderScene(dt, t) {
  const p = state.player;
  playerH.group.position.set(p.x, p.seated ? 0.5 : 0, p.z);
  playerH.group.rotation.y = p.yaw;
  if (p.seated) {
    poseSit(playerH, true);
    const w = Math.sin(t / 90) * 0.12;
    playerH.armR.shoulder.rotation.x = -1.15 + w;
    playerH.armR.elbow.rotation.x = -0.7 - w * 0.5;
  } else {
    animWalk(playerH, p.phase, 1);
  }

  const tc = state.teacher;
  teacherH.group.position.set(tc.x, 0, tc.z);
  teacherH.group.rotation.y = tc.yaw;
  if (tc.state === 'PATROL' || tc.state === 'INVESTIGATE') {
    animWalk(teacherH, tc.phase, 1);
  } else {
    poseStand(teacherH);
    teacherH.armR.shoulder.rotation.x = -1.5;
    teacherH.armR.elbow.rotation.x = -0.15;
  }

  const suspicious = state.exp > 0.35 || tc.state !== 'PATROL';
  teacherH.pupils.forEach(pp => pp.material.color.setHex(suspicious ? 0xaa0e0e : 0x1a120c));
  let headTurn = 0;
  if (suspicious || tc.state === 'LOOK') {
    const ang = Math.atan2(p.x - tc.x, p.z - tc.z);
    let diff = (ang - tc.yaw) % (Math.PI * 2);
    if (diff > Math.PI) diff -= Math.PI * 2;
    if (diff < -Math.PI) diff += Math.PI * 2;
    headTurn = clamp(diff, -0.75, 0.75);
  }
  teacherH.head.rotation.y += (headTurn - teacherH.head.rotation.y) * 0.15;
  alertSprite.visible = suspicious;
  if (suspicious) {
    alertSprite.position.set(tc.x, 2.15 + Math.sin(t / 150) * 0.06, tc.z);
    alertSprite.material.rotation = Math.sin(t / 200) * 0.15;
  }
  cone.position.set(tc.x, 0.06, tc.z);
  cone.rotation.y = tc.gazeYaw;
  coneMat.color.setHex(suspicious ? 0xff4444 : 0xffe878);
  coneMat.opacity = suspicious ? 0.2 : 0.1;

  for (const pu of state.powerups) {
    pu.mesh.rotation.y += dt * 2.5;
    pu.mesh.position.y = 0.55 + Math.sin(t / 280) * 0.08;
    pu.marker.position.y = 1.15 + Math.sin(t / 300) * 0.08;
  }
  for (const s of SLIPS) {
    if (!s.taken && s.active) s.marker.position.y = s.y + 0.8 + Math.sin(t / 300) * 0.08;
  }

  const b = state.ballState;
  if (b) {
    ball.position.set(b.x, b.y, b.z);
    ball.visible = !b.used;
  }
  zone.visible = state.carrying || dist2D(p.x, p.z, PARTNER_SEAT.x, PARTNER_SEAT.z) < 3;

  const examMin = state.time / 60;
  hourHand.rotation.z = (examMin / 12) * Math.PI * 2;
  minHand.rotation.z = (state.time / 60 % 1) * Math.PI * 2;
  clockTint.setHex(state.time <= 30 ? 0xff4444 : 0x222222);
  minHand.material.color.copy(clockTint);

  dust.rotation.y = Math.sin(t / 9000) * 0.05;
  dust.position.y = Math.sin(t / 4000) * 0.08;

  const f = { x: Math.sin(state.camYaw), z: Math.cos(state.camYaw) };
  camTarget.set(p.x - f.x * 4.8, 3.0, p.z - f.z * 4.8);
  camera.position.lerp(camTarget, 0.12);
  if (state.shake > 0) {
    const s = state.shake * 0.14;
    camera.position.x += (Math.random() - 0.5) * s;
    camera.position.y += (Math.random() - 0.5) * s;
    camera.position.z += (Math.random() - 0.5) * s;
  }
  camLook.set(p.x, 1.1, p.z);
  camera.lookAt(camLook);

  renderer.render(scene, camera);
}

let lastT = performance.now();
function loop(now) {
  const dt = clamp((now - lastT) / 1000, 0, 0.05);
  lastT = now;
  if (state.mode === 'PLAY') update(dt);
  if (state.mode !== 'OVER') renderScene(dt, now);
  requestAnimationFrame(loop);
}

ui.micBtn.addEventListener('click', async () => {
  if (!state.micOn) {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const ac = new (window.AudioContext || window.webkitAudioContext)();
      const src = ac.createMediaStreamSource(stream);
      state.analyser = ac.createAnalyser();
      state.analyser.fftSize = 512;
      state.micData = new Uint8Array(state.analyser.fftSize);
      src.connect(state.analyser);
      state.micOn = true;
      ui.micBtn.textContent = '🎤 MIC: ON (shor mat machana!)';
      ui.micBtn.classList.add('on');
    } catch (e) {
      ui.micBtn.textContent = '🎤 MIC: BLOCKED (bina mic khelo)';
    }
  } else {
    state.micOn = false;
    state.analyser = null;
    ui.micBtn.textContent = '🎤 MIC: OFF';
    ui.micBtn.classList.remove('on');
  }
});

el('playBtn').addEventListener('click', () => {
  AudioFX.init();
  AudioFX.bell();
  ui.menu.classList.add('hidden');
  ui.hud.classList.remove('hidden');
  state.mode = 'PLAY';
  activateSlips();
  spawnPowerups();
  showToast('Exam shuru! Pehle apne farre dhoondo... 👀', 3000);
});

el('restartBtn').addEventListener('click', () => location.reload());

requestAnimationFrame(loop);
