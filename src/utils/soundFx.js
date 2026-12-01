// Zero-dependency 8-bit Web Audio synthesizer for retro pixel sound effects

let audioCtx = null;
let muted = false;

function getCtx() {
  if (muted) return null;
  if (!audioCtx && typeof window !== 'undefined') {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) audioCtx = new AudioContext();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function setMuted(val) {
  muted = val;
}

export function isMuted() {
  return muted;
}

function playTone(freq, duration = 0.09, type = 'square', volume = 0.08, slideTo = null) {
  const ctx = getCtx();
  if (!ctx) return;

  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, ctx.currentTime);
  if (slideTo) {
    osc.frequency.exponentialRampToValueAtTime(slideTo, ctx.currentTime + duration);
  }

  gain.gain.setValueAtTime(volume, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
}

export function playClick() {
  playTone(520, 0.06, 'square', 0.06, 680);
}

export function playJump() {
  playTone(240, 0.14, 'square', 0.07, 560);
}

export function playHeart() {
  playTone(660, 0.08, 'square', 0.07);
  setTimeout(() => playTone(880, 0.12, 'square', 0.07), 65);
}

export function playHit() {
  playTone(170, 0.18, 'sawtooth', 0.08, 75);
}

export function playHoop() {
  playTone(587, 0.07, 'triangle', 0.09);
  setTimeout(() => playTone(784, 0.08, 'triangle', 0.09), 55);
  setTimeout(() => playTone(1046, 0.14, 'triangle', 0.09), 110);
}

export function playUnseal() {
  playTone(440, 0.09, 'square', 0.06);
  setTimeout(() => playTone(554, 0.09, 'square', 0.06), 80);
  setTimeout(() => playTone(659, 0.12, 'square', 0.06), 160);
  setTimeout(() => playTone(880, 0.22, 'square', 0.07), 240);
}
