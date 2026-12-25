import {
  character,
  at,
  group,
  oval,
  box,
  path,
  label,
  flower,
  star,
  white,
  blue,
  red,
  yellow,
  ink,
} from "./characters.js";
import { fx, speak, unlock, stopMusic, isSoundEnabled } from "./audio.js?v=20261225brisk";
export * from "./characters.js";
const ASSET_V = encodeURIComponent(new URLSearchParams(location.search).get("v") || "20261225brisk");
export const art = (n, x, y, w, h) =>
  `<image href="./art/${String(n).padStart(2, "0")}.webp?v=${ASSET_V}" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
export const actor = (name, x, y, s = 1, o = {}) =>
  group(
    character(name, o),
    `translate(${x} ${y}) scale(${s})`,
    `data-figure="${name}"`,
  );
export const hit = (key, description, x, y, w, h, content) =>
  `<g class="spot" data-key="${key}" tabindex="0" role="button" aria-label="${description}">${content}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent" stroke="none"/></g>`;
export const motion = (content, kind, values, dur = 0.65) =>
  `<g>${content}<animateTransform attributeName="transform" type="${kind}" values="${values}" dur="${dur}s" fill="freeze"/></g>`;
export const repeat = (n, fn) =>
  Array.from({ length: n }, (_, i) => fn(i)).join("");
export const bubbles = (x, y, n = 8) =>
  repeat(
    n,
    (i) =>
      oval(
        x + (i % 4) * 22 + Math.sin(i * 13) * 9,
        y - Math.floor(i / 4) * 24 + Math.cos(i * 8) * 12,
        6 + (i % 5),
        6 + (i % 5),
        "#d0f6fa",
        'stroke="#6daebc" stroke-width="2"',
      ) +
      oval(
        x + (i % 4) * 22 + Math.sin(i * 13) * 9 - 2,
        y - Math.floor(i / 4) * 24 + Math.cos(i * 8) * 12 - 3,
        2,
        2,
        white,
        'stroke="none"',
      ),
  );
export function burst(x, y, kind = "star") {
  return group(
    repeat(8, (i) => {
      let a = (i * Math.PI) / 4,
        dx = Math.cos(a) * (40 + (i % 3) * 15),
        dy = Math.sin(a) * 35 - 22;
      let p =
        kind === "water"
          ? oval(0, 0, 4, 7, "#69c9eb")
          : kind === "heart"
            ? path(
                "M0 6Q-15 -2 -7 -8Q-3 -11 0 -5Q6 -13 11 -7Q15 -1 0 6Z",
                "#f68897",
              )
            : kind === "note"
              ? label(0, 0, "♪", 24, blue)
              : star(0, 0, 0.48, [yellow, red, blue][i % 3]);
      return `<g>${motion(p, "translate", `0 0;${dx} ${dy}`, 0.65)}<animate attributeName="opacity" values="1;1;0" dur=".75s" fill="freeze"/></g>`;
    }),
    `translate(${x} ${y})`,
    'pointer-events="none" stroke-width="1.6"',
  );
}
export const shadow = (x, y, w = 60) =>
  oval(x, y, w, 7, "#6d6841", 'stroke="none" opacity=".13"');
export const wheel = (x, y, r) =>
  oval(x, y, r, r, ink) +
  oval(x, y, r * 0.52, r * 0.52, "#e1dfcd") +
  path(`M${x - r * 0.5} ${y}h${r}M${x} ${y - r * 0.5}v${r}`);
export const door = (x, y, w = 122) =>
  box(x, y, w, 180, 4, "#419870") +
  box(x + 9, y + 9, w - 18, 56, 2, "#90c9b0") +
  path(`M${x + w / 2} ${y + 9}v55 M${x + 10} ${y + 36}h${w - 20}`) +
  oval(x + w - 17, y + 103, 6, 6, yellow);
