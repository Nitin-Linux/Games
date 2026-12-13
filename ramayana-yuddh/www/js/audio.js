(() => {
'use strict';
let ac = null;
let master = null;
let warDrums = null;

function init() {
  if (ac) return;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain();
    master.gain.value = 0.5;
    master.connect(ac.destination);
    startDrums();
  } catch (e) { ac = null; }
}

function tone(freq, dur, type, vol, slideTo) {
  if (!ac) return;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = type || 'sine';
  o.frequency.setValueAtTime(freq, ac.currentTime);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), ac.currentTime + dur);
  g.gain.setValueAtTime(vol || 0.2, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + dur);
  o.connect(g); g.connect(master);
  o.start(); o.stop(ac.currentTime + dur + 0.02);
}

function noiseBurst(dur, vol, freq, slideF) {
  if (!ac) return;
  const len = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buf;
  const f = ac.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.setValueAtTime(freq || 800, ac.currentTime);
  if (slideF) f.frequency.exponentialRampToValueAtTime(slideF, ac.currentTime + dur);
  const g = ac.createGain();
  g.gain.value = vol || 0.15;
  src.connect(f); f.connect(g); g.connect(master);
  src.start();
}

function drum(vol, freq) {
  if (!ac) return;
  const o = ac.createOscillator();
  const g = ac.createGain();
  o.type = 'sine';
  o.frequency.setValueAtTime(freq || 90, ac.currentTime);
  o.frequency.exponentialRampToValueAtTime(45, ac.currentTime + 0.22);
  g.gain.setValueAtTime(vol || 0.12, ac.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.25);
  o.connect(g); g.connect(master);
  o.start(); o.stop(ac.currentTime + 0.3);
}

function startDrums() {
  let beat = 0;
  warDrums = setInterval(() => {
    if (!ac) return;
    beat++;
    if (beat % 2 === 1) drum(0.07, 85);
    else drum(0.045, 120);
    if (beat % 8 === 0) drum(0.1, 60);
  }, 620);
}

window.AudioFX = {
  init,
  bowDraw() { noiseBurst(0.25, 0.04, 500, 1800); },
  bowRelease() { tone(220, 0.15, 'sawtooth', 0.14, 90); noiseBurst(0.1, 0.08, 1500); },
  swing() { noiseBurst(0.16, 0.14, 400, 140); },
  hit() { noiseBurst(0.08, 0.16, 250); tone(120, 0.08, 'square', 0.08, 60); },
  boom() { noiseBurst(0.5, 0.3, 180, 50); tone(70, 0.5, 'sine', 0.25, 30); },
  divine() { [392, 523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.4, 'triangle', 0.14), i * 90)); noiseBurst(0.8, 0.12, 900, 3000); },
  hurt() { tone(160, 0.2, 'sawtooth', 0.15, 70); },
  monster() { tone(90, 0.5, 'sawtooth', 0.1, 50); noiseBurst(0.4, 0.06, 200, 80); },
  horn() { tone(150, 0.9, 'sawtooth', 0.16, 140); setTimeout(() => tone(150, 1.1, 'sawtooth', 0.14, 150), 500); },
  conch() { tone(310, 1.6, 'sine', 0.16, 300); tone(315, 1.6, 'sine', 0.1, 305); },
  victory() { [523, 659, 784, 1046, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.3, 'triangle', 0.16), i * 140)); },
  death() { tone(200, 0.7, 'sawtooth', 0.18, 40); setTimeout(() => drum(0.2, 50), 300); }
};
})();
