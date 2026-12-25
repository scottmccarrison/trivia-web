/**
 * Tiny SFX + confetti. No external deps, no audio assets.
 * SFX use WebAudio oscillator blips; confetti is a full-screen canvas overlay.
 */

const MUTE_KEY = 'trivia:mute';

/** @type {AudioContext | null} */
let audioCtx = null;

function isMuted() {
  try {
    return localStorage.getItem(MUTE_KEY) === '1';
  } catch {
    return false;
  }
}

/**
 * Toggle mute; persists to localStorage.
 * @returns {boolean} true if now muted
 */
export function toggleMute() {
  const next = !isMuted();
  try {
    localStorage.setItem(MUTE_KEY, next ? '1' : '0');
  } catch {
    /* ignore */
  }
  return next;
}

/** @returns {boolean} */
export function getMuted() {
  return isMuted();
}

function ensureCtx() {
  if (isMuted()) return null;
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    audioCtx = new AC();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Fire a short oscillator blip.
 * @param {object} opts
 * @param {number} opts.freq
 * @param {number} [opts.dur]
 * @param {string} [opts.type]
 * @param {number} [opts.gain]
 * @param {number} [opts.slideTo]
 */
function blip({ freq, dur = 0.08, type = 'sine', gain = 0.04, slideTo }) {
  const ctx = ensureCtx();
  if (!ctx) return;
  const t0 = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(Math.max(20, slideTo), t0 + dur);
  g.gain.setValueAtTime(0.0001, t0);
  g.gain.exponentialRampToValueAtTime(gain, t0 + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(t0);
  osc.stop(t0 + dur + 0.02);
}

/** Soft UI tick. */
export function playTick() {
  blip({ freq: 880, dur: 0.04, type: 'triangle', gain: 0.025 });
}

/** Mechanical press (buttons, chips). */
export function playPress() {
  blip({ freq: 180, dur: 0.045, type: 'square', gain: 0.02 });
}

/** Answer locked / selection click. */
export function playSelect() {
  blip({ freq: 520, dur: 0.07, type: 'square', gain: 0.03 });
}

/**
 * Device haptic blip where supported (mobile). No-op on desktop.
 * @param {number|number[]} [pattern]
 */
export function buzz(pattern = 10) {
  try {
    if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') {
      navigator.vibrate(pattern);
    }
  } catch {
    /* ignore */
  }
}

/** Combined physical press: sound + light haptic. */
export function pressFeedback() {
  playPress();
  buzz(8);
}

/** Correct answer. */
export function playCorrect() {
  blip({ freq: 523, dur: 0.1, type: 'triangle', gain: 0.05 });
  setTimeout(() => blip({ freq: 659, dur: 0.1, type: 'triangle', gain: 0.05 }), 90);
  setTimeout(() => blip({ freq: 784, dur: 0.14, type: 'triangle', gain: 0.05 }), 180);
}

/** Wrong answer. */
export function playWrong() {
  blip({ freq: 220, dur: 0.18, type: 'sawtooth', gain: 0.04, slideTo: 110 });
}

/** Last-seconds countdown chirp. */
export function playCountdown() {
  blip({ freq: 660, dur: 0.06, type: 'square', gain: 0.03 });
}

/** Win / podium fanfare. */
export function playWin() {
  const notes = [523, 659, 784, 1046];
  notes.forEach((f, i) => {
    setTimeout(() => blip({ freq: f, dur: 0.16, type: 'triangle', gain: 0.05 }), i * 130);
  });
}

// ---------------------------------------------------------------------------
// Confetti
// ---------------------------------------------------------------------------

/** @type {{x:number,y:number,vx:number,vy:number,c:string,s:number,r:number,vr:number}[]} */
let particles = [];
/** @type {number | null} */
let rafId = null;
let confettiCanvas = null;

function resizeConfetti() {
  if (!confettiCanvas) return;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  confettiCanvas.width = Math.floor(window.innerWidth * dpr);
  confettiCanvas.height = Math.floor(window.innerHeight * dpr);
  confettiCanvas.style.width = `${window.innerWidth}px`;
  confettiCanvas.style.height = `${window.innerHeight}px`;
  const ctx = confettiCanvas.getContext('2d');
  if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

/**
 * Bind the confetti canvas (call once at boot).
 * @param {HTMLCanvasElement} canvas
 */
export function initConfetti(canvas) {
  confettiCanvas = canvas;
  resizeConfetti();
  window.addEventListener('resize', resizeConfetti);
}

function step() {
  if (!confettiCanvas) return;
  const ctx = confettiCanvas.getContext('2d');
  if (!ctx) return;
  const w = window.innerWidth;
  const h = window.innerHeight;
  ctx.clearRect(0, 0, w, h);

  particles = particles.filter((p) => p.y < h + 40 && p.x > -40 && p.x < w + 40);
  for (const p of particles) {
    p.vy += 0.12;
    p.vx *= 0.995;
    p.x += p.vx;
    p.y += p.vy;
    p.r += p.vr;
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.r);
    ctx.fillStyle = p.c;
    ctx.fillRect(-p.s / 2, -p.s / 2, p.s, p.s * 0.6);
    ctx.restore();
  }

  if (particles.length > 0) {
    rafId = requestAnimationFrame(step);
  } else {
    rafId = null;
    ctx.clearRect(0, 0, w, h);
  }
}

/**
 * Burst confetti from the top of the screen.
 * @param {number} [count]
 */
export function burstConfetti(count = 80) {
  if (!confettiCanvas) return;
  if (rafId == null) resizeConfetti();
  const colors = ['#ffd76a', '#7c5cff', '#4f8cff', '#5dffa0', '#ff6b8a', '#f2f2f7'];
  const w = window.innerWidth;
  for (let i = 0; i < count; i++) {
    particles.push({
      x: Math.random() * w,
      y: -20 - Math.random() * 80,
      vx: (Math.random() - 0.5) * 3,
      vy: 1 + Math.random() * 2.5,
      c: colors[i % colors.length],
      s: 6 + Math.random() * 8,
      r: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.2,
    });
  }
  if (rafId == null) rafId = requestAnimationFrame(step);
}

/** Stop and clear confetti. */
export function stopConfetti() {
  particles = [];
  if (rafId != null) {
    cancelAnimationFrame(rafId);
    rafId = null;
  }
  if (confettiCanvas) {
    const ctx = confettiCanvas.getContext('2d');
    if (ctx) ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  }
}
