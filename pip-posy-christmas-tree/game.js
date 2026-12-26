import { charSVG, setState } from "./characters.js?v=spr2";
import { unlockAudio, playVoice, replayVoice, stopVoice, sfx, startMusic, stopMusic, setMuted, isMuted } from "./audio.js";

const $ = (id) => document.getElementById(id);
const scene = $("scene"), slotsEl = $("slots"), tray = $("tray"), tree = $("tree");
const pip = $("pip"), posy = $("posy"), door = $("door"), captionEl = $("caption"), captionText = $("captionText");
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

let stageNo = 0; // 0 cover, 1..6
let runId = 0;   // increments on reset so stale timeouts stop

pip.innerHTML = charSVG("pip", "happy");
posy.innerHTML = charSVG("posy", "happy");

/* ---------- item art ---------- */
function starPath(cx, cy, r, fill, stroke = "#7a4a1a") {
  let p = "";
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    p += (i ? "L" : "M") + (cx + rr * Math.cos(a)).toFixed(1) + " " + (cy + rr * Math.sin(a)).toFixed(1);
  }
  return '<path d="' + p + ' Z" fill="' + fill + '" stroke="' + stroke + '" stroke-width="3" stroke-linejoin="round"/>';
}
const ART = {
  biscuit: '<svg viewBox="0 0 100 100">' + starPath(50, 52, 44, "#c98a45") +
    '<circle cx="40" cy="46" r="4" fill="#fff7e0"/><circle cx="60" cy="44" r="4" fill="#e24b3b"/><circle cx="50" cy="64" r="4" fill="#3f9a4a"/><circle cx="36" cy="62" r="3" fill="#e24b3b"/><circle cx="64" cy="62" r="3" fill="#fff7e0"/></svg>',
  cane: '<svg viewBox="0 0 100 100"><defs><clipPath id="caneClip"><path d="M38 92 L38 34 Q38 12 58 12 Q78 12 78 32 L64 32 Q64 25 58 25 Q52 25 52 34 L52 92 Z"/></clipPath></defs>' +
    '<path d="M38 92 L38 34 Q38 12 58 12 Q78 12 78 32 L64 32 Q64 25 58 25 Q52 25 52 34 L52 92 Z" fill="#fff" stroke="#8a2a22" stroke-width="3"/>' +
    '<g clip-path="url(#caneClip)" stroke="#e0302a" stroke-width="7"><path d="M30 84 L60 70 M30 66 L60 52 M30 48 L60 34 M36 30 L66 16 M50 8 L80 22 M62 20 L86 36"/></g>' +
    '<path d="M38 92 L38 34 Q38 12 58 12 Q78 12 78 32 L64 32 Q64 25 58 25 Q52 25 52 34 L52 92 Z" fill="none" stroke="#8a2a22" stroke-width="3"/></svg>',
  bell: '<svg viewBox="0 0 100 100"><path d="M50 14 Q30 20 28 56 L20 76 Q50 86 80 76 L72 56 Q70 20 50 14 Z" fill="#6b3a1e" stroke="#3b1f0e" stroke-width="3" stroke-linejoin="round"/>' +
    '<path d="M40 26 Q36 40 37 56" stroke="#a56a3c" stroke-width="4" fill="none" stroke-linecap="round"/>' +
    '<path d="M22 74 Q50 84 78 74 L78 80 Q50 90 22 80 Z" fill="#e8b93a" stroke="#3b1f0e" stroke-width="2.5"/>' +
    '<circle cx="50" cy="86" r="6" fill="#e8b93a" stroke="#3b1f0e" stroke-width="2.5"/><circle cx="50" cy="12" r="5" fill="none" stroke="#e8b93a" stroke-width="3"/>' +
    '<path d="M50 84 L50 60" stroke="#e0302a" stroke-width="4"/><circle cx="50" cy="58" r="5" fill="#e0302a"/></svg>',
  chain: '<svg viewBox="0 0 100 100"><g fill="none" stroke-width="9"><ellipse cx="28" cy="50" rx="16" ry="24" stroke="#e8503a"/><ellipse cx="50" cy="50" rx="16" ry="24" stroke="#f2c230"/><ellipse cx="72" cy="50" rx="16" ry="24" stroke="#3f8fd6"/></g>' +
    '<path d="M39 30 Q44 26 50 30 M61 70 Q66 74 72 70" stroke="#fff" stroke-width="3" fill="none"/></svg>',
  pstar: '<svg viewBox="0 0 100 100">' + starPath(50, 52, 44, "#f28ab8", "#a83a6e") + '<path d="M50 20 L50 84 M22 52 L78 52" stroke="#fbd0e4" stroke-width="2"/></svg>',
  heart: '<svg viewBox="0 0 100 100"><path d="M50 86 C20 64 8 46 14 30 C20 14 40 14 50 30 C60 14 80 14 86 30 C92 46 80 64 50 86 Z" fill="#e8503a" stroke="#8a2218" stroke-width="3" stroke-linejoin="round"/><path d="M26 34 Q30 26 38 28" stroke="#ffb3a8" stroke-width="4" fill="none" stroke-linecap="round"/></svg>',
  gold: '<svg viewBox="0 0 100 100">' + starPath(50, 52, 46, "#ffd23a", "#b57f00") + '<circle cx="42" cy="48" r="3" fill="#6b4a00"/><circle cx="58" cy="48" r="3" fill="#6b4a00"/><path d="M42 58 Q50 66 58 58" stroke="#6b4a00" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
  water: '<svg viewBox="0 0 100 100"><path d="M24 34 L76 34 L70 88 Q50 94 30 88 Z" fill="#bfe6ff" stroke="#2f5f8f" stroke-width="3" stroke-linejoin="round"/><ellipse cx="50" cy="34" rx="26" ry="7" fill="#e6f6ff" stroke="#2f5f8f" stroke-width="3"/><path d="M40 22 Q36 14 42 8 M58 22 Q54 14 60 8" stroke="#9fb8cc" stroke-width="3" fill="none" stroke-linecap="round"/></svg>',
  hug: '<svg viewBox="0 0 100 100"><path d="M50 86 C20 64 8 46 14 30 C20 14 40 14 50 30 C60 14 80 14 86 30 C92 46 80 64 50 86 Z" fill="#f06a8a" stroke="#8a2244" stroke-width="3"/><path d="M30 50 Q40 40 50 50 Q60 60 70 50" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/></svg>',
  blanket: '<svg viewBox="0 0 100 100"><rect x="14" y="22" width="72" height="58" rx="8" fill="#6aa9e0" stroke="#2f5f8f" stroke-width="3"/><path d="M14 40 L86 40 M14 60 L86 60 M36 22 L36 80 M62 22 L62 80" stroke="#b9dcfa" stroke-width="5"/><path d="M18 80 L18 90 M30 80 L30 90 M42 80 L42 90 M54 80 L54 90 M66 80 L66 90 M78 80 L78 90" stroke="#2f5f8f" stroke-width="3"/></svg>',
};
const GIFT = (color, ribbon) => '<svg viewBox="0 0 100 100"><rect x="12" y="36" width="76" height="56" rx="5" fill="' + color + '" stroke="#3b2618" stroke-width="3"/><rect x="8" y="26" width="84" height="16" rx="4" fill="' + color + '" stroke="#3b2618" stroke-width="3"/><rect x="43" y="26" width="14" height="66" fill="' + ribbon + '"/><path d="M50 26 C36 6 20 14 32 24 C38 28 46 27 50 26 C54 27 62 28 68 24 C80 14 64 6 50 26 Z" fill="' + ribbon + '" stroke="#3b2618" stroke-width="2.5"/></svg>';
const SCISSORS = '<svg viewBox="0 0 100 100"><circle cx="28" cy="74" r="14" fill="#f06a8a" stroke="#3b2618" stroke-width="3"/><circle cx="28" cy="74" r="6" fill="#fff"/><circle cx="22" cy="70" r="2" fill="#fff"/><circle cx="34" cy="78" r="2" fill="#fff"/><circle cx="50" cy="80" r="14" fill="#f06a8a" stroke="#3b2618" stroke-width="3"/><circle cx="50" cy="80" r="6" fill="#fff"/><path d="M34 62 L86 16 M44 70 L80 40" stroke="#cfd6dc" stroke-width="7" stroke-linecap="round"/><path d="M34 62 L86 16 M44 70 L80 40" stroke="#3b2618" stroke-width="1.5" stroke-linecap="round" fill="none" opacity=".5"/><circle cx="52" cy="52" r="4" fill="#f5c542" stroke="#3b2618" stroke-width="2"/></svg>';
const TOOTHBRUSH = '<svg viewBox="0 0 100 100"><defs><linearGradient id="rb" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#e8503a"/><stop offset=".25" stop-color="#f2a230"/><stop offset=".5" stop-color="#f2d230"/><stop offset=".75" stop-color="#4caf50"/><stop offset="1" stop-color="#3f8fd6"/></linearGradient></defs><path d="M20 86 L62 40" stroke="url(#rb)" stroke-width="13" stroke-linecap="round"/><path d="M20 86 L62 40" stroke="#3b2618" stroke-width="13" stroke-linecap="round" fill="none" opacity="0"/><rect x="58" y="14" width="30" height="26" rx="8" transform="rotate(-42 73 27)" fill="#ffffff" stroke="#3b2618" stroke-width="3"/><path d="M62 22 L70 14 M70 30 L78 22 M78 38 L86 30" stroke="#9fd0f0" stroke-width="4" stroke-linecap="round"/></svg>';

