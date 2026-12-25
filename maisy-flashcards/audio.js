const ASSET_V = encodeURIComponent(new URLSearchParams(location.search).get("v") || "20261225recheck");
let ctx,
  enabled = true,
  player = null,
  sfxPlayer = null,
  playToken = 0,
  musicGain = null,
  musicToken = 0;

const numMap = {
  "1": "num-1", one: "num-1",
  "2": "num-2", two: "num-2",
  "3": "num-3", three: "num-3",
  "4": "num-4", four: "num-4",
  "5": "num-5", five: "num-5",
  "6": "num-6", six: "num-6",
  "7": "num-7", seven: "num-7",
  "8": "num-8", eight: "num-8",
  "9": "num-9", nine: "num-9",
  "10": "num-10", ten: "num-10",
};

const textToId = new Map();
export function registerCards(cards) {
  for (const c of cards) {
    if (c?.id && c?.en) textToId.set(c.en.trim().toLowerCase(), c.id);
  }
}

function getPlayer() {
  if (!player && typeof Audio !== "undefined") {
    player = new Audio();
    player.preload = "auto";
    player.playsInline = true;
    player.setAttribute("playsinline", "");
    player.setAttribute("webkit-playsinline", "");
  }
  return player;
}

export function unlock() {
  try {
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!ctx && AC) ctx = new AC();
    if (ctx && ctx.state === "suspended") {
      ctx.resume().catch(() => {});
    }
    getPlayer();
  } catch {}
}

export function stopMusic() {
  sfxToken++;
  musicToken++;
  try {
    if (sfxPlayer) {
      sfxPlayer.pause();
      sfxPlayer.currentTime = 0;
    }
  } catch {}
  try {
    if (musicGain && ctx) {
      const g = musicGain;
      musicGain = null;
      const now = ctx.currentTime;
      g.gain.cancelScheduledValues(now);
      g.gain.setTargetAtTime(0.0001, now, 0.02);
      setTimeout(() => {
        try { g.disconnect(); } catch {}
      }, 120);
    }
  } catch {}
}

export function isSoundEnabled() {
  return enabled;
}

export function soundEnabled(value) {
  enabled = value;
  if (!value) {
    stopVoice();
    stopMusic();
  }
}

export function stopVoice() {
  playToken++;
  try {
    if (player) {
      player.pause();
      player.currentTime = 0;
    }
  } catch {}
  try {
    globalThis.speechSynthesis?.cancel();
  } catch {}
}

function fallbackTTS(text, lang = "en-US") {
  try {
    if (!enabled || !globalThis.speechSynthesis || !globalThis.SpeechSynthesisUtterance) return;
    globalThis.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.rate = 0.75;
    u.pitch = 1.05;
    const voices = speechSynthesis.getVoices();
    u.voice =
      voices.find((v) => v.lang.replace("_", "-") === lang) ||
      voices.find((v) => v.lang.toLowerCase().startsWith("en")) ||
      null;
    speechSynthesis.speak(u);
  } catch {}
}

function resolveClip(input) {
  if (!input) return null;
  if (typeof input === "object" && input.id) {
    return { clip: input.id, text: input.en || input.id };
  }
  const str = String(input).trim();
  const lower = str.toLowerCase();
  if (numMap[lower]) return { clip: numMap[lower], text: str };
  if (textToId.has(lower)) return { clip: textToId.get(lower), text: str };
  // If passed a card id directly
  if (/^[a-z0-9-]+$/.test(str)) return { clip: str, text: str };
  return { clip: null, text: str };
}

export function speak(input, lang = "en-US") {
  if (!enabled) return;
  unlock();
  const resolved = resolveClip(input);
  if (!resolved) return;
  const { clip, text } = resolved;

  stopVoice();
  const token = playToken;
  const p = getPlayer();

  if (clip && p) {
    const src = `./audio/${clip}.mp3?v=${ASSET_V}`;
    p.onerror = () => {
      if (token === playToken) fallbackTTS(text, lang);
    };
    try {
      if (!p.src || !p.src.endsWith(`/audio/${clip}.mp3?v=${ASSET_V}`)) {
        p.src = src;
      }
      p.currentTime = 0;
      const promise = p.play();
      if (promise && typeof promise.catch === "function") {
        promise.catch(() => {
          // Autoplay blocked before gesture or audio error; keep silent without throwing
        });
      }
      return;
    } catch {}
  }
  fallbackTTS(text, lang);
}

