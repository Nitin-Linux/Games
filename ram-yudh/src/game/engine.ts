// RAM YUDH — game engine (config-driven, 8 characters)

export type CharacterKind =
  | 'rama'
  | 'lakshman'
  | 'hanuman'
  | 'sugriv'
  | 'vibhishan'
  | 'meghnad'
  | 'ravan'
  | 'kumbhkarn';

export type Weapon = 'bow' | 'gada' | 'sword' | 'trishul' | 'club';
export type Monster = 'none' | 'tail' | 'tenheads' | 'snake' | 'giant';

export type ProjectileKind =
  | 'arrow'
  | 'fire'
  | 'brahma'
  | 'shakti'
  | 'snake'
  | 'boulder'
  | 'trident'
  | 'fireball'
  | 'firerain'
  | 'snakerain';

export type MoveType = 'melee' | 'proj' | 'aoe' | 'rain' | 'volley' | 'tele-strike' | 'heal-nova';

export interface MoveSpec {
  type: MoveType;
  proj?: ProjectileKind;
  dmg: number;
  kb: number;
  count?: number;
  reachBonus?: number;
  unblockable?: boolean;
  heavy?: boolean;
  projSpeed?: number;
  heal?: number;
}

export interface CharSpec {
  name: string;
  title: string;
  emoji: string;
  hp: number;
  speed: number;
  scale: number;
  skin: string;
  skinDark: string;
  accent: string;
  weapon: Weapon;
  monster: Monster;
  basic: MoveSpec;
  special: MoveSpec;
  super: MoveSpec;
  teleport?: boolean;
  phase2?: boolean;
}

export const CHARS: Record<CharacterKind, CharSpec> = {
  rama: {
    name: 'RAM',
    title: 'KODANDA DHANUSH',
    emoji: '🏹',
    hp: 120,
    speed: 340,
    scale: 1,
    skin: '#4a7fd4',
    skinDark: '#3563ad',
    accent: '#ffd54f',
    weapon: 'bow',
    monster: 'none',
    basic: { type: 'proj', proj: 'arrow', dmg: 8, kb: 180, projSpeed: 980 },
    special: { type: 'proj', proj: 'fire', dmg: 16, kb: 320, heavy: true, projSpeed: 860 },
    super: { type: 'proj', proj: 'brahma', dmg: 38, kb: 480, unblockable: true, heavy: true, projSpeed: 620 },
  },
  lakshman: {
    name: 'LAKSHMAN',
    title: 'SHAKTI ASTRA',
    emoji: '🎯',
    hp: 110,
    speed: 385,
    scale: 0.95,
    skin: '#d9b36c',
    skinDark: '#b08d4f',
    accent: '#ffd54f',
    weapon: 'bow',
    monster: 'none',
    basic: { type: 'proj', proj: 'arrow', dmg: 6, kb: 150, projSpeed: 1060 },
    special: { type: 'proj', proj: 'shakti', dmg: 15, kb: 300, heavy: true, projSpeed: 900 },
    super: { type: 'volley', proj: 'shakti', dmg: 22, kb: 380, count: 3, heavy: true, projSpeed: 820 },
  },
  hanuman: {
    name: 'HANUMAN',
    title: 'BAJRANG GADA',
    emoji: '🔨',
    hp: 135,
    speed: 380,
    scale: 1.05,
    skin: '#e8802a',
    skinDark: '#b85f1a',
    accent: '#cfd8dc',
    weapon: 'gada',
    monster: 'tail',
    basic: { type: 'melee', dmg: 13, kb: 240 },
    special: { type: 'melee', dmg: 20, kb: 380, heavy: true, reachBonus: 30 },
    super: { type: 'aoe', dmg: 34, kb: 520, unblockable: true, heavy: true, reachBonus: 120 },
  },
  sugriv: {
    name: 'SUGRIV',
    title: 'VANAR RAJA',
    emoji: '🦧',
    hp: 115,
    speed: 410,
    scale: 0.95,
    skin: '#d98a3d',
    skinDark: '#a8682a',
    accent: '#8d6e63',
    weapon: 'gada',
    monster: 'tail',
    basic: { type: 'proj', proj: 'boulder', dmg: 10, kb: 220, projSpeed: 760 },
    special: { type: 'volley', proj: 'boulder', dmg: 9, kb: 200, count: 3, projSpeed: 700 },
    super: { type: 'aoe', dmg: 28, kb: 460, heavy: true, reachBonus: 90 },
  },
  vibhishan: {
    name: 'VIBHISHAN',
    title: 'DIVYA TRISHUL',
    emoji: '🔱',
    hp: 115,
    speed: 330,
    scale: 1,
    skin: '#b39ddb',
    skinDark: '#9575cd',
    accent: '#eceff1',
    weapon: 'trishul',
    monster: 'none',
    basic: { type: 'melee', dmg: 11, kb: 200 },
    special: { type: 'proj', proj: 'trident', dmg: 15, kb: 280, heavy: true, projSpeed: 840 },
    super: { type: 'heal-nova', dmg: 20, kb: 400, heal: 30, unblockable: true, heavy: true, reachBonus: 140 },
  },
  meghnad: {
    name: 'MEGHNAD',
    title: 'NAGPASHA',
    emoji: '🐍',
    hp: 125,
    speed: 360,
    scale: 1,
    skin: '#7b1fa2',
    skinDark: '#4a148c',
    accent: '#4dd0e1',
    weapon: 'sword',
    monster: 'snake',
    teleport: true,
    basic: { type: 'proj', proj: 'snake', dmg: 9, kb: 200, projSpeed: 820 },
    special: { type: 'tele-strike', dmg: 18, kb: 360, heavy: true },
    super: { type: 'rain', proj: 'snakerain', dmg: 7, kb: 220, count: 5, heavy: true },
  },
  ravan: {
    name: 'RAVAN',
    title: 'DASHANAN',
    emoji: '👹',
    hp: 200,
    speed: 300,
    scale: 1.15,
    skin: '#5d4037',
    skinDark: '#3e2723',
    accent: '#ffd54f',
    weapon: 'sword',
    monster: 'tenheads',
    teleport: true,
    phase2: true,
    basic: { type: 'melee', dmg: 11, kb: 300 },
    special: { type: 'proj', proj: 'fireball', dmg: 11, kb: 260, projSpeed: 700 },
    super: { type: 'rain', proj: 'firerain', dmg: 9, kb: 240, count: 4, heavy: true },
  },
  kumbhkarn: {
    name: 'KUMBHKARN',
    title: 'MAHA KAAYA',
    emoji: '🗿',
    hp: 200,
    speed: 230,
    scale: 1.45,
    skin: '#6d4c41',
    skinDark: '#4e342e',
    accent: '#8d6e63',
    weapon: 'club',
    monster: 'giant',
    basic: { type: 'melee', dmg: 22, kb: 420, heavy: true },
    special: { type: 'aoe', dmg: 16, kb: 380, heavy: true, reachBonus: 60 },
    super: { type: 'aoe', dmg: 32, kb: 560, unblockable: true, heavy: true, reachBonus: 100 },
  },
};