/* ---------- helpers ---------- */
function say(text, key, remember = true) {
  captionText.textContent = text;
  captionEl.classList.remove("bump"); void captionEl.offsetWidth; captionEl.classList.add("bump");
  return playVoice(key, remember);
}
function setDots(n) {
  const d = $("dots"); d.innerHTML = "";
  for (let i = 1; i <= 6; i++) {
    const s = document.createElement("span");
    s.className = "dot" + (i < n ? " done" : i === n ? " on" : "");
    d.appendChild(s);
  }
}
function resetChars() {
  pip.className = "char pip"; posy.className = "char posy";
  pip.style.left = ""; pip.style.right = ""; posy.style.left = ""; posy.style.right = "";
  pip.removeAttribute("data-smudge");
  setState(pip, "happy"); setState(posy, "happy");
  pip.onclick = null; posy.onclick = null;
}
function bubble(text, who) {
  const b = $("bubble");
  if (!text) { b.hidden = true; return; }
  b.hidden = false; b.textContent = text;
  const r = who.getBoundingClientRect(), s = scene.getBoundingClientRect();
  b.style.top = Math.max(4, r.top - s.top - 10) + "px";
  if (who === posy || r.left - s.left > s.width / 2) { b.style.right = "4%"; b.style.left = "auto"; }
  else { b.style.left = "4%"; b.style.right = "auto"; }
}
function burst(cls, x, y, n, glyphs) {
  const fx = $("fx");
  for (let i = 0; i < n; i++) {
    const s = document.createElement("span");
    s.className = cls;
    if (glyphs) s.textContent = glyphs[i % glyphs.length];
    s.style.left = x + (Math.random() - 0.5) * 80 + "px";
    s.style.top = y + (Math.random() - 0.5) * 40 + "px";
    s.style.setProperty("--dx", ((Math.random() - 0.5) * 60) + "px");
    s.style.animationDelay = (Math.random() * 0.3) + "s";
    fx.appendChild(s);
    setTimeout(() => s.remove(), 1800);
  }
}
function centerOf(el) {
  const r = el.getBoundingClientRect(), s = scene.getBoundingClientRect();
  return { x: r.left - s.left + r.width / 2, y: r.top - s.top + r.height / 2 };
}
function snow(on) {
  const sf = $("snowfall"); sf.innerHTML = "";
  scene.classList.toggle("snowy", on);
  if (!on) return;
  for (let i = 0; i < 14; i++) {
    const f = document.createElement("span");
    f.className = "flake"; f.textContent = "\u2744";
    f.style.left = Math.random() * 95 + "%";
    f.style.animationDuration = 3 + Math.random() * 3 + "s";
    f.style.animationDelay = -Math.random() * 4 + "s";
    sf.appendChild(f);
  }
}
function lightsOn(on) {
  const L = $("lights");
  if (on && !L.childElementCount) {
    const cols = ["#ff4040", "#ffd23a", "#4fc3ff", "#7CFC6a", "#ff7ad9", "#fff"];
    let h = "";
    for (let i = 0; i < 22; i++) {
      const t = i / 21;
      const y = 60 + t * 245;
      const half = 20 + t * 120;
      const x = 150 + Math.sin(i * 1.9) * half * 0.8;
      h += '<circle class="bulb" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="13" fill="' + cols[i % cols.length] + '" opacity=".35"/>';
      h += '<circle class="bulb" cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="6.5" fill="' + cols[i % cols.length] + '" stroke="#fff6d0" stroke-width="1.5" style="animation-delay:' + (i * 0.13).toFixed(2) + 's"/>';
    }
    L.innerHTML = h;
  }
  tree.classList.toggle("lit", on);
}

