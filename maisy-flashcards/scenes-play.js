import {
  define,
  hit,
  tap,
  collect,
  actor,
  path,
  oval,
  box,
  group,
  at,
  label,
  star,
  flower,
  art,
  motion,
  repeat,
  burst,
  shadow,
  wheel,
  white,
  red,
  blue,
  yellow,
  green,
  orange,
  ink,
} from "./scene.js";
const meta = [
  ["meow-cat", "Meow like a cat", "", "play", 33],
  ["neigh-horse", "Neigh like a horse", "", "play", 34],
  ["baa-sheep", "Baa like a sheep", "", "play", 35],
  ["woof-dog", "Woof like a dog", "", "play", 36],
  ["hop-kangaroo", "Hop like a kangaroo", "", "play", 37],
  ["walk-elephant", "Walk like an elephant", "", "play", 38],
  ["play-football", "Play football", "", "play", 39],
  ["play-water", "Play with water", "", "play", 40],
  ["ride-bike", "Ride a bike", "", "play", 41],
  ["im-hungry", "I'm hungry", "", "play", 42],
  ["drive-car", "Drive a car", "", "play", 43],
  ["hide-and-seek", "Hide and seek", "", "play", 44],
  ["pick-up-toys", "Pick up your toys", "", "play", 45],
  ["play-guitar", "Play the guitar", "", "play", 46],
  ["go-upstairs", "Go upstairs", "", "play", 47],
  ["get-on-bus", "Get on the bus", "", "play", 48],
];
const page = (i, prompt, draw, sound, theme = "garden", goal = 1) =>
  define(
    meta[i],
    prompt,
    (s) => hit("play", meta[i][2], 35, 15, 570, 328, draw(s)),
    tap(sound, goal),
    { theme, goal, hold: i === 8 },
  );
const roll = (content, s, dx = 75) =>
  s.pulse ? motion(content, "translate", `0 0;${dx} 0`, 0.68) : content;
const animalSound = (s, t, x = 371, y = 106) =>
  s.pulse
    ? box(x - 6, y - 28, 110, 39, 17, white) + label(x + 50, y, t, 20)
    : "";
export const ball = (x, y, r = 20) =>
  oval(x, y, r, r, white) +
  at(
    x,
    y,
    r / 22,
    path("M-7 -6 3 -10 10 -2 5 8 -6 7Z", ink) +
      path("M-15 -15l6 6 M19 -9l-8 5 M-17 12l9 -5 M6 20l-1 -10"),
  );
export function bus(x, y, s = 1, open = false) {
  return at(
    x,
    y,
    s,
    box(0, 0, 192, 106, 13, red) +
      repeat(4, (i) => box(10 + i * 44, 11, 36, 30, 4, "#bde1eb")) +
      repeat(3, (i) => box(10 + i * 43, 52, 34, 26, 4, "#c6eaf1")) +
      box(142, 47, 40, 52, 3, open ? "#6e4333" : "#9ac6d9") +
      wheel(38, 106, 16) +
      wheel(151, 106, 16) +
      box(9, 83, 100, 13, 2, "#ffe284") +
      label(60, 93, "PICCADILLY", 9),
  );
}
const spokes = (x, y, s) =>
  group(
    motion(
      repeat(6, (i) =>
        group(
          path("M-38 0h76", "none", 'stroke="#999b83" stroke-width="2"'),
          `rotate(${30 * i})`,
        ),
      ),
      "rotate",
      s.pulse ? "0;180" : "0;0",
      0.68,
    ),
    `translate(${x} ${y})`,
  );
const cycle = (s) =>
  wheel(216, 248, 42) +
  wheel(377, 248, 42) +
  spokes(216, 248, s) +
  spokes(377, 248, s) +
  path(
    "M216 248l42 -67 42 67h-84l106 -63 55 63 -20 -91 -25 -2 M246 178h37",
    "none",
    'stroke="#dc493e" stroke-width="8"',
  ) +
  oval(298, 247, 8, 8, yellow) +
  group(
    path("M280 251l38 -9", "none", 'stroke-width="7"'),
    `rotate(${s.n * 55} 298 247)`,
  ) +
  actor("Penguin", 215, 70, 0.97, { hat: green, legR: s.n % 2 ? 42 : 0 });
