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
  motion,
  repeat,
  burst,
  red,
  blue,
  yellow,
  green,
  orange,
  ink,
} from "./scene.js";
const meta = [
  ["fasten-seatbelt", "Fasten your seatbelt", "", "travel", 69],
  ["buy-ticket", "Buy a ticket", "", "travel", 70],
  ["wait-bus", "Wait for the bus", "", "travel", 71],
  ["go-security", "Go through security", "", "travel", 72],
  ["play-seesaw", "Play on the seesaw", "", "travel", 73],
  ["rocking-horse", "Ride a rocking horse", "", "travel", 74],
  ["play-slide", "Play on the slide", "", "travel", 75],
  ["fly-kite", "Fly a kite", "", "travel", 76],
];
import { bus } from "./scenes-play.js";
const rocker = () =>
  actor("Maisy", 222, 51, 0.92, { armR: -62, legR: -40, legL: -32 }) +
  path(
    "M240 171q31 11 69 2l37 -42 19 5 20 20 -13 13 -17 -7 -15 58 -34 14 -65 -4 -8 -18 -12 4 4 -28 -16 2q3 -15 31 -19Z",
    "#649acb",
  ) +
  path("M337 140l4 -24 12 15 9 -9 1 20Z", blue) +
  oval(362, 147, 3, 4, ink) +
  path("M245 170q-24 -19 -36 -6l11 10 -14 4 27 13Z", "#4a6c99") +
  box(250, 168, 54, 10, 4, red);
const seesaw = (s) => {
  const tilt = s.key === "left" ? -12 : s.key === "right" ? 12 : 0;
  const riders =
    actor("Donkey", 144, 80, 0.83) +
    actor("Maisy", 389, 78, 0.83) +
    (s.pulse
      ? motion(actor("Duck", 297, 170, 0.25), "translate", "0 0;0 -15;0 0", 0.5)
      : actor("Duck", 297, 170, 0.25)) +
    box(120, 216, 405, 17, 8, green);
  return s.pulse
    ? motion(
        riders,
        "rotate",
        `${s.previous || 0} 320 219;${tilt} 320 219`,
        0.48,
      )
    : group(riders, `rotate(${tilt} 320 219)`);
};
const page = (i, prompt, draw, sound, goal = 1, theme = "garden") =>
  define(
    meta[i],
    prompt,
    (s) => hit("go", meta[i][2], 25, 14, 590, 325, draw(s)),
    tap(sound, goal),
    { theme, goal, hold: i === 5 || i === 7 },
  );