export function speakCard(card) {
  if (card) speak(card, "en-US");
}

function note(f, end, t = 0, d = 0.2, wave = "sine", volume = 0.12) {
  if (!ctx) return;
  const a = ctx.createOscillator(),
    g = ctx.createGain(),
    now = ctx.currentTime + t;
  a.type = wave;
  a.frequency.setValueAtTime(f, now);
  a.frequency.exponentialRampToValueAtTime(Math.max(25, end), now + d);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(volume, now + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, now + d);
  a.connect(g).connect(ctx.destination);
  a.start(now);
  a.stop(now + d + 0.02);
}

function noise(d, hz, delay = 0) {
  if (!ctx) return;
  const b = ctx.createBuffer(1, Math.ceil(d * ctx.sampleRate), ctx.sampleRate),
    arr = b.getChannelData(0);
  for (let i = 0; i < arr.length; i++)
    arr[i] = (Math.random() * 2 - 1) * (1 - i / arr.length) ** 1.8;
  const src = ctx.createBufferSource(),
    filter = ctx.createBiquadFilter(),
    gain = ctx.createGain();
  filter.type = "bandpass";
  filter.frequency.value = hz;
  gain.gain.value = 0.3;
  src.buffer = b;
  src.connect(filter).connect(gain).connect(ctx.destination);
  src.start(ctx.currentTime + delay);
}


