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
function videoCard(num, prompt, startSound = "pop") {
  const [id, en, zh, category] = meta[num - 1];
  const pad = String(num).padStart(2, "0");
  return {
    id,
    en,
    zh,
    category,
    num,
    prompt,
    mount(el, win) {
      el.classList.add("is-video");
      el.innerHTML = `<div class="vstage" role="button" tabindex="0" aria-label="${en} — Tap to play">
  <video class="vstage-vid" src="./videos/${pad}.mp4" poster="./videos/${pad}.webp" muted playsinline webkit-playsinline preload="auto" disablepictureinpicture controlslist="nodownload noplaybackrate"></video>
  <div class="vstage-sparkles" aria-hidden="true"></div>
  <div class="vstage-hint"><span class="vstage-dot">▶</span><span>Tap to play</span></div>
</div>`;
      const stage = el.querySelector(".vstage");
      const vid = el.querySelector("video");
      const hint = el.querySelector(".vstage-hint");
      const sparkles = el.querySelector(".vstage-sparkles");
      let playing = false;
      let won = false;
      let downY = 0;

      const burstStars = () => {
        sparkles.innerHTML = "";
        const colors = ["#f5b800", "#e63946", "#3b6fc2", "#3c6e2f", "#ff8c42"];
        for (let i = 0; i < 10; i++) {
          const s = document.createElement("span");
          s.className = "vstage-star";
          const angle = (i / 10) * Math.PI * 2 + (Math.random() - 0.5) * 0.3;
          const dist = 65 + Math.random() * 55;
          s.textContent = "★";
          s.style.color = colors[i % colors.length];
          s.style.setProperty("--dx", Math.cos(angle) * dist + "px");
          s.style.setProperty("--dy", Math.sin(angle) * dist - 18 + "px");
          sparkles.appendChild(s);
        }
      };

      const startPlay = () => {
        unlock();
        if (playing && !vid.paused && !vid.ended && vid.currentTime > 0.25 && vid.currentTime < (vid.duration || 4) - 0.25) {
          return;
        }
        playing = true;
        stage.classList.add("playing");
        stage.classList.remove("done");
        fx(startSound);
        try {
          vid.currentTime = 0;
        } catch {}
        const p = vid.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            playing = false;
            stage.classList.remove("playing");
          });
        }
      };

      const onEnded = () => {
        playing = false;
        stage.classList.remove("playing");
        stage.classList.add("done");
        hint.innerHTML = '<span class="vstage-dot">↻</span><span>Tap to play again</span>';
        fx("cheer");
        burstStars();
        if (!won) {
          won = true;
          win();
        }
      };

      vid.addEventListener("ended", onEnded);

      const onPointerDown = (e) => {
        downY = e.clientY;
      };
      const onPointerUp = (e) => {
        // Trigger on tap or upward swipe
        if (Math.abs(e.clientY - downY) < 24 || downY - e.clientY > 18) {
          startPlay();
        }
      };
      const onKeyDown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          startPlay();
        }
      };

      stage.addEventListener("pointerdown", onPointerDown);
      stage.addEventListener("pointerup", onPointerUp);
      stage.addEventListener("keydown", onKeyDown);

      return () => {
        el.classList.remove("is-video");
        vid.removeEventListener("ended", onEnded);
        stage.removeEventListener("pointerdown", onPointerDown);
        stage.removeEventListener("pointerup", onPointerUp);
        stage.removeEventListener("keydown", onKeyDown);
        try {
          vid.pause();
          vid.removeAttribute("src");
          vid.load();
        } catch {}
      };
    },
  };
}

