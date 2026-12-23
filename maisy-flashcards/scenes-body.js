import {
  define,
  hit,
  tap,
  actor,
  path,
  oval,
  box,
  group,
  at,
  label,
  star,
  motion,
  burst,
  shadow,
  white,
  red,
  blue,
  green,
  orange,
} from "./scene.js";
const meta = [
  ["nod-head", "Nod your head", "点点头", "body", 17],
  ["close-eyes", "Close your eyes", "闭上眼睛", "body", 18],
  ["happy-face", "Make a happy face", "做个开心的表情", "body", 19],
  ["open-eyes", "Open your eyes", "睁开眼睛", "body", 20],
  ["open-mouth", "Open your mouth", "张开嘴巴", "body", 21],
  ["clap-hands", "Clap your hands", "拍拍手", "body", 22],
  ["close-mouth", "Close your mouth", "闭上嘴巴", "body", 23],
  ["hold-hands", "Hold hands", "牵牵手", "body", 24],
  ["stomp-feet", "Stomp your feet", "跺跺脚", "body", 25],
  ["stretch-arms", "Stretch your arms", "伸展手臂", "body", 26],
  ["turn-around", "Turn around", "转个圈", "body", 27],
  ["jump-jump", "Jump jump jump", "双脚跳起来", "body", 28],
  ["stand-up", "Stand up", "站起来", "body", 29],
  ["sit-down", "Sit down", "坐下", "body", 30],
  ["wave-arms", "Wave your arms", "摆动手臂", "body", 31],
  ["turn-head", "Turn your head", "转头", "body", 32],
];
const chair = (x, y, color = blue) =>
  group(
    box(0, 0, 18, 91, 6, color) +
      box(0, 77, 98, 17, 6, color) +
      box(12, 93, 12, 46, 2, "#b17d47") +
      box(78, 93, 12, 46, 2, "#b17d47"),
    `translate(${x} ${y})`,
  );
const friend = (name, s, opts = {}, x = 227, y = 46, size = 1.36) =>
  actor(name, x, y, size, opts);
const page = (i, prompt, render, sound, theme = "room") =>
  define(
    meta[i],
    prompt,
    (s) =>
      hit(
        "pose",
        meta[i][2],
        60,
        19,
        520,
        310,
        shadow(320, 290, 100) + render(s),
      ),
    tap(sound),
    { theme },
  );