export const ROSTER: CharacterKind[] = [
  'rama',
  'lakshman',
  'hanuman',
  'sugriv',
  'vibhishan',
  'meghnad',
  'ravan',
  'kumbhkarn',
];

export interface Fighter {
  kind: CharacterKind;
  x: number;
  y: number; // feet position; 620 = ground
  vx: number;
  vy: number;
  facing: 1 | -1;
  hp: number;
  maxHp: number;
  shakti: number; // 0..100
  state: 'idle' | 'walk' | 'jump' | 'block' | 'attack' | 'hit' | 'ko' | 'win';
  stateT: number;
  attackKind: number; // 0 basic, 1 special, 2 super
  attackDone: boolean;
  hitT: number;
  cooldown: number;
  onGround: boolean;
  phase2: boolean;
  aiTimer: number;
  aiAction: 'approach' | 'retreat' | 'melee' | 'shoot' | 'teleport' | 'idle';
  walkCycle: number;
}

export interface Projectile {
  x: number;
  y: number;
  vx: number;
  vy: number;
  grav: number;
  kind: ProjectileKind;
  owner: CharacterKind;
  dmg: number;
  kb: number;
  heavy: boolean;
  unblockable: boolean;
  life: number;
  t: number;
}

export interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
  color: string;
  size: number;
  grav: number;
  kind: 'spark' | 'smoke' | 'ember';
}

export interface FloatText {
  x: number;
  y: number;
  vy: number;
  life: number;
  text: string;
  color: string;
  size: number;
}

export interface Ring {
  x: number;
  y: number;
  r: number;
  maxR: number;
  life: number;
  maxLife: number;
  color: string;
  width: number;
}

export type Phase = 'intro' | 'fight' | 'roundEnd' | 'matchEnd';

export interface Input {
  dx: number;
  jump: boolean;
  block: boolean;
  attack: boolean;
  special: boolean;
}

