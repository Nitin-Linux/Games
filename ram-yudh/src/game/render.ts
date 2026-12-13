// RAM YUDH — Skia vector renderer (8 characters, config-driven)
import { Skia, type SkCanvas, type SkPaint, type SkPath } from '@shopify/react-native-skia';
import { CHARS, GROUND_Y, VH, VW, type CharacterKind, type Fighter, type GameState, type Projectile } from './engine';

function paint(color: string, style: 'fill' | 'stroke' = 'fill', width = 2): SkPaint {
  const p = Skia.Paint();
  p.setColor(Skia.Color(color));
  p.setStyle(style === 'fill' ? 0 : 1);
  p.setStrokeWidth(width);
  p.setAntiAlias(true);
  return p;
}

function line(canvas: SkCanvas, x1: number, y1: number, x2: number, y2: number, color: string, width: number) {
  canvas.drawLine(x1, y1, x2, y2, paint(color, 'stroke', width));
}

function path(build: (pb: ReturnType<typeof Skia.PathBuilder.Make>) => void): SkPath {
  const pb = Skia.PathBuilder.Make();
  build(pb);
  return pb.build();
}

// ---------- background ----------
export function drawBackground(canvas: SkCanvas, t: number) {
  const sky = Skia.Paint();
  sky.setShader(
    Skia.Shader.MakeLinearGradient(
      { x: 0, y: 0 },
      { x: 0, y: VH },
      [Skia.Color('#2b1055'), Skia.Color('#7b2d6e'), Skia.Color('#c94f4f'), Skia.Color('#e8863a')],
      [0, 0.4, 0.7, 1],
      0
    )
  );
  canvas.drawRect(Skia.XYWHRect(0, 0, VW, VH), sky);

  const sunR = 70 + Math.sin(t * 0.7) * 4;
  canvas.drawCircle(1050, 200, sunR * 2.2, paint('rgba(255,179,71,0.25)'));
  canvas.drawCircle(1050, 200, sunR, paint('#ffcf6a'));

  const m1 = path((pb) => {
    pb.moveTo(0, 480);
    pb.lineTo(180, 340);
    pb.lineTo(360, 460);
    pb.lineTo(560, 320);
    pb.lineTo(760, 470);
    pb.lineTo(1000, 360);
    pb.lineTo(1280, 470);
    pb.lineTo(1280, 720);
    pb.lineTo(0, 720);
    pb.close();
  });
  canvas.drawPath(m1, paint('#3a1f4d'));

  const city = paint('#c9922a');
  const cityDark = paint('#8a6414');
  const towers: Array<[number, number, number, number]> = [
    [880, 430, 60, 210],
    [960, 380, 80, 260],
    [1070, 420, 55, 220],
    [1150, 400, 70, 240],
  ];
  for (const [x, y, w, h] of towers) {
    canvas.drawRect(Skia.XYWHRect(x, y, w, h), city);
    const roof = path((pb) => {
      pb.moveTo(x - 8, y);
      pb.lineTo(x + w / 2, y - 46);
      pb.lineTo(x + w + 8, y);
      pb.close();
    });
    canvas.drawPath(roof, cityDark);
    for (let wy = y + 24; wy < y + h - 20; wy += 40) {
      for (let wx = x + 10; wx < x + w - 12; wx += 26) {
        const a = 0.4 + 0.4 * Math.abs(Math.sin(t * 2 + wx));
        canvas.drawCircle(wx, wy, 3, paint(`rgba(255,220,120,${a})`));
      }
    }
  }

  const tree = paint('#1e1233');
  for (let i = 0; i < 7; i++) {
    const bx = 60 + i * 130 + (i % 2) * 40;
    const by = 545;
    canvas.drawRect(Skia.XYWHRect(bx - 5, by - 60, 10, 65), tree);
    canvas.drawCircle(bx, by - 80, 34, tree);
    canvas.drawCircle(bx - 22, by - 62, 24, tree);
    canvas.drawCircle(bx + 22, by - 62, 24, tree);
  }

  const gr = Skia.Paint();
  gr.setShader(
    Skia.Shader.MakeLinearGradient(
      { x: 0, y: GROUND_Y - 10 },
      { x: 0, y: VH },
      [Skia.Color('#5a4632'), Skia.Color('#3a2c1c')],
      [0, 1],
      0
    )
  );
  canvas.drawRect(Skia.XYWHRect(0, GROUND_Y, VW, VH - GROUND_Y), gr);
  for (let i = 0; i < 24; i++) {
    const gx = (i * 137) % VW;
    canvas.drawRect(Skia.XYWHRect(gx, GROUND_Y + 14 + (i % 4) * 16, 34, 3), paint('rgba(0,0,0,0.18)'));
  }
  line(canvas, 0, GROUND_Y, VW, GROUND_Y, 'rgba(255,200,120,0.35)', 3);
}