export const cards = [
  videoCard(1, "Tap Maisy to splash in the bubble bath!", "bubble"),
  videoCard(2, "Tap Maisy to put on her blue shorts and red shirt!", "zip"),
  videoCard(3, "Tap or swipe up to take off the red shirt!", "pop"),
  card(
    4,
    "Tap the sun to wake Maisy up!",
    (s) =>
      hit(
        "sun",
        "Wake up Maisy",
        48,
        25,
        536,
        294,
        box(393, 43, 110, 91, 6, s.n % 2 ? "#b8e7f6" : "#7182a1") +
          oval(445, 85, 22, 22, yellow) +
          (!(s.n % 2)
            ? path("M392 44h53l-18 83h-35ZM503 44h-54l18 83h36Z", "#90ac86")
            : "") +
          bed(s, false),
      ),
    tap("bell"),
  ),
  card(
    5,
    "Knock on the green door three times! Knock, knock, knock!",
    (s) =>
      box(258, 44, 153, 232, 5, "#dd9c5b") +
      box(59, 87, 55, 70, 4, "#a6d6dd") +
      path("M86 89v65 M62 120h49") +
      box(498, 87, 55, 70, 4, "#a6d6dd") +
      path("M525 89v65 M500 120h49") +
      path("M448 214h29l-6 26h-17Z", red) +
      path("M463 217l-4 -26", "none", 'stroke="#53864a"') +
      hit(
        "knock",
        "Knock on the door",
        248,
        44,
        173,
        236,
        at(
          267,
          58,
          1.1,
          s.pulse
            ? motion(door(0, 0), "translate", "0 0;3 0;-3 0;0 0", 0.24)
            : door(0, 0),
        ),
      ) +
      mouse(112, 110, 0.98, { armR: -81, outfit: "overalls" }) +
      actor("Cat", 432, 176, 0.62) +
      flower(459, 192, 1.05, red) +
      label(
        325,
        320,
        "● ".repeat(Math.min(s.n, 3)) + "○ ".repeat(Math.max(0, 3 - s.n)),
        21,
        "#a07839",
      ) +
      (s.pulse ? label(386, 103, "Knock!", 26) : ""),
    tap("knock", 3),
    { goal: 3 },
  ),
  card(
    6,
    "Open the green door and say hello to Charley!",
    (s) =>
      box(312, 63, 137, 205, 5, "#9ad7dc") +
      actor("Charley", 320, 103, 0.89, { armR: -123 }) +
      mouse(130, 101, 1.03, { outfit: "overalls" }) +
      path("M280 145l-18 118 -19 14h41l-14 -14", "none", 'stroke-width="6"') +
      hit(
        "door",
        "Open or close the door",
        300,
        47,
        170,
        231,
        at(
          311,
          63,
          1.12,
          s.pulse
            ? motion(
                door(0, 0),
                "scale",
                s.n % 2 ? "1 1;.16 1" : ".16 1;1 1",
                0.48,
              )
            : group(door(0, 0), `scale(${s.n % 2 ? 0.16 : 1} 1)`),
        ),
      ) +
      (s.n % 2 ? label(391, 57, "Hello!", 22) : ""),
    tap("door"),
  ),
  card(
    7,
    "Tap Maisy and Eddie to hear them sing!",
    (s) =>
      hit(
        "eddie",
        "Hear Eddie sing",
        90,
        62,
        218,
        235,
        actor("Eddie", 105, 61, 1.33, { open: s.key === "eddie", trunk: -16 }),
      ) +
      hit(
        "maisy",
        "Hear Maisy sing",
        332,
        98,
        181,
        205,
        mouse(342, 105, 1.08, { open: s.key === "maisy", armR: -70 }),
      ) +
      label(311, 97, "♫", 40, red) +
      (s.pulse ? burst(s.key === "eddie" ? 251 : 451, 121, "note") : ""),
    (s, k) => {
      s.n++;
      return { sound: k === "eddie" ? "trumpet" : "song" };
    },
  ),
  card(
    8,
    "Pull up the blanket and let Maisy take a nap.",
    (s) =>
      hit(
        "nap",
        "Pull up blanket",
        84,
        32,
        472,
        271,
        (s.n % 2
          ? box(0, 0, 640, 360, 0, "#9393aa") +
            label(450, 90, "☾", 65, "#fff7b7")
          : "") +
          bed(s, true) +
          (s.n % 2 ? label(367, 141, "z Z z", 24, white) : ""),
      ),
    tap("sleep"),
  ),
  card(
    9,
    "Brush back and forth three times for shiny clean teeth!",
    (s) =>
      mouse(132, 35, 1.51, { open: true }) +
      hit(
        "brush",
        "Brush teeth",
        245,
        91,
        190,
        100,
        group(
          box(288, 141, 123, 9, 4, green) + box(286, 129, 39, 14, 3, white),
          `translate(${s.pulse && s.n % 2 ? -17 : 0} 0)`,
        ),
      ) +
      bubbles(271, 135, Math.min(s.n, 7)) +
      (s.n >= 3 ? star(324, 112, 0.8) : ""),
    tap("brush", 3),
    { goal: 3, free: true, theme: "bathroom" },
  ),
  card(
    10,
    "Turn on the water and wash Cyril’s hands!",
    (s) =>
      actor("Donkey", 149, 76, 1.17, { outfit: "dress", armR: -50 }) +
      box(325, 212, 30, 78, 6, white) +
      path("M268 181h150q-6 45 -79 44q-58 -3 -71 -44Z", white) +
      hit(
        "tap",
        "Turn on water",
        360,
        80,
        90,
        102,
        group(pipe(0, 0), "translate(414 103) scale(-1 1)"),
      ) +
      (s.n ? stream(369, 130, 46) : "") +
      hit(
        "hands",
        "Wash hands",
        236,
        142,
        125,
        79,
        oval(290, 171, 19, 9, "#aeaaa1") +
          (s.n > 1 ? bubbles(276, 164, 4) : ""),
      ),
    (s, k) => {
      if ((!s.n && k !== "tap") || (s.n && k === "tap")) return false;
      s.n++;
      return { sound: k === "tap" ? "water" : "bubble" };
    },
    { goal: 2, theme: "bathroom" },
  ),
  card(
    11,
    "Gently wipe Tallulah’s face with the towel!",
    (s) =>
      actor("Tallulah", 192, 57, 1.34, { outfit: "coat", happy: !!s.n }) +
      hit(
        "towel",
        "Wipe face",
        237,
        83,
        178,
        137,
        group(
          box(299, 127, 73, 62, 5, white) +
            path("M309 176h53", "none", 'stroke="#5dacc4"'),
          s.n ? "translate(-28 -35)" : "",
        ),
      ) +
      (s.pulse ? burst(300, 132, "water") : ""),
    tap("wipe"),
    { free: true, theme: "bathroom" },
  ),
  card(
    12,
    "Tap the cup to take three sips of water!",
    (s) =>
      actor("Flamingo", 177, 60, 1.28, { outfit: "coat", open: true }) +
      hit(
        "glass",
        "Drink water",
        293,
        95,
        122,
        138,
        group(
          box(310, 146, 49, 65, 6, "#ebfaff") +
            box(
              314,
              151 + 17 * Math.min(s.n, 3),
              41,
              Math.max(0, 55 - 17 * s.n),
              3,
              "#76cce8",
            ),
          s.pulse ? "rotate(-37 305 138)" : "",
        ),
      ),
    tap("gulp", 3),
    { goal: 3 },
  ),
  card(
    13,
    "Draw on the board with your finger!",
    (s) =>
      mouse(71, 103, 1.01, { outfit: "smock", armR: -58 }) +
      path(
        "M311 279l35 -203 105 204 M340 234h105",
        "none",
        'stroke="#835635" stroke-width="11"',
      ) +
      box(259, 46, 247, 183, 6, "#ae7d51") +
      hit(
        "paint",
        "Draw on the board",
        267,
        54,
        231,
        166,
        box(266, 53, 233, 168, 3, white) +
          s.marks
            .map(([x, y, c]) => oval(x, y, 8, 8, c, 'stroke="none"'))
            .join(""),
      ) +
      [red, orange, yellow, green, blue]
        .map((color, i) =>
          hit(
            "color" + i,
            "Pick a color",
            257 + i * 52,
            229,
            48,
            46,
            oval(
              280 + i * 52,
              251,
              17,
              17,
              color,
              `stroke-width="${s.color === color ? 5 : 2}"`,
            ),
          ),
        )
        .join(""),
    (s, k, p) => {
      if (k.startsWith("color")) {
        s.color = [red, orange, yellow, green, blue][Number(k.slice(5))];
        return { sound: "click", done: false };
      }
      const x = p?.x ?? 330 + (s.n % 7) * 18,
        y = p?.y ?? 140;
      if (x < 275 || x > 490 || y < 62 || y > 212) return false;
      s.n++;
      s.marks.push([
        x,
        y,
        s.color || [red, orange, yellow, green, blue][Math.floor(s.n / 5) % 5],
      ]);
      return { sound: "brush" };
    },
    { free: true },
  ),
  card(
    14,
    "Pull some toilet paper, then flush the toilet!",
    (s) =>
      box(333, 106, 68, 83, 10, white) +
      box(326, 114, 23, 9, 4, blue) +
      path(
        "M250 199h144q-3 33 -40 39l12 36h-77l14 -41q-45 -2 -53 -34Z",
        white,
      ) +
      mouse(162, 65, 1.04, { outfit: "shirt" }) +
      hit(
        "paper",
        "Pull toilet paper",
        418,
        102,
        70,
        96,
        box(434, 134, 38, s.n ? 64 : 27, 3, "#ffc4ca") +
          oval(450, 130, 23, 15, "#ffc4ca"),
      ) +
      hit("flush", "Flush the toilet", 312, 93, 79, 68, "") +
      (s.n > 1 ? burst(318, 208, "water") : ""),
    (s, k) => {
      if (k !== (s.n ? "flush" : "paper")) return false;
      s.n++;
      return { sound: k === "paper" ? "page" : "flush" };
    },
    { goal: 2, theme: "bathroom" },
  ),
  card(
    15,
    "Tap the book to turn the pages!",
    (s) =>
      box(173, 133, 24, 122, 7, blue) +
      box(174, 212, 116, 25, 6, blue) +
      mouse(145, 65, 1.1, { outfit: "overalls" }) +
      box(275, 205, 201, 17, 5, "#63a5c4") +
      box(289, 222, 14, 62, 3, blue) +
      box(447, 222, 14, 62, 3, blue) +
      hit(
        "book",
        "Turn page",
        259,
        113,
        214,
        97,
        book(269, 121, 2, s.n % 4) +
          (s.pulse
            ? group(
                motion(
                  path("M0 0q24 -12 70 -8v81q-35 -7 -70 16Z", white),
                  "scale",
                  "1 1;.01 1",
                  0.23,
                ),
                "translate(343 130)",
              )
            : ""),
      ),
    tap("page"),
  ),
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
