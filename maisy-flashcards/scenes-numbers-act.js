import {
  define,
  hit,
  actor,
  path,
  oval,
  label,
  star,
  motion,
  repeat,
  burst,
  shadow,
  white,
  blue,
  yellow,
  green,
  orange,
} from "./scene.js";
const meta = [
  ["num-act-1", "Give 1 hug", "", "numbers_act", 49],
  ["num-act-2", "Touch your toes 2 times", "", "numbers_act", 50],
  ["num-act-3", "Blink your eyes 3 times", "", "numbers_act", 51],
  ["num-act-4", "Hop 4 times", "", "numbers_act", 52],
  ["num-act-5", "5 steps back", "", "numbers_act", 53],
  ["num-act-6", "Stomp 6 times", "", "numbers_act", 54],
  ["num-act-7", "Kiss 7 times", "", "numbers_act", 55],
  ["num-act-8", "Wave your hand 8 times", "", "numbers_act", 56],
  ["num-act-9", "9 steps forward", "", "numbers_act", 57],
  ["num-act-10", "Clap 10 times", "", "numbers_act", 58],
];
const prompts = [
  "Tap to give Panda 1 big hug!",
  "Tap twice to touch your toes 2 times!",
  "Tap to blink your eyes 3 times!",
  "Tap to help Maisy hop 4 times!",
  "Tap to take 5 steps back!",
  "Tap to stomp 6 times with Maisy!",
  "Tap to give 7 sweet kisses!",
  "Tap to wave your hand 8 times!",
  "Tap to walk 9 steps forward!",
  "Tap to clap 10 times with Maisy!",
];
const names = [
  "Koala",
  "Tallulah",
  "Tallulah",
  "Maisy",
  "Donkey",
  "Maisy",
  "Maisy",
  "Maisy",
  "Charley",
  "Maisy",
];
const poses = [
  (s) => ({
    armL: s.pulse ? -77 : 0,
    armR: s.pulse ? 62 : 0,
    outfit: "starry",
    happy: s.pulse,
  }),
  (s) => ({
    head: s.pulse ? 34 : 0,
    armR: s.pulse ? 26 : 0,
    legR: s.pulse ? -56 : 0,
  }),
  (s) => ({ closed: s.pulse, bow: orange }),
  (s) => ({
    legL: s.pulse ? 28 : 0,
    legR: s.pulse ? -32 : 0,
    hat: blue,
    armR: -42,
  }),
  (s) => ({
    legL: s.n % 2 ? 25 : -20,
    legR: s.n % 2 ? -20 : 25,
    outfit: "overalls",
  }),
  (s) => ({
    legL: s.pulse && s.n % 2 ? -30 : 0,
    legR: s.pulse && !(s.n % 2) ? 30 : 0,
  }),
  (s) => ({
    head: s.pulse ? 21 : 0,
    closed: s.pulse,
    open: s.pulse,
    outfit: "pajamas",
  }),
  (s) => ({ armR: s.pulse ? (s.n % 2 ? -126 : -91) : -42, color: yellow }),
  (s) => ({
    hat: "#524940",
    armR: -52,
    legL: s.n % 2 ? -22 : 22,
    legR: s.n % 2 ? 22 : -22,
  }),
  (s) => ({
    armL: s.pulse ? -74 : 31,
    armR: s.pulse ? 76 : -36,
    outfit: "flowerDress",
  }),
];
export const cards = meta.map((m, i) =>
  define(
    m,
    prompts[i],
    (s) => {
      const x = i === 4 ? 364 - s.n * 39 : i === 8 ? 67 + s.n * 41 : 226;
      let a = actor(names[i], x, 64, 1.25, poses[i](s));
      if (i === 1 && s.pulse)
        a = motion(a, "rotate", "0 304 240;38 304 240;0 304 240", 0.72);
      if (i === 3 && s.pulse) a = motion(a, "translate", "0 0;0 -57;0 0");
      const extras = [
        actor("Panda", x + 66, 176, 0.45),
        star(324, 267, 0.62),
        star(361, 119, 0.6),
        "",
        repeat(s.n, (j) =>
          oval(438 - j * 39, 278 + (j % 2) * 7, 10, 4, "#ae946d"),
        ),
        s.pulse ? burst(x + 82, 276) : "",
        actor("Cat", 363, 161, 0.7),
        label(411, 119, s.pulse ? "Hello!" : "", 22),
        path(`M${x + 141} 183l24 -43 -2 33 -17 15Z`, "#c2a47f"),
        s.pulse ? burst(x + 82, 171) : "",
      ][i];
      return hit(
        "count",
        m[2],
        35,
        21,
        570,
        307,
        oval(81, 69, 32, 33, "#fada74") +
          label(81, 82, String(i + 1), 39) +
          shadow(x + 83, 285) +
          a +
          extras +
          (s.pulse && [0, 6].includes(i) ? burst(355, 147, "heart") : "") +
          repeat(i + 1, (j) =>
            oval(
              320 - i * 11 + j * 22,
              326,
              7,
              7,
              j < s.n ? green : white,
              'stroke-width="2"',
            ),
          ),
      );
    },
    (s) => {
      if (s.n >= i + 1) return false;
      s.n++;
      return {
        sound: [
          "kiss",
          "boing",
          "ding",
          "boing",
          "step",
          "step",
          "kiss",
          "wind",
          "step",
          "clap",
        ][i],
        count: true,
      };
    },
    { goal: i + 1, theme: "garden" },
  ),
);