export function drawEmbers(canvas: SkCanvas, g: GameState) {
  for (const e of g.embers) {
    const a = 0.3 + 0.5 * Math.abs(Math.sin(g.t * 2 + e.x));
    canvas.drawCircle(e.x, e.y, e.size, paint(`rgba(255,179,71,${a})`));
  }
}

// ---------- fighter ----------
interface Pose {
  bob: number;
  legSwing: number;
  armAngle: number;
  lean: number;
}

function poseOf(f: Fighter): Pose {
  const walking = f.state === 'walk';
  const cyc = f.walkCycle;
  const bob = walking ? Math.abs(Math.sin(cyc)) * 6 : Math.sin(f.stateT * 2.2) * 3;
  const legSwing = walking ? Math.sin(cyc) * 0.6 : f.state === 'jump' ? 0.5 : 0;
  let armAngle = -0.2;
  let lean = 0;
  if (f.state === 'attack') {
    const p = Math.min(1, f.stateT / 0.2);
    armAngle = -1.2 + p * 0.4;
    lean = 0.15 * f.facing;
  } else if (f.state === 'block') {
    armAngle = 0.9;
    lean = -0.08 * f.facing;
  } else if (f.state === 'hit') {
    armAngle = 1.1;
    lean = -0.3 * f.facing;
  }
  return { bob, legSwing, armAngle, lean };
}

function drawLegs(canvas: SkCanvas, x: number, y: number, color: string, swing: number, facing: number, w: number) {
  for (const s of [-1, 1]) {
    const ang = swing * s;
    const kx = x + s * 14 + Math.sin(ang) * 18 * facing;
    const fx = x + s * 14 + Math.sin(ang) * 40 * facing;
    line(canvas, x + s * 12, y - 78, kx, y - 38, color, w);
    line(canvas, kx, y - 38, fx, y, color, w);
    canvas.drawOval(Skia.XYWHRect(fx - 13, y - 8, 26, 10), paint('#3a2a1a'));
  }
}

function drawCrown(canvas: SkCanvas, x: number, y: number, scale: number, color: string) {
  const pts: Array<[number, number]> = [
    [-18, 0], [-18, -14], [-9, -6], [0, -20], [9, -6], [18, -14], [18, 0],
  ];
  const crown = path((pb) => {
    pts.forEach(([px, py], i) => {
      const wx = x + px * scale;
      const wy = y + py * scale;
      if (i === 0) pb.moveTo(wx, wy);
      else pb.lineTo(wx, wy);
    });
    pb.close();
  });
  canvas.drawPath(crown, paint(color));
  canvas.drawCircle(x, y - 8 * scale, 3 * scale, paint('#fff3c4'));
}

