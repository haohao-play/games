// Narration + Web Audio SFX + festive music
const VERSION = "opt1";
let audioCtx = null;
let currentVoice = null;
let lastVoiceKey = null;
let muted = false;
let musicTimer = null;
let musicPlaying = false;
let voiceToken = 0;

export function isMuted() { return muted; }
export function setMuted(m) {
  muted = m;
  if (muted) { stopVoice(); stopMusic(); }
}

export function unlockAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
  // prime an HTMLAudio element inside the user gesture (iOS)
  try {
    const a = new Audio("./audio/n1.mp3?v=" + VERSION);
    a.muted = true;
    a.play().then(() => { a.pause(); }).catch(() => {});
  } catch {}
}

export function stopVoice() {
  voiceToken++;
  if (currentVoice) {
    try { currentVoice.pause(); currentVoice.currentTime = 0; } catch {}
    currentVoice = null;
  }
}

// returns a promise that resolves when the clip ends (or immediately if muted/unavailable)
export function playVoice(key, remember = true) {
  if (!key) return Promise.resolve();
  if (remember) lastVoiceKey = key;
  stopVoice();
  if (muted) return Promise.resolve();
  const token = voiceToken;
  return new Promise((resolve) => {
    const a = new Audio("./audio/" + key + ".mp3?v=" + VERSION);
    a.preload = "auto";
    currentVoice = a;
    let done = false;
    const finish = () => { if (!done) { done = true; resolve(); } };
    a.addEventListener("ended", finish);
    a.addEventListener("error", finish);
    a.play().catch(finish);
    setTimeout(finish, 15000);
  });
}

export function replayVoice() { if (lastVoiceKey) playVoice(lastVoiceKey); }

function tone(freq, dur, type = "sine", gainVal = 0.14, delay = 0, slideTo = 0) {
  if (!audioCtx || muted) return;
  const t = audioCtx.currentTime + delay;
  const osc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0.001, t);
  g.gain.exponentialRampToValueAtTime(gainVal, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  osc.connect(g); g.connect(audioCtx.destination);
  osc.start(t); osc.stop(t + dur + 0.02);
}

function noiseBurst(dur = 0.12, gainVal = 0.08, hp = 900, delay = 0) {
  if (!audioCtx || muted) return;
  const t = audioCtx.currentTime + delay;
  const len = Math.floor(audioCtx.sampleRate * dur);
  const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.4));
  const src = audioCtx.createBufferSource();
  src.buffer = buf;
  const flt = audioCtx.createBiquadFilter();
  flt.type = "highpass"; flt.frequency.value = hp;
  const g = audioCtx.createGain();
  g.gain.setValueAtTime(gainVal, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(flt); flt.connect(g); g.connect(audioCtx.destination);
  src.start(t);
}

export const sfx = {
  pop() { tone(520, 0.12, "triangle", 0.16); tone(780, 0.14, "sine", 0.14, 0.05); },
  place() { tone(660, 0.1, "triangle", 0.14); tone(990, 0.16, "sine", 0.12, 0.06); },
  count() { tone(880, 0.16, "sine", 0.14); },
  crunch() { for (let i = 0; i < 3; i++) noiseBurst(0.08, 0.16, 1100, i * 0.11); },
  munch() { for (let i = 0; i < 6; i++) noiseBurst(0.09, 0.15, 900 + (i % 2) * 400, i * 0.13); },
  tiptoe() { for (let i = 0; i < 4; i++) tone(300, 0.06, "sine", 0.08, i * 0.22); },
  chime() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.32, "triangle", 0.12, i * 0.09)); },
  twinkle() { [1568, 2093, 1760, 2349, 2637].forEach((f, i) => tone(f, 0.4, "sine", 0.08, i * 0.08)); },
  rumble() {
    if (!audioCtx || muted) return;
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator(); const g = audioCtx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(120, t);
    osc.frequency.linearRampToValueAtTime(70, t + 0.5);
    osc.frequency.linearRampToValueAtTime(100, t + 0.8);
    const flt = audioCtx.createBiquadFilter(); flt.type = "lowpass"; flt.frequency.value = 300;
    g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.12, t + 0.1); g.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
    osc.connect(flt); flt.connect(g); g.connect(audioCtx.destination);
    osc.start(t); osc.stop(t + 0.95);
  },
  giggle() { [700, 900, 700, 950].forEach((f, i) => tone(f, 0.1, "triangle", 0.1, i * 0.1)); },
  gasp() { tone(400, 0.3, "sine", 0.1, 0, 900); },
  unwrap() { noiseBurst(0.25, 0.12, 2500); noiseBurst(0.2, 0.1, 3000, 0.2); tone(1200, 0.3, "triangle", 0.1, 0.35); },
  sip() { tone(420, 0.14, "sine", 0.12); tone(580, 0.18, "sine", 0.12, 0.12); },
  hug() { [523, 659, 784].forEach((f, i) => tone(f, 0.3, "sine", 0.1, i * 0.1)); },
  door() { tone(220, 0.2, "square", 0.05); noiseBurst(0.1, 0.06, 600, 0.1); },
  cheer() {
    for (let i = 0; i < 18; i++) noiseBurst(0.05, 0.07, 1800, Math.random() * 1.2);
    [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.32, "triangle", 0.13, 0.2 + i * 0.08));
  },
  oops() { tone(500, 0.25, "triangle", 0.1, 0, 300); },
};

const JINGLE = [
  [659,1],[659,1],[659,2], [659,1],[659,1],[659,2],
  [659,1],[784,1],[523,1.5],[587,0.5],[659,3],[0,1],
  [698,1],[698,1],[698,1.5],[698,0.5],[698,1],[659,1],[659,1],[659,0.5],[659,0.5],
  [659,1],[587,1],[587,1],[659,1],[587,2],[784,2]
];

export function stopMusic() {
  musicPlaying = false;
  if (musicTimer) { clearTimeout(musicTimer); musicTimer = null; }
}
export function startMusic() {
  stopMusic();
  if (muted) return;
  musicPlaying = true;
  let idx = 0;
  function step() {
    if (!musicPlaying) return;
    const [freq, beats] = JINGLE[idx % JINGLE.length];
    const ms = beats * 300;
    if (freq > 0) { tone(freq, (ms / 1000) * 0.9, "triangle", 0.06); tone(freq / 2, (ms / 1000) * 0.9, "sine", 0.03); }
    idx++;
    musicTimer = setTimeout(step, ms);
  }
  step();
}