/* slots on tree: positions in % of tree box */
const SLOT_POS = {
  5: [[50, 30], [36, 50], [64, 50], [27, 72], [73, 72]],
  4: [[50, 32], [35, 54], [65, 54], [50, 74]],
  3: [[50, 34], [36, 62], [64, 62]],
  6: [[50, 26], [36, 44], [64, 44], [26, 64], [74, 64], [50, 80]],
};
let slots = [];
function makeSlots(n) {
  slotsEl.innerHTML = ""; slots = [];
  SLOT_POS[n].forEach(([x, y], i) => {
    const s = document.createElement("div");
    s.className = "slot"; s.dataset.i = i;
    s.style.left = x + "%"; s.style.top = y + "%";
    s.innerHTML = '<span class="ring"></span>';
    slotsEl.appendChild(s); slots.push(s);
  });
}
function clearTree() { slotsEl.innerHTML = ""; slots = []; $("topslot").innerHTML = ""; $("topslot").className = "topslot"; }

/* tray */
function clearTray() { tray.innerHTML = ""; tree.classList.remove("droptarget"); }
function trayButton(label, cls, onClick, id) {
  clearTray();
  const b = document.createElement("button");
  b.type = "button"; b.className = "bigbtn " + (cls || ""); b.textContent = label;
  if (id) b.id = id;
  b.addEventListener("click", onClick);
  tray.appendChild(b);
  return b;
}

/* drag OR tap placement for tray items.
   items: [{kind, label}], onPlace(kind, el) called when placed; returns true if accepted */