function drawWeapon(canvas: SkCanvas, f: Fighter, spec: typeof CHARS[CharacterKind], hx: number, hyy: number, armSwing: number, fc: number) {
  const t = f.stateT;
  const attacking = f.state === 'attack';
  const sw = attacking ? Math.min(1, t / 0.18) : 0;

  if (spec.weapon === 'bow') {
    const bowR = 46;
    const bx = hx + fc * 8;
    canvas.drawCircle(bx, hyy, bowR, paint(spec.accent, 'stroke', 6));
    const draw = attacking ? Math.min(1, t / 0.15) : 0;
    line(canvas, bx - fc * 10, hyy - bowR + 6, bx - fc * (10 + draw * 30), hyy, '#e8e0d0', 2);
    line(canvas, bx - fc * (10 + draw * 30), hyy, bx - fc * 10, hyy + bowR - 6, '#e8e0d0', 2);
    if (attacking) {
      const ax = bx - fc * (10 + draw * 30);
      const arrowCol = f.attackKind === 0 ? '#cfd8dc' : f.attackKind === 1 ? '#ff9a3a' : '#ffe27a';
      line(canvas, ax, hyy, ax + fc * 70, hyy, arrowCol, 4);
      canvas.drawCircle(ax + fc * 70, hyy, f.attackKind === 2 ? 10 : 4, paint(arrowCol));
    }
  } else if (spec.weapon === 'gada') {
    const gx = hx + fc * (20 + sw * 30);
    const gy = hyy - (20 + sw * 50);
    line(canvas, hx, hyy, gx, gy, '#8d6e63', 9);
    const gr = (f.kind === 'hanuman' ? 24 : 18) + f.attackKind * 6;
    canvas.drawCircle(gx, gy, gr, paint(spec.accent));
    canvas.drawCircle(gx, gy, gr * 0.6, paint(spec.skinDark));
    canvas.drawCircle(gx - gr * 0.3, gy - gr * 0.3, 5, paint('#fff8e1'));
  } else if (spec.weapon === 'sword') {
    const sx = hx + fc * (26 + sw * 40);
    const sy = hyy - (10 + sw * 60);
    line(canvas, hx, hyy, sx, sy, '#9e9e9e', 7);
    const blade = path((pb) => {
      pb.moveTo(sx, sy);
      pb.lineTo(sx + fc * 60, sy - 30 - sw * 30);
      pb.lineTo(sx + fc * 66, sy - 18 - sw * 30);
      pb.close();
    });
    canvas.drawPath(blade, paint('#eceff1'));
  } else if (spec.weapon === 'trishul') {
    const tx = hx + fc * (16 + sw * 20);
    const ty = hyy - (30 + sw * 40);
    line(canvas, hx, hyy, tx, ty, '#a1887f', 7);
    const tipY = ty - 42;
    line(canvas, tx, ty, tx, tipY, spec.accent, 5);
    line(canvas, tx, tipY + 14, tx - 14, tipY - 6, spec.accent, 5);
    line(canvas, tx, tipY + 14, tx + 14, tipY - 6, spec.accent, 5);
  } else {
    // club — kumbhkarn
    const gx = hx + fc * (22 + sw * 34);
    const gy = hyy - (16 + sw * 44);
    line(canvas, hx, hyy, gx, gy, '#6d4c41', 14);
    canvas.drawOval(Skia.XYWHRect(gx - 16, gy - 44, 32, 52), paint(spec.accent));
    for (let i = 0; i < 3; i++) {
      canvas.drawCircle(gx - 8 + i * 8, gy - 30 + i * 14, 3, paint('#4e342e'));
    }
  }
  void armSwing;
}

function drawMonster(canvas: SkCanvas, f: Fighter, spec: typeof CHARS[CharacterKind], x: number, hy: number, t: number, fc: number) {
  if (spec.monster === 'tenheads') {
    for (let i = 0; i < 9; i++) {
      const ang = -0.9 + (i / 8) * 1.8;
      const hx2 = x + Math.sin(ang) * 46;
      const hy2 = hy - 6 - Math.cos(ang) * 26;
      canvas.drawCircle(hx2, hy2, 12, paint(f.phase2 ? '#a04343' : '#6d4c41'));
      canvas.drawCircle(hx2 + Math.sign(ang) * 4, hy2 - 1, 1.8, paint('#ffca28'));
    }
    if (f.phase2) {
      for (let i = 0; i < 5; i++) {
        const fx = x - 60 + i * 30;
        const fh = 14 + Math.sin(t * 9 + i) * 6;
        const fl = path((pb) => {
          pb.moveTo(fx - 6, hy - 40);
          pb.lineTo(fx, hy - 40 - fh);
          pb.lineTo(fx + 6, hy - 40);
          pb.close();
        });
        canvas.drawPath(fl, paint(`rgba(255,${120 + i * 20},40,0.85)`));
      }
    }
  } else if (spec.monster === 'snake') {
    const hood = path((pb) => {
      pb.moveTo(x - 30, hy + 8);
      pb.cubicTo(x - 34, hy - 34, x + 34, hy - 34, x + 30, hy + 8);
      pb.close();
    });
    canvas.drawPath(hood, paint('#4a148c'));
    canvas.drawCircle(x - 10, hy - 16, 2.4, paint('#4dd0e1'));
    canvas.drawCircle(x + 10, hy - 16, 2.4, paint('#4dd0e1'));
  }
}

