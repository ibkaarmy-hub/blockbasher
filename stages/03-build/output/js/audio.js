// Lightweight synthesized SFX via Web Audio — no asset files, runs from static site.
// The AudioContext starts suspended until a user gesture; call unlockAudio() on first input.
let ctx = null;
let master = null;

function ensure() {
  if (ctx) return ctx;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = 0.3;
  master.connect(ctx.destination);
  return ctx;
}

export function unlockAudio() {
  const c = ensure();
  if (c && c.state === 'suspended') c.resume();
}

// A single enveloped oscillator note. freqTo (optional) sweeps the pitch.
function tone({ type = 'sine', freq = 440, freqTo = null, dur = 0.15, gain = 0.5, delay = 0 }) {
  const c = ensure(); if (!c) return;
  const t0 = c.currentTime + delay;
  const osc = c.createOscillator();
  const g = c.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (freqTo) osc.frequency.exponentialRampToValueAtTime(freqTo, t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g); g.connect(master);
  osc.start(t0); osc.stop(t0 + dur + 0.02);
}

// Short filtered noise burst — the crunchy part of a smash.
function noiseBurst(dur = 0.12, gain = 0.35) {
  const c = ensure(); if (!c) return;
  const n = Math.floor(c.sampleRate * dur);
  const buf = c.createBuffer(1, n, c.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < n; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const src = c.createBufferSource(); src.buffer = buf;
  const hp = c.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 700;
  const g = c.createGain(); g.gain.value = gain;
  src.connect(hp); hp.connect(g); g.connect(master);
  src.start();
}

export function playJump() {
  tone({ type: 'square', freq: 300, freqTo: 680, dur: 0.16, gain: 0.32 });
}

export function playBash() {
  tone({ type: 'sawtooth', freq: 220, freqTo: 60, dur: 0.18, gain: 0.4 });
  noiseBurst(0.12, 0.32);
}

export function playLevelUp() {
  const notes = [523, 659, 784, 1047]; // C5 E5 G5 C6 arpeggio
  notes.forEach((f, i) => tone({ type: 'triangle', freq: f, dur: 0.2, gain: 0.34, delay: i * 0.09 }));
}