function trayItems(items, onPlace, hitTest) {
  clearTray();
  items.forEach((it, idx) => {
    const el = document.createElement("button");
    el.type = "button"; el.className = "tray-item" + (idx === 0 ? " hint" : "");
    el.dataset.kind = it.kind; el.setAttribute("aria-label", it.label);
    el.innerHTML = ART[it.kind] + '<span class="lbl">' + it.label + "</span>";
    attachDrag(el, it, onPlace, hitTest);
    tray.appendChild(el);
  });
}
function attachDrag(el, it, onPlace, hitTest) {
  let sx = 0, sy = 0, ghost = null, moved = false, pid = null;
  el.addEventListener("pointerdown", (e) => {
    if (el.classList.contains("used")) return;
    pid = e.pointerId; sx = e.clientX; sy = e.clientY; moved = false;
    try { el.setPointerCapture(pid); } catch {}
  });
  el.addEventListener("pointermove", (e) => {
    if (pid === null || e.pointerId !== pid) return;
    const dx = e.clientX - sx, dy = e.clientY - sy;
    if (!moved && Math.hypot(dx, dy) > 10) {
      moved = true;
      ghost = document.createElement("div"); ghost.className = "ghost"; ghost.innerHTML = ART[it.kind];
      document.body.appendChild(ghost);
      tree.classList.add("droptarget");
    }
    if (ghost) { ghost.style.left = e.clientX + "px"; ghost.style.top = e.clientY + "px"; }
  });
  const end = (e) => {
    if (pid === null || e.pointerId !== pid) return;
    pid = null;
    tree.classList.remove("droptarget");
    if (ghost) { ghost.remove(); ghost = null; }
    if (el.classList.contains("used")) return;
    if (!moved) { onPlace(it, el, null); return; }           // tap => place
    if (hitTest(e.clientX, e.clientY)) onPlace(it, el, e);    // drag onto target
    else { sfx.oops(); el.classList.add("hint"); }
  };
  el.addEventListener("pointerup", end);
  el.addEventListener("pointercancel", (e) => { if (ghost) { ghost.remove(); ghost = null; } tree.classList.remove("droptarget"); pid = null; });
}
function inRect(el, x, y, pad = 20) {
  const r = el.getBoundingClientRect();
  return x >= r.left - pad && x <= r.right + pad && y >= r.top - pad && y <= r.bottom + pad;
}
const hitTree = (x, y) => inRect(tree, x, y, 10) || inRect(scene, x, y, 0) && y < tray.getBoundingClientRect().top;

/* ---------- game flow ---------- */
const ROUNDS = {
  1: { n: 5, kind: "biscuit", label: "Biscuit", left: 4, choices: [2, 3, 4, 5], intro: ["Posy brings five yummy biscuits! Put them on the Christmas tree!", "r1_intro"],
       all: ["Five! Five yummy biscuits!", "five_all"], go: ["Posy goes to get candy canes!", "r1_go"],
       back: ["Oh! There were 5 biscuits! Now how many are left? Let's count!", "r1_back"],
       result: ["There were 5 biscuits, now there are only 4! Who ate one?!", "r1_result"], who: ["Tap who ate the biscuit!", "r1_who"], smudge: "crumbs" },
  2: { n: 4, kind: "cane", label: "Candy cane", left: 3, choices: [1, 2, 3, 4], intro: ["Now let's hang 4 candy canes on the tree!", "r2_intro"],
       all: ["Four! Four candy canes!", "four_all"], go: ["Posy goes to get chocolate bells!", "r2_go"],
       back: ["Wait! There were 4 candy canes! Let's count!", "r2_back"],
       result: ["Only 3 left! Who ate a candy cane?", "r2_result"], who: ["Tap who ate the candy cane!", "r2_who"], smudge: "sticky" },
  3: { n: 3, kind: "bell", label: "Chocolate bell", left: 0, choices: [0, 1, 2, 3], intro: ["Now let's hang 3 chocolate bells on the tree!", "r3_intro"],
       all: ["Three! Three chocolate bells!", "three_all"], go: ["Posy goes to get the star!", "r3_go"],
       back: ["Oh no! Zero treats left! The tree is empty! Where is Pip?", "r3_back"], smudge: "choc" },
};
const NUMWORD = ["", "One!", "Two!", "Three!", "Four!", "Five!"];

function startRound(r) {
  const my = runId;
  const R = ROUNDS[r];
  stageNo = r; setDots(r);
  scene.classList.remove("sofa-mode"); snow(false); lightsOn(false);
  $("gifts").hidden = true; $("banner").hidden = true; bubble("");
  resetChars();
  door.disabled = true; door.classList.remove("callable", "open");
  makeSlots(R.n);
  let placed = 0;
  document.body.dataset.phase = "r" + r + "-hang";
  say(R.intro[0], R.intro[1]);
  const items = Array.from({ length: R.n }, () => ({ kind: R.kind, label: R.label }));
  trayItems(items, (it, el) => {
    if (placed >= R.n) return;
    const slot = slots[placed];
    placed++;
    el.classList.add("used"); el.classList.remove("hint");
    const nx = tray.querySelector(".tray-item:not(.used)"); if (nx) nx.classList.add("hint");
    slot.classList.add("filled");
    slot.insertAdjacentHTML("beforeend", '<div class="item">' + ART[R.kind] + "</div>");
    sfx.place();
    if (placed < R.n) say(NUMWORD[placed], "n" + placed);
    else {
      say(R.all[0], R.all[1]);
      sfx.chime();
      setTimeout(() => { if (my === runId && document.body.dataset.phase === "r" + r + "-hang") askGo(r); }, 1400);
    }
  }, hitTree);
}