export const cards = [
  page(
    0,
    "Pet the cat on the blue chair! Meow!",
    (s) =>
      box(170, 97, 30, 157, 9, blue) +
      box(176, 209, 205, 35, 10, blue) +
      box(189, 243, 15, 55, 4, yellow) +
      box(349, 243, 16, 55, 4, yellow) +
      actor("Cat", 225, 96, 0.79, {
        head: s.pulse ? -13 : 0,
        open: s.pulse,
        armR: s.pulse ? -50 : 0,
      }) +
      animalSound(s, "Meow!"),
    "meow",
    "room",
  ),
  page(
    1,
    "Tap the horse to hear it neigh!",
    (s) =>
      roll(
        s.pulse
          ? motion(
              art(34, 117, 58, 294, 228),
              "rotate",
              "0 185 264;-11 185 264;0 185 264;-5 185 264;0 185 264",
              0.65,
            )
          : art(34, 117, 58, 294, 228),
        s,
        60,
      ) + animalSound(s, "Neigh!"),
    "hooves",
  ),
  define(
    meta[2],
    "Tap the three little sheep! Baa, baa!",
    (s) =>
      roll(
        repeat(3, (i) =>
          hit(
            "sheep" + i,
            "Tap sheep",
            153 + i * 78,
            91,
            79,
            93,
            actor("Sheep", 144 + i * 78, 86, 0.69, {
              open: s.key === "sheep" + i,
            }),
          ),
        ) +
          box(141, 193, 279, 62, 9, red) +
          flower(279, 224, 1.14) +
          wheel(189, 261, 23) +
          wheel(371, 261, 23),
        s,
        28,
      ) + animalSound(s, "Baa!", 402, 98),
    (s, k) => collect(s, k, "baa", 3),
    { theme: "garden", goal: 3 },
  ),
  page(
    3,
    "Tap the doghouse to call the puppy out! Woof!",
    (s) =>
      box(204, 128, 190, 151, 7, orange) +
      path("M182 140l118 -97 120 96 -18 17 -101 -81 -104 80Z", red) +
      path("M252 277v-77q50 -87 90 0v77Z", "#473c32") +
      actor(
        "Dog",
        s.n % 2 ? 310 : 243,
        s.n % 2 ? 127 : 186,
        s.n % 2 ? 0.96 : 0.52,
        { head: s.pulse ? -10 : 0, open: s.pulse },
      ) +
      animalSound(s, "Woof!", 410, 119),
    "woof",
  ),
  page(
    4,
    "Tap to make the kangaroo hop forward!",
    (s) =>
      shadow(305, 284, 101) +
      (s.pulse
        ? motion(
            actor("Kangaroo", 178, 80, 1.17, { legL: 26, legR: -31 }) +
              ball(289, 203, 19),
            "translate",
            "0 0;58 -51;116 0",
          )
        : actor("Kangaroo", 178, 80, 1.17) + ball(289, 203, 19)),
    "boing",
  ),
  page(
    5,
    "Tap to help Eddie stomp like an elephant!",
    (s) =>
      box(0, 0, 640, 360, 0, "#daeff2") +
      repeat(36, (i) =>
        oval((i * 73) % 640, (i * 97) % 300, 3, 4, white, 'stroke="none"'),
      ) +
      repeat(Math.min(s.n, 6), (i) =>
        oval(
          100 + i * 47,
          277 + (i % 2) * 12,
          15,
          6,
          "#accbd2",
          'stroke="none"',
        ),
      ) +
      actor("Eddie", 155 + (s.n % 7) * 32, 47, 1.35, {
        hat: green,
        trunk: s.n % 2 ? 18 : -8,
        legL: s.n % 2 ? 20 : -20,
        legR: s.n % 2 ? -20 : 20,
      }),
    "step",
  ),
  page(
    6,
    "Tap the football to kick it to a friend!",
    (s) =>
      actor("Maisy", 85, 79, 1.15, {
        outfit: "soccer",
        legR: s.n % 2 ? -55 : 0,
      }) +
      actor("Tallulah", 421, 95, 1.06, { legL: s.n % 2 ? 0 : 50 }) +
      (s.pulse
        ? motion(
            motion(ball(0, 0), "rotate", "0;240", 0.66),
            "translate",
            s.n % 2 ? "229 266;319 166;433 266" : "433 266;319 166;229 266",
            0.66,
          )
        : ball(s.n % 2 ? 433 : 229, 266)),
    "kick",
  ),
  page(
    7,
    "Tap Eddie’s trunk to splash water!",
    (s) =>
      actor("Maisy", 154, 114, 1.04, { outfit: "swimsuit" }) +
      actor("Eddie", 346, 70, 1.23, { trunk: s.pulse ? -52 : 0 }) +
      path(
        "M46 216Q103 202 158 217T266 216T378 218T488 215T595 214V334H46Z",
        "#60bcd8",
      ) +
      (s.pulse
        ? path(
            "M485 156Q383 5 236 185",
            "none",
            'stroke="#63c9ee" stroke-dasharray="9 8" stroke-width="10"',
          ) + burst(242, 175, "water")
        : ""),
    "water",
  ),
  page(
    8,
    "Tap the pedals to ride the bike! Ring, ring!",
    (s) => roll(cycle(s), s, 74),
    "bell",
  ),
  page(
    9,
    "Tap Charley’s tummy to see what he wants to eat!",
    (s) =>
      actor("Charley", 194, 69, 1.2, {
        armR: s.n ? 55 : 0,
        jaw: s.n ? 11 : 0,
      }) +
      (s.n
        ? oval(415, 91, 60, 42, white) +
          oval(352, 123, 8, 7, white) +
          [
            oval(414, 97, 20, 17, red) + path("M414 82l2 -12"),
            path("M389 106l20 -37 33 37Z", "#ffd583"),
            box(390, 82, 50, 27, 5, "#e6ae76"),
          ][(s.n - 1) % 3]
        : ""),
    "rumble",
    "room",
  ),
  page(
    10,
    "Tap the car to zoom forward! Vroom!",
    (s) =>
      roll(art(43, 108, 84, 325, 184), s, 125) +
      (s.pulse
        ? path("M97 200h49 M77 221h56 M103 240h35", "none", 'stroke="#76a098"')
        : ""),
    "engine",
  ),
  page(
    11,
    "Tap the sofa to find Koala hiding!",
    (s) =>
      actor("Koala", 300, s.n % 2 ? 69 : 150, 0.86) +
      box(207, 162, 223, 98, 22, orange) +
      repeat(9, (i) =>
        oval(227 + (i % 5) * 43, 185 + Math.floor(i / 5) * 40, 5, 5, white),
      ) +
      box(190, 211, 260, 58, 20, "#e88349") +
      actor("Maisy", 92, 104, 1.02) +
      actor("Panda", 379, 167, 0.45) +
      (s.n % 2 ? label(405, 75, "Peek-a-boo!", 22) : ""),
    "ding",
    "room",
  ),
  define(
    meta[12],
    "Tap each toy to put it away in the box!",
    (s) =>
      actor("Charley", 64, 72, 1.08) +
      box(398, 175, 141, 100, 5, "#e6a964") +
      box(385, 166, 164, 22, 4, "#f0c88b") +
      star(469, 232, 1.25) +
      [
        path("M-19 0h20l15 -14v30l-15 -10h-20Z", yellow),
        box(-15, -16, 32, 32, 3, blue),
        ball(0, 0, 17),
        box(-24, -11, 47, 20, 4, green) + wheel(-14, 12, 6) + wheel(14, 12, 6),
        box(-20, -10, 40, 19, 5, red) + wheel(-13, 11, 5) + wheel(13, 11, 5),
      ]
        .map((p, i) => {
          const x = 143 + i * 58,
            y = 285 - (i % 2) * 40;
          return s.seen.includes(String(i))
            ? s.pulse && s.key === String(i)
              ? motion(
                  motion(p, "scale", "1;.85;.52", 0.55),
                  "translate",
                  `${x} ${y};${(x + 411 + i * 24) / 2} 150;${411 + i * 24} 182`,
                  0.55,
                )
              : at(411 + i * 24, 182, 0.52, p)
            : hit(
                String(i),
                "Pick up toy",
                x - 27,
                y - 25,
                54,
                55,
                at(x, y, 1, p),
              );
        })
        .join(""),
    (s, k) => collect(s, k, "click", 5),
    { goal: 5 },
  ),
  define(
    meta[13],
    "Strum the strings to play the guitar with Maisy!",
    (s) =>
      actor("Maisy", 172, 63, 1.21, { outfit: "jacket", armR: -20 }) +
      oval(303, 211, 52, 42, "#b57a42") +
      oval(336, 198, 32, 29, "#b57a42") +
      path("M337 187l105 -52 10 18 -108 57Z", "#be925c") +
      oval(322, 206, 15, 13, ink) +
      hit(
        "strum",
        "Strum guitar strings",
        250,
        131,
        208,
        124,
        repeat(4, (i) =>
          path(
            `M281 ${217 + i * 2}L446 ${142 + i * 2}`,
            "none",
            'stroke="#fff2bc" stroke-width="1.6"',
          ),
        ),
      ) +
      (s.pulse ? burst(374, 169, "note") : ""),
    (s, k, p) => {
      s.n++;
      return {
        sound: "guitar",
        tone: p ? 1 + Math.floor(Math.max(0, p.x - 250) / 65) : s.n,
      };
    },
    { free: true },
  ),
  page(
    14,
    "Tap to climb up the stairs step by step!",
    (s) =>
      repeat(5, (i) =>
        box(168 + i * 60, 274 - i * 34, 61, 46 + i * 34, 2, "#629ccd"),
      ) +
      actor(
        "Maisy",
        104 + Math.min(s.n, 4) * 60,
        139 - Math.min(s.n, 4) * 34,
        0.77,
        { legR: s.n % 2 ? -28 : 0 },
      ) +
      actor(
        "Panda",
        171 + Math.min(s.n, 4) * 60,
        202 - Math.min(s.n, 4) * 34,
        0.28,
      ),
    "count",
    "room",
    4,
  ),
  page(
    15,
    "Tap the bus to stop, then tap Maisy to get on!",
    (s) => {
      const waiting = actor("Maisy", 109, 133, 0.85, { armR: -95 });
      const arriving =
        s.n === 1 && s.pulse
          ? motion(bus(260, 107, 1.4, true), "translate", "253 0;0 0", 0.8)
          : bus(s.n ? 260 : 402, 107, 1.4, s.n > 0);
      let rider =
        s.n < 2 ? waiting : actor("Maisy", 274, 116, 0.22, { armR: -110 });
      if (s.n === 2 && s.pulse)
        rider = motion(
          motion(
            actor("Maisy", 0, 0, 1, { armR: -80 }),
            "scale",
            ".85;.75;.4;.22",
            0.8,
          ),
          "translate",
          "109 133;425 152;413 128;274 116",
          0.8,
        );
      return (
        arriving +
        rider +
        box(77, 102, 9, 162, 3, "#6e7065") +
        box(58, 66, 48, 54, 7, yellow) +
        label(82, 100, "BUS", 15)
      );
    },
    "bus",
    "garden",
    2,
  ),
];