function playSongMusic() {
  if (!enabled || !ctx) return;
  stopMusic();
  const token = ++musicToken;

  const schedule = () => {
    if (!enabled || !ctx || token !== musicToken) return;
    const master = ctx.createGain();
    const lpf = ctx.createBiquadFilter();
    lpf.type = "lowpass";
    lpf.frequency.value = 3800;
    master.gain.value = 0.95;
    lpf.connect(master).connect(ctx.destination);
    musicGain = master;

    const t0 = ctx.currentTime + 0.03;
    const beat = 0.25; // 16 beats = 4.00s, synced to 07.mp4 (4.04s)

    const bellNote = (freq, startBeat, durBeats, vol = 0.16) => {
      const start = t0 + startBeat * beat;
      const dur = Math.max(0.12, durBeats * beat);

      // Warm xylophone/glockenspiel fundamental
      const o1 = ctx.createOscillator();
      const g1 = ctx.createGain();
      o1.type = "triangle";
      o1.frequency.setValueAtTime(freq, start);
      g1.gain.setValueAtTime(0.0001, start);
      g1.gain.linearRampToValueAtTime(vol, start + 0.012);
      g1.gain.exponentialRampToValueAtTime(vol * 0.45, start + dur * 0.45);
      g1.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.08);
      o1.connect(g1).connect(lpf);
      o1.start(start);
      o1.stop(start + dur + 0.1);

      // Bright 2nd harmonic
      const o2 = ctx.createOscillator();
      const g2 = ctx.createGain();
      o2.type = "sine";
      o2.frequency.setValueAtTime(freq * 2, start);
      g2.gain.setValueAtTime(0.0001, start);
      g2.gain.linearRampToValueAtTime(vol * 0.24, start + 0.008);
      g2.gain.exponentialRampToValueAtTime(0.0001, start + Math.min(dur * 0.7, 0.22));
      o2.connect(g2).connect(lpf);
      o2.start(start);
      o2.stop(start + dur + 0.05);

      // Gentle bell ping on 3rd harmonic
      const o3 = ctx.createOscillator();
      const g3 = ctx.createGain();
      o3.type = "sine";
      o3.frequency.setValueAtTime(freq * 3, start);
      g3.gain.setValueAtTime(0.0001, start);
      g3.gain.linearRampToValueAtTime(vol * 0.08, start + 0.005);
      g3.gain.exponentialRampToValueAtTime(0.0001, start + 0.07);
      o3.connect(g3).connect(lpf);
      o3.start(start);
      o3.stop(start + 0.09);
    };

    const chord = (freqs, bassFreq, startBeat, durBeats) => {
      const start = t0 + startBeat * beat;
      const dur = durBeats * beat;

      // Soft warm bass
      const ob = ctx.createOscillator();
      const gb = ctx.createGain();
      ob.type = "sine";
      ob.frequency.setValueAtTime(bassFreq, start);
      gb.gain.setValueAtTime(0.0001, start);
      gb.gain.linearRampToValueAtTime(0.11, start + 0.02);
      gb.gain.exponentialRampToValueAtTime(0.0001, start + dur + 0.05);
      ob.connect(gb).connect(lpf);
      ob.start(start);
      ob.stop(start + dur + 0.08);

      // Strummed ukulele/marimba triad
      freqs.forEach((f, idx) => {
        const s = start + idx * 0.018;
        const o = ctx.createOscillator();
        const g = ctx.createGain();
        o.type = "triangle";
        o.frequency.setValueAtTime(f, s);
        g.gain.setValueAtTime(0.0001, s);
        g.gain.linearRampToValueAtTime(0.055, s + 0.015);
        g.gain.exponentialRampToValueAtTime(0.0001, s + dur + 0.04);
        o.connect(g).connect(lpf);
        o.start(s);
        o.stop(s + dur + 0.07);
      });
    };

    const shaker = (startBeat) => {
      const start = t0 + startBeat * beat;
      const len = Math.ceil(0.045 * ctx.sampleRate);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / len) ** 2.2;
      }
      const src = ctx.createBufferSource();
      const flt = ctx.createBiquadFilter();
      const g = ctx.createGain();
      flt.type = "highpass";
      flt.frequency.value = 3200;
      g.gain.value = 0.032;
      src.buffer = buf;
      src.connect(flt).connect(g).connect(master);
      src.start(start);
    };

    // Twinkle Twinkle Little Star (happy C-major nursery arrangement)
    const melody = [
      [523.25, 0, 0.92],
      [523.25, 1, 0.92],
      [783.99, 2, 0.92],
      [783.99, 3, 0.92],
      [880.0, 4, 0.92],
      [880.0, 5, 0.92],
      [783.99, 6, 1.85],
      [698.46, 8, 0.92],
      [698.46, 9, 0.92],
      [659.25, 10, 0.92],
      [659.25, 11, 0.92],
      [587.33, 12, 0.92],
      [587.33, 13, 0.92],
      [523.25, 14, 2.1],
    ];
    for (const [f, b, d] of melody) bellNote(f, b, d);

    // Warm chord progression
    chord([261.63, 329.63, 392.0], 130.81, 0, 1.9);
    chord([261.63, 329.63, 392.0], 196.0, 2, 1.9);
    chord([261.63, 349.23, 440.0], 174.61, 4, 1.9);
    chord([261.63, 329.63, 392.0], 130.81, 6, 1.9);
    chord([261.63, 349.23, 440.0], 174.61, 8, 1.9);
    chord([261.63, 329.63, 392.0], 130.81, 10, 1.9);
    chord([246.94, 293.66, 392.0], 196.0, 12, 1.9);
    chord([261.63, 329.63, 392.0], 130.81, 14, 2.1);

    // Gentle playful off-beat shaker groove
    for (const b of [1, 3, 5, 7, 9, 11, 13]) shaker(b);

    // Sparkling finish arpeggio right before video ends
    [523.25, 659.25, 783.99, 1046.5].forEach((f, idx) =>
      bellNote(f, 15.0 + idx * 0.22, 0.7, 0.09),
    );
  };

  if (ctx.state === "suspended") {
    ctx.resume().then(schedule).catch(() => {});
  } else {
    schedule();
  }
}