function askGo(r) {
  const R = ROUNDS[r];
  document.body.dataset.phase = "r" + r + "-go";
  clearTray();
  const b = trayButton(R.go[0], "", () => leave(r), "goBtn");
  door.disabled = false; door.classList.add("callable");
  posy.classList.add("accuse"); posy.querySelector; 
  // show a friendly marker on Posy
  posy.classList.remove("accuse"); posy.classList.add("callable");
  const go = () => leave(r);
  posy.onclick = go; door.onclick = go;
  say(R.go[0], R.go[1]);
}
let leaving = false;
let careFinished = false;
async function leave(r) {
  if (leaving) return;
  leaving = true;
  const my = runId;
  const R = ROUNDS[r];
  posy.onclick = null; door.onclick = null; door.classList.remove("callable");
  document.body.dataset.phase = "r" + r + "-sneak";
  clearTray();
  say("See you soon, Pip!", "bye");
  sfx.door();
  posy.classList.add("walk");
  posy.style.right = "-4%";
  door.classList.add("open");
  await wait(1100); if (my !== runId) { leaving = false; return; }
  posy.classList.add("gone"); posy.classList.remove("walk");
  door.classList.remove("open");

  // Pip sneaks
  await wait(400);
  setState(pip, "sneaky");
  sfx.tiptoe();
  say("Tiptoe, tiptoe...", "sneak");
  pip.classList.add("walk");
  pip.style.left = "30%";
  await wait(1300); if (my !== runId) { leaving = false; return; }
  pip.classList.remove("walk");
  setState(pip, "munching");
  const filled = slots.filter((s) => s.classList.contains("filled"));
  const eat = async (slot) => {
    slot.classList.add("eaten");
    sfx.crunch();
    const c = centerOf(pip); burst("crumbbit", c.x, c.y - 20, 5);
    await wait(650);
    slot.classList.remove("filled", "eaten");
    const it = slot.querySelector(".item"); if (it) it.remove();
  };
  say("Crunch! Munch!", "crunch");
  await eat(filled[filled.length - 1]);
  if (my !== runId) { leaving = false; return; }
  if (r === 3) {
    say("Munch, munch, gobble, gobble!", "gobble");
    sfx.munch();
    for (let i = filled.length - 2; i >= 0; i--) { await eat(filled[i]); if (my !== runId) { leaving = false; return; } }
    // gobble any other treats: none
  }
  pip.dataset.smudge = R.smudge;
  addSmudge(R.smudge);
  setState(pip, "smudge");
  pip.classList.add("walk");
  if (r === 3) {
    // hide behind sofa
    scene.classList.add("sofa-mode");
    tree.style.opacity = "0.35";
    pip.style.left = "";
    await wait(700);
    pip.classList.remove("walk");
    pip.classList.add("peek");
  } else {
    pip.style.left = "";
    await wait(1100);
    pip.classList.remove("walk");
  }
  if (my !== runId) { leaving = false; return; }

  // Posy returns
  posy.classList.remove("gone"); posy.classList.add("walk");
  sfx.door();
  await wait(1100);
  posy.classList.remove("walk");
  setState(posy, "surprised");
  sfx.gasp();
  if (r === 3) {
    posy.insertAdjacentHTML("beforeend", '<div class="held-star" style="position:absolute;right:-6%;top:34%;width:38%">' + ART.gold + "</div>");
    tree.style.opacity = "0.55";
    say("Oh no! Look at the tree! How many treats are left?", "r3_how_many");
    startZeroChoice();
  } else {
    say(R.back[0], R.back[1]);
    startCount(r);
  }
  leaving = false;
}

function addSmudge(kind) {
  pip.querySelectorAll(".xsmudge").forEach((e) => e.remove());
  const svg = pip.querySelector("svg");
  let extra = "";
  if (kind === "sticky") extra = '<g class="xsmudge" stroke="none"><circle cx="74" cy="90" r="2.6" fill="#e0302a"/><circle cx="88" cy="91" r="2.3" fill="#ffffff" stroke="#e0302a" stroke-width="1"/><circle cx="81" cy="95" r="2.1" fill="#e0302a"/></g>';
  if (kind === "choc") extra = '<g class="xsmudge" stroke="none"><ellipse cx="82" cy="90" rx="4.2" ry="2.8" fill="#5a3218"/><circle cx="75" cy="94" r="2.1" fill="#5a3218"/><circle cx="89" cy="94" r="2.3" fill="#5a3218"/><circle cx="69" cy="92" r="1.7" fill="#5a3218"/></g>';
  if (extra) svg.insertAdjacentHTML("beforeend", extra);
}

function showNumberChoices(choices, answer, onCorrect, onWrong, readyNow = false) {
  clearTray();
  const wrap = document.createElement("div");
  wrap.className = "num-choices";
  let locked = false;
  choices.forEach((num) => {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "num-choice" + (readyNow ? " ready" : "");
    b.dataset.num = String(num);
    b.setAttribute("aria-label", "Number " + num);
    b.textContent = String(num);
    b.addEventListener("click", () => {
      if (locked) return;
      if (num === answer) {
        locked = true;
        wrap.querySelectorAll(".num-choice").forEach((other) => {
          other.classList.remove("ready", "wrong");
          if (other === b) other.classList.add("correct");
          else other.classList.add("dim");
        });
        onCorrect(b);
      } else {
        b.classList.remove("wrong");
        void b.offsetWidth;
        b.classList.add("wrong");
        onWrong(num, b);
      }
    });
    wrap.appendChild(b);
  });
  tray.appendChild(wrap);
  return wrap;
}