export interface GameState {
  phase: Phase;
  phaseT: number;
  round: number;
  wins: [number, number];
  time: number;
  player: Fighter;
  enemy: Fighter;
  projectiles: Projectile[];
  particles: Particle[];
  texts: FloatText[];
  rings: Ring[];
  embers: Particle[];
  shake: number;
  flash: number;
  flashColor: string;
  slowmo: number;
  t: number;
  difficulty: 1 | 2 | 3;
  playerKind: CharacterKind;
  enemyKind: CharacterKind;
  paused: boolean;
  banner: string;
  bannerSub: string;
}

export const VW = 1280;
export const VH = 720;
export const GROUND_Y = 620;
export const GRAVITY = 2400;
export const JUMP_V = -1000;
export const ARENA_L = 60;
export const ARENA_R = VW - 60;

function makeFighter(kind: CharacterKind, x: number, facing: 1 | -1): Fighter {
  return {
    kind,
    x,
    y: GROUND_Y,
    vx: 0,
    vy: 0,
    facing,
    hp: CHARS[kind].hp,
    maxHp: CHARS[kind].hp,
    shakti: 0,
    state: 'idle',
    stateT: 0,
    attackKind: 0,
    attackDone: false,
    hitT: 0,
    cooldown: 0,
    onGround: true,
    phase2: false,
    aiTimer: 0.8,
    aiAction: 'approach',
    walkCycle: 0,
  };
}

export function createGame(
  playerKind: CharacterKind,
  enemyKind: CharacterKind,
  difficulty: 1 | 2 | 3
): GameState {
  const embers: Particle[] = [];
  for (let i = 0; i < 36; i++) {
    embers.push({
      x: Math.random() * VW,
      y: Math.random() * VH,
      vx: (Math.random() - 0.5) * 24,
      vy: -18 - Math.random() * 32,
      life: 1,
      maxLife: 1,
      color: '#ffb347',
      size: 1.5 + Math.random() * 2.5,
      grav: 0,
      kind: 'ember',
    });
  }
  return {
    phase: 'intro',
    phaseT: 0,
    round: 1,
    wins: [0, 0],
    time: 99,
    player: makeFighter(playerKind, 380, 1),
    enemy: makeFighter(enemyKind, 900, -1),
    projectiles: [],
    particles: [],
    texts: [],
    rings: [],
    embers,
    shake: 0,
    flash: 0,
    flashColor: '#ffffff',
    slowmo: 0,
    t: 0,
    difficulty,
    playerKind,
    enemyKind,
    paused: false,
    banner: 'RAM YUDH',
    bannerSub: `${CHARS[playerKind].name} VS ${CHARS[enemyKind].name}`,
  };
}

function startRound(g: GameState) {
  const p = makeFighter(g.playerKind, 380, 1);
  const e = makeFighter(g.enemyKind, 900, -1);
  g.player = p;
  g.enemy = e;
  g.projectiles = [];
  g.particles = [];
  g.texts = [];
  g.rings = [];
  g.time = 99;
  g.phase = 'intro';
  g.phaseT = 0;
  g.banner = `ROUND ${g.round}`;
  g.bannerSub = 'YUDH!';
}

function setState(f: Fighter, s: Fighter['state']) {
  if (f.state !== s) {
    f.state = s;
    f.stateT = 0;
  }
}

export function spawnParticles(
  g: GameState,
  x: number,
  y: number,
  n: number,
  color: string,
  opts?: { speed?: number; grav?: number; size?: number; kind?: Particle['kind']; life?: number }
) {
  const speed = opts?.speed ?? 260;
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const s = speed * (0.3 + Math.random() * 0.7);
    g.particles.push({
      x,
      y,
      vx: Math.cos(a) * s,
      vy: Math.sin(a) * s - 60,
      life: opts?.life ?? 0.5 + Math.random() * 0.4,
      maxLife: opts?.life ?? 0.9,
      color,
      size: (opts?.size ?? 3) * (0.6 + Math.random() * 0.8),
      grav: opts?.grav ?? 900,
      kind: opts?.kind ?? 'spark',
    });
  }
}

function addText(g: GameState, x: number, y: number, text: string, color: string, size = 34) {
  g.texts.push({ x, y, vy: -70, life: 0.9, text, color, size });
}

function addRing(g: GameState, x: number, y: number, maxR: number, color: string, width = 6, life = 0.4) {
  g.rings.push({ x, y, r: 10, maxR, life, maxLife: life, color, width });
}

interface HitInfo {
  dmg: number;
  kb: number;
  unblockable: boolean;
  heavy: boolean;
}