function drawHead(canvas: SkCanvas, f: Fighter, spec: typeof CHARS[CharacterKind], x: number, hy: number, fc: number, t: number) {
  const isMonkey = spec.monster === 'tail';
  const faceR = (isMonkey ? 19 : 17) * (spec.monster === 'giant' ? 1.2 : 1);

  if (spec.monster === 'snake') drawMonster(canvas, f, spec, x, hy, t, fc);
  canvas.drawCircle(x, hy, faceR, paint(spec.skin));
  if (isMonkey) {
    canvas.drawCircle(x + fc * 5, hy + 3, faceR * 0.62, paint('#f7c789'));
    canvas.drawCircle(x + fc * 9, hy + 1, 2.2, paint('#101020'));
    drawCrown(canvas, x, hy - faceR - 2, 1, spec.accent);
  } else if (spec.monster === 'tenheads') {
    drawMonster(canvas, f, spec, x, hy, t, fc);
    canvas.drawCircle(x, hy - 10, 20, paint(f.phase2 ? '#a04343' : '#6d4c41'));
    drawCrown(canvas, x, hy - 28, 1.4, spec.accent);
    canvas.drawCircle(x + fc * 6, hy - 12, 2.5, paint('#ff3b3b'));
    canvas.drawCircle(x - fc * 6, hy - 12, 2.5, paint('#ff3b3b'));
    line(canvas, x - 8, hy - 2, x + 8, hy - 2, '#1a1a1a', 3);
  } else if (spec.monster === 'giant') {
    canvas.drawCircle(x, hy, faceR, paint(spec.skin));
    line(canvas, x - 9, hy - 2, x + 9, hy - 2, '#1a1a1a', 3);
    canvas.drawCircle(x + fc * 7, hy + 4, 2.2, paint('#101020'));
    drawCrown(canvas, x, hy - faceR - 2, 1.1, '#c9a227');
  } else {
    canvas.drawCircle(x - fc * 6, hy - 14, 9, paint('#1a1a2e'));
    drawCrown(canvas, x, hy - faceR - 1, 0.9, spec.accent);
    canvas.drawCircle(x + fc * 7, hy - 2, 2, paint('#101020'));
    if (f.kind === 'vibhishan') {
      line(canvas, x, hy - faceR - 1, x, hy + 6, '#fff8e1', 3);
    }
  }
}