function startCount(r) {
  const my = runId;
  const R = ROUNDS[r];
  document.body.dataset.phase = "r" + r + "-count";
  let counted = 0;
  let solved = false;
  const remaining = slots.filter((s) => s.classList.contains("filled"));
  remaining.forEach((s) => s.classList.add("countable"));

  const wrap = showNumberChoices(
    R.choices,
    R.left,
    () => {
      solved = true;
      slotsEl.removeEventListener("click", handler);
      remaining.forEach((s) => {
        if (!s.classList.contains("counted")) {
          s.classList.remove("countable");
          s.classList.add("counted");
          counted++;
          s.insertAdjacentHTML("beforeend", '<span class="num">' + counted + "</span>");
        }
      });
      sfx.chime();
      say(R.result[0], R.result[1]);
      setTimeout(() => {
        if (my === runId && document.body.dataset.phase === "r" + r + "-count") {
          clearTray();
          askWho(r);
        }
      }, 2600);
    },
    () => {
      sfx.oops();
      say("Not quite! Let's count how many are left!", "try_again_count");
    },
    false
  );

  const onTap = (s) => {
    if (solved || s.classList.contains("counted")) return;
    s.classList.remove("countable"); s.classList.add("counted");
    counted++;
    s.insertAdjacentHTML("beforeend", '<span class="num">' + counted + "</span>");
    sfx.count();
    say(NUMWORD[counted], "n" + counted);
    if (counted === remaining.length) {
      slotsEl.removeEventListener("click", handler);
      setTimeout(() => {
        if (!solved && my === runId && document.body.dataset.phase === "r" + r + "-count") {
          wrap.querySelectorAll(".num-choice").forEach((b) => b.classList.add("ready"));
          say("How many are left? Tap the number!", "pick_num");
        }
      }, 750);
    }
  };
  const handler = (e) => {
    const s = e.target.closest(".slot");
    if (s && s.classList.contains("filled")) onTap(s);
  };
  slotsEl.addEventListener("click", handler);
}

function startZeroChoice() {
  const my = runId;
  const R = ROUNDS[3];
  document.body.dataset.phase = "r3-count";
  showNumberChoices(
    R.choices,
    0,
    () => {
      sfx.chime();
      say(R.back[0], R.back[1]);
      setTimeout(() => {
        if (my === runId && document.body.dataset.phase === "r3-count") {
          clearTray();
          askFindPip();
        }
      }, 1800);
    },
    () => {
      sfx.oops();
      say("Not quite! Look at the tree! How many treats are left?", "try_again_zero");
    },
    true
  );
}

function askWho(r) {
  const R = ROUNDS[r];
  document.body.dataset.phase = "r" + r + "-who";
  say(R.who[0], R.who[1]);
  pip.classList.add("accuse");
  pip.onclick = () => caught(r);
  posy.onclick = () => { sfx.oops(); say("Look again! Who has crumbs on his mouth?", "not_pip"); };
}
async function caught(r) {
  const my = runId;
  pip.onclick = null; posy.onclick = null;
  pip.classList.remove("accuse");
  document.body.dataset.phase = "r" + r + "-caught";
  pip.classList.add("caught");
  setState(pip, "smudge");
  sfx.giggle();
  bubble("Oops! Yum!", pip);
  await say("Oops! Yum!", "oops");
  await wait(900);
  if (my !== runId) return;
  bubble("");
  pip.querySelectorAll(".xsmudge").forEach((e) => e.remove());
  startRound(r + 1);
}

function askFindPip() {
  document.body.dataset.phase = "r3-find";
  pip.classList.add("accuse");
  pip.onclick = async () => {
    const my = runId;
    pip.onclick = null;
    pip.classList.remove("accuse");
    pip.classList.add("found");
    document.body.dataset.phase = "r3-found";
    sfx.pop();
    await say("There you are, Pip!", "found");
    await wait(800);
    if (my !== runId) return;
    startCare();
  };
}