function applyHit(g: GameState, target: Fighter, attacker: Fighter, info: HitInfo) {
  if (target.state === 'ko') return;
  const facingAway = Math.sign(target.x - attacker.x) === attacker.facing;
  let dmg = info.dmg;
  let blocked = false;
  if (!info.unblockable && target.state === 'block' && facingAway) {
    dmg = Math.max(1, Math.round(dmg * 0.22));
    blocked = true;
  }
  target.hp = Math.max(0, target.hp - dmg);
  if (attacker !== target) {
    const shak = attacker === g.player ? 1 : 0;
    attacker.shakti = Math.min(100, attacker.shakti + dmg * 0.8 * shak);
  }
  target.shakti = Math.min(100, target.shakti + dmg * 0.35);
  target.vx = attacker.facing * info.kb;
  if (blocked) {
    addText(g, target.x, target.y - 150, 'BLOCK', '#7ec8ff', 24);
    spawnParticles(g, target.x + target.facing * 30, target.y - 110, 8, '#9fd4ff', { speed: 200, size: 2.5 });
    g.shake = Math.max(g.shake, 3);
  } else {
    setState(target, 'hit');
    target.hitT = info.heavy ? 0.5 : 0.32;
    addText(g, target.x, target.y - 150, `-${dmg}`, info.heavy ? '#ffd23f' : '#ff5a5a', info.heavy ? 40 : 30);
    spawnParticles(g, target.x - target.facing * 10, target.y - 115, info.heavy ? 22 : 12, info.heavy ? '#ffcf40' : '#ff6a4a', {
      speed: info.heavy ? 420 : 280,
      size: info.heavy ? 4.5 : 3.2,
    });
    g.shake = Math.max(g.shake, info.heavy ? 16 : 7);
  }
  if (target.hp <= 0) {
    setState(target, 'ko');
    target.vy = -520;
    target.vx = attacker.facing * 320;
    g.slowmo = 1.4;
    g.flash = 0.7;
    g.flashColor = '#ff3b3b';
    addRing(g, target.x, target.y - 110, 240, '#ff8a5a', 10, 0.7);
    spawnParticles(g, target.x, target.y - 110, 40, '#ff9a6a', { speed: 520, size: 5 });
  }
}

function meleeHit(g: GameState, attacker: Fighter, info: HitInfo, reach: number) {
  const target = attacker === g.player ? g.enemy : g.player;
  const dx = Math.abs(target.x - attacker.x);
  const facingRightWay = Math.sign(target.x - attacker.x) === attacker.facing;
  const vOverlap = Math.abs(target.y - attacker.y) < 190;
  if (dx < reach && facingRightWay && vOverlap) {
    applyHit(g, target, attacker, info);
    return true;
  }
  return false;
}

function spawnProj(g: GameState, f: Fighter, kind: ProjectileKind, dmg: number, kb: number, heavy: boolean, unblockable: boolean, speed: number, yOff: number, vy = 0, grav = 0) {
  g.projectiles.push({
    x: f.x + f.facing * 55,
    y: f.y - yOff,
    vx: speed * f.facing,
    vy,
    grav,
    kind,
    owner: f.kind,
    dmg,
    kb,
    heavy,
    unblockable,
    life: 3,
    t: 0,
  });
}

function doAttack(g: GameState, f: Fighter) {
  if (f.cooldown > 0 || f.state === 'attack' || f.state === 'hit' || f.state === 'ko') return;
  const spec = CHARS[f.kind];
  f.state = 'attack';
  f.stateT = 0;
  f.attackKind = 0;
  f.attackDone = false;
  f.cooldown = spec.basic.type === 'melee' ? 0.5 : 0.38;
  if (spec.basic.heavy) f.cooldown += 0.3;
  if (f.kind === 'ravan') f.cooldown = 0.5 * (g.difficulty === 3 ? 0.65 : g.difficulty === 2 ? 0.8 : 1);
}

function doSpecial(g: GameState, f: Fighter) {
  if (f.shakti < 50 || f.state === 'attack' || f.state === 'hit' || f.state === 'ko') return;
  const superReady = f.shakti >= 100;
  f.attackKind = superReady ? 2 : 1;
  f.state = 'attack';
  f.stateT = 0;
  f.attackDone = false;
  f.cooldown = 0.8;
  if (superReady) {
    f.shakti = 0;
    g.flash = 0.5;
    g.flashColor = '#ffd94a';
    g.slowmo = 0.5;
    g.shake = Math.max(g.shake, 10);
  }
}

function spawnRain(g: GameState, f: Fighter, move: MoveSpec) {
  const target = f === g.player ? g.enemy : g.player;
  const kind = (move.proj ?? 'firerain') as ProjectileKind;
  for (let i = 0; i < (move.count ?? 3); i++) {
    const px = target.x + (i - ((move.count ?? 3) - 1) / 2) * 170;
    g.projectiles.push({
      x: Math.min(ARENA_R, Math.max(ARENA_L, px)),
      y: -60 - i * 40,
      vx: 0,
      vy: 640,
      grav: 0,
      kind,
      owner: f.kind,
      dmg: move.dmg,
      kb: move.kb,
      heavy: !!move.heavy,
      unblockable: false,
      life: 2.5,
      t: 0,
    });
  }
}

