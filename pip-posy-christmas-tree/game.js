/* PIP_POSY_EN_STORYBOOK_V4_20261225 */
(() => {
  "use strict";

  const VER = "20261225en";
  const imgUrl = (name) => `images/${name}?v=${VER}`;
  const audioUrl = (name) => `audio/${name}.mp3?v=${VER}`;

  // Preload images smoothly in background
  const ALL_IMAGES = [
    "cover.jpg", "scene_tree_pot.jpg", "scene_bake.jpg", "scene_biscuits.jpg",
    "scene_missing.jpg", "scene_canes.jpg", "scene_bells.jpg", "scene_bare.jpg",
    "scene_sofa.jpg", "scene_snow.jpg", "scene_idea.jpg", "scene_craft.jpg",
    "scene_decorated.jpg", "scene_gifts.jpg", "scene_play.jpg", "scene_finale.jpg"
  ];
  function preloadImage(name) {
    const im = new Image();
    im.src = imgUrl(name);
  }

  // DOM refs
  const coverEl = document.getElementById("cover");
  const playEl = document.getElementById("play");
  const startBtn = document.getElementById("startBtn");
  const dotsEl = document.getElementById("dots");
  const chapterPill = document.getElementById("chapterPill");
  const goalPill = document.getElementById("goalPill");
  const speakBtn = document.getElementById("speakBtn");
  const captionEl = document.getElementById("caption");
  const stageEl = document.getElementById("stage");
  const sceneImg = document.getElementById("sceneImg");
  const placedLayer = document.getElementById("placedLayer");
  const snowLayer = document.getElementById("snowLayer");
  const hotspotLayer = document.getElementById("hotspotLayer");
  const fxLayer = document.getElementById("fxLayer");
  const nextBar = document.getElementById("nextBar");

  // Single reusable HTMLAudioElement for voice clips (prevents overlapping voices & works on iOS/Feishu WebView)
  const voiceAudio = new Audio();
  voiceAudio.preload = "auto";
  let currentVoiceClip = "";
  let voiceSeq = 0;

  voiceAudio.addEventListener("play", () => speakBtn.classList.add("speaking"));
  voiceAudio.addEventListener("ended", () => speakBtn.classList.remove("speaking"));
  voiceAudio.addEventListener("pause", () => speakBtn.classList.remove("speaking"));
  voiceAudio.addEventListener("error", () => speakBtn.classList.remove("speaking"));

  // Web Audio API for crisp, instant toddler-friendly SFX
  let audioCtx = null;
  function unlockAudio() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (AC && !audioCtx) audioCtx = new AC();
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    } catch (_) {}
    // Prime HTMLAudioElement on user gesture
    try {
      voiceAudio.muted = true;
      voiceAudio.src = audioUrl("num_1");
      const p = voiceAudio.play();
      if (p && p.then) {
        p.then(() => {
          voiceAudio.pause();
          voiceAudio.currentTime = 0;
          voiceAudio.muted = false;
        }).catch(() => { voiceAudio.muted = false; });
      } else {
        voiceAudio.muted = false;
      }
    } catch (_) {
      voiceAudio.muted = false;
    }
  }

  function playVoice(clipName, onEnd) {
    currentVoiceClip = clipName;
    const seq = ++voiceSeq;
    try {
      voiceAudio.pause();
      voiceAudio.currentTime = 0;
      voiceAudio.src = audioUrl(clipName);
      voiceAudio.onended = () => {
        speakBtn.classList.remove("speaking");
        if (seq === voiceSeq && typeof onEnd === "function") onEnd();
      };
      const p = voiceAudio.play();
      if (p && p.catch) p.catch(() => {});
    } catch (_) {}
  }

  function stopVoice() {
    voiceSeq++;
    try {
      voiceAudio.pause();
      voiceAudio.currentTime = 0;
    } catch (_) {}
    speakBtn.classList.remove("speaking");
  }

  function sfx(type) {
    if (!audioCtx) return;
    try {
      if (audioCtx.state === "suspended") audioCtx.resume();
      const now = audioCtx.currentTime;
      const tone = (freq, dur, delay = 0, wave = "sine", vol = 0.16) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = wave;
        osc.frequency.setValueAtTime(freq, now + delay);
        gain.gain.setValueAtTime(0.001, now + delay);
        gain.gain.exponentialRampToValueAtTime(vol, now + delay + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + delay + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + delay);
        osc.stop(now + delay + dur + 0.02);
      };
      if (type === "pop") {
        tone(420, 0.09, 0, "triangle", 0.2);
        tone(680, 0.11, 0.05, "sine", 0.16);
      } else if (type === "chime") {
        tone(523.25, 0.18, 0, "sine", 0.16);
        tone(659.25, 0.2, 0.07, "sine", 0.16);
        tone(783.99, 0.28, 0.14, "sine", 0.16);
      } else if (type === "bell") {
        tone(880, 0.35, 0, "sine", 0.16);
        tone(1318.5, 0.42, 0.04, "triangle", 0.1);
      } else if (type === "sparkle") {
        [587, 784, 988, 1175, 1568].forEach((f, i) => tone(f, 0.22, i * 0.055, "sine", 0.13));
      } else if (type === "gulp") {
        tone(320, 0.11, 0, "sine", 0.18);
        tone(460, 0.11, 0.11, "sine", 0.16);
        tone(360, 0.12, 0.22, "sine", 0.14);
      } else if (type === "snip") {
        tone(950, 0.05, 0, "square", 0.06);
        tone(1250, 0.06, 0.08, "square", 0.06);
      } else if (type === "jingle") {
        const notes = [
          [659, 0.16, 0.00], [659, 0.16, 0.20], [659, 0.32, 0.40],
          [659, 0.16, 0.80], [659, 0.16, 1.00], [659, 0.32, 1.20],
          [659, 0.16, 1.60], [784, 0.16, 1.80], [523, 0.22, 2.00],
          [587, 0.14, 2.26], [659, 0.55, 2.44]
        ];
        notes.forEach(([f, d, t]) => tone(f, d, t, "triangle", 0.15));
      }
    } catch (_) {}
  }

  // Crisp inline SVG art for ornaments, wrappers, star, and paper crafts
  const SVG = {
    biscuit: `<svg viewBox="0 0 64 64"><circle cx="32" cy="34" r="22" fill="#d98a3c" stroke="#8a4d18" stroke-width="3"/><circle cx="24" cy="29" r="3" fill="#fff"/><circle cx="40" cy="29" r="3" fill="#fff"/><path d="M23 40 Q32 48 41 40" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><circle cx="32" cy="10" r="4" fill="none" stroke="#d93829" stroke-width="3"/></svg>`,
    cane: `<svg viewBox="0 0 64 64"><path d="M36 56 L36 22 C36 10 18 10 18 22" fill="none" stroke="#ffffff" stroke-width="11" stroke-linecap="round"/><path d="M36 56 L36 22 C36 10 18 10 18 22" fill="none" stroke="#e03131" stroke-width="11" stroke-linecap="round" stroke-dasharray="8 8"/></svg>`,
    bell: `<svg viewBox="0 0 64 64"><path d="M32 10 C20 10 16 24 14 42 L50 42 C48 24 44 10 32 10 Z" fill="#f5b82e" stroke="#9e6b08" stroke-width="3"/><circle cx="32" cy="48" r="6" fill="#d98a18" stroke="#9e6b08" stroke-width="2.5"/><path d="M25 14 Q32 6 39 14" fill="none" stroke="#d93829" stroke-width="4" stroke-linecap="round"/></svg>`,
    wrapper: (color) => `<svg viewBox="0 0 64 64"><polygon points="6,24 20,32 6,40" fill="${color}" stroke="#fff" stroke-width="2"/><polygon points="58,24 44,32 58,40" fill="${color}" stroke="#fff" stroke-width="2"/><rect x="18" y="21" width="28" height="22" rx="8" fill="${color}" stroke="#fff" stroke-width="2.5"/><line x1="26" y1="22" x2="26" y2="42" stroke="#ffe066" stroke-width="3"/><line x1="38" y1="22" x2="38" y2="42" stroke="#ffe066" stroke-width="3"/></svg>`,
    water: `<svg viewBox="0 0 64 64"><path d="M18 12 L46 12 L42 54 L22 54 Z" fill="#d0f0ff" stroke="#228be6" stroke-width="3.5" stroke-linejoin="round"/><path d="M20 26 L44 26 L41 52 L23 52 Z" fill="#4dabf7"/></svg>`,
    heart: `<svg viewBox="0 0 64 64"><path d="M32 54 C32 54 10 40 10 23 C10 14 17 9 24 9 C28 9 31 12 32 15 C33 12 36 9 40 9 C47 9 54 14 54 23 C54 40 32 54 32 54 Z" fill="#ff4d8d" stroke="#fff" stroke-width="3"/></svg>`,
    paperChain: `<svg viewBox="0 0 120 44"><rect x="4" y="10" width="28" height="22" rx="11" fill="none" stroke="#e03131" stroke-width="7"/><rect x="26" y="10" width="28" height="22" rx="11" fill="none" stroke="#2f9e44" stroke-width="7"/><rect x="48" y="10" width="28" height="22" rx="11" fill="none" stroke="#f59f00" stroke-width="7"/><rect x="70" y="10" width="28" height="22" rx="11" fill="none" stroke="#1c7ed6" stroke-width="7"/><rect x="90" y="10" width="26" height="22" rx="11" fill="none" stroke="#e64980" stroke-width="7"/></svg>`,
    paperStar: `<svg viewBox="0 0 64 64"><polygon points="32,6 39,23 58,24 43,36 48,55 32,44 16,55 21,36 6,24 25,23" fill="#ffd43b" stroke="#e67700" stroke-width="3" stroke-linejoin="round"/></svg>`,
    paperLantern: `<svg viewBox="0 0 64 64"><rect x="24" y="8" width="16" height="6" rx="2" fill="#f59f00"/><ellipse cx="32" cy="34" rx="18" ry="20" fill="#ff6b6b" stroke="#c92a2a" stroke-width="3"/><line x1="32" y1="14" x2="32" y2="54" stroke="#ffd43b" stroke-width="3"/><path d="M22 18 Q16 34 22 50 M42 18 Q48 34 42 50" fill="none" stroke="#ffd43b" stroke-width="2.5"/><rect x="24" y="52" width="16" height="5" rx="2" fill="#f59f00"/></svg>`,
    gift: (boxColor, ribbonColor) => `<svg viewBox="0 0 64 64"><rect x="10" y="24" width="44" height="32" rx="5" fill="${boxColor}" stroke="#fff" stroke-width="3"/><rect x="7" y="17" width="50" height="11" rx="4" fill="${boxColor}" stroke="#fff" stroke-width="3"/><rect x="28" y="17" width="8" height="39" fill="${ribbonColor}"/><path d="M32 17 C24 6 14 10 22 17 M32 17 C40 6 50 10 42 17" fill="none" stroke="${ribbonColor}" stroke-width="4" stroke-linecap="round"/></svg>`,
    pot: `<svg viewBox="0 0 64 64"><path d="M12 22 L52 22 L46 54 L18 54 Z" fill="#d93829" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><rect x="8" y="14" width="48" height="10" rx="4" fill="#e03131" stroke="#fff" stroke-width="3"/><path d="M24 38 L40 38" stroke="#4dabf7" stroke-width="5" stroke-linecap="round"/></svg>`,
  };

  // Helper UI functions
  function setImage(name) {
    const nextSrc = imgUrl(name);
    if (sceneImg.getAttribute("data-img") === name) return;
    sceneImg.setAttribute("data-img", name);
    sceneImg.classList.add("fading");
    sceneImg.src = nextSrc;
    requestAnimationFrame(() => {
      setTimeout(() => sceneImg.classList.remove("fading"), 90);
    });
  }

  function setCaption(text, clipName) {
    captionEl.textContent = text;
    if (clipName) playVoice(clipName);
  }

  function setGoal(text) {
    goalPill.textContent = text || "";
  }

  function clearLayers() {
    placedLayer.innerHTML = "";
    hotspotLayer.innerHTML = "";
    snowLayer.innerHTML = "";
    fxLayer.innerHTML = "";
    nextBar.innerHTML = "";
    stopSnowLoop();
  }

  function popFx(x, y, text) {
    const el = document.createElement("div");
    el.className = "fx-pop";
    el.style.left = x + "%";
    el.style.top = y + "%";
    el.textContent = text;
    fxLayer.appendChild(el);
    setTimeout(() => el.remove(), 900);
  }

  function addPlaced(x, y, svgMarkup, extraClass = "") {
    const el = document.createElement("div");
    el.className = "placed " + extraClass;
    el.style.left = x + "%";
    el.style.top = y + "%";
    el.innerHTML = svgMarkup;
    placedLayer.appendChild(el);
    return el;
  }

  function addCountBadge(x, y, num) {
    const el = document.createElement("div");
    el.className = "counted-badge";
    el.style.left = x + "%";
    el.style.top = y + "%";
    el.textContent = String(num);
    placedLayer.appendChild(el);
  }

  function addGiftReveal(x, y, ico, label) {
    const el = document.createElement("div");
    el.className = "gift-reveal";
    el.style.left = x + "%";
    el.style.top = y + "%";
    el.innerHTML = `<span class="gr-ico">${ico}</span><span>${label}</span>`;
    placedLayer.appendChild(el);
  }

  function addHotspot({ x, y, svg, emoji, aria, cls = "", onTap }) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "hotspot " + cls;
    btn.style.left = x + "%";
    btn.style.top = y + "%";
    btn.setAttribute("aria-label", aria);
    btn.innerHTML = svg ? svg : `<span class="hs-emoji">${emoji}</span>`;
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (btn.disabled) return;
      btn.disabled = true;
      btn.remove();
      onTap(x, y);
    });
    hotspotLayer.appendChild(btn);
    return btn;
  }

  function showNextButton(label, onClick, green = false) {
    nextBar.innerHTML = "";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "next-btn" + (green ? " green" : "");
    btn.textContent = label;
    btn.addEventListener("click", onClick);
    nextBar.appendChild(btn);
  }

  function addTwinkles() {
    const pts = [
      [21, 30, "#ffe066"], [27, 42, "#ff6b6b"], [18, 52, "#74c0fc"],
      [30, 56, "#69db7c"], [24, 65, "#ffe066"], [24, 15, "#fff3bf"]
    ];
    pts.forEach(([x, y, c], i) => {
      const t = document.createElement("div");
      t.className = "twinkle";
      t.style.left = x + "%";
      t.style.top = y + "%";
      t.style.background = c;
      t.style.boxShadow = `0 0 12px ${c}, 0 0 22px ${c}`;
      t.style.animationDelay = (i * 0.18) + "s";
      placedLayer.appendChild(t);
    });
  }

  function launchConfetti() {
    const colors = ["#e03131", "#2f9e44", "#ffd43b", "#339af0", "#f06595", "#ff922b"];
    for (let i = 0; i < 42; i++) {
      const c = document.createElement("div");
      c.className = "confetti";
      c.style.left = (Math.random() * 98) + "%";
      c.style.background = colors[i % colors.length];
      c.style.animationDuration = (2.1 + Math.random() * 2.1) + "s";
      c.style.animationDelay = (Math.random() * 1.1) + "s";
      fxLayer.appendChild(c);
    }
  }

  // Snowfall animation loop for Scene 6
  let snowRaf = null;
  let snowFlakes = [];
  function stopSnowLoop() {
    if (snowRaf) cancelAnimationFrame(snowRaf);
    snowRaf = null;
    snowFlakes = [];
  }

  // Chapter state
  const CHAPTERS = [
    { num: 1, title: "Scene 1 · Baking Biscuits", run: runScene1 },
    { num: 2, title: "Scene 2 · Missing Biscuit!", run: runScene2 },
    { num: 3, title: "Scene 3 · Missing Candy Cane!", run: runScene3 },
    { num: 4, title: "Scene 4 · Where Are They?", run: runScene4 },
    { num: 5, title: "Scene 5 · Poor Pip", run: runScene5 },
    { num: 6, title: "Scene 6 · Fresh Air in the Snow", run: runScene6 },
    { num: 7, title: "Scene 7 · Paper Decorations", run: runScene7 },
    { num: 8, title: "Scene 8 · Christmas Morning!", run: runScene8 }
  ];

  let currentIdx = -1;
  const completed = new Set();

  function renderDots() {
    dotsEl.innerHTML = "";
    CHAPTERS.forEach((ch, idx) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "dot" + (idx === currentIdx ? " active" : "") + (completed.has(idx) && idx !== currentIdx ? " done" : "");
      b.textContent = String(ch.num);
      b.setAttribute("aria-label", ch.title);
      b.addEventListener("click", () => {
        if (currentIdx === -1) {
          unlockAudio();
          coverEl.classList.add("hidden");
          playEl.classList.remove("hidden");
        }
        goToScene(idx);
      });
      dotsEl.appendChild(b);
    });
  }

  function goToScene(idx) {
    currentIdx = idx;
    stopVoice();
    clearLayers();
    renderDots();
    const ch = CHAPTERS[idx];
    chapterPill.textContent = ch.title;
    ch.run();
  }

  function markDoneAndShowNext(idx) {
    completed.add(idx);
    renderDots();
    if (idx < CHAPTERS.length - 1) {
      showNextButton("Next Scene ➜", () => goToScene(idx + 1), true);
    } else {
      showNextButton("🎉 Play Again", () => {
        completed.clear();
        goToScene(0);
      }, true);
    }
  }

  // ==================== SCENE 1 ====================
  // Put tree in big red pot -> bake & hang 5 yummy biscuits (count 1-5)
  function runScene1() {
    preloadImage("scene_bake.jpg");
    preloadImage("scene_biscuits.jpg");
    setImage("scene_tree_pot.jpg");
    setGoal("🪴 0 / 1");
    setCaption("Look! A big Christmas tree! Tap the big red pot to put the tree inside.", "s1_intro");

    addHotspot({
      x: 50, y: 84,
      svg: SVG.pot,
      aria: "Put the Christmas tree in the big red pot",
      onTap: (x, y) => {
        sfx("chime");
        popFx(x, y, "🎄✨");
        setGoal("🍪 0 / 5");
        setTimeout(() => {
          setImage("scene_bake.jpg");
          setCaption("Hooray! Now tap the 5 yummy biscuits to bake and hang them on the tree!", "s1_pot_done");
          const spots = [
            [29, 80], [39, 77], [48, 67], [58, 76], [68, 79]
          ];
          let count = 0;
          spots.forEach(([bx, by], i) => {
            addHotspot({
              x: bx, y: by,
              svg: SVG.biscuit,
              aria: `Hang biscuit ${i + 1}`,
              onTap: (tx, ty) => {
                count++;
                sfx("pop");
                popFx(tx, ty, `${count}! 🍪`);
                addCountBadge(tx, ty, count);
                setGoal(`🍪 ${count} / 5`);
                playVoice(`num_${count}`);
                if (count === 5) {
                  setTimeout(() => {
                    placedLayer.innerHTML = "";
                    setImage("scene_biscuits.jpg");
                    sfx("sparkle");
                    setCaption("One, two, three, four, five yummy biscuits! What a lovely tree!", "s1_done");
                    markDoneAndShowNext(0);
                  }, 550);
                }
              }
            });
          });
        }, 450);
      }
    });
  }

  // ==================== SCENE 2 ====================
  // Mystery 1: Count 4 remaining biscuits on tree -> hang 4 candy canes on tree
  function runScene2() {
    preloadImage("scene_canes.jpg");
    setImage("scene_missing.jpg");
    setGoal("🍪 0 / 4");
    setCaption("That's odd! There were FIVE biscuits, and now there are only FOUR! Tap each biscuit on the tree to count them.", "s2_intro");

    const biscuitSpots = [
      [48, 29], [42, 46], [57, 48], [48, 62]
    ];
    let counted = 0;
    biscuitSpots.forEach(([x, y], i) => {
      addHotspot({
        x, y,
        emoji: "🍪",
        cls: "ring-only",
        aria: `Count biscuit ${i + 1}`,
        onTap: (tx, ty) => {
          counted++;
          sfx("pop");
          addCountBadge(tx, ty, counted);
          popFx(tx, ty - 6, `${counted}!`);
          setGoal(`🍪 ${counted} / 4`);
          playVoice(`num_${counted}`);
          if (counted === 4) {
            setTimeout(() => {
              placedLayer.innerHTML = "";
              setGoal("🍬 0 / 4");
              setCaption("Four biscuits left! Now tap the glowing spots on the tree to hang 4 candy canes!", "s2_hang");
              const caneSpots = [
                [42, 35], [55, 35], [41, 57], [56, 58]
              ];
              let hung = 0;
              caneSpots.forEach(([cx, cy], j) => {
                addHotspot({
                  x: cx, y: cy,
                  svg: SVG.cane,
                  aria: `Hang candy cane ${j + 1}`,
                  onTap: (hx, hy) => {
                    hung++;
                    sfx("chime");
                    addPlaced(hx, hy, SVG.cane);
                    popFx(hx, hy - 6, `${hung}!`);
                    setGoal(`🍬 ${hung} / 4`);
                    playVoice(`num_${hung}`);
                    if (hung === 4) {
                      setTimeout(() => {
                        sfx("sparkle");
                        setCaption("One, two, three, four candy canes! The tree looks so sweet!", "s2_done");
                        markDoneAndShowNext(1);
                      }, 550);
                    }
                  }
                });
              });
            }, 600);
          }
        }
      });
    });
  }

  // ==================== SCENE 3 ====================
  // Mystery 2: Count 3 remaining candy canes on tree -> hang 3 golden chocolate bells
  function runScene3() {
    preloadImage("scene_bells.jpg");
    preloadImage("scene_bare.jpg");
    setImage("scene_canes.jpg");
    setGoal("🍬 0 / 3");
    setCaption("That's odd! There were FOUR candy canes, and now there are only THREE! Tap each candy cane on the tree to count them.", "s3_intro");

    const caneSpots = [
      [42, 35], [55, 35], [41, 58]
    ];
    let counted = 0;
    caneSpots.forEach(([x, y], i) => {
      addHotspot({
        x, y,
        emoji: "🍬",
        cls: "ring-only",
        aria: `Count candy cane ${i + 1}`,
        onTap: (tx, ty) => {
          counted++;
          sfx("pop");
          addCountBadge(tx, ty, counted);
          popFx(tx, ty - 6, `${counted}!`);
          setGoal(`🍬 ${counted} / 3`);
          playVoice(`num_${counted}`);
          if (counted === 3) {
            setTimeout(() => {
              placedLayer.innerHTML = "";
              setImage("scene_bells.jpg");
              setGoal("🔔 0 / 3");
              setCaption("Only three candy canes left! Now tap the tree to hang 3 golden chocolate bells!", "s3_hang");
              const bellSpots = [
                [46, 41], [58, 41], [52, 59]
              ];
              let hung = 0;
              bellSpots.forEach(([bx, by], j) => {
                addHotspot({
                  x: bx, y: by,
                  svg: SVG.bell,
                  aria: `Hang chocolate bell ${j + 1}`,
                  onTap: (hx, hy) => {
                    hung++;
                    sfx("bell");
                    addPlaced(hx, hy, SVG.bell);
                    popFx(hx, hy - 6, `${hung}! 🔔`);
                    setGoal(`🔔 ${hung} / 3`);
                    playVoice(`num_${hung}`);
                    if (hung === 3) {
                      setTimeout(() => {
                        sfx("sparkle");
                        setCaption("One, two, three golden chocolate bells! Ding-a-ling!", "s3_done");
                        markDoneAndShowNext(2);
                      }, 550);
                    }
                  }
                });
              });
            }, 600);
          }
        }
      });
    });
  }

  // ==================== SCENE 4 ====================
  // Bare tree! Follow the 3 shiny sweet wrappers on the grass to find Pip
  function runScene4() {
    preloadImage("scene_sofa.jpg");
    setImage("scene_bare.jpg");
    setGoal("✨ 0 / 3");
    setCaption("Oh dear! All the decorations are gone and the tree is completely bare! Tap the 3 shiny sweet wrappers on the grass to find Pip!", "s4_intro");

    const wrappers = [
      { x: 34, y: 84, color: "#e03131" },
      { x: 55, y: 86, color: "#228be6" },
      { x: 76, y: 78, color: "#ae3ec9" }
    ];
    let found = 0;
    wrappers.forEach((w, i) => {
      addHotspot({
        x: w.x, y: w.y,
        svg: SVG.wrapper(w.color),
        aria: `Tap shiny sweet wrapper ${i + 1}`,
        onTap: (tx, ty) => {
          found++;
          sfx("chime");
          addCountBadge(tx, ty, found);
          popFx(tx, ty - 7, "✨ Clue!");
          setGoal(`✨ ${found} / 3`);
          playVoice(`num_${found}`);
          if (found === 3) {
            setTimeout(() => {
              sfx("sparkle");
              setCaption("Look! The shiny wrappers lead right to the sofa! Let's go see Pip.", "s4_done");
              markDoneAndShowNext(3);
            }, 550);
          }
        }
      });
    });
  }

  // ==================== SCENE 5 ====================
  // Poor Pip on the pink floral sofa: tap glass of water, then tap for a cuddle
  function runScene5() {
    preloadImage("scene_snow.jpg");
    setImage("scene_sofa.jpg");
    setGoal("💧 Water");
    setCaption('"I ate all the decorations! I feel sick!" Posy says gently, "Yes, I know." Tap the glass of water to give Pip a sip.', "s5_intro");

    addHotspot({
      x: 52, y: 44,
      svg: SVG.water,
      aria: "Give Pip a sip of water",
      onTap: (x, y) => {
        sfx("gulp");
        popFx(x, y - 6, "💧 Sip, sip!");
        setGoal("💗 Cuddle");
        setTimeout(() => {
          setCaption("Good boy, Pip! Now tap Pip and Posy for a gentle cuddle.", "s5_cuddle");
          addHotspot({
            x: 56, y: 36,
            svg: SVG.heart,
            cls: "pink",
            aria: "Give Pip and Posy a gentle cuddle",
            onTap: (hx, hy) => {
              sfx("sparkle");
              addPlaced(hx - 6, hy - 8, SVG.heart);
              addPlaced(hx + 7, hy - 4, SVG.heart);
              popFx(hx, hy - 10, "💗 Cuddle!");
              setGoal("💗 Better!");
              setCaption("Aww! A warm cuddle makes everything feel better! Let's go outside for fresh air!", "s5_done");
              markDoneAndShowNext(4);
            }
          });
        }, 450);
      }
    });
  }

  // ==================== SCENE 6 ====================
  // Fresh air in the snow: tap 5 real animated falling snowflakes!
  function runScene6() {
    preloadImage("scene_craft.jpg");
    preloadImage("scene_idea.jpg");
    setImage("scene_snow.jpg");
    setGoal("❄ 0 / 5");
    setCaption("Fresh air in the snow will help Pip feel better! Tap 5 falling snowflakes!", "s6_intro");

    let caught = 0;
    const TARGET = 5;
    let done = false;

    function spawnFlake(initialY) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "snowflake-btn";
      btn.setAttribute("aria-label", "Catch falling snowflake");
      btn.textContent = "❄";
      const f = {
        el: btn,
        x: 10 + Math.random() * 80,
        y: typeof initialY === "number" ? initialY : 8,
        speed: 0.14 + Math.random() * 0.11,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: 0.12 + Math.random() * 0.12
      };
      btn.style.left = f.x + "%";
      btn.style.top = f.y + "%";
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        if (done) return;
        caught++;
        sfx("chime");
        popFx(f.x, Math.max(12, f.y), `${caught}! ❄`);
        setGoal(`❄ ${caught} / ${TARGET}`);
        playVoice(`num_${caught}`);
        btn.remove();
        snowFlakes = snowFlakes.filter((item) => item !== f);
        if (caught >= TARGET) {
          done = true;
          stopSnowLoop();
          snowLayer.innerHTML = "";
          setTimeout(() => {
            sfx("sparkle");
            setCaption("Wheee! Pip feels much better now! Wait — Posy has a bright idea!", "s6_done");
            markDoneAndShowNext(5);
          }, 500);
        } else {
          spawnFlake(8);
        }
      });
      snowLayer.appendChild(btn);
      snowFlakes.push(f);
    }

    // Spawn 6 gentle snowflakes right away across the stage so a toddler can tap immediately
    [18, 30, 42, 54, 24, 38].forEach((startY) => spawnFlake(startY));

    function tick() {
      if (done) return;
      for (const f of snowFlakes) {
        f.y += f.speed;
        f.swayPhase += 0.03;
        f.x += Math.sin(f.swayPhase) * f.swayAmp;
        if (f.x < 8) f.x = 8;
        if (f.x > 92) f.x = 92;
        if (f.y > 95) {
          f.y = 8;
          f.x = 10 + Math.random() * 80;
        }
        f.el.style.left = f.x + "%";
        f.el.style.top = f.y + "%";
      }
      snowRaf = requestAnimationFrame(tick);
    }
    snowRaf = requestAnimationFrame(tick);
  }

  // ==================== SCENE 7 ====================
  // Make paper decorations (ones you can't eat!) -> hang on tree -> put big yellow star on top!
  function runScene7() {
    preloadImage("scene_idea.jpg");
    preloadImage("scene_decorated.jpg");
    setImage("scene_craft.jpg");
    setGoal("✂️ 0 / 4");
    setCaption("Let's make paper decorations — ones you can't eat! Tap the craft table to make paper chains, stars, hearts, and lanterns.", "s7_intro");

    const crafts = [
      { x: 34, y: 74, svg: SVG.paperChain, label: "Paper chain!", cls: "wide" },
      { x: 48, y: 67, svg: SVG.paperStar, label: "Paper star!", cls: "" },
      { x: 61, y: 73, svg: SVG.heart, label: "Paper heart!", cls: "" },
      { x: 45, y: 82, svg: SVG.paperLantern, label: "Paper lantern!", cls: "" }
    ];
    let made = 0;
    crafts.forEach((c) => {
      addHotspot({
        x: c.x, y: c.y,
        svg: c.svg,
        aria: `Make ${c.label}`,
        onTap: (tx, ty) => {
          made++;
          sfx("snip");
          addCountBadge(tx, ty, made);
          popFx(tx, ty - 7, c.label);
          setGoal(`✂️ ${made} / 4`);
          if (made === 4) {
            setTimeout(hangPaperOnTree, 550);
          }
        }
      });
    });

    function hangPaperOnTree() {
      placedLayer.innerHTML = "";
      setImage("scene_idea.jpg");
      setGoal("🎄 0 / 4");
      setCaption("Lovely paper crafts! Now tap the glowing spots on the tree to hang them up!", "s7_hang");

      const treeSpots = [
        { x: 35, y: 34, svg: SVG.paperChain, cls: "wide", name: "paper chain" },
        { x: 29, y: 48, svg: SVG.paperStar, cls: "", name: "paper star" },
        { x: 41, y: 50, svg: SVG.heart, cls: "", name: "paper heart" },
        { x: 35, y: 62, svg: SVG.paperLantern, cls: "", name: "paper lantern" }
      ];
      let hung = 0;
      treeSpots.forEach((s) => {
        addHotspot({
          x: s.x, y: s.y,
          svg: s.svg,
          aria: `Hang ${s.name} on the tree`,
          onTap: (hx, hy) => {
            hung++;
            sfx("chime");
            addPlaced(hx, hy, s.svg, s.cls);
            popFx(hx, hy - 6, "✨");
            setGoal(`🎄 ${hung} / 4`);
            if (hung === 4) {
              setTimeout(placeBigStar, 500);
            }
          }
        });
      });
    }

    function placeBigStar() {
      setGoal("⭐ Star!");
      setCaption("Now tap the very top of the tree to put on the big yellow star!", "s7_star");
      addHotspot({
        x: 35, y: 16,
        svg: SVG.paperStar,
        cls: "big-star",
        aria: "Put the big yellow star on top of the tree",
        onTap: (sx, sy) => {
          sfx("sparkle");
          addPlaced(sx, sy, SVG.paperStar, "lg");
          popFx(sx, sy - 6, "⭐ Twinkle!");
          setTimeout(() => {
            placedLayer.innerHTML = "";
            setImage("scene_decorated.jpg");
            addTwinkles();
            setGoal("🌟 Shining!");
            setCaption("Twinkle, twinkle! The Christmas tree is shining bright!", "s7_done");
            markDoneAndShowNext(6);
          }, 550);
        }
      });
    }
  }

  // ==================== SCENE 8 ====================
  // Christmas morning! Little presents first (scissors & rainbow toothbrush), then big presents (castle, plane, box) -> Finale!
  function runScene8() {
    preloadImage("scene_play.jpg");
    preloadImage("scene_finale.jpg");
    setImage("scene_gifts.jpg");
    setGoal("🎁 0 / 2 Little");
    setCaption("It's Christmas morning! Tap the 2 little presents under the tree first!", "s8_intro");

    let littleOpened = 0;
    const littleGifts = [
      {
        x: 34, y: 84, box: "#f06595", rib: "#ffd43b",
        aria: "Open Posy's little present",
        ico: "✂️", label: "Yellow & pink scissors!",
        clip: "s8_scissors", sound: "snip"
      },
      {
        x: 47, y: 82, box: "#339af0", rib: "#ffd43b",
        aria: "Open Pip's little present",
        ico: "🪥", label: "Rainbow toothbrush!",
        clip: "s8_brush", sound: "sparkle"
      }
    ];

    littleGifts.forEach((g) => {
      addHotspot({
        x: g.x, y: g.y,
        svg: SVG.gift(g.box, g.rib),
        aria: g.aria,
        onTap: (tx, ty) => {
          littleOpened++;
          sfx(g.sound);
          addGiftReveal(tx, ty - 14, g.ico, g.label);
          popFx(tx, ty - 22, "🎁✨");
          setGoal(`🎁 ${littleOpened} / 2 Little`);
          setCaption(
            g.clip === "s8_scissors"
              ? "Yellow and pink scissors for Posy! Snip, snip!"
              : "A rainbow toothbrush for Pip — to brush away all those sweets!",
            g.clip
          );
          if (littleOpened === 2) {
            setTimeout(() => {
              placedLayer.innerHTML = "";
              setImage("scene_play.jpg");
              setTimeout(openBigPresents, 1300);
            }, 950);
          }
        }
      });
    });

    function openBigPresents() {
      placedLayer.innerHTML = "";
      setImage("scene_gifts.jpg");
      setGoal("🎁 0 / 3 Big");
      setCaption("Now tap the 3 big presents under the tree!", "s8_big");

      let bigOpened = 0;
      const bigGifts = [
        { x: 17, y: 78, box: "#e03131", rib: "#ffd43b", ico: "🏰", label: "Wooden castle!", clip: "s8_castle", aria: "Open big present 1" },
        { x: 32, y: 83, box: "#2f9e44", rib: "#ff6b6b", ico: "✈️", label: "Toy plane!", clip: "s8_plane", aria: "Open big present 2" },
        { x: 47, y: 79, box: "#f59f00", rib: "#228be6", ico: "📦", label: "Big cardboard box!", clip: "s8_box", aria: "Open big present 3" }
      ];

      bigGifts.forEach((g) => {
        addHotspot({
          x: g.x, y: g.y,
          svg: SVG.gift(g.box, g.rib),
          aria: g.aria,
          onTap: (tx, ty) => {
            bigOpened++;
            sfx("chime");
            addGiftReveal(tx, ty - 14, g.ico, g.label);
            popFx(tx, ty - 22, g.ico);
            setGoal(`🎁 ${bigOpened} / 3 Big`);
            setCaption(g.label, g.clip);
            if (bigOpened === 3) {
              setTimeout(() => {
                placedLayer.innerHTML = "";
                setImage("scene_finale.jpg");
                launchConfetti();
                sfx("jingle");
                setGoal("🎄 Happy Christmas!");
                setCaption("Happy Christmas, Pip and Posy! Happy Christmas, everyone!", "s8_finale");
                markDoneAndShowNext(7);
              }, 850);
            }
          }
        });
      });
    }
  }

  // Controls
  speakBtn.addEventListener("click", () => {
    if (currentVoiceClip) playVoice(currentVoiceClip);
  });

  startBtn.addEventListener("click", () => {
    unlockAudio();
    sfx("chime");
    coverEl.classList.add("hidden");
    playEl.classList.remove("hidden");
    goToScene(0);
    // Preload remaining images gently
    ALL_IMAGES.slice(1).forEach(preloadImage);
  });

  renderDots();
})();