function playGuitarMusic() {
  if (!enabled || !ctx) return;
  stopMusic();
  const token = ++musicToken;

  const schedule = () => {
    if (!enabled || !ctx || token !== musicToken) return;
    const master = ctx.createGain();
    const lpf = ctx.createBiquadFilter();
    lpf.type = "lowpass";
    lpf.frequency.value = 3200;
    master.gain.value = 0.92;
    lpf.connect(master).connect(ctx.destination);
    musicGain = master;

    const t0 = ctx.currentTime + 0.03;
    const pluck = (freq, startS, durS, vol = 0.14) => {
      const start = t0 + startS;
      const o1 = ctx.createOscillator();
      const g1 = ctx.createGain();
      o1.type = "triangle";
      o1.frequency.setValueAtTime(freq, start);
      o1.frequency.exponentialRampToValueAtTime(freq * 0.997, start + durS);
      g1.gain.setValueAtTime(0.0001, start);
      g1.gain.linearRampToValueAtTime(vol, start + 0.008);
      g1.gain.exponentialRampToValueAtTime(vol * 0.35, start + durS * 0.45);
      g1.gain.exponentialRampToValueAtTime(0.0001, start + durS);
      o1.connect(g1).connect(lpf);
      o1.start(start);
      o1.stop(start + durS + 0.03);

      const o2 = ctx.createOscillator();
      const g2 = ctx.createGain();
      o2.type = "sawtooth";
      o2.frequency.setValueAtTime(freq * 2, start);
      g2.gain.setValueAtTime(0.0001, start);
      g2.gain.linearRampToValueAtTime(vol * 0.16, start + 0.005);
      g2.gain.exponentialRampToValueAtTime(0.0001, start + Math.min(durS * 0.4, 0.18));
      o2.connect(g2).connect(lpf);
      o2.start(start);
      o2.stop(start + durS + 0.03);
    };

    const strum = (freqs, startS, durS, vol = 0.085, spread = 0.02, up = false) => {
      const list = up ? [...freqs].reverse() : freqs;
      list.forEach((f, i) => pluck(f, startS + i * spread, durS, vol));
    };

    // G-major cheerful acoustic guitar progression + plucked melody (3.95s)
    strum([196.0, 246.94, 293.66, 392.0], 0.0, 0.95, 0.085, 0.02);
    pluck(246.94, 0.50, 0.48, 0.13);
    pluck(293.66, 0.75, 0.48, 0.14);
    pluck(392.0, 1.00, 0.60, 0.15);
    strum([130.81, 164.81, 196.0, 261.63, 329.63], 1.32, 0.85, 0.08, 0.019);
    strum([196.0, 261.63, 329.63], 1.72, 0.48, 0.075, 0.016, true);
    pluck(329.63, 2.02, 0.45, 0.14);
    pluck(293.66, 2.26, 0.45, 0.135);
    pluck(246.94, 2.50, 0.45, 0.13);
    pluck(220.0, 2.74, 0.48, 0.13);
    strum([146.83, 220.0, 293.66, 369.99], 2.96, 0.62, 0.085, 0.018);
    strum([196.0, 246.94, 293.66, 392.0], 3.32, 0.64, 0.095, 0.022);
  };

  if (ctx.state === "suspended") {
    ctx.resume().then(schedule).catch(() => {});
  } else {
    schedule();
  }
}

function synthAnimal(key) {
  const [a, b, c] = {
    meow: [360, 700, 310],
    neigh: [590, 970, 440],
    baa: [230, 300, 215],
    woof: [185, 110, 75],
    trumpet: [190, 580, 320],
  }[key];
  note(a, b, 0, 0.15, "sawtooth", 0.055);
  note(b, c, 0.15, 0.22, "sawtooth", 0.045);
}