export function background(theme = "room") {
  if (theme === "bathroom")
    return group(
      box(0, 0, 640, 360, 0, "#ddf0eb") +
        repeat(
          7,
          (i) =>
            path(
              `M0 ${i * 45}h640`,
              "none",
              'stroke="#b9dbd6" stroke-width="2"',
            ) +
            repeat(12, (j) =>
              path(
                `M${j * 67 - (i % 2) * 33} ${i * 45}v45`,
                "none",
                'stroke="#b9dbd6" stroke-width="2"',
              ),
            ),
        ) +
        box(0, 253, 640, 107, 0, "#c0d7cc") +
        path("M0 253h640", "none", 'stroke="#7eaa9c"') +
        box(58, 92, 74, 5, 2, "#5d7976") +
        box(71, 89, 43, 58, 4, "#fbc96f") +
        path(
          "M76 134h33 M76 141h33",
          "none",
          'stroke="#db9458" stroke-width="2"',
        ) +
        oval(303, 304, 191, 16, "#a1c0b5"),
      "",
      'stroke="none"',
    );

  if (theme === "garden")
    return (
      box(0, 0, 640, 360, 0, "#c7e9ed") +
      group(
        path("M0 230Q140 171 340 230T650 204V360H0Z", "#afd39a") +
          path("M0 266Q180 215 366 260T650 239V360H0Z", "#94c480"),
        "",
        'stroke="none"',
      ) +
      repeat(8, (i) =>
        flower(
          34 + i * 84,
          303 + Math.sin(i * 8) * 27,
          0.48,
          i % 2 ? white : "#ffdc76",
        ),
      )
    );
  if (theme === "paper") return box(0, 0, 640, 360, 0, "#fff5d6");
  return group(
    box(0, 0, 640, 260, 0, "#ffedc9") +
      box(0, 254, 640, 106, 0, "#eac49d") +
      box(0, 247, 640, 9, 0, "#d5ae8c") +
      repeat(9, (i) =>
        path(
          `M${i * 100 - 90} 360l85 -105`,
          "none",
          'stroke="#ddba97" stroke-width="2"',
        ),
      ),
    "",
    'stroke="none"',
  );
}
// Keep joint motion continuous even if the child taps again mid-gesture.
function poseMap(el) {
  const result = new Map(),
    counts = new Map();
  for (const figure of el.querySelectorAll("[data-figure]")) {
    const type = figure.dataset.figure,
      index = counts.get(type) || 0;
    counts.set(type, index + 1);
    const id = type + index;
    result.set(id, figure);
    for (const joint of figure.querySelectorAll("[data-joint]"))
      result.set(id + joint.dataset.joint, joint);
  }
  return result;
}
function setPose(el, draw, animate) {
  const old = new Map();
  if (animate)
    for (const [k, node] of poseMap(el))
      old.set(k, getComputedStyle(node).transform);
  el.innerHTML = draw;
  if (old.size)
    for (const [k, node] of poseMap(el)) {
      const start = old.get(k),
        end = getComputedStyle(node).transform;
      if (start && start !== end)
        node.animate([{ transform: start }, { transform: end }], {
          duration: 245,
          easing: "cubic-bezier(.2,.85,.3,1.12)",
        });
    }
}
export function define(
  meta,
  prompt,
  draw,
  act,
  { theme = "room", goal = 1, free = false, hold = false } = {},
) {
  const [id, en, zh, category, num] = meta;
  return {
    id,
    en,
    zh,
    category,
    num,
    prompt,
    mount(el, complete = () => {}) {
      let s = { n: 0, seen: [], pulse: false, key: "", point: null, marks: [] },
        timer,
        holdTimer,
        done = false,
        held = null,
        last = null;
      const animate = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      const render = () => {
        const focused = el.contains(document.activeElement)
          ? document.activeElement.dataset.key
          : null;
        setPose(
          el,
          `<svg viewBox="0 0 640 360" role="group" aria-label="${en}" xmlns="http://www.w3.org/2000/svg"><g stroke="${ink}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">${background(theme)}${draw(s)}</g></svg>`,
          animate,
        );
        if (focused)
          el.querySelector(`[data-key="${focused}"]`)?.focus({
            preventScroll: true,
          });
      };
      function play(k, pt) {
        if (!k) return;
        unlock();
        const result = act(s, k, pt);
        if (result === false) return;
        s.key = k;
        s.pulse = true;
        s.point = pt;
        fx(result?.sound || "ding", result?.tone || s.n);
        if (result?.count) speak(String(s.n));
        if (!done && (result?.done ?? s.n >= goal)) {
          done = true;
          complete();
          if (goal > 1 || result?.count) fx("win");
        }
        render();
        clearTimeout(timer);
        timer = setTimeout(() => {
          s.pulse = false;
          render();
        }, 950);
      }
      const point = (e) => {
        const svg = el.firstElementChild;
        return new DOMPoint(e.clientX, e.clientY).matrixTransform(
          svg.getScreenCTM().inverse(),
        );
      };
      const down = (e) => {
        if (held !== null || e.button !== 0) return;
        const k = e.target.closest("[data-key]")?.dataset.key;
        if (!k) return;
        e.preventDefault();
        held = e.pointerId;
        el.setPointerCapture(e.pointerId);
        last = point(e);
        play(k, last);
        if (hold) {
          clearInterval(holdTimer);
          holdTimer = setInterval(() => play(k, last), 580);
        }
      };
      const move = (e) => {
        if (e.pointerId !== held || !free) return;
        const pt = point(e);
        if (Math.hypot(pt.x - last.x, pt.y - last.y) > 12) {
          last = pt;
          play(s.key, pt);
        }
      };
      const up = () => {
        held = null;
        clearInterval(holdTimer);
      };
      const key = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          play(e.target.closest("[data-key]")?.dataset.key, null);
        }
      };
      el.addEventListener("pointerdown", down);
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerup", up);
      el.addEventListener("pointercancel", up);
      el.addEventListener("keydown", key);
      render();
      return () => {
        clearInterval(holdTimer);
        clearTimeout(timer);
        for (const [type, fn] of [
          ["pointerdown", down],
          ["pointermove", move],
          ["pointerup", up],
          ["pointercancel", up],
          ["keydown", key],
        ])
          el.removeEventListener(type, fn);
      };
    },
  };
}
export const tap =
  (sound, goal = 1) =>
  (s) => {
    s.n++;
    return { sound, done: s.n >= goal };
  };