export function drawFighter(canvas: SkCanvas, f: Fighter, t: number) {
  const spec = CHARS[f.kind];
  const { bob, legSwing, armAngle, lean } = poseOf(f);
  const x = f.x;
  const y = f.y + bob * 0.3;
  const fc = f.facing;
  const sc = spec.scale;

  const sr = 46 * sc * (1 - Math.min(0.5, (GROUND_Y - f.y) / 400));
  canvas.drawOval(Skia.XYWHRect(f.x - sr, GROUND_Y - 8, sr * 2, 16), paint('rgba(0,0,0,0.3)'));

  if (f.shakti >= 100) {
    const a = 0.25 + 0.2 * Math.sin(t * 8);
    canvas.drawCircle(x, y - 110 * sc, 85 * sc, paint(`rgba(255,217,74,${a})`));
  }

  if (f.state === 'ko') {
    canvas.save();
    canvas.rotate(f.facing * -77, f.x, f.y - 60 * sc);
  }

  canvas.save();
  canvas.rotate(lean * 57.2958, x, y - 110 * sc);
  canvas.translate(x, y);
  canvas.scale(sc, sc);
  canvas.translate(-x, -y);

  drawLegs(canvas, x, y, spec.skinDark, legSwing, fc, spec.monster === 'giant' ? 15 : 12);
  canvas.drawOval(Skia.XYWHRect(x - 24 * (spec.monster === 'giant' ? 1.5 : 1), y - 95, 48 * (spec.monster === 'giant' ? 1.5 : 1), 34), paint(spec.monster === 'tail' ? '#c62828' : spec.skinDark));
  const torsoW = 40 * (spec.monster === 'giant' ? 1.6 : spec.monster === 'tenheads' ? 1.6 : 1);
  canvas.drawOval(Skia.XYWHRect(x - torsoW / 2, y - 150 + bob * 0.2, torsoW, 64), paint(spec.skin));
  line(canvas, x - torsoW / 2 + 4, y - 138, x + torsoW / 2 - 4, y - 132, spec.accent, 5);
  line(canvas, x - fc * 14, y - 142, x - fc * 30, y - 112 + armAngle * 10, spec.skinDark, 9);

  if (spec.monster === 'tail') {
    const tail = path((pb) => {
      const tx = x - fc * 22;
      const ty = y - 90;
      pb.moveTo(tx, ty);
      pb.cubicTo(tx - fc * 60, ty - 60, tx - fc * 90, ty - 130, tx - fc * 40 + Math.sin(t * 3) * 10, ty - 150);
    });
    canvas.drawPath(tail, paint(spec.skin, 'stroke', 12));
  }

  const hy = y - 168 * (spec.monster === 'giant' ? 1.05 : 1) + bob * 0.2;
  drawHead(canvas, f, spec, x, hy, fc, t);

  const hx = x + fc * 34;
  const hyy = y - 120 + armAngle * 20;
  line(canvas, x + fc * 14, y - 142, hx, hyy, spec.skin, 10);
  drawWeapon(canvas, f, spec, hx, hyy, armAngle, fc);
  canvas.restore();

  if (f.state === 'ko') canvas.restore();
}

// ---------- projectiles ----------
function drawProjectile(canvas: SkCanvas, pr: Projectile, t: number) {
  const dir = Math.sign(pr.vx) || 1;
  switch (pr.kind) {
    case 'arrow':
      line(canvas, pr.x - dir * 34, pr.y, pr.x + dir * 14, pr.y, '#cfd8dc', 4);
      {
        const head = path((pb) => {
          pb.moveTo(pr.x + dir * 14, pr.y);
          pb.lineTo(pr.x + dir * 26, pr.y - 5);
          pb.lineTo(pr.x + dir * 26, pr.y + 5);
          pb.close();
        });
        canvas.drawPath(head, paint('#eceff1'));
      }
      break;
    case 'fire':
      canvas.drawCircle(pr.x, pr.y, 22 + Math.sin(t * 20) * 3, paint('rgba(255,140,50,0.5)'));
      canvas.drawCircle(pr.x, pr.y, 10, paint('#ffd54f'));
      line(canvas, pr.x - dir * 40, pr.y, pr.x, pr.y, '#ff8c3a', 5);
      break;
    case 'brahma': {
      const r = 26 + Math.sin(t * 14) * 4;
      for (let i = 0; i < 10; i++) {
        const a = t * 5 + (i / 10) * Math.PI * 2;
        line(
          canvas,
          pr.x + Math.cos(a) * r,
          pr.y + Math.sin(a) * r,
          pr.x + Math.cos(a) * (r + 16),
          pr.y + Math.sin(a) * (r + 16),
          'rgba(255,226,122,0.8)',
          4
        );
      }
      canvas.drawCircle(pr.x, pr.y, r * 1.9, paint('rgba(255,217,74,0.35)'));
      canvas.drawCircle(pr.x, pr.y, r, paint('#ffe27a'));
      canvas.drawCircle(pr.x, pr.y, r * 0.5, paint('#fff8e1'));
      break;
    }
    case 'shakti':
      canvas.drawCircle(pr.x, pr.y, 16 + Math.sin(t * 16) * 2, paint('rgba(255,213,79,0.45)'));
      line(canvas, pr.x - dir * 30, pr.y, pr.x + dir * 16, pr.y, '#ffe27a', 6);
      {
        const tip = path((pb) => {
          pb.moveTo(pr.x + dir * 16, pr.y);
          pb.lineTo(pr.x + dir * 34, pr.y - 7);
          pb.lineTo(pr.x + dir * 34, pr.y + 7);
          pb.close();
        });
        canvas.drawPath(tip, paint('#fff3c4'));
      }
      break;
    case 'snake':
    case 'snakerain': {
      const wob = Math.sin(t * 12 + pr.t * 6) * 8;
      const serp = path((pb) => {
        pb.moveTo(pr.x - dir * 36, pr.y + wob);
        pb.quadTo(pr.x - dir * 12, pr.y - 10 + wob, pr.x, pr.y);
        pb.quadTo(pr.x + dir * 12, pr.y + 10 - wob, pr.x + dir * 30, pr.y - wob);
      });
      canvas.drawPath(serp, paint('#b04af0', 'stroke', 8));
      canvas.drawCircle(pr.x + dir * 32, pr.y - wob, 7, paint('#7b1fa2'));
      canvas.drawCircle(pr.x + dir * 35, pr.y - wob - 3, 1.8, paint('#4dd0e1'));
      break;
    }
    case 'boulder':
      canvas.drawCircle(pr.x, pr.y, 18, paint('#8d6e63'));
      canvas.drawCircle(pr.x - 5, pr.y - 4, 5, paint('#a1887f'));
      canvas.drawCircle(pr.x + 6, pr.y + 5, 4, paint('#6d4c41'));
      break;
    case 'trident':
      line(canvas, pr.x - dir * 26, pr.y, pr.x + dir * 12, pr.y, '#eceff1', 5);
      line(canvas, pr.x + dir * 12, pr.y, pr.x + dir * 12, pr.y - 14, '#eceff1', 4);
      line(canvas, pr.x + dir * 12, pr.y - 6, pr.x + dir * 26, pr.y - 14, '#eceff1', 4);
      line(canvas, pr.x + dir * 12, pr.y - 6, pr.x + dir * 26, pr.y + 2, '#eceff1', 4);
      canvas.drawCircle(pr.x, pr.y, 14, paint('rgba(236,239,241,0.3)'));
      break;
    default:
      canvas.drawCircle(pr.x, pr.y, 24 + Math.sin(t * 18) * 3, paint('rgba(255,80,40,0.5)'));
      canvas.drawCircle(pr.x, pr.y, 12, paint(pr.kind === 'firerain' ? '#ff7043' : '#f4511e'));
      canvas.drawCircle(pr.x, pr.y, 6, paint('#ffd180'));
  }
}