function teleportBehind(g: GameState, f: Fighter, color: string) {
  const target = f === g.player ? g.enemy : g.player;
  spawnParticles(g, f.x, f.y - 110, 20, color, { speed: 300, size: 3.5 });
  const side = target.x > ARENA_L + 150 ? -1 : 1;
  f.x = Math.min(ARENA_R - 20, Math.max(ARENA_L + 20, target.x + side * 150));
  f.facing = side > 0 ? -1 : 1;
  spawnParticles(g, f.x, f.y - 110, 20, color, { speed: 300, size: 3.5 });
  addRing(g, f.x, f.y - 100, 90, color, 5, 0.3);
}

function resolveAttackFrame(g: GameState, f: Fighter) {
  if (f.state !== 'attack' || f.attackDone) return;
  const spec = CHARS[f.kind];
  const move = f.attackKind === 0 ? spec.basic : f.attackKind === 1 ? spec.special : spec.super;
  const t = f.stateT;
  const target = f === g.player ? g.enemy : g.player;
  const toward = Math.sign(target.x - f.x) === f.facing;

  const meleeReach = 150 * spec.scale + (move.reachBonus ?? 0);

  switch (move.type) {
    case 'proj':
      if (t > 0.2) {
        spawnProj(g, f, move.proj!, move.dmg, move.kb, !!move.heavy, !!move.unblockable, move.projSpeed ?? 900, 115);
        if (move.proj === 'fire' || move.proj === 'shakti') {
          spawnParticles(g, f.x + f.facing * 60, f.y - 115, 10, '#ff8c3a', { speed: 220, size: 3 });
        }
        f.attackDone = true;
      }
      break;
    case 'melee':
      if (t > 0.18) {
        const hit = meleeHit(g, f, { dmg: move.dmg, kb: move.kb, unblockable: !!move.unblockable, heavy: !!move.heavy }, meleeReach);
        if (hit) {
          if (move.heavy) {
            addRing(g, f.x + f.facing * 90, f.y - 40, 130, spec.accent, 7, 0.35);
            g.shake = Math.max(g.shake, 12);
          }
          f.attackDone = true;
        } else if (t > 0.34) f.attackDone = true;
      }
      break;
    case 'aoe':
      if (t > (f.attackKind === 2 ? 0.45 : 0.3)) {
        const hit = meleeHit(g, f, { dmg: move.dmg, kb: move.kb, unblockable: !!move.unblockable, heavy: !!move.heavy }, meleeReach);
        addRing(g, f.x + f.facing * 60, GROUND_Y - 10, move.type === 'aoe' ? 300 : 150, spec.accent, 12, 0.55);
        spawnParticles(g, f.x, GROUND_Y - 20, 30, '#c98a4b', { speed: 460, size: 5, grav: 1300 });
        g.shake = Math.max(g.shake, f.attackKind === 2 ? 26 : 14);
        f.attackDone = true;
        void hit;
      }
      break;
    case 'volley':
      if (t > 0.3) {
        for (let i = 0; i < (move.count ?? 3); i++) {
          const vy = (i - ((move.count ?? 3) - 1) / 2) * 60;
          spawnProj(g, f, move.proj!, move.dmg, move.kb, !!move.heavy, false, move.projSpeed ?? 820, 115, vy, 60);
        }
        f.attackDone = true;
      }
      break;
    case 'rain':
      if (t > 0.4) {
        spawnRain(g, f, move);
        f.attackDone = true;
      }
      break;
    case 'tele-strike':
      if (t > 0.18 && !f.attackDone) {
        teleportBehind(g, f, spec.accent);
        const hit = meleeHit(g, f, { dmg: move.dmg, kb: move.kb, unblockable: false, heavy: !!move.heavy }, meleeReach + 40);
        f.attackDone = true;
        void hit;
      }
      break;
    case 'heal-nova':
      if (t > 0.4) {
        f.hp = Math.min(f.maxHp, f.hp + (move.heal ?? 25));
        addText(g, f.x, f.y - 170, `+${move.heal}`, '#7ddb7d', 34);
        addRing(g, f.x, f.y - 110, 320, '#7ddb7d', 12, 0.6);
        spawnParticles(g, f.x, f.y - 110, 34, '#a5f0a5', { speed: 400, size: 4 });
        const dx = Math.abs(target.x - f.x);
        if (dx < 320 && toward) {
          applyHit(g, target, f, { dmg: move.dmg, kb: move.kb, unblockable: true, heavy: true });
        }
        f.attackDone = true;
      }
      break;
  }
}