// Play a recorded sound-effect MP3; run fallbackFn (synth) if playback is unavailable or fails.
let sfxToken = 0;
function playSfxFile(url, fallbackFn) {
  const token = ++sfxToken;
  const fallback = () => {
    if (token === sfxToken) fallbackFn();
  };
  try {
    if (typeof Audio !== "undefined") {
      if (!sfxPlayer) {
        sfxPlayer = new Audio();
        sfxPlayer.preload = "auto";
        sfxPlayer.playsInline = true;
        sfxPlayer.setAttribute("playsinline", "");
        sfxPlayer.setAttribute("webkit-playsinline", "");
      }
      const file = url.replace(/^\.\//, "/");
      if (!sfxPlayer.src || !sfxPlayer.src.endsWith(file)) {
        sfxPlayer.src = url;
      }
      try {
        sfxPlayer.currentTime = 0;
      } catch {}
      const p = sfxPlayer.play();
      if (p && typeof p.catch === "function") {
        p.catch((err) => {
          // Ignore aborts caused by switching cards / stopping; only fall back on real failures.
          if (err && err.name === "AbortError") return;
          fallback();
        });
      }
      return;
    }
  } catch {}
  fallback();
}

export function fx(key = "ding", n = 1) {
  if (!enabled) return;
  unlock();
  if (!ctx) return;
  const pitch = [262, 294, 330, 349, 392, 440, 494, 523, 587, 659][
    (Math.max(1, n) - 1) % 10
  ];
  switch (key) {
    case "count":
      note(pitch, pitch, 0, 0.35, "triangle");
      note(pitch * 3, pitch * 3, 0, 0.09, "sine", 0.04);
      break;
    case "music":
      playSongMusic();
      break;
    case "win":
    case "cheer":
    case "song":
    case "sleep":
      (key === "sleep"
        ? [523, 440, 349]
        : key === "song"
          ? [392, 494, 587, 523]
          : [523, 659, 784, 1047]
      ).forEach((f, i) => note(f, f, i * 0.13, 0.38));
      break;
    case "guitar":
      playGuitarMusic();
      break;
    case "water":
    case "flush":
    case "bubble":
    case "gulp":
      noise(key === "flush" ? 0.7 : 0.24, 1750);
      [0, 0.07, 0.15].forEach((t, i) =>
        note(270 + i * 83, 820 + i * 105, t, 0.09),
      );
      break;
    case "clap":
    case "snap":
    case "click":
      noise(0.08, 2400);
      note(500, 105, 0, 0.055, "triangle");
      break;
    case "brush":
    case "wipe":
    case "zip":
    case "wind":
    case "page":
      noise(0.25, 1800);
      noise(0.2, 3200, 0.18);
      break;
    case "knock3": {
      [0.65, 1.45, 2.25].forEach((delay, idx) => {
        const f = [134, 139, 131][idx];
        note(f * 1.18, f * 0.92, delay, 0.14, "sine", 0.34);
        note(f * 2.2, f * 1.9, delay, 0.06, "triangle", 0.18);
        noise(0.035, 950, delay);
      });
      break;
    }
    case "knock":
    case "step":
    case "kick":
      note(key === "knock" ? 220 : 130, 50, 0, 0.15, "triangle", 0.28);
      noise(0.06, 520);
      break;
    case "door":
      note(370, 180, 0, 0.36, "sawtooth", 0.035);
      break;
    case "meow":
      playSfxFile(`./audio/sfx-meow.mp3?v=${ASSET_V}`, () => {
        note(520, 740, 0, 0.18, "triangle", 0.08);
        note(740, 390, 0.18, 0.28, "triangle", 0.06);
      });
      break;
    case "neigh":
    case "baa":
    case "woof":
      playSfxFile(`./audio/sfx-${key}.mp3?v=${ASSET_V}`, () => synthAnimal(key));
      break;
    case "hop":
      playSfxFile(`./audio/sfx-hop.mp3?v=${ASSET_V}`, () => note(240, 620, 0, 0.22, "sine", 0.12));
      break;
    case "elephant":
      playSfxFile(`./audio/sfx-elephant.mp3?v=${ASSET_V}`, () => synthAnimal("trumpet"));
      break;
    case "rumble":
      playSfxFile(`./audio/sfx-rumble.mp3?v=${ASSET_V}`, () => {
        [135, 110, 92].forEach((f, i) => note(f, f * 0.72, i * 0.14, 0.22, "triangle", 0.1));
      });
      break;
    case "security":
      playSfxFile(`./audio/sfx-security.mp3?v=${ASSET_V}`, () => {
        note(2400, 2400, 0, 0.16, "sine", 0.14);
        note(2400, 2400, 0.28, 0.18, "sine", 0.14);
      });
      break;
    case "hideseek":
      playSfxFile(`./audio/sfx-hide-seek.mp3?v=${ASSET_V}`, () => {
        note(523, 659, 0, 0.16, "triangle", 0.12);
        note(659, 784, 0.14, 0.22, "triangle", 0.12);
      });
      break;
    case "num-act-6":
      playSfxFile(`./audio/sfx-num-act-6.mp3?v=${ASSET_V}`, () => {
        [0.208, 0.75, 1.292, 1.792, 2.375, 2.833].forEach((delay, idx) => {
          const base = idx % 2 === 0 ? 70 : 76;
          note(base, base * 0.85, delay, 0.09, "triangle", 0.34);
          noise(0.055, 420, delay);
          noise(0.03, 950, delay + 0.011);
        });
      });
      break;
    case "num-act-8":
      playSfxFile(`./audio/sfx-num-act-8.mp3?v=${ASSET_V}`, () => {
        [0.52, 1.06, 1.60, 2.15, 2.69, 3.23, 3.77, 4.31].forEach((t, i) => {
          noise(0.24, i % 2 === 0 ? 860 : 720, Math.max(0, t - 0.1));
        });
      });
      break;
    case "num-act-1":
    case "num-act-2":
    case "num-act-3":
    case "num-act-4":
    case "num-act-5":
    case "num-act-7":
    case "num-act-9":
    case "num-act-10":
    case "nod-head":
    case "clap-hands":
    case "hold-hands":
    case "stomp-feet":
    case "stretch-arms":
    case "turn-around":
    case "jump-jump":
    case "stand-up":
    case "sit-down":
    case "wave-arms":
    case "turn-head":
    case "play-football":
    case "ride-bike":
    case "drive-car":
    case "pick-up-toys":
    case "go-upstairs":
    case "get-on-bus":
    case "play-seesaw":
    case "rocking-horse":
    case "fly-kite":
      playSfxFile(`./audio/sfx-${key}.mp3?v=${ASSET_V}`, () => {
        note(523, 659, 0, 0.16, "triangle", 0.12);
      });
      break;
    case "seatbelt":
      playSfxFile(`./audio/sfx-seatbelt.mp3?v=${ASSET_V}`, () => {
        note(880, 1200, 0, 0.06, "triangle", 0.14);
        note(880, 1200, 0.35, 0.06, "triangle", 0.14);
      });
      break;
    case "trumpet": {
      synthAnimal(key);
      break;
    }
    case "squeak":
    case "kiss":
      note(key === "squeak" ? 950 : 1100, key === "squeak" ? 1600 : 420, 0, 0.12);
      break;
    case "engine":
    case "bus":
    case "horn":
      note(
        key === "horn" ? 410 : 95,
        key === "horn" ? 395 : 140,
        0,
        0.34,
        "sawtooth",
        0.045,
      );
      if (key === "horn") note(515, 500, 0, 0.34, "sawtooth", 0.04);
      break;
    case "playslide":
      playSfxFile(`./audio/sfx-play-slide.mp3?v=${ASSET_V}`, () => {
        note(920, 260, 0, 0.55);
      });
      break;
    case "slide":
    case "boing":
    case "pop":
      note(
        key === "slide" ? 920 : 210,
        key === "slide" ? 260 : 680,
        0,
        key === "slide" ? 0.55 : 0.18,
      );
      break;
    case "bell":
    case "coin":
    case "beep":
      note(1240, 1240, 0, 0.24, "sine", 0.09);
      note(1860, 1860, 0.07, 0.28, "sine", 0.06);
      break;
    case "bird":
      note(1650, 2350, 0, 0.1, "sine", 0.06);
      note(2100, 1500, 0.12, 0.12, "sine", 0.06);
      break;
    case "yawn":
    case "giggle":
    case "belly":
      [340, 480, 410].forEach((f, i) =>
        note(
          f,
          key === "belly" ? f * 0.65 : f * 1.18,
          i * 0.09,
          0.14,
          "triangle",
        ),
      );
      break;
    default:
      note(540, 760, 0, 0.18);
  }
}
