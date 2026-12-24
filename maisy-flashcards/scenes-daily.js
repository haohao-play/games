import {
  define,
  defineVideo,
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
  bubbles,
  shadow,
  door,
  white,
  red,
  blue,
  yellow,
  green,
  orange,
  ink,
  background,
} from "./scene.js";
import { fx, unlock } from "./audio.js";
const meta = [
  ["take-a-bath", "Take a bath", "", "daily", 1],
  ["put-on-clothes", "Put on your clothes", "", "daily", 2],
  ["take-off-clothes", "Take off your clothes", "", "daily", 3],
  ["wake-up", "Wake up", "", "daily", 4],
  ["knock-door", "Knock the door", "", "daily", 5],
  ["open-door", "Open the door", "", "daily", 6],
  ["sing-song", "Sing a song", "", "daily", 7],
  ["take-nap", "Take a nap", "", "daily", 8],
  ["brush-teeth", "Brush your teeth", "", "daily", 9],
  ["wash-hands", "Wash your hands", "", "daily", 10],
  ["wash-face", "Wash your face", "", "daily", 11],
  ["drink-water", "Drink water", "", "daily", 12],
  ["draw-picture", "Draw a picture", "", "daily", 13],
  ["go-toilet", "Go to the toilet", "", "daily", 14],
  ["read-book", "Read a book", "", "daily", 15],
  ["clean-room", "Clean the room", "", "daily", 16],
];
const card = (i, ...args) => define(meta[i - 1], ...args);
const mouse = (x = 180, y = 71, s = 1.24, o = {}) => actor("Maisy", x, y, s, o);
const pipe = (x, y) =>
  group(
    path("M0 55V17Q0 7 11 7H44V25", "none", 'stroke-width="14"') +
      path(
        "M0 55V17Q0 7 11 7H44V25",
        "none",
        'stroke="#a5c1c3" stroke-width="8"',
      ) +
      box(1, -3, 25, 8, 3, red),
    `translate(${x} ${y})`,
  );
const shirt = (x, y, s = 1) =>
  at(
    x,
    y,
    s,
    path("M0 9 16 0Q26 11 36 0L53 9 47 22 39 18 40 46 11 45 12 19 5 23Z", red),
  );
const pants = (x, y, s = 1) =>
  at(x, y, s, path("M0 0 42 0 44 44 28 45 21 23 14 46 -2 44Z", blue));
const stream = (x, y, h) =>
  repeat(3, (i) =>
    path(
      `M${x + i * 5} ${y}q-3 16 0 ${h}`,
      "none",
      'stroke="#65bede" stroke-width="3"',
    ),
  );
const duck = (x, y, s) =>
  at(
    x,
    y,
    s,
    oval(18, 18, 19, 11, yellow) +
      oval(31, 5, 10, 10, yellow) +
      path("M40 3l10 4 -11 3Z", orange) +
      oval(33, 2, 2, 2, ink),
  );
const bed = (s, night) =>
  box(124, 168, 372, 114, 12, night ? "#db783c" : red) +
  box(139, 151, 333, 61, 18, white) +
  box(129, 174, 70, 32, 12, "#ffe0ac") +
  box(119, 132, 13, 163, 6, red) +
  oval(126, 127, 12, 9, "#e9b356") +
  box(486, 155, 13, 140, 6, red) +
  path("M459 139l-10 103 -12 14 26 4 -7 -17Z", green) +
  mouse(181, night ? 105 : s.n % 2 ? 66 : 113, 1, {
    closed: night ? !!(s.n % 2) : !(s.n % 2),
    armR: s.n % 2 ? -80 : 0,
    outfit: "pajamas",
  }) +
  actor("Panda", 280, 150, 0.53) +
  box(
    174,
    night && s.n % 2 ? 174 : 204,
    311,
    62,
    12,
    night ? orange : "#b5ddd0",
  ) +
  repeat(7, (i) => flower(198 + i * 43, 229, 0.46, night ? "#fadc76" : white));
const book = (x, y, s, page) =>
  at(
    x,
    y,
    s,
    path(
      "M0 3Q18 -3 37 5Q52 -2 76 0L75 45Q55 41 37 49Q17 42 0 48Z",
      "#ffe191",
    ) +
      path("M37 5v43") +
      [
        oval(54, 24, 10, 6, blue) +
          path("M62 24l8 -6v12Z", blue) +
          oval(50, 23, 1, 1, ink),
        star(55, 24, 0.8, yellow),
        art(61, 40, 8, 30, 29),
        repeat(3, (i) =>
          path(
            `M${41 + i * 3} 31q${13 - i * 3} ${-27 + i * 4} ${27 - i * 6} 0`,
            "none",
            `stroke="${[red, orange, green][i]}" stroke-width="3"`,
          ),
        ),
      ][page],
  );
const videoCard = (num, prompt, startSound = "pop", opts = {}) =>
  defineVideo(meta[num - 1], prompt, startSound, opts);

export const cards = [
  videoCard(1, "Tap Maisy to splash in the bubble bath!", "bubble"),
  videoCard(2, "Tap Maisy to put on her blue shorts and red shirt!", "zip"),
  videoCard(3, "Tap or swipe up to take off the red shirt!", "pop"),
  videoCard(4, "Tap Maisy to stretch and wake up!", "bell"),
  videoCard(5, "Tap Maisy to knock on the green door! Knock, knock, knock!", "knock3", { hasAudio: true, fallbackSound: "knock3" }),
  videoCard(6, "Tap to open the green door and welcome Charley!", "door"),
  videoCard(7, "Tap Eddie and Maisy to sing a happy song!", "music"),
  videoCard(8, "Tap Maisy to cuddle her panda and take a nap!", "lullaby"),
  videoCard(9, "Tap Maisy to brush her teeth shiny clean!", "brush"),
  videoCard(10, "Tap to wash hands with soap and bubbles!", "water"),
  videoCard(11, "Tap to gently wipe her face with the towel!", "pop"),
  videoCard(12, "Tap to take three happy sips of water!", "gulp"),
  videoCard(13, "Tap Maisy to paint a colorful picture!", "brush"),
  videoCard(14, "Tap Maisy to use the toilet and flush!", "flush"),
  videoCard(15, "Tap Maisy to open the book and turn the pages!", "page"),
  card(
    16,
    "Tap each puddle to help Maisy mop the floor!",
    (s) =>
      mouse(95, 71, 1.09, { outfit: "smock" }) +
      box(460, 211, 61, 57, 8, green) +
      [0, 1, 2]
        .map((i) =>
          s.seen.includes(String(i))
            ? star(258 + i * 71, 265 + (i % 2) * 32, 0.56)
            : hit(
                String(i),
                "Mop puddle",
                218 + i * 71,
                239 + (i % 2) * 32,
                81,
                53,
                oval(258 + i * 71, 268 + (i % 2) * 32, 38, 13, "#93d5e1"),
              ),
        )
        .join("") +
      group(
        path("M0 0l-59 107", "none", 'stroke="#97734b" stroke-width="8"') +
          path("M-57 99l-20 15q12 10 40 4l-13 -18Z", "#e2c894"),
        `translate(${s.n ? 314 + Number(s.key) * 71 : 247} ${s.n ? 158 + (Number(s.key) % 2) * 32 : 128})`,
        'pointer-events="none"',
      ),
    (s, k) => collect(s, k, "wipe", 3),
    { goal: 3 },
  ),
];