function updateAI(g: GameState, dt: number) {
  const e = g.enemy;
  const p = g.player;
  if (e.state === 'ko' || e.state === 'hit' || e.state === 'attack' || g.phase !== 'fight') return;
  const spec = CHARS[e.kind];
  e.aiTimer -= dt;
  const dist = p.x - e.x;
  const adist = Math.abs(dist);
  const spd = (g.difficulty === 3 ? 1.35 : g.difficulty === 2 ? 1.15 : 1) * (e.phase2 ? 1.3 : 1);

  if (e.aiTimer <= 0) {
    const r = Math.random();
    const hasProj = spec.basic.type === 'proj';
    if (adist > 420) e.aiAction = hasProj ? (r < 0.55 ? 'approach' : 'shoot') : 'approach';
    else if (adist > 200)
      e.aiAction = r < 0.5 ? 'approach' : hasProj ? (r < 0.8 ? 'shoot' : 'retreat') : r < 0.75 ? 'approach' : 'retreat';
    else
      e.aiAction = r < 0.55 ? 'melee' : r < 0.72 ? 'retreat' : spec.teleport && r < 0.88 ? 'teleport' : 'melee';
    e.aiTimer = (0.35 + Math.random() * 0.5) / spd;
  }

  const move = (dir: number) => {
    e.vx = dir * spec.speed * spd;
    if (dir !== 0) {
      e.facing = dir > 0 ? 1 : -1;
      setState(e, 'walk');
      e.walkCycle += dt * 9;
    }
  };

  switch (e.aiAction) {
    case 'approach':
      move(Math.sign(dist));
      break;
    case 'retreat':
      move(-Math.sign(dist) * 0.8);
      break;
    case 'melee':
      if (adist < 150 * spec.scale + 60) {
        e.facing = dist >= 0 ? 1 : -1;
        doAttack(g, e);
      } else move(Math.sign(dist));
      break;
    case 'shoot':
      e.facing = dist >= 0 ? 1 : -1;
      if (e.cooldown <= 0) {
        e.state = 'attack';
        e.stateT = 0;
        e.attackKind = 0;
        e.attackDone = false;
        e.cooldown = 0.9 / spd;
      }
      break;
    case 'teleport':
      teleportBehind(g, e, spec.accent);
      e.aiAction = 'melee';
      e.aiTimer = 0.2;
      break;
    default:
      setState(e, 'idle');
  }
}

