let ctx,
  enabled = true;
export function unlock() {
  try {
    const AC = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (!ctx && AC) ctx = new AC();
    if (ctx?.state === "suspended") ctx.resume().catch(() => {});
  } catch {}
}
export function soundEnabled(value) {
  enabled = value;
  if (!value) stopVoice();
}
export function stopVoice() {
  globalThis.speechSynthesis?.cancel();
}
export function speak(text, lang = "en-US") {
  if (
    !enabled ||
    !globalThis.speechSynthesis ||
    !globalThis.SpeechSynthesisUtterance
  )
    return;
  stopVoice();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = lang;
  u.rate = lang === "en-US" ? 0.81 : 0.92;
  u.pitch = 1.12;
  u.voice =
    speechSynthesis
      .getVoices()
      .find((v) => v.lang.replace("_", "-") === lang) || null;
  speechSynthesis.speak(u);
}
function note(f, end, t = 0, d = 0.2, wave = "sine", volume = 0.12) {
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
  if (!enabled || !ctx) return;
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
      note(b, c, 0.13, 0.32, "triangle", 0.18);
      break;
    }
    case "hooves":
      for (let i = 0; i < 3; i++)
        note(190, 64, i * 0.115, 0.09, "triangle", 0.25);
      note(590, 900, 0.26, 0.16, "sawtooth", 0.06);
      note(880, 450, 0.39, 0.29, "triangle");
      break;
    case "bus":
      note(120, 190, 0, 0.33, "sawtooth", 0.05);
      noise(0.29, 1500, 0.32);
      break;
    case "engine":
    case "rumble":
      note(65, 118, 0, 0.38, "sawtooth", 0.08);
      note(115, 52, 0.34, 0.28, "triangle");
      break;
    case "bell":
      note(1350, 1350, 0, 0.6);
      note(2110, 2110, 0.12, 0.4);
      break;
    case "boing":
      note(140, 590, 0, 0.16, "triangle");
      note(570, 225, 0.15, 0.22);
      break;
    case "chirp":
      note(1450, 2100, 0, 0.1);
      note(2100, 1380, 0.13, 0.09);
      break;
    case "kiss":
      note(700, 420, 0, 0.1);
      noise(0.06, 3500);
      break;
    default:
      note(660, 790, 0, 0.21);
  }
}