export const cards = [
  define(
    meta[0],
    "Tap the green seatbelts to click them tight!",
    (s) =>
      repeat(2, (i) => {
        const x = 131 + i * 208,
          k = String(i),
          on = s.seen.includes(k);
        return (
          box(x, 70, 159, 201, 16, blue) +
          box(x - 6, 227, 173, 40, 12, "#3773bb") +
          actor(i ? "Seagull" : "Maisy", x + 9, 85, 1.02, {
            outfit: "jacket",
          }) +
          hit(
            k,
            "Fasten seatbelt",
            x,
            111,
            159,
            141,
            (on && s.pulse && s.key === k
              ? path(
                  `M${x + 13} 123l125 113`,
                  "none",
                  'stroke="#306944" stroke-width="14" pathLength="100" stroke-dasharray="100"',
                ).replace(
                  "/>",
                  '><animate attributeName="stroke-dashoffset" values="100;0" dur=".32s"/></path>',
                )
              : path(
                  on ? `M${x + 13} 123l125 113` : `M${x + 13} 123l10 98`,
                  "none",
                  'stroke="#306944" stroke-width="14"',
                )) +
              box(x + (on ? 125 : 13), 214, 25, 20, 4, yellow) +
              (on ? label(x + 77, 54, "✓", 34, green) : ""),
          )
        );
      }),
    (s, k) => collect(s, k, "click", 2),
    { goal: 2 },
  ),
  page(
    1,
    "Pay a coin, then take the golden ticket!",
    (s) =>
      box(309, 68, 179, 192, 8, "#d75449") +
      box(300, 48, 197, 43, 6, "#ffe28d") +
      label(397, 76, "Station", 24) +
      box(327, 103, 143, 101, 5, "#bae3e3") +
      actor("Ostrich", 350, 107, 0.56) +
      box(312, 187, 174, 14, 3, orange) +
      actor("Cyril", 133, 104, 1.03, { armR: -60 }) +
      actor("Penguin", 50, 170, 0.64) +
      (s.n === 0
        ? oval(253, 186, 12, 12, yellow)
        : at(
            s.n > 1 ? 214 : 342,
            174,
            1,
            box(0, 0, 67, 32, 4, yellow) +
              star(17, 15, 0.52) +
              path("M31 10h24 M32 19h19"),
          )),
    "click",
    2,
  ),
  page(
    2,
    "Wait at the stop, then tap for the bus to arrive!",
    (s) =>
      box(89, 113, 12, 154, 3, blue) +
      box(276, 111, 12, 160, 3, blue) +
      box(69, 90, 242, 27, 6, blue) +
      box(109, 215, 152, 14, 4, orange) +
      actor("Koala", 106, 134, 0.74) +
      actor("Penguin", 225, 163, 0.63) +
      actor("Duck", 119, 53, 0.24) +
      actor("Duck", 170, 55, 0.23) +
      box(333, 128, 7, 135, 3, "#7a8176") +
      box(311, 90, 53, 48, 5, yellow) +
      label(337, 121, "BUS", 16) +
      (s.n >= 2
        ? motion(bus(374, 155, 0.99), "translate", "290 0;0 0", 0.8)
        : s.n
          ? burst(181, 71, "note")
          : ""),
    "chirp",
    2,
  ),
  page(
    3,
    "Tap Maisy to walk through security!",
    (s) =>
      box(260, 52, 151, 222, 6, "#839998") +
      box(278, 79, 115, 199, 2, "#ffedca") +
      oval(372, 66, 7, 7, s.n ? green : red) +
      box(464, 117, 71, 52, 5, "#647577") +
      box(472, 125, 55, 33, 2, "#b1ddda") +
      box(491, 169, 12, 80, 1, "#607270") +
      motion(
        actor("Maisy", 128, 109, 0.95, { armL: 70, armR: -72 }) +
          actor("Panda", 207, 190, 0.34),
        "translate",
        s.n ? "0 0;211 0" : "0 0;0 0",
        0.8,
      ) +
      (s.n ? label(416, 100, "✓", 37, green) : ""),
    "bell",
    1,
    "room",
  ),
  define(
    meta[4],
    "Tap left or right to rock the seesaw up and down!",
    (s) =>
      path("M278 279l43 -74 43 74Z", orange) +
      seesaw(s) +
      hit("left", "Push left down", 66, 55, 254, 239, "") +
      hit("right", "Push right down", 320, 55, 254, 239, ""),
    (s, k) => {
      s.previous = s.key === "left" ? -12 : s.key === "right" ? 12 : 0;
      s.n++;
      return { sound: "boing" };
    },
    { theme: "garden" },
  ),
  page(
    5,
    "Tap the rocking horse to rock back and forth!",
    (s) =>
      box(230, 273, 175, 23, 8, orange) +
      path(
        "M318 277l-21 -9 39 -10 -40 -9 40 -9 -27 -8",
        "none",
        'stroke-width="7"',
      ) +
      (s.pulse
        ? motion(
            rocker(),
            "rotate",
            "0 319 240;-15 319 240;13 319 240;-7 319 240;0 319 240",
            0.9,
          )
        : rocker()),
    "boing",
  ),
  define(
    meta[6],
    "Tap a duck to climb up and slide down!",
    (s) =>
      path(
        "M393 100l60 168 M419 97l63 168 M402 134l27 -3 M414 168l28 -2 M427 204l30 -1 M441 240l31 -2",
        "none",
        'stroke="#b79355" stroke-width="7"',
      ) +
      path(
        "M416 98q-35 -28 -60 7l-139 137q-17 18 -57 14v16q47 9 74 -19L375 115q14 -14 37 -3Z",
        red,
      ) +
      repeat(3, (i) => {
        let k = String(i),
          on = s.seen.includes(k),
          moving = s.pulse && s.key === k;
        let a = actor("Duck", 0, 0, 0.36);
        return moving
          ? motion(
              a,
              "translate",
              `${438 + i * 46} ${193 + (i % 2) * 20};375 38;165 202;${98 + i * 42} 218`,
              0.91,
            )
          : hit(
              k,
              "Slide down",
              on ? 94 + i * 42 : 438 + i * 46,
              on ? 218 : 187 + (i % 2) * 20,
              62,
              83,
              group(
                a,
                `translate(${on ? 96 + i * 42 : 438 + i * 46} ${on ? 219 : 193 + (i % 2) * 20})`,
              ),
            );
      }),
    (s, k) => collect(s, k, "wind", 3),
    { theme: "garden", goal: 3 },
  ),
  page(
    7,
    "Tap to pull the string and fly the kite higher!",
    (s) => {
      const n = Math.min(s.n, 4),
        x = 395 + n * 24,
        y = 163 - n * 29;
      return (
        actor("Raccoon", 126, 107, 1.02, {
          armR: -71,
          outfit: "dress",
          color: green,
        }) +
        path(`M244 197Q322 230 ${x} ${y + 36}`, "none", 'stroke-width="2"') +
        at(
          x,
          y,
          1,
          path("M0 -36 39 -4 0 37 -36 -4Z", yellow) +
            path("M0 -36v73L-36 -4Z", red) +
            path("M0 37q14 32 43 33") +
            repeat(3, (i) =>
              path(
                `M${8 + i * 12} ${49 + i * 8}l-5 -6 1 13 8 -8Z`,
                i % 2 ? yellow : red,
              ),
            ),
        )
      );
    },
    "wind",
    4,
  ),
];
