import {
  define,
  hit,
  collect,
  oval,
  label,
  motion,
  repeat,
  burst,
} from "./scene.js?v=20261224stomp6angry";
const meta = [
  ["count-1", "one", "", "numbers_count", 59],
  ["count-2", "two", "", "numbers_count", 60],
  ["count-3", "three", "", "numbers_count", 61],
  ["count-4", "four", "", "numbers_count", 62],
  ["count-5", "five", "", "numbers_count", 63],
  ["count-6", "six", "", "numbers_count", 64],
  ["count-7", "seven", "", "numbers_count", 65],
  ["count-8", "eight", "", "numbers_count", 66],
  ["count-9", "nine", "", "numbers_count", 67],
  ["count-10", "ten", "", "numbers_count", 68],
];
import { countingItem } from "./characters.js";
const nouns = [
  "panda",
  "pig",
  "butterfly",
  "hen",
  "bee",
  "sheep",
  "beetle",
  "strawberry",
  "carrot",
  "chick",
];
const moves = [
  "0 0;0 -8;0 0",
  "0 0;6 -5;-4 0;0 0",
  "0 0;-12 -16;10 -10;0 0",
  "0 0;5 4;0 0",
  "0 0;14 -4;-6 -9;0 0",
  "0 0;9 -14;0 0",
  "0 0;7 -2;13 0;0 0",
  "0 0;0 -10;0 0",
  "0 0;0 -19;0 0",
  "0 0;4 -8;-3 -3;0 0",
];
export const cards = meta.map((m, i) => {
  const n = i + 1;
  return define(
    m,
    `Tap each ${nouns[i]} and count to ${n}!`,
    (s) => {
      const cols = n < 4 ? n : Math.ceil(n / 2),
        rows = Math.ceil(n / cols),
        w = Math.min(139, 505 / cols),
        h = rows === 1 ? 152 : 112;
      return (
        oval(62, 51, 29, 29, "#f9d873") +
        label(62, 62, String(n), 34) +
        repeat(n, (j) => {
          const row = Math.floor(j / cols),
            rowLen = Math.min(cols, n - row * cols),
            x = 320 - (rowLen * w) / 2 + (j % cols) * w,
            y = rows === 1 ? 113 : 64 + row * 134;
          const num = s.seen.indexOf(String(j)) + 1,
            item = countingItem(n, x + 5, y, w - 10, h - 8);
          return hit(
            String(j),
            nouns[i] + (j + 1),
            x,
            y,
            w,
            h,
            (s.pulse && s.key === String(j)
              ? motion(item, "translate", moves[i], 0.55)
              : item) +
              (num
                ? oval(x + w - 17, y + 12, 14, 14, "#fff09a") +
                  label(x + w - 17, y + 18, String(num), 17)
                : ""),
          );
        }) +
        (s.n === n && s.pulse ? burst(320, 122) : "")
      );
    },
    (s, k) => {
      const r = collect(s, k, "count", n);
      return r && { ...r, count: true };
    },
    { goal: n, theme: "paper" },
  );
});
