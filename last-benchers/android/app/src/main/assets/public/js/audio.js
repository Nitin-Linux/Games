(() => {
'use strict';
let ac = null;
let master = null;
let tensionNodes = null;

function init() {
  if (ac) return;
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    master = ac.createGain();
    master.gain.value = 0.5;
    master.connect(ac.destination);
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

function noiseBurst(dur, vol, freq) {
  if (!ac) return;
  const len = Math.floor(ac.sampleRate * dur);
  const buf = ac.createBuffer(1, len, ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ac.createBufferSource();
  src.buffer = buf;
  const f = ac.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = freq || 800;
  const g = ac.createGain();
  g.gain.value = vol || 0.15;
  src.connect(f); f.connect(g); g.connect(master);
  src.start();
}

window.AudioFX = {
  init,
  step() { noiseBurst(0.06, 0.05, 300); },
  teacherStep(vol) { noiseBurst(0.08, vol, 140); },
  pickup() { tone(660, 0.12, 'square', 0.12); setTimeout(() => tone(880, 0.12, 'square', 0.12), 70); },
  give() { tone(523, 0.1, 'triangle', 0.15); setTimeout(() => tone(659, 0.1, 'triangle', 0.15), 80); setTimeout(() => tone(784, 0.18, 'triangle', 0.15), 160); },
  write() { noiseBurst(0.05, 0.035, 2400); },
  throwPaper() { noiseBurst(0.12, 0.1, 1200); },
  alert() { tone(440, 0.25, 'sawtooth', 0.14, 220); },
  caught() { tone(300, 0.6, 'sawtooth', 0.2, 60); setTimeout(() => tone(200, 0.8, 'square', 0.18, 40), 250); },
  win() { [523, 659, 784, 1046].forEach((f, i) => setTimeout(() => tone(f, 0.25, 'triangle', 0.16), i * 130)); },
  bell() { tone(880, 1.2, 'sine', 0.18, 870); setTimeout(() => tone(880, 1.4, 'sine', 0.15, 870), 400); },
  tick() { tone(1200, 0.05, 'square', 0.07); },
  suspicion() { tone(180, 0.3, 'sawtooth', 0.1, 320); },
  setTension(on) {
    if (!ac) return;
    if (on && !tensionNodes) {
      const o = ac.createOscillator();
      const g = ac.createGain();
      const lfo = ac.createOscillator();
      const lg = ac.createGain();
      o.type = 'sawtooth';
      o.frequency.value = 52;
      g.gain.setValueAtTime(0.0001, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.045, ac.currentTime + 0.8);
      lfo.type = 'sine';
      lfo.frequency.value = 4.5;
      lg.gain.value = 6;
      lfo.connect(lg); lg.connect(o.frequency);
      o.connect(g); g.connect(master);
      o.start(); lfo.start();
      tensionNodes = { o, g, lfo };
    } else if (!on && tensionNodes) {
      const { o, g, lfo } = tensionNodes;
      g.gain.setValueAtTime(g.gain.value, ac.currentTime);
      g.gain.exponentialRampToValueAtTime(0.0001, ac.currentTime + 0.6);
      o.stop(ac.currentTime + 0.7);
      lfo.stop(ac.currentTime + 0.7);
      tensionNodes = null;
    }
  }
};
})();
