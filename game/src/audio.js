// Synthesized WebAudio sound: no audio files. A low ember drone under the run,
// and short blips for cards, hits, coins and victories.
let ctx = null, master = null, drone = null;
export let soundOn = true;

export function setSound(on) {
  soundOn = on;
  if (master) master.gain.value = on ? 0.5 : 0;
}
function ensure() {
  if (ctx) { if (ctx.state === 'suspended') ctx.resume(); return true; }
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = soundOn ? 0.5 : 0;
  master.connect(ctx.destination);
  return true;
}
function tone(freq, dur, type = 'sine', vol = 0.22, slideTo = null, delay = 0) {
  if (!ensure()) return;
  const t0 = ctx.currentTime + delay;
  const osc = ctx.createOscillator(), g = ctx.createGain();
  osc.type = type; osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  g.gain.setValueAtTime(vol, t0);
  g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
  osc.connect(g); g.connect(master);
  osc.start(t0); osc.stop(t0 + dur + 0.02);
}
function noise(dur, vol = 0.18, delay = 0) {
  if (!ensure()) return;
  const t0 = ctx.currentTime + delay;
  const len = Math.floor(ctx.sampleRate * dur);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource(); src.buffer = buf;
  const g = ctx.createGain(); g.gain.value = vol;
  const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 1400;
  src.connect(f); f.connect(g); g.connect(master);
  src.start(t0);
}
export const sfx = {
  card() { noise(0.09, 0.1); tone(520, 0.08, 'triangle', 0.1, 760); },
  hit() { noise(0.16, 0.24); tone(140, 0.16, 'square', 0.14, 70); },
  block() { tone(300, 0.12, 'triangle', 0.16, 220); },
  hurt() { tone(220, 0.22, 'sawtooth', 0.14, 110); },
  coin() { tone(990, 0.09, 'square', 0.08); tone(1320, 0.14, 'square', 0.08, null, 0.07); },
  heal() { tone(523, 0.18, 'sine', 0.14); tone(784, 0.26, 'sine', 0.14, null, 0.1); },
  power() { tone(330, 0.3, 'triangle', 0.16, 660); },
  turn() { tone(392, 0.1, 'triangle', 0.1); },
  win() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.32, 'triangle', 0.16, null, i * 0.13)); },
  lose() { [392, 330, 262, 196].forEach((f, i) => tone(f, 0.4, 'triangle', 0.16, null, i * 0.17)); },
  click() { tone(660, 0.05, 'triangle', 0.07); },
};
export function startDrone() {
  if (!ensure() || drone) return;
  drone = ctx.createGain(); drone.gain.value = 0.035; drone.connect(master);
  for (const f of [55, 82.5, 110]) {
    const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
    o.connect(drone); o.start();
  }
  const lfo = ctx.createOscillator(), lg = ctx.createGain();
  lfo.frequency.value = 0.13; lg.gain.value = 0.015;
  lfo.connect(lg); lg.connect(drone.gain); lfo.start();
}
