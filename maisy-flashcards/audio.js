let ctx,
  enabled = true,
  player = null,
  playToken = 0;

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

export function soundEnabled(value) {
  enabled = value;
  if (!value) stopVoice();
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
    u.rate = 0.85;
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
    const src = `./audio/${clip}.mp3`;
    p.onerror = () => {
      if (token === playToken) fallbackTTS(text, lang);
    };
    try {
      if (!p.src || !p.src.endsWith(`/audio/${clip}.mp3`)) {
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
    case "win":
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
      [196, 247, 294, 392].forEach((f, i) =>
        note(
          f * (n % 3 === 1 ? 1 : n % 3 === 2 ? 1.33 : 1.5),
          f * 0.996 * (n % 3 === 1 ? 1 : n % 3 === 2 ? 1.33 : 1.5),
          i * 0.034,
          0.65,
          "triangle",
        ),
      );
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
    case "neigh":
    case "baa":
    case "woof":
    case "trumpet": {
      const [a, b, c] = {
        meow: [360, 700, 310],
        neigh: [590, 970, 440],
        baa: [230, 300, 215],
        woof: [185, 110, 75],
        trumpet: [190, 580, 320],
      }[key];
      note(a, b, 0, 0.15, "sawtooth", 0.055);
      note(b, c, 0.15, 0.22, "sawtooth", 0.045);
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
