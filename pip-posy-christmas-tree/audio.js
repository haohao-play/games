// iPad/iOS Safari-compatible Narration + Web Audio SFX & Christmas Melody Engine
const VERSION = "20261225story";
let audioCtx = null;
let currentVoice = null;
let lastVoiceKey = null;
let musicTimer = null;
let musicPlaying = false;
let currentSong = "jingle"; // 'jingle' | 'wish'

export function unlockAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
}

export function stopVoice() {
  if (currentVoice) {
    try { currentVoice.pause(); currentVoice.currentTime = 0; } catch {}
    currentVoice = null;
  }
}

export function playVoice(key) {
  if (!key) return;
  lastVoiceKey = key;
  stopVoice();
  const a = new Audio(`./audio/${key}.mp3?v=${VERSION}`);
  a.preload = "auto";
  currentVoice = a;
  a.play().catch(() => {});
}

export function replayVoice() {
  if (lastVoiceKey) playVoice(lastVoiceKey);
}

function tone(freq, dur, type = "sine", gainVal = 0.14, delay = 0) {
  if (!audioCtx) return;
  const t = audioCtx.currentTime + delay;
  const osc = audioCtx.createOscillator();
  const g = audioCtx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  g.gain.setValueAtTime(0.001, t);
  g.gain.exponentialRampToValueAtTime(gainVal, t + 0.015);
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  osc.connect(g);
  g.connect(audioCtx.destination);
  osc.start(t);
  osc.stop(t + dur + 0.02);
}

function noiseBurst(dur = 0.12, gainVal = 0.08, highpass = 900, delay = 0) {
  if (!audioCtx) return;
  const t = audioCtx.currentTime + delay;
  const len = Math.floor(audioCtx.sampleRate * dur);
  const buf = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (len * 0.45));
  const src = audioCtx.createBufferSource();
  src.buffer = buf;
  const flt = audioCtx.createBiquadFilter();
  flt.type = "highpass";
  flt.frequency.value = highpass;
  const g = audioCtx.createGain();
  g.gain.setValueAtTime(gainVal, t);
  g.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(flt); flt.connect(g); g.connect(audioCtx.destination);
  src.start(t);
}

export const sfx = {
  snowCrunch() { unlockAudio(); noiseBurst(0.14, 0.12, 1200, 0); noiseBurst(0.12, 0.09, 1500, 0.09); },
  pop() { unlockAudio(); tone(520, 0.12, "triangle", 0.16, 0); tone(760, 0.14, "sine", 0.14, 0.05); },
  ovenDing() { unlockAudio(); tone(1174, 0.55, "sine", 0.18, 0); tone(2349, 0.45, "sine", 0.08, 0); },
  crunch() {
    unlockAudio();
    noiseBurst(0.08, 0.14, 1000, 0);
    noiseBurst(0.09, 0.14, 1300, 0.11);
    noiseBurst(0.08, 0.12, 1100, 0.22);
  },
  rumble() {
    unlockAudio();
    if (!audioCtx) return;
    const t = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    osc.type = "sawtooth";
    osc.frequency.setValueAtTime(115, t);
    osc.frequency.linearRampToValueAtTime(72, t + 0.45);
    g.gain.setValueAtTime(0.08, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.48);
    osc.connect(g); g.connect(audioCtx.destination);
    osc.start(t); osc.stop(t + 0.5);
  },
  sip() { unlockAudio(); tone(420, 0.14, "sine", 0.12, 0); tone(580, 0.18, "sine", 0.12, 0.12); },
  warmChime() { unlockAudio(); [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.3, "triangle", 0.12, i * 0.09)); },
  snip() { unlockAudio(); noiseBurst(0.06, 0.15, 2500, 0); tone(980, 0.05, "square", 0.05, 0.02); },
  brush() { unlockAudio(); noiseBurst(0.18, 0.08, 1800, 0); tone(640, 0.12, "sine", 0.08, 0.04); },
  jingle() { unlockAudio(); [1318, 1568, 2093, 1568].forEach((f, i) => tone(f, 0.22, "sine", 0.1, i * 0.06)); },
  celebrate() { unlockAudio(); [523, 659, 784, 1046, 1318].forEach((f, i) => tone(f, 0.32, "triangle", 0.14, i * 0.08)); },
};

const SONGS = {
  jingle: [
    [659,1],[659,1],[659,2], [659,1],[659,1],[659,2],
    [659,1],[784,1],[523,1.5],[587,0.5],[659,3],[0,1],
    [698,1],[698,1],[698,1.5],[698,0.5],[698,1],[659,1],[659,1],[659,0.5],[659,0.5],
    [659,1],[587,1],[587,1],[659,1],[587,2],[784,2]
  ],
  wish: [
    [392,1],[523,1],[523,0.5],[587,0.5],[523,0.5],[494,0.5],[440,1],[440,1],[440,1],
    [587,1],[587,0.5],[659,0.5],[587,0.5],[523,0.5],[494,1],[392,1],[392,1],
    [659,1],[659,0.5],[698,0.5],[659,0.5],[587,0.5],[523,1],[440,1],[392,0.5],[392,0.5],
    [440,1],[587,1],[494,1],[523,2.5],[0,1.5]
  ]
};

export function stopMusic() {
  musicPlaying = false;
  if (musicTimer) { clearTimeout(musicTimer); musicTimer = null; }
}

export function startMusic(song = currentSong) {
  unlockAudio();
  stopMusic();
  currentSong = song;
  musicPlaying = true;
  const notes = SONGS[song] || SONGS.jingle;
  let idx = 0;
  function step() {
    if (!musicPlaying) return;
    const [freq, beats] = notes[idx % notes.length];
    const ms = beats * 310;
    if (freq > 0) tone(freq, (ms / 1000) * 0.9, "triangle", 0.065, 0);
    idx++;
    musicTimer = setTimeout(step, ms);
  }
  step();
}

export function isMusicPlaying() { return musicPlaying; }
export function getSong() { return currentSong; }
