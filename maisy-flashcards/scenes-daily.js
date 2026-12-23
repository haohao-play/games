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
export const cards = [
  card(
    1,
    "Tap the bubbles, the faucet, and the little yellow duck!",
    (s) =>
      shadow(315, 292, 169) +
      box(167, 262, 22, 30, 6, "#c87834") +
      box(416, 261, 22, 30, 6, "#c87834") +
      mouse(211, 66, 1.18, { outfit: "bath", happy: s.n > 0, armR: -42 }) +
      pipe(405, 100) +
      (s.key === "tap" && s.pulse ? stream(447, 127, 55) : "") +
      path(
        "M129 184Q270 172 472 183L454 249Q443 279 402 279L197 281Q147 276 138 244Z",
        "#f69b40",
      ) +
      oval(301, 182, 172, 16, "#9edce5") +
      bubbles(167, 176, 13) +
      bubbles(301, 177, 6) +
      hit("foam", "Pop bubbles", 132, 145, 216, 82, "") +
      hit("tap", "Turn on the faucet", 392, 84, 82, 82, "") +
      hit(
        "duck",
        "Squeeze the duck",
        341,
        136,
        60,
        69,
        s.pulse && s.key === "duck"
          ? motion(
              duck(345, 163, 0.92),
              "rotate",
              "0 368 176;-17 368 176;11 368 176;0 368 176",
              0.48,
            )
          : duck(345, 163, 0.92),
      ) +
      (s.pulse
        ? burst(s.key === "duck" ? 368 : 283, 150, "water") +
          bubbles(272, 119, 4)
        : ""),
    (s, k) => {
      s.n++;
      return {
        sound: k === "duck" ? "chirp" : k === "tap" ? "water" : "bubble",
      };
    },
    { free: true, theme: "bathroom" },
  ),
  card(
    2,
    "Tap the blue pants, then the red shirt to dress Maisy!",
    (s) =>
      shadow(274, 286) +
      mouse(191, 68, 1.25, { outfit: s.n > 1 ? "redShirt" : "undies" }) +
      (s.n > 0
        ? s.n === 1 && s.pulse
          ? motion(
              pants(246, 219, 1.36),
              "translate",
              "133 12;44 -26;0 0",
              0.48,
            )
          : pants(246, 219, 1.36)
        : "") +
      (s.n < 1
        ? hit("pants", "Put on pants", 367, 175, 95, 91, pants(377, 186, 1.42))
        : "") +
      (s.n < 2
        ? hit("shirt", "Put on shirt", 442, 194, 90, 80, shirt(450, 201, 1.25))
        : s.pulse
          ? motion(
              shirt(239, 171, 1.32),
              "translate",
              "208 28;67 -43;0 0",
              0.48,
            ) + burst(325, 111)
          : ""),
    (s, k) => {
      if (k !== ["pants", "shirt"][s.n]) return false;
      s.n++;
      return { sound: "zip" };
    },
    { goal: 2 },
  ),
  (() => {
    const [id, en, zh, category, num] = meta[2];
    const prompt = "Drag up or tap the red sweater to take it off!";
    const sweaterArt =
      path(
        "M-50 -22 L-24 -36 Q0 -24 24 -36 L50 -22 L42 4 L29 -3 L32 36 Q0 42 -32 36 L-29 -3 L-42 4 Z",
        red,
      ) +
      path(
        "M-20 -33 Q0 -22 20 -33",
        "none",
        'stroke="#b92d24" stroke-width="3"',
      ) +
      path(
        "M-29 29 Q0 34 29 29",
        "none",
        'stroke="#b92d24" stroke-width="2.6"',
      );
    const basketBack =
      path("M420 214 Q474 202 528 214 L518 274 Q474 286 430 274 Z", "#b7783a") +
      oval(474, 214, 54, 11, "#985f2a");
    const basketFront =
      path("M420 214 Q474 226 528 214 L518 276 Q474 288 430 276 Z", "#dfa05b") +
      path(
        "M426 234 Q474 244 522 234 M428 254 Q474 264 520 254",
        "none",
        'stroke="#b57436" stroke-width="3"',
      ) +
      path(
        "M446 219 L450 278 M474 222 L474 281 M502 219 L498 278",
        "none",
        'stroke="#b57436" stroke-width="2.6"',
      ) +
      path(
        "M418 214 Q474 227 530 214",
        "none",
        'stroke="#c78341" stroke-width="6"',
      );
    const starAngles = Array.from({ length: 8 }, (_, i) => (i * Math.PI) / 4);
    const starPalette = [yellow, red, blue, orange];
    const starsMarkup = starAngles
      .map(
        (_, i) =>
          `<g data-toc-star="${i}" opacity="0">${star(0, 0, 0.56, starPalette[i % starPalette.length])}</g>`,
      )
      .join("");
    const hintMarkup =
      `<g data-toc-hint pointer-events="none">` +
      path(
        "M283 199 L295 186 L307 199",
        "none",
        'stroke="#fffdf4" stroke-width="4.8" opacity="0.92"',
      ) +
      path(
        "M287 211 L295 202 L303 211",
        "none",
        'stroke="#fffdf4" stroke-width="3.8" opacity="0.72"',
      ) +
      `</g>`;

    return {
      id,
      en,
      zh,
      category,
      num,
      prompt,
      mount(el, complete = () => {}) {
        const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
        el.innerHTML =
          `<svg viewBox="0 0 640 360" role="group" aria-label="${en}" xmlns="http://www.w3.org/2000/svg" style="touch-action:none;user-select:none;-webkit-user-select:none">` +
          `<g stroke="${ink}" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">` +
          background("room") +
          shadow(294, 286, 68) +
          shadow(474, 284, 58) +
          `<g data-toc-basket-back>${basketBack}</g>` +
          `<g data-toc-maisy>${mouse(212, 68, 1.24, { outfit: "undies", happy: true })}</g>` +
          `<g data-toc-sweater class="spot" tabindex="0" role="button" aria-label="Drag up or tap the red sweater" style="cursor:grab">${sweaterArt}<rect x="-78" y="-60" width="156" height="128" fill="transparent" stroke="none"/></g>` +
          `<g data-toc-basket-front class="spot" tabindex="0" role="button" aria-label="Tap laundry basket to put sweater back on" style="cursor:pointer">${basketFront}</g>` +
          hintMarkup +
          `<g data-toc-stars transform="translate(295 128)" pointer-events="none" stroke-width="2">${starsMarkup}</g>` +
          `</g></svg>`;

        const svg = el.firstElementChild;
        const maisyWrap = svg.querySelector("[data-toc-maisy]");
        const armL = svg.querySelector('[data-joint="arm-47"]');
        const armR = svg.querySelector('[data-joint="arm-82"]');
        const headNode = svg.querySelector('[data-joint="head"]');
        const sweater = svg.querySelector("[data-toc-sweater]");
        const basketB = svg.querySelector("[data-toc-basket-back]");
        const basketF = svg.querySelector("[data-toc-basket-front]");
        const hint = svg.querySelector("[data-toc-hint]");
        const starNodes = [...svg.querySelectorAll("[data-toc-star]")];

        // p: 0 = sweater on Maisy, 1 = pulled over head, 2 = landed in laundry basket
        let p = 0;
        let vel = 0;
        let dragDx = 0;
        let mode = "on"; // "on" | "drag" | "snap-on" | "fly-off" | "off" | "put-on"
        let animStart = 0;
        let animFrom = 0;
        let animDur = 520;
        let done = false;
        let celebrated = false;
        let burstStart = -1;
        let hopStart = -1;
        let basketBounceStart = -1;
        let pointerId = null;
        let startPt = null;
        let moved = false;
        let rafId = 0;

        const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
        const lerp = (a, b, t) => a + (b - a) * t;
        const easeOutCubic = (t) => 1 - Math.pow(1 - t, 3);
        const easeInOutCubic = (t) =>
          t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

        const toSvgPoint = (e) =>
          new DOMPoint(e.clientX, e.clientY).matrixTransform(
            svg.getScreenCTM().inverse(),
          );

        const triggerPopOut = (now) => {
          if (celebrated) return;
          celebrated = true;
          burstStart = now;
          hopStart = now;
          if (!done) {
            done = true;
            complete();
            fx("win");
          } else {
            fx("ding", 3);
          }
        };

        const startFlyOff = (now) => {
          mode = "fly-off";
          animStart = now;
          animFrom = clamp(p, 0, 1.95);
          animDur = reduced ? 1 : Math.max(360, (2 - animFrom) * 360);
          sweater.style.cursor = "pointer";
          fx("zip");
        };

        const startPutOn = (now) => {
          mode = "put-on";
          animStart = now;
          animFrom = p;
          animDur = reduced ? 1 : 540;
          celebrated = false;
          sweater.style.cursor = "grab";
          fx("pop");
        };

        const applyVisuals = (now) => {
          const lift = clamp(p, 0, 1);
          const fly = clamp(p - 1, 0, 1);

          // Sweater position, stretch & rotation
          let sx = 1,
            sy = 1,
            rot = 0,
            x = 295,
            y = 198;
          if (p <= 1) {
            const e = lift;
            x = 295 + dragDx * (1 - e * 0.25);
            y = lerp(198, 52, e);
            // Natural fabric stretch while pulling up over chest & head
            const mid = Math.sin(e * Math.PI);
            sx = 1 + mid * 0.09;
            sy = 1 - mid * 0.1 + (e > 0.7 ? (e - 0.7) * 0.2 : 0);
            rot = dragDx * 0.28 + e * 10;
          } else {
            // Smooth parabolic arc from above Maisy's head into the laundry basket
            const t = fly;
            const p0x = 295 + dragDx * 0.75,
              p0y = 52;
            const cpx = 408,
              cpy = -18;
            const p1x = 474,
              p1y = 208;
            const inv = 1 - t;
            x = inv * inv * p0x + 2 * inv * t * cpx + t * t * p1x;
            y = inv * inv * p0y + 2 * inv * t * cpy + t * t * p1y;
            const sc = lerp(1, 0.82, t);
            sx = sc * (1 + Math.sin(t * Math.PI) * 0.06);
            sy = sc * (1 - Math.sin(t * Math.PI) * 0.06);
            rot = lerp(10, -10, t) + Math.sin(t * Math.PI) * 28;
          }
          sweater.setAttribute(
            "transform",
            `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${rot.toFixed(1)}) scale(${sx.toFixed(3)} ${sy.toFixed(3)})`,
          );

          // Maisy's arms lift smoothly with the sweater, then cheer when off
          const armRaise = p <= 1 ? easeOutCubic(lift) : 1 - fly * 0.12;
          const lAngle = lerp(10, 132, armRaise);
          const rAngle = lerp(-10, -142, armRaise);
          armL?.setAttribute("transform", `rotate(${lAngle.toFixed(1)} 47 94)`);
          armR?.setAttribute("transform", `rotate(${rAngle.toFixed(1)} 82 94)`);

          // Joyful head tilt & hop when popping out
          let hopY = 0;
          let headTilt = 0;
          if (hopStart >= 0 && !reduced) {
            const ht = (now - hopStart) / 420;
            if (ht < 1) {
              hopY = -Math.sin(ht * Math.PI) * 14;
              headTilt = Math.sin(ht * Math.PI * 2) * 5;
            } else {
              hopStart = -1;
            }
          }
          maisyWrap.setAttribute(
            "transform",
            hopY ? `translate(0 ${hopY.toFixed(1)})` : "",
          );
          headNode?.setAttribute(
            "transform",
            `translate(0 0) rotate(${headTilt.toFixed(1)} 70 77) scale(1 1)`,
          );

          // Soft squash-and-stretch on laundry basket when sweater lands
          let bScaleX = 1,
            bScaleY = 1;
          if (basketBounceStart >= 0 && !reduced) {
            const bt = (now - basketBounceStart) / 340;
            if (bt < 1) {
              const wave = Math.sin(bt * Math.PI * 2) * (1 - bt);
              bScaleX = 1 + wave * 0.07;
              bScaleY = 1 - wave * 0.07;
            } else {
              basketBounceStart = -1;
            }
          }
          const bTf =
            bScaleX !== 1
              ? `translate(474 282) scale(${bScaleX.toFixed(3)} ${bScaleY.toFixed(3)}) translate(-474 -282)`
              : "";
          basketB.setAttribute("transform", bTf);
          basketF.setAttribute("transform", bTf);

          // Gentle floating pull-up arrow hint when dressed & idle
          if (mode === "on" && p < 0.04) {
            const bob = reduced ? 0 : Math.sin(now / 320) * 5;
            hint.setAttribute("opacity", "0.92");
            hint.setAttribute("transform", `translate(0 ${bob.toFixed(1)})`);
          } else {
            hint.setAttribute("opacity", "0");
          }

          // Smooth celebratory star burst
          if (burstStart >= 0 && !reduced) {
            const bt = (now - burstStart) / 680;
            if (bt < 1) {
              const dist = easeOutCubic(bt);
              const op = bt < 0.65 ? 1 : (1 - bt) / 0.35;
              starNodes.forEach((node, i) => {
                const a = starAngles[i];
                const r = (52 + (i % 3) * 18) * dist;
                const sxp = Math.cos(a) * r;
                const syp = Math.sin(a) * r - 14 * dist;
                const sc = 0.55 + Math.sin(bt * Math.PI) * 0.55;
                node.setAttribute("opacity", op.toFixed(2));
                node.setAttribute(
                  "transform",
                  `translate(${sxp.toFixed(1)} ${syp.toFixed(1)}) rotate(${(bt * 90).toFixed(0)}) scale(${sc.toFixed(2)})`,
                );
              });
            } else {
              burstStart = -1;
              starNodes.forEach((node) => node.setAttribute("opacity", "0"));
            }
          }
        };

        const tick = (now) => {
          if (mode === "snap-on") {
            // Smooth spring back to 0 if released early
            const force = -p * 0.16;
            vel = (vel + force) * 0.72;
            p += vel;
            dragDx *= 0.8;
            if (Math.abs(p) < 0.004 && Math.abs(vel) < 0.004) {
              p = 0;
              vel = 0;
              dragDx = 0;
              mode = "on";
            }
          } else if (mode === "fly-off") {
            const t = clamp((now - animStart) / animDur, 0, 1);
            const eased = easeInOutCubic(t);
            p = lerp(animFrom, 2, eased);
            dragDx *= 0.88;
            if (p >= 0.92) triggerPopOut(now);
            if (t >= 1) {
              p = 2;
              dragDx = 0;
              mode = "off";
              basketBounceStart = now;
            }
          } else if (mode === "put-on") {
            const t = clamp((now - animStart) / animDur, 0, 1);
            const eased = easeInOutCubic(t);
            p = lerp(animFrom, 0, eased);
            if (t >= 1) {
              p = 0;
              mode = "on";
            }
          }
          applyVisuals(now);
          rafId = requestAnimationFrame(tick);
        };

        const onDown = (e) => {
          if (pointerId !== null || (e.button !== undefined && e.button !== 0))
            return;
          const onSweater = !!e.target.closest("[data-toc-sweater]");
          const onBasket = !!e.target.closest("[data-toc-basket-front]");
          const onMaisy = !!e.target.closest("[data-toc-maisy]");
          if (!onSweater && !onBasket && !onMaisy) return;

          e.preventDefault();
          unlock();
          const now = performance.now();

          if (mode === "off") {
            startPutOn(now);
            return;
          }
          if (mode === "fly-off" || mode === "put-on") return;

          pointerId = e.pointerId;
          svg.setPointerCapture?.(e.pointerId);
          startPt = toSvgPoint(e);
          moved = false;
          mode = "drag";
          sweater.style.cursor = "grabbing";
        };

        const onMove = (e) => {
          if (e.pointerId !== pointerId || mode !== "drag") return;
          e.preventDefault();
          const pt = toSvgPoint(e);
          const dy = startPt.y - pt.y;
          const dx = pt.x - startPt.x;
          if (Math.hypot(dx, dy) > 8) moved = true;
          dragDx = clamp(dx * 0.25, -28, 28);
          if (dy < 0) {
            // Soft elastic resistance if pulling downward
            p = dy * 0.0012;
          } else {
            p = clamp(dy / 145, 0, 1.05);
          }
          if (p >= 0.88) {
            pointerId = null;
            startFlyOff(performance.now());
          }
        };

        const onUp = (e) => {
          if (e.pointerId !== pointerId) return;
          pointerId = null;
          sweater.style.cursor = mode === "off" ? "pointer" : "grab";
          if (mode !== "drag") return;
          const now = performance.now();
          if (!moved || p >= 0.3) {
            startFlyOff(now);
          } else {
            mode = "snap-on";
            vel = 0;
          }
        };

        const onKey = (e) => {
          if (e.key !== "Enter" && e.key !== " ") return;
          e.preventDefault();
          unlock();
          const now = performance.now();
          if (mode === "on") startFlyOff(now);
          else if (mode === "off") startPutOn(now);
        };

        svg.addEventListener("pointerdown", onDown);
        svg.addEventListener("pointermove", onMove);
        svg.addEventListener("pointerup", onUp);
        svg.addEventListener("pointercancel", onUp);
        svg.addEventListener("keydown", onKey);

        applyVisuals(performance.now());
        rafId = requestAnimationFrame(tick);

        return () => {
          cancelAnimationFrame(rafId);
          svg.removeEventListener("pointerdown", onDown);
          svg.removeEventListener("pointermove", onMove);
          svg.removeEventListener("pointerup", onUp);
          svg.removeEventListener("pointercancel", onUp);
          svg.removeEventListener("keydown", onKey);
        };
      },
    };
  })(),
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