const active = (s) => s.pulse;
export const cards = [
  page(
    0,
    "点点波波的头，一起上下点头说 Yes！",
    (s) =>
      friend("Maisy", s, {
        hat: orange,
        outfit: "swimsuit",
        head: s.pulse ? 18 : 0,
        armR: -42,
      }) + (s.pulse ? label(441, 125, "Yes!", 34, green) : ""),
    "ding",
    "garden",
  ),
  page(
    1,
    "轻点鸵鸟的眼睛，闭上，再睁开。",
    (s) =>
      friend("Ostrich", s, { closed: !!(s.n % 2) }) +
      (s.n % 2 ? label(440, 95, "z z z", 27, blue) : ""),
    "sleep",
  ),
  page(
    2,
    "摸摸考拉的脸，让她笑起来！",
    (s) =>
      friend("Koala", s, {
        happy: !!s.n,
        open: !!s.n,
        armL: s.n ? 60 : 0,
        armR: s.n ? -60 : 0,
        outfit: "dress",
      }) + (s.pulse ? burst(352, 126, "heart") : ""),
    "kiss",
  ),
  page(
    3,
    "小鸵鸟看书啦，点一下，让她睁开眼睛。",
    (s) =>
      friend("Ostrich", s, { closed: s.n % 2 === 0, wide: true }) +
      path(
        "M293 194q22 -10 41 0q18 -12 39 -10l-2 47q-21 -3 -38 9q-16 -8 -38 -5Z",
        green,
      ) +
      (s.pulse ? star(371, 105, 0.57) : ""),
    "bell",
  ),
  page(
    4,
    "点查理的嘴巴，让下巴张大，看看白牙齿。",
    (s) =>
      chair(231, 141) +
      friend(
        "Charley",
        s,
        { jaw: s.n % 2 ? 28 : 0, outfit: "shirt" },
        237,
        63,
        1.23,
      ) +
      (s.n % 2 ? label(457, 108, "Aaah!", 26) : ""),
    "boing",
  ),
  page(
    5,
    "拍拍小翅膀，一起听清脆的拍手声。",
    (s) =>
      friend("Tallulah", s, {
        armL: active(s) ? -78 : 57,
        armR: active(s) ? 76 : -52,
      }) + (s.pulse ? burst(316, 178) : ""),
    "clap",
  ),
  page(
    6,
    "小鳄鱼的嘴巴张开了，轻点一下合起来。",
    (s) =>
      friend("Charley", s, { jaw: s.n % 2 ? 0 : 29 }) +
      (s.pulse ? star(407, 119, 0.55) : ""),
    "snap",
  ),
  page(
    7,
    "点两位好朋友中间，让他们走近牵起手。",
    (s) =>
      actor("Donkey", s.n % 2 ? 182 : 95, 70, 1.18, {
        armR: -46,
        outfit: "dress",
      }) +
      actor("Maisy", s.n % 2 ? 301 : 380, 70, 1.18, {
        armL: 51,
        outfit: "jacket",
      }) +
      (s.n % 2 ? burst(300, 184, "heart") : ""),
    "ding",
    "garden",
  ),
  page(
    8,
    "左脚、右脚，点一下跺一下！",
    (s) =>
      friend("Tallulah", s, {
        color: "#ef94a1",
        legL: s.n % 2 ? -31 : 0,
        legR: s.n % 2 ? 0 : 30,
      }) +
      actor("Panda", 352, 152, 0.45) +
      (s.pulse ? burst(s.n % 2 ? 342 : 280, 282) : ""),
    "step",
  ),
  page(
    9,
    "帮查理把手臂向两边伸得长长的。",
    (s) =>
      friend("Charley", s, {
        hat: red,
        outfit: "winter",
        armR: s.pulse ? -103 : 0,
        armL: s.pulse ? 92 : 0,
      }),
    "zip",
    "garden",
  ),
  page(
    10,
    "转转椅子，让查理转一整圈。",
    (s) =>
      s.pulse
        ? group(
            motion(
              group(
                chair(220, 145) + friend("Charley", s, {}, 235, 64, 1.2),
                "translate(-312 0)",
              ),
              "scale",
              "1 1;.1 1;-1 1;-.1 1;1 1",
              0.8,
            ),
            "translate(312 0)",
          ) + path("M400 205q55 25 -19 37l12 -12", "none", 'stroke="#669dac"')
        : chair(220, 145) + friend("Charley", s, {}, 235, 64, 1.2),
    "wind",
  ),
  page(
    11,
    "点床垫，让考拉在床上连跳三下！",
    (s) =>
      box(168, 239, 307, 51, 11, red) +
      box(154, 213, 17, 84, 6, white) +
      box(472, 209, 17, 87, 6, white) +
      actor("Panda", 406, 177, 0.46) +
      (s.pulse
        ? motion(
            actor("Koala", 251, 57, 1.05, { legL: 24, legR: -23, armR: -85 }),
            "translate",
            "0 0;0 -45;0 0;0 -38;0 0;0 -29;0 0",
            0.9,
          )
        : actor("Koala", 251, 57, 1.05)),
    "boing",
  ),
  page(
    12,
    "点波波，帮她从蹲着慢慢站直。",
    (s) =>
      at(
        214,
        s.n % 2 ? 49 : 122,
        1,
        group(
          actor("Maisy", 0, 0, 1.36, {
            armR: s.n % 2 ? -80 : 0,
            armL: s.n % 2 ? 75 : 0,
            outfit: "jacket",
          }),
          `scale(1 ${s.n % 2 ? 1 : 0.69})`,
        ),
      ),
    "boing",
  ),
  page(
    13,
    "点红椅子，波波坐好了就可以吃饭啦。",
    (s) =>
      chair(189, 139, red) +
      friend(
        "Maisy",
        s,
        { legR: s.n % 2 ? -65 : 0, legL: s.n % 2 ? -61 : 0 },
        196,
        s.n % 2 ? 97 : 51,
        1.2,
      ) +
      box(340, 191, 136, 15, 5, red) +
      box(354, 206, 14, 77, 4, red) +
      oval(409, 189, 40, 8, white) +
      oval(411, 180, 14, 9, orange),
    "step",
  ),
  page(
    14,
    "点松鼠，让两只手臂高高低低地摇摆。",
    (s) =>
      friend("Cyril", s, {
        armL: s.pulse ? (s.n % 2 ? 115 : 60) : 0,
        armR: s.pulse ? (s.n % 2 ? -60 : -118) : 0,
      }),
    "wind",
    "garden",
  ),
  define(
    meta[15],
    "点考拉左边或右边，看看她朝哪里转头。",
    (s) =>
      shadow(320, 288) +
      friend("Koala", s, {
        head: s.key === "left" ? -16 : s.key === "right" ? 16 : 0,
        headX: s.key === "left" ? -9 : s.key === "right" ? 9 : 0,
        outfit: "dress",
      }) +
      hit("left", "向左看", 90, 65, 230, 210, label(163, 160, "←", 45, green)) +
      hit(
        "right",
        "向右看",
        320,
        65,
        230,
        210,
        label(481, 160, "→", 45, green),
      ),
    tap("ding"),
    { theme: "garden" },
  ),
];