function updateFighter(g: GameState, f: Fighter, isPlayer: boolean, input: Input, dt: number) {
  f.cooldown = Math.max(0, f.cooldown - dt);
  f.stateT += dt;
  const spec = CHARS[f.kind];

  if (f.state === 'ko') {
    f.vy += GRAVITY * dt;
    f.y += f.vy * dt;
    f.x += f.vx * dt;
    f.vx *= 0.92;
    if (f.y >= GROUND_Y) {
      f.y = GROUND_Y;
      f.vy = 0;
      f.vx = 0;
    }
    return;
  }
  if (f.state === 'hit') {
    f.hitT -= dt;
    f.vy += GRAVITY * dt;
    f.y += f.vy * dt;
    f.x += f.vx * dt;
    f.vx *= 0.88;
    if (f.y >= GROUND_Y) {
      f.y = GROUND_Y;
      f.vy = 0;
      f.onGround = true;
    }
    if (f.hitT <= 0) setState(f, 'idle');
    return;
  }
  if (f.state === 'win') return;

  const speedMul = f.phase2 ? 1.3 : 1;

  if (f.state === 'attack') {
    f.vx *= 0.8;
    resolveAttackFrame(g, f);
    const long = f.attackKind === 2;
    const atkDur = long ? 0.8 : spec.basic.type === 'proj' ? 0.42 : 0.5;
    if (f.stateT >= atkDur) setState(f, 'idle');
  } else if (isPlayer && g.phase === 'fight') {
    if (input.attack) doAttack(g, f);
    else if (input.special) doSpecial(g, f);

    {
      if (input.block && f.onGround) {
        setState(f, 'block');
        f.vx = 0;
      } else {
        if (input.jump && f.onGround) {
          f.vy = JUMP_V;
          f.onGround = false;
          setState(f, 'jump');
          spawnParticles(g, f.x, GROUND_Y - 4, 6, '#9a8a6a', { speed: 120, size: 2.5, grav: 700, life: 0.4 });
        }
        if (Math.abs(input.dx) > 0.15) {
          f.vx = input.dx * spec.speed * speedMul;
          f.facing = g.enemy.x > f.x + 8 ? 1 : g.enemy.x < f.x - 8 ? -1 : f.facing;
          if (f.onGround) {
            setState(f, 'walk');
            f.walkCycle += dt * 10;
          }
        } else {
          f.vx *= 0.7;
          if (f.onGround) setState(f, 'idle');
        }
      }
    }
  } else if (!isPlayer) {
    if (f.onGround && Math.abs(f.vx) < 20 && f.state !== 'walk') {
      setState(f, 'idle');
    }
  }

  f.vy += GRAVITY * dt;
  f.x += f.vx * dt;
  f.y += f.vy * dt;
  if (f.y >= GROUND_Y) {
    if (!f.onGround && f.vy > 400) {
      spawnParticles(g, f.x, GROUND_Y - 4, 8, '#a08a63', { speed: 160, size: 3, grav: 900, life: 0.35 });
    }
    f.y = GROUND_Y;
    f.vy = 0;
    f.onGround = true;
    if (f.state === 'jump') setState(f, 'idle');
  } else {
    f.onGround = false;
  }
  f.x = Math.min(ARENA_R, Math.max(ARENA_L, f.x));
  if (f.state === 'walk' || f.state === 'idle') f.facing = g.enemy.x > f.x ? 1 : -1;

  if (spec.phase2 && !f.phase2 && f.hp <= f.maxHp * 0.5) {
    f.phase2 = true;
    g.flash = 0.6;
    g.flashColor = '#ff4a2a';
    g.shake = Math.max(g.shake, 20);
    g.banner = 'RAVAN KRODHIT!';
    g.bannerSub = 'DUS SHIR JAL UTHE';
    g.phaseT = -1.2;
    spawnParticles(g, f.x, f.y - 140, 40, '#ff5a2a', { speed: 480, size: 5 });
    addRing(g, f.x, f.y - 120, 260, '#ff6a3a', 10, 0.6);
  }
}

function updateProjectiles(g: GameState, dt: number) {
  const survivors: Projectile[] = [];
  for (const pr of g.projectiles) {
    pr.t += dt;
    pr.life -= dt;
    pr.x += pr.vx * dt;
    pr.y += pr.vy * dt;
    pr.vy += pr.grav * dt;
    if ((pr.kind === 'firerain' || pr.kind === 'snakerain') && pr.y >= GROUND_Y - 10) {
      const col = pr.kind === 'firerain' ? '#ff7a2a' : '#b04af0';
      spawnParticles(g, pr.x, GROUND_Y - 10, 14, col, { speed: 260, size: 4, grav: 1100 });
      addRing(g, pr.x, GROUND_Y - 6, 70, col, 5, 0.3);
      pr.life = 0;
      continue;
    }
    if (pr.kind === 'boulder' && pr.y >= GROUND_Y - 20 && pr.vy > 0) {
      spawnParticles(g, pr.x, GROUND_Y - 10, 10, '#9e9e9e', { speed: 200, size: 3.5, grav: 1000 });
      pr.life = 0;
      continue;
    }
    const target = pr.owner === g.playerKind ? g.enemy : g.player;
    const attacker = pr.owner === g.playerKind ? g.player : g.enemy;
    const dx = Math.abs(target.x - pr.x);
    const dy = pr.y - (target.y - 115);
    if (dx < 55 && Math.abs(dy) < 95 && target.state !== 'ko') {
      applyHit(g, target, attacker, {
        dmg: pr.dmg,
        kb: pr.kb,
        unblockable: pr.unblockable,
        heavy: pr.heavy,
      });
      if (pr.kind === 'brahma') {
        addRing(g, pr.x, pr.y, 220, '#ffe27a', 12, 0.6);
        spawnParticles(g, pr.x, pr.y, 45, '#ffd94a', { speed: 560, size: 5 });
        g.flash = 0.6;
        g.flashColor = '#fff3c4';
        g.slowmo = 0.8;
      } else {
        spawnParticles(g, pr.x, pr.y, pr.heavy ? 16 : 8, pr.heavy ? '#ff8c3a' : '#cfd8dc', { speed: 260, size: 3 });
      }
      pr.life = 0;
    }
    if (pr.life > 0 && pr.x > -100 && pr.x < VW + 100) {
      if (Math.random() < 0.6 && (pr.kind === 'arrow' || pr.kind === 'fire' || pr.kind === 'brahma' || pr.kind === 'shakti' || pr.kind === 'snake' || pr.kind === 'fireball')) {
        g.particles.push({
          x: pr.x,
          y: pr.y,
          vx: -pr.vx * 0.05,
          vy: (Math.random() - 0.5) * 30,
          life: 0.25,
          maxLife: 0.25,
          color: pr.kind === 'snake' ? '#b04af0' : pr.kind === 'arrow' ? '#b0bec5' : '#ff9a3a',
          size: pr.kind === 'brahma' ? 7 : 3,
          grav: 0,
          kind: 'spark',
        });
      }
      survivors.push(pr);
    }
  }
  g.projectiles = survivors;
}