export function drawProjectiles(canvas: SkCanvas, g: GameState) {
  for (const pr of g.projectiles) {
    drawProjectile(canvas, pr, g.t);
  }
}

// ---------- fx ----------
function hexToRgba(hex: string, a: number): string {
  const h = hex.replace('#', '');
  const r = parseInt(h.substring(0, 2), 16);
  const g2 = parseInt(h.substring(2, 4), 16);
  const b = parseInt(h.substring(4, 6), 16);
  return `rgba(${r},${g2},${b},${a})`;
}

export function drawFx(canvas: SkCanvas, g: GameState) {
  for (const r of g.rings) {
    const a = r.life / r.maxLife;
    canvas.drawCircle(r.x, r.y, r.r, paint(`rgba(255,170,90,${a * 0.9})`, 'stroke', r.width * a + 1));
  }
  for (const p of g.particles) {
    const a = Math.max(0, p.life / p.maxLife);
    const col = p.color.startsWith('rgba') ? p.color : hexToRgba(p.color, a);
    canvas.drawCircle(p.x, p.y, p.size * (0.5 + a * 0.5), paint(col));
  }
  for (const ft of g.texts) {
    const a = Math.max(0, Math.min(1, ft.life / 0.9));
    const p = paint(hexToRgba(ft.color, a));
    const font = Skia.Font(undefined, ft.size);
    canvas.drawText(ft.text, ft.x - ft.text.length * ft.size * 0.3, ft.y, p, font);
  }
}

// ---------- master frame painter ----------
export function paintFrame(g: GameState) {
  const rec = Skia.PictureRecorder();
  const canvas = rec.beginRecording(Skia.XYWHRect(0, 0, VW, VH));
  drawBackground(canvas, g.t);
  drawEmbers(canvas, g);
  drawFighter(canvas, g.enemy, g.t);
  drawFighter(canvas, g.player, g.t);
  drawProjectiles(canvas, g);
  drawFx(canvas, g);
  return rec.finishRecordingAsPicture();
}