export function collect(s, k, sound, goal) {
  if (s.seen.includes(k)) return false;
  s.seen.push(k);
  s.n++;
  return { sound, done: s.n === goal };
}

const DEFAULT_VIDEO_SPEED = 1.4;
const VIDEO_SPEED_OVERRIDES = {
  2: 1.5,
  3: 1.5,
  4: 1.5,
  14: 1.5,
  17: 1.5,
  18: 1.5,
  21: 1.5,
  22: 1.15,
  29: 1.5,
  33: 1.2,
  34: 1.2,
  35: 1.2,
  36: 1.2,
  37: 1.45,
  38: 1.5,
  44: 1.5,
  45: 1.5,
  46: 1.2,
  48: 1.5,
  54: 1.35,
  55: 1.35,
  56: 1.35,
  57: 1.35,
  58: 1.35,
  71: 1.5,
  72: 1.5,
};

export function defineVideo(metaItem, prompt, startSound = "pop", opts = {}) {
  const [id, en, zh, category, num] = metaItem;
  const pad = String(num).padStart(2, "0");
  return {
    id,
    en,
    zh,
    category,
    num,
    prompt,
    mount(el, win = () => {}) {
      el.classList.add("is-video");
      el.innerHTML = `<div class="vstage" role="button" tabindex="0" aria-label="${en} — Tap to play">
  <video class="vstage-vid" src="./videos/${pad}.mp4?v=${ASSET_V}" poster="./videos/${pad}.webp?v=${ASSET_V}" ${opts.hasAudio ? "" : "muted "}playsinline webkit-playsinline preload="auto" disablepictureinpicture controlslist="nodownload noplaybackrate"></video>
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
      const targetRate = opts.playbackRate || VIDEO_SPEED_OVERRIDES[num] || DEFAULT_VIDEO_SPEED;
      const applyPlaybackRate = () => {
        try {
          vid.defaultPlaybackRate = targetRate;
          vid.playbackRate = targetRate;
          if ("preservesPitch" in vid) vid.preservesPitch = true;
          if ("webkitPreservesPitch" in vid) vid.webkitPreservesPitch = true;
          if ("mozPreservesPitch" in vid) vid.mozPreservesPitch = true;
        } catch {}
      };
      applyPlaybackRate();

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
        const useVideoAudio = Boolean(opts.hasAudio) && isSoundEnabled();
        vid.muted = !useVideoAudio;
        if (!useVideoAudio) {
          fx(startSound);
        }
        try {
          vid.currentTime = 0;
        } catch {}
        applyPlaybackRate();
        const p = vid.play();
        if (p && typeof p.catch === "function") {
          p.catch(() => {
            if (useVideoAudio) {
              vid.muted = true;
              fx(opts.fallbackSound || startSound);
              const p2 = vid.play();
              if (p2 && typeof p2.catch === "function") {
                p2.catch(() => {
                  playing = false;
                  stage.classList.remove("playing");
                });
              }
            } else {
              playing = false;
              stage.classList.remove("playing");
            }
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

      vid.addEventListener("loadedmetadata", applyPlaybackRate);
      vid.addEventListener("play", applyPlaybackRate);
      vid.addEventListener("playing", applyPlaybackRate);
      vid.addEventListener("ended", onEnded);

      const onPointerDown = (e) => {
        downY = e.clientY;
      };
      const onPointerUp = (e) => {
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
        stopMusic();
        el.classList.remove("is-video");
        vid.removeEventListener("loadedmetadata", applyPlaybackRate);
        vid.removeEventListener("play", applyPlaybackRate);
        vid.removeEventListener("playing", applyPlaybackRate);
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


export function defineArtCard(
  metaItem,
  prompt,
  {
    sound = "ding",
    motion = "bounce",
    badge = "",
    goal = 1,
    stepShift = 0,
  } = {},
) {
  const [id, en, zh, category, num] = metaItem;
  const pad = String(num).padStart(2, "0");
  return {
    id,
    en,
    zh,
    category,
    num,
    prompt,
    mount(el, win = () => {}) {
      el.classList.add("is-video", "is-art");
      el.innerHTML = `<div class="astage" role="button" tabindex="0" aria-label="${en} — Tap to play">
  <div class="astage-frame">
    <img class="astage-img" src="./art/${pad}.webp?v=${ASSET_V}" alt="${en}" draggable="false" />
  </div>
  ${badge ? `<div class="astage-badge" aria-hidden="true">${badge}</div>` : ""}
  ${goal > 1 ? `<div class="astage-count" aria-live="polite">0 / ${goal}</div>` : ""}
  <div class="vstage-sparkles" aria-hidden="true"></div>
  <div class="vstage-hint"><span class="vstage-dot">★</span><span>${goal > 1 ? `Tap ${goal} times` : "Tap to play"}</span></div>
</div>`;
      const stage = el.querySelector(".astage");
      const frame = el.querySelector(".astage-frame");
      const img = el.querySelector(".astage-img");
      const badgeEl = el.querySelector(".astage-badge");
      const countEl = el.querySelector(".astage-count");
      const hint = el.querySelector(".vstage-hint");
      const sparkles = el.querySelector(".vstage-sparkles");
      let count = 0;
      let won = false;
      let animTimer = null;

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

      const trigger = () => {
        unlock();
        count++;
        if (goal > 1) {
          const shown = Math.min(count, goal);
          if (countEl) countEl.textContent = `${shown} / ${goal}`;
          fx(sound, shown);
        } else {
          fx(sound, count);
        }

        if (stepShift) {
          const steps = count % (goal + 1);
          const shiftPx = steps * stepShift;
          frame.style.transform = `translateX(${shiftPx}px)`;
        }

        img.classList.remove(`anim-${motion}`);
        void img.offsetWidth;
        img.classList.add(`anim-${motion}`);

        if (badgeEl) {
          badgeEl.classList.remove("show");
          void badgeEl.offsetWidth;
          badgeEl.classList.add("show");
        }

        clearTimeout(animTimer);
        animTimer = setTimeout(() => {
          img.classList.remove(`anim-${motion}`);
        }, 760);

        if (count >= goal) {
          hint.innerHTML = '<span class="vstage-dot">↻</span><span>Tap to play again</span>';
          if (!won) {
            won = true;
            fx("cheer");
            burstStars();
            win();
          } else {
            burstStars();
          }
          if (goal > 1 && count > goal) {
            count = 1;
            if (countEl) countEl.textContent = `1 / ${goal}`;
            if (stepShift) frame.style.transform = `translateX(${stepShift}px)`;
          }
        }
      };

      const onPointerDown = (e) => {
        if (e.button !== undefined && e.button !== 0) return;
        e.preventDefault();
        trigger();
      };
      const onKeyDown = (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          trigger();
        }
      };

      stage.addEventListener("pointerdown", onPointerDown);
      stage.addEventListener("keydown", onKeyDown);

      return () => {
        clearTimeout(animTimer);
        el.classList.remove("is-video", "is-art");
        stage.removeEventListener("pointerdown", onPointerDown);
        stage.removeEventListener("keydown", onKeyDown);
      };
    },
  };
}