/* ---------- stage 4: care ---------- */
function startCare() {
  const my = runId;
  careFinished = false;
  stageNo = 4; setDots(4);
  document.body.dataset.phase = "s4-care";
  scene.classList.add("sofa-mode"); tree.style.opacity = "0";
  posy.querySelectorAll(".held-star").forEach((e) => e.remove());
  pip.className = "char pip lying";
  pip.style.left = "";
  pip.querySelectorAll(".xsmudge").forEach((e) => e.remove());
  addSmudge("choc");
  setState(pip, "tummy");
  posy.className = "char posy"; posy.style.right = "";
  setState(posy, "happy");
  posy.onclick = null;
  sfx.rumble();
  say("Uh-oh... My tummy hurts! I ate too many treats!", "s4_pip");
  const done = new Set();
  const items = [
    { kind: "water", label: "Warm Water" },
    { kind: "hug", label: "Big Hug" },
    { kind: "blanket", label: "Cozy Blanket" },
  ];
  const hitPip = (x, y) => inRect(pip, x, y, 30) || inRect($("sofa"), x, y, 10);
  trayItems(items, async (it, el) => {
    if (done.has(it.kind) || document.body.dataset.phase !== "s4-care") return;
    done.add(it.kind);
    el.classList.add("used"); el.classList.remove("hint");
    const nx = tray.querySelector(".tray-item:not(.used)"); if (nx) nx.classList.add("hint");
    const c = centerOf(pip);
    if (it.kind === "water") { sfx.sip(); burst("heartpop", c.x, c.y, 3, ["\u{1F4A7}"]); await say("Mmm, warm water helps!", "water"); }
    if (it.kind === "hug") {
      sfx.hug();
      posy.style.transition = "right 0.6s"; posy.style.right = "22%";
      burst("heartpop", c.x, c.y, 4, ["\u2764\uFE0F", "\u{1F497}"]);
      await say("Thank you, Posy!", "hug");
    }
    if (it.kind === "blanket") {
      sfx.chime();
      if (!$("sofa").querySelector(".blanket-on")) $("sofa").insertAdjacentHTML("beforeend", '<div class="blanket-on"></div>');
      await say("I feel much better now!", "blanket");
    }
    if (my !== runId) return;
    if (done.size === 3 && !careFinished) { careFinished = true; finishCare(); }
  }, hitPip);
  setTimeout(() => { if (my === runId && done.size === 0) say("Let's help Pip feel better! Give him warm water, a big hug, and a cozy blanket!", "s4_care"); }, 5200);
}

async function finishCare() {
  const my = runId;
  document.body.dataset.phase = "s4-better";
  await wait(400);
  pip.querySelectorAll(".xsmudge").forEach((e) => e.remove());
  pip.classList.add("hop");
  setState(pip, "sorry");
  sfx.chime();
  await wait(700);
  pip.className = "char pip";
  pip.style.left = "";
  posy.style.right = "";
  setState(pip, "sorry");
  await say("I'm sorry, Posy! Let's make paper decorations we can't eat!", "sorry");
  await wait(1200);
  if (my !== runId) return;
  startCrafts();
}

/* ---------- stage 5: paper crafts ---------- */
function startCrafts() {
  stageNo = 5; setDots(5);
  document.body.dataset.phase = "s5-hang";
  scene.classList.remove("sofa-mode"); tree.style.opacity = "";
  $("sofa").querySelectorAll(".blanket-on").forEach((e) => e.remove());
  resetChars();
  makeSlots(6);
  say("Let's hang paper decorations on the tree!", "s5_intro");
  const kinds = [
    { kind: "chain", label: "Paper chain", voice: ["Paper chain!", "chain"] },
    { kind: "pstar", label: "Paper star", voice: ["Paper star!", "pstar"] },
    { kind: "heart", label: "Paper heart", voice: ["Paper heart!", "heart"] },
    { kind: "chain", label: "Paper chain", voice: ["Paper chain!", "chain"] },
    { kind: "heart", label: "Paper heart", voice: ["Paper heart!", "heart"] },
    { kind: "pstar", label: "Paper star", voice: ["Paper star!", "pstar"] },
  ];
  let placed = 0;
  trayItems(kinds, (it, el) => {
    if (placed >= 6) return;
    const slot = slots[placed++];
    el.classList.add("used"); el.classList.remove("hint");
    const nx = tray.querySelector(".tray-item:not(.used)"); if (nx) nx.classList.add("hint");
    slot.classList.add("filled");
    slot.insertAdjacentHTML("beforeend", '<div class="item">' + ART[it.kind] + "</div>");
    sfx.place();
    const k = kinds.find((x) => x.kind === it.kind);
    say(k.voice[0], k.voice[1]);
    if (placed === 6) setTimeout(() => { if (document.body.dataset.phase === "s5-hang") askStar(); }, 1200);
  }, hitTree);
}
function askStar() {
  document.body.dataset.phase = "s5-star";
  say("Now put the big golden star on top of the tree!", "star_prompt");
  const top = $("topslot");
  top.disabled = false; top.classList.add("target");
  trayItems([{ kind: "gold", label: "Golden star" }], (it, el) => {
    el.classList.add("used");
    placeStar();
  }, (x, y) => inRect(top, x, y, 40) || hitTree(x, y));
  top.onclick = () => { if (document.body.dataset.phase === "s5-star") { const t = tray.querySelector(".tray-item"); if (t) t.classList.add("used"); placeStar(); } };
}
function placeStar() {
  if (document.body.dataset.phase !== "s5-star") return;
  const top = $("topslot");
  top.classList.remove("target"); top.onclick = null;
  top.innerHTML = '<div class="item">' + ART.gold + "</div>";
  sfx.twinkle();
  say("The big golden star!", "gold");
  document.body.dataset.phase = "s5-lights";
  setTimeout(() => {
    if (document.body.dataset.phase !== "s5-lights") return;
    trayButton("Turn On the Lights!", "glow", turnOnLights, "lightsBtn");
    say("Now tap Turn On the Lights!", "lights_prompt");
  }, 1300);
}
async function turnOnLights() {
  const my = runId;
  document.body.dataset.phase = "s5-lit";
  clearTray();
  lightsOn(true); snow(true);
  sfx.twinkle();
  startMusic();
  setState(pip, "dancing"); setState(posy, "dancing");
  pip.classList.add("dance"); posy.classList.add("dance");
  const c = centerOf(tree); burst("spark", c.x, c.y, 10, ["\u2728", "\u2B50", "\u2744"]);
  await say("Twinkle, twinkle! The Christmas tree is shining!", "lights");
  await wait(3500);
  if (my !== runId) return;
  startGifts();
}