function updateFx(g: GameState, dt: number) {
  g.particles = g.particles.filter((p) => {
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += p.grav * dt;
    if (p.kind === 'smoke') p.vy -= 30 * dt;
    return p.life > 0;
  });
  g.texts = g.texts.filter((t) => {
    t.life -= dt;
    t.y += t.vy * dt;
    return t.life > 0;
  });
  g.rings = g.rings.filter((r) => {
    r.life -= dt;
    r.r = 10 + (r.maxR - 10) * (1 - r.life / r.maxLife);
    return r.life > 0;
  });
  for (const e of g.embers) {
    e.x += e.vx * dt;
    e.y += e.vy * dt;
    if (e.y < -10) {
      e.y = VH + 10;
      e.x = Math.random() * VW;
    }
    if (e.x < -10) e.x = VW + 10;
    if (e.x > VW + 10) e.x = -10;
  }
  g.shake = Math.max(0, g.shake - dt * 40);
  g.flash = Math.max(0, g.flash - dt * 2.2);
  g.slowmo = Math.max(0, g.slowmo - dt);
}

function endRound(g: GameState, winnerIsPlayer: boolean | null) {
  g.phase = 'roundEnd';
  g.phaseT = 0;
  if (winnerIsPlayer === true) {
    g.wins[0]++;
    g.banner = 'VIJAYI RAHE!';
    g.bannerSub = `ROUND ${g.round} — ${CHARS[g.playerKind].name} VIJAYI`;
  } else if (winnerIsPlayer === false) {
    g.wins[1]++;
    g.banner = `${CHARS[g.enemyKind].name} VIJAYI`;
    g.bannerSub = `ROUND ${g.round} — HAR GAYE`;
  } else {
    g.banner = 'SAMAY SAMAPT';
    g.bannerSub = 'KOI VIJAYI NAHI';
  }
}

export function update(g: GameState, rawDt: number, input: Input) {
  if (g.paused) return;
  const dtScale = g.slowmo > 0 ? 0.3 : 1;
  const dt = Math.min(rawDt, 1 / 30) * dtScale;
  g.t += dt;
  g.phaseT += rawDt;

  const idleInput: Input = { dx: 0, jump: false, block: false, attack: false, special: false };

  if (g.phase === 'intro') {
    if (g.phaseT > 2.2) {
      g.phase = 'fight';
      g.phaseT = 0;
    }
    updateFx(g, dt);
    return;
  }

  if (g.phase === 'fight') {
    g.time -= dt;
    updateFighter(g, g.player, true, input, dt);
    updateAI(g, dt);
    updateFighter(g, g.enemy, false, input, dt);
    updateProjectiles(g, dt);

    if (g.player.hp <= 0 || g.enemy.hp <= 0) {
      endRound(g, g.player.hp <= 0 ? false : true);
    } else if (g.time <= 0) {
      endRound(g, g.player.hp === g.enemy.hp ? null : g.player.hp > g.enemy.hp);
    }
  } else if (g.phase === 'roundEnd') {
    updateFighter(g, g.player, true, idleInput, dt);
    updateFighter(g, g.enemy, false, idleInput, dt);
    if (g.phaseT > 2.4) {
      if (g.wins[0] >= 2 || g.wins[1] >= 2 || g.round >= 3) {
        g.phase = 'matchEnd';
        g.phaseT = 0;
        g.banner = g.wins[0] > g.wins[1] ? 'JAI SHRI RAM!' : 'PARAJAY HUI...';
        g.bannerSub =
          g.wins[0] > g.wins[1]
            ? `${CHARS[g.playerKind].name} VIJAYI — DHARM KI JEET`
            : 'PHIR PRAYAS KARO, VEER!';
      } else {
        g.round++;
        startRound(g);
      }
    }
  } else if (g.phase === 'matchEnd') {
    updateFighter(g, g.player, true, idleInput, dt);
    updateFighter(g, g.enemy, false, idleInput, dt);
    if (g.wins[0] > g.wins[1] && g.player.state !== 'win') setState(g.player, 'win');
  }

  updateFx(g, dt);
}
