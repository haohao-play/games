import {
  path,
  oval,
  group,
  at,
  box,
  star,
  flower,
  red,
  yellow,
  green,
  blue,
  white,
  ink,
} from "./characters.js";
import { art, repeat } from "./scene.js?v=20261224stomp6angry";
const svg = (body, view = "0 0 24 24") =>
  `<svg aria-hidden="true" viewBox="${view}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
export function icon(key) {
  return svg(
    {
      grid:
        box(3, 3, 7, 7, 1.4, "none") +
        box(14, 3, 7, 7, 1.4, "none") +
        box(3, 14, 7, 7, 1.4, "none") +
        box(14, 14, 7, 7, 1.4, "none"),
      sound: path("M3 9h4l5 -4v14l-5 -4H3Z M16 8q5 4 0 8 M19 5q8 7 0 14"),
      mute: path("M3 9h4l5 -4v14l-5 -4H3Z M16 9l6 6 M22 9l-6 6"),
      start: path("M7 4l13 8 -13 8Z", "currentColor"),
      arrow: path("M5 12h14 M13 6l6 6 -6 6"),
      back: path("M19 12H5 M11 6l-6 6 6 6"),
      repeat: path("M5 10a8 8 0 1 1 1 8 M4 4v7h7"),
      star: at(12, 12, 0.76, star(0, 0, 1, "#ffd453")),
      empty: at(12, 12, 0.76, star(0, 0, 1, "none")),
      daily:
        oval(12, 12, 4, 4, "#ffdc62") +
        path(
          "M12 2v3 M12 19v3 M2 12h3 M19 12h3 M4 4l2 2 M18 18l2 2 M20 4l-2 2 M6 18l-2 2",
          "none",
          'stroke="#b88627"',
        ),
      body: path(
        "M5 13V8q1 -3 3 0v4 -7q1 -3 3 0v6 -8q2 -2 3 1v7 -6q2 -2 3 1v8l2 -3q3 -1 2 2l-3 7q-4 5 -9 1Z",
        "#97c6f1",
      ),
      play:
        oval(12, 16, 6, 4, "#ef9a84") +
        [
          [4, 10],
          [9, 6],
          [15, 6],
          [20, 10],
        ]
          .map(([x, y]) => oval(x, y, 2, 3, "#ef9a84"))
          .join(""),
      numbers_act: path(
        "M4 6l4 -2v15 M4 19h8 M15 7q6 -6 7 1q0 2 -7 10h7",
        "none",
        'stroke="#578870" stroke-width="2.5"',
      ),
      numbers_count:
        oval(8, 15, 4, 4, "#95bc7d") +
        oval(16, 15, 4, 4, "#e4bd72") +
        oval(12, 7, 4, 4, "#ef9c7b"),
      travel:
        path("M3 18V7q0 -3 3 -3h12q3 0 3 3v11Z", "#90bd9c") +
        box(6, 6, 12, 6, 1, white) +
        oval(7, 19, 2, 2, ink) +
        oval(17, 19, 2, 2, ink),
      book:
        path(
          "M2 5q6 -3 10 1q5 -4 10 -2v15q-5 -2 -10 1q-5 -3 -10 -1Z",
          "#a7cfe2",
        ) +
        path(
          "M12 6v14 M4 3q4 -1 8 2q4 -3 8 -3v14q-4 -1 -8 2q-4 -3 -8 -2Z",
          "#fff3c6",
        ) +
        path("M12 5v13"),
      chat:
        path("M3 5q0 -2 3 -2h13q2 0 2 3v10q0 2 -2 2h-8l-6 4v-4H3Z") +
        path("M7 8h10 M7 12h7"),
    }[key] || "",
  );
}
export function logo() {
  return svg(
    path("M5 20 25 4 47 20 43 24 25 10 9 25Z", "#ef574b") +
      path("M11 23l14 -12 15 12v19H11Z", "#ffcb53") +
      box(17, 27, 10, 15, 2, "#73a6cf") +
      box(30, 23, 6, 7, 1, "#fff9dc") +
      path("M8 42h35"),
    "0 0 52 48",
  );
}
export function landscape() {
  const cloud = (x, y, s) =>
    at(
      x,
      y,
      s,
      path(
        "M0 21q-3 -11 10 -13q3 -18 18 -12q11 -14 24 -2q9 -3 15 9q17 -1 18 12q-34 5 -85 6Z",
        "#fffef0",
        'stroke="none"',
      ),
    );
  const grass = (x, y) =>
    at(
      x,
      y,
      1,
      path(
        "M-4 0l-3 -5 M0 0l1 -8 M4 0l5 -5",
        "none",
        'stroke="#75a255" stroke-width="2.1"',
      ),
    );
  const tree = at(
    1153,
    210,
    1,
    path(
      "M-13 42l4 -108 -26 -33 7 -5 23 24 13 -59 10 3 -10 71 37 -29 6 8 -44 45 2 79Z",
      "#bf8653",
    ) +
      path(
        "M-68 -63Q-103 -62 -98 -91Q-127 -107 -100 -135Q-109 -162 -76 -169Q-67 -204 -38 -197Q-21 -223 7 -205Q34 -218 48 -195Q84 -201 91 -171Q122 -166 112 -139Q146 -111 116 -90Q122 -60 86 -58Q75 -35 45 -47Q26 -26 1 -47Q-41 -26 -68 -63Z",
        "#75b779",
      ) +
      repeat(17, (i) =>
        path(
          `M${-69 + ((i * 27) % 156)} ${-161 + ((i * 19) % 89)}q4 -6 9 -2`,
          "none",
          'stroke="#57985e" stroke-width="2.2"',
        ),
      ),
  );
  const fence = group(
    path(
      "M808 193q194 20 407 -6 M807 204q188 16 408 -7",
      "none",
      'stroke="#eed9a3" stroke-width="7"',
    ) +
      repeat(19, (i) =>
        path(
          `M${814 + i * 22} 215v-29l4 -5 4 5v29Z`,
          "#fff0c7",
          'stroke="#b8a57b" stroke-width="1.1"',
        ),
      ),
  );
  return `<svg viewBox="0 0 1200 290" preserveAspectRatio="xMidYMax slice" xmlns="http://www.w3.org/2000/svg"><g stroke="#45433c" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">${group(box(-2, -2, 1204, 294, 0, "#c4e9ee"), "", 'stroke="none"')}${cloud(47, 53, 0.76)}${cloud(491, 65, 0.75)}${cloud(755, 28, 0.7)}${cloud(977, 64, 0.75)}${group(path("M-20 227Q131 169 297 193T606 187Q758 111 944 175T1240 165V300H-20Z", "#acd5a3") + path("M-20 251Q177 196 365 224Q516 250 671 203Q835 155 973 199Q1092 225 1220 198V302H-20Z", "#94c485"), "", 'stroke="none"')}${fence}${tree}${path("M-12 256Q168 224 350 250T663 235Q797 203 991 232T1212 231V300H-12Z", "#a7ce77", 'stroke="none"')}${repeat(47, (i) => grass((i * 83 + 13) % 1220, 247 + ((i * 19) % 49)))}${repeat(19, (i) => flower((i * 167 + 14) % 1200, 255 + ((i * 23) % 38), 0.56 + (i % 3) * 0.08, i % 4 === 0 ? "#ffdc69" : white))}${oval(761, 254, 62, 7, "#719d62", 'stroke="none" opacity=".43"')}${art(46, 656, 64, 205, 194)}${oval(931, 256, 48, 6, "#719d62", 'stroke="none" opacity=".43"')}${group(art(22, 0, 0, 130, 142), "translate(1001 114) scale(-1 1)")}${art(59, 1008, 189, 72, 78)}${path("M819 91q-3 -7 -1 -14l10 -3v14", "none", 'stroke="#4c7899" stroke-width="3"')}${oval(815, 92, 4, 3, "#4c7899")}${oval(825, 88, 4, 3, "#4c7899")}${group(path("M0 36Q-38 70 -19 104Q-7 125 -40 142", "none", 'stroke-width="1.6"') + path("M0 -10 26 9 0 39 -21 10Z", "#f6c642") + path("M0 -10v49l-21 -29Z", "#e95a4e") + path("M-17 69l-7 -6 2 12 6 -5 6 6v-10Z", "#f38a64"), "translate(624 39) rotate(17)")}${art(61, 543, 131, 65, 59)} </g></svg>`;
}