/* ---------- stage 6: gifts ---------- */
function startGifts() {
  stageNo = 6; setDots(6);
  document.body.dataset.phase = "s6-gifts";
  pip.classList.remove("dance"); posy.classList.remove("dance");
  setState(pip, "happy"); setState(posy, "happy");
  clearTray();
  const g = $("gifts");
  g.hidden = false;
  g.innerHTML =
    '<button class="gift shake" id="giftPosy" type="button" aria-label="Posy\'s gift">' + GIFT("#3f9a4a", "#e8503a") + '<span class="tag">Posy\'s Gift</span></button>' +
    '<button class="gift shake" id="giftPip" type="button" aria-label="Pip\'s gift">' + GIFT("#3f7fd6", "#ffd23a") + '<span class="tag">Pip\'s Gift</span></button>';
  say("It's Christmas morning! Tap the presents to open them!", "s6_intro");
  let opened = 0;
  const open = async (btn, art, line, key, who) => {
    if (btn.classList.contains("opened")) return;
    btn.classList.remove("shake"); btn.classList.add("opened");
    btn.querySelector("svg").outerHTML = '<div class="reveal">' + art + "</div>";
    btn.querySelector(".reveal svg")?.setAttribute("style", "width:100%;height:100%");
    sfx.unwrap();
    setState(who, "sparkly" === "" ? "" : (who === pip ? "sparkly" : "happy"));
    opened++;
    await say(line, key);
    if (opened === 2) finale();
  };
  $("giftPosy").onclick = () => open($("giftPosy"), SCISSORS, "Hooray! Polka-dot scissors!", "posy_gift", posy);
  $("giftPip").onclick = () => open($("giftPip"), TOOTHBRUSH, "A rainbow toothbrush! Brush, brush, brush!", "pip_gift", pip);
}
async function finale() {
  const my = runId;
  await wait(600);
  if (my !== runId) return;
  document.body.dataset.phase = "s6-finale";
  $("banner").hidden = false;
  setState(pip, "dancing"); setState(posy, "dancing");
  pip.classList.add("dance"); posy.classList.add("dance");
  sfx.cheer();
  startMusic();
  for (let i = 0; i < 3; i++) { const c = centerOf(tree); burst("spark", c.x, c.y, 8, ["\u2728", "\u2B50", "\u{1F389}"]); }
  await say("Merry Christmas, Pip and Posy! Merry Christmas!", "merry");
  if (my !== runId) return;
  clearTray();
  const again = document.createElement("button");
  again.type = "button"; again.className = "bigbtn green"; again.id = "againBtn"; again.textContent = "Play Again";
  again.onclick = () => { stopMusic(); resetGame(); startRound(1); };
  const home = document.createElement("a");
  home.className = "bigbtn"; home.href = "../"; home.textContent = "\u2190 Games";
  home.style.textDecoration = "none"; home.style.display = "flex"; home.style.alignItems = "center";
  tray.appendChild(again); tray.appendChild(home);
}

function resetGame() {
  runId++; leaving = false;
  stopVoice();
  clearTree(); clearTray();
  tree.style.opacity = "";
  $("fx").innerHTML = "";
  $("sofa").querySelectorAll(".blanket-on").forEach((e) => e.remove());
  pip.querySelectorAll(".xsmudge").forEach((e) => e.remove());
  posy.querySelectorAll(".held-star").forEach((e) => e.remove());
  scene.classList.remove("sofa-mode");
  lightsOn(false); snow(false);
  $("gifts").hidden = true; $("gifts").innerHTML = ""; $("banner").hidden = true;
  bubble("");
  resetChars();
}

/* ---------- top bar & cover ---------- */
$("replayBtn").addEventListener("click", () => { unlockAudio(); replayVoice(); });
$("muteBtn").addEventListener("click", () => {
  const m = !isMuted(); setMuted(m);
  $("muteBtn").classList.toggle("muted", m);
  $("muteBtn").innerHTML = m ? "&#128263;" : "&#128264;";
  $("muteBtn").setAttribute("aria-label", m ? "Unmute sound" : "Mute sound");
});
$("playBtn").addEventListener("click", () => {
  unlockAudio();
  $("cover").hidden = true;
  sfx.chime();
  resetGame();
  startRound(1);
});
setDots(0);
document.body.dataset.phase = "cover";
