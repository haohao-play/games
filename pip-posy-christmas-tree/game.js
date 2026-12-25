import { renderPip, renderPosy } from "./characters.js?v=20261225story";
import {
  renderChristmasTree,
  renderBiscuit,
  renderChocBell,
  renderCandyCane,
  renderPaperStar,
  renderPaperBell,
  renderPaperFlake,
  starPoints,
} from "./scenes.js?v=20261225story";
import {
  unlockAudio,
  playVoice,
  replayVoice,
  stopVoice,
  sfx,
  startMusic,
  stopMusic,
  isMusicPlaying,
  getSong,
} from "./audio.js?v=20261225story";

const stage = document.getElementById("stage");
const dotsEl = document.getElementById("chapterDots");
const captionEl = document.getElementById("captionText");
const nextBtn = document.getElementById("nextChapterBtn");
const replayBtn = document.getElementById("replayVoiceBtn");

const state = {
  chapter: 0, // 0 = splash cover, 1..6 = story chapters
  completed: new Set(),
};

function setCaption(text, voiceKey = null) {
  captionEl.textContent = text;
  if (voiceKey) playVoice(voiceKey);
}

function showNext(label = "Next Chapter →", onClick = null) {
  nextBtn.textContent = label;
  nextBtn.classList.remove("hidden");
  nextBtn.onclick = onClick || (() => goChapter(state.chapter + 1));
}

function hideNext() {
  nextBtn.classList.add("hidden");
  nextBtn.onclick = null;
}

function popWord(text, xPct = 50, yPct = 35) {
  const el = document.createElement("div");
  el.className = "pop-word";
  el.textContent = text;
  el.style.left = xPct + "%";
  el.style.top = yPct + "%";
  stage.appendChild(el);
  setTimeout(() => el.remove(), 1100);
}

function makeSnowLayer(count = 22) {
  const flakes = Array.from({ length: count }, (_, i) => {
    const left = (i * 4.7 + (i % 3) * 2.1) % 100;
    const size = 5 + (i % 5) * 2;
    const dur = 4.5 + (i % 5) * 1.1;
    const delay = -((i * 0.7) % 5);
    return `<div class="flake" style="left:${left}%;width:${size}px;height:${size}px;animation-duration:${dur}s;animation-delay:${delay}s"></div>`;
  }).join("");
  return `<div class="snow-layer">${flakes}</div>`;
}

function renderDots() {
  dotsEl.innerHTML = [1, 2, 3, 4, 5, 6]
    .map(
      (n) =>
        `<button class="ch-dot ${state.chapter === n ? "active" : ""} ${
          state.completed.has(n) ? "done" : ""
        }" type="button" data-ch="${n}" aria-label="Chapter ${n}">${n}</button>`
    )
    .join("");
  dotsEl.querySelectorAll(".ch-dot").forEach((btn) => {
    btn.addEventListener("click", () => {
      unlockAudio();
      goChapter(Number(btn.dataset.ch));
    });
  });
}

replayBtn.addEventListener("click", () => {
  unlockAudio();
  replayVoice();
});

// ================= SPLASH COVER =================
function renderSplash() {
  stopMusic();
  hideNext();
  setCaption("Tap Read & Play to begin Pip and Posy's Christmas story!");
  stage.innerHTML = `
    <div class="splash-screen">
      <div>
        <h1 class="cover-title"><span class="c-pip">Pip</span> <span class="c-and">and</span> <span class="c-posy">Posy</span></h1>
        <p class="cover-sub">The Christmas Tree</p>
      </div>
      <div class="cover-art">
        ${renderPip("happy")}
        ${renderChristmasTree({
          lit: true,
          showStar: true,
          showPaperChain: true,
          papers: [
            { type: "star-yellow", x: 132, y: 185 },
            { type: "star-pink", x: 205, y: 180 },
            { type: "bell", x: 115, y: 265 },
            { type: "flake", x: 222, y: 260 },
          ],
        })}
        ${renderPosy("happy")}
      </div>
      <button class="start-btn" id="startStoryBtn" type="button">🎄 Read &amp; Play!</button>
    </div>
  `;
  document.getElementById("startStoryBtn").addEventListener("click", () => {
    unlockAudio();
    sfx.celebrate();
    goChapter(1);
  });
}

// ================= CHAPTER 1: BRINGING HOME THE TREE =================
function renderChapter1() {
  let step = 0;
  const maxSteps = 5;
  const stepData = [
    { word: "Pull!", voice: "ch1_pull", cap: "Pull, Pip! Pull the sledge through the snow!" },
    { word: "Push!", voice: "ch1_push", cap: "Push, Posy! Push from behind!" },
    { word: "Crunch!", voice: "ch1_snow", cap: "Crunch, crunch in the snowy lane!" },
    { word: "Almost home!", voice: "ch1_almost", cap: "Almost home to their little yellow house!" },
    { word: "We're home! 🎉", voice: "ch1_done", cap: "Hooray! Pip and Posy brought home their Christmas tree!" },
  ];

  setCaption("It's Christmas Eve! Pip and Posy are bringing home their Christmas tree. Tap to pull!", "ch1_intro");

  stage.innerHTML = `
    <div class="scene ch1-bg">
      <div class="chapter-badge">Chapter 1: Bringing Home the Tree</div>
      ${makeSnowLayer(26)}

      <!-- Snowy hills -->
      <svg viewBox="0 0 1000 320" preserveAspectRatio="none" style="position:absolute;bottom:0;left:0;width:100%;height:52%;z-index:2;pointer-events:none;">
        <path d="M0,120 Q260,55 520,115 T1000,95 L1000,320 L0,320 Z" fill="#ffffff" stroke="#b9d9ee" stroke-width="4"/>
        <path d="M0,175 Q320,135 660,185 T1000,165 L1000,320 L0,320 Z" fill="#eaf5fc"/>
      </svg>

      <!-- Little Yellow House (iconic from the book!) -->
      <svg class="yellow-house" viewBox="0 0 240 230" xmlns="http://www.w3.org/2000/svg">
        <!-- Chimney + cozy smoke -->
        <rect x="165" y="25" width="26" height="48" fill="#c94b38" stroke="#231f20" stroke-width="2.5"/>
        <circle cx="182" cy="16" r="9" fill="#ffffff" opacity="0.85"/>
        <circle cx="195" cy="8" r="11" fill="#ffffff" opacity="0.65"/>
        <!-- Snowy roof -->
        <polygon points="16,105 120,28 224,105" fill="#d93829" stroke="#231f20" stroke-width="3" stroke-linejoin="round"/>
        <path d="M10,104 Q60,92 120,28 Q180,92 230,104 Q212,118 190,110 Q155,120 120,106 Q85,120 50,110 Q28,118 10,104 Z" fill="#ffffff" stroke="#231f20" stroke-width="2.2"/>
        <!-- Little yellow walls -->
        <rect x="34" y="104" width="172" height="114" rx="4" fill="#fbe065" stroke="#231f20" stroke-width="3"/>
        <!-- Cozy red front door with wreath -->
        <rect x="96" y="144" width="48" height="74" rx="22" fill="#d93829" stroke="#231f20" stroke-width="2.6"/>
        <circle cx="120" cy="168" r="11" fill="none" stroke="#2d8649" stroke-width="5"/>
        <circle cx="134" cy="184" r="3.5" fill="#ffd54f"/>
        <!-- Glowing windows -->
        <rect x="48" y="132" width="34" height="36" rx="5" fill="#fff176" stroke="#231f20" stroke-width="2.4"/>
        <line x1="65" y1="132" x2="65" y2="168" stroke="#231f20" stroke-width="2"/>
        <line x1="48" y1="150" x2="82" y2="150" stroke="#231f20" stroke-width="2"/>
        <rect x="158" y="132" width="34" height="36" rx="5" fill="#fff176" stroke="#231f20" stroke-width="2.4"/>
        <line x1="175" y1="132" x2="175" y2="168" stroke="#231f20" stroke-width="2"/>
        <line x1="158" y1="150" x2="192" y2="150" stroke="#231f20" stroke-width="2"/>
      </svg>

      <!-- Sledge + Tree + Pip pulling + Posy pushing -->
      <div class="sledge-group" id="sledgeGroup">
        <div id="ch1Posy">${renderPosy("push", { flip: true })}</div>
        <svg class="sledge-box" viewBox="0 0 210 155" xmlns="http://www.w3.org/2000/svg">
          <!-- Pine tree lying tied on wooden sledge -->
          <path d="M22,74 L76,40 L72,56 L132,32 L125,52 L188,64 L125,94 L130,80 L70,104 L76,86 Z" fill="#2d8649" stroke="#231f20" stroke-width="2.5" stroke-linejoin="round"/>
          <path d="M72,52 L70,96 M124,44 L122,88" stroke="#d93829" stroke-width="4" stroke-linecap="round"/>
          <!-- Wooden sledge -->
          <rect x="26" y="102" width="146" height="14" rx="5" fill="#c98548" stroke="#231f20" stroke-width="2.5"/>
          <path d="M16,136 L174,136 C194,136 202,122 194,110" fill="none" stroke="#8b5429" stroke-width="6" stroke-linecap="round"/>
          <line x1="52" y1="116" x2="52" y2="136" stroke="#231f20" stroke-width="4"/>
          <line x1="146" y1="116" x2="146" y2="136" stroke="#231f20" stroke-width="4"/>
          <!-- Pull rope -->
          <path d="M188,116 Q198,108 208,106" fill="none" stroke="#e0b973" stroke-width="3.5" stroke-linecap="round"/>
        </svg>
        <div id="ch1Pip">${renderPip("pull")}</div>
      </div>

      <button class="tap-cta" id="pullBtn" type="button">❄️ Tap to Pull &amp; Push! (0/5)</button>
    </div>
  `;

  const sledgeGroup = document.getElementById("sledgeGroup");
  const pullBtn = document.getElementById("pullBtn");

  function doPull() {
    if (step >= maxSteps) return;
    unlockAudio();
    sfx.snowCrunch();
    const info = stepData[step];
    step++;
    const leftPct = 6 + step * 9.5;
    sledgeGroup.style.left = leftPct + "%";
    sledgeGroup.style.transform = step % 2 === 0 ? "translateY(-6px)" : "translateY(0px)";
    popWord(info.word, Math.min(78, leftPct + 22), 34);
    setCaption(info.cap, info.voice);
    pullBtn.textContent = step < maxSteps ? `❄️ Tap to Pull & Push! (${step}/5)` : "🎉 We're Home!";

    if (step >= maxSteps) {
      document.getElementById("ch1Pip").innerHTML = renderPip("happy");
      document.getElementById("ch1Posy").innerHTML = renderPosy("twirl", { flip: true });
      pullBtn.style.display = "none";
      sfx.celebrate();
      state.completed.add(1);
      renderDots();
      showNext("Chapter 2: Bake Biscuits →", () => goChapter(2));
    }
  }

  sledgeGroup.addEventListener("click", doPull);
  pullBtn.addEventListener("click", doPull);
}

// ================= CHAPTER 2: BAKING YUMMY BISCUITS =================
function renderChapter2() {
  const shapes = [
    { key: "star", label: "Star", voice: "ch2_star" },
    { key: "heart", label: "Heart", voice: "ch2_heart" },
    { key: "bell", label: "Bell", voice: "ch2_bell" },
    { key: "tree", label: "Tree", voice: "ch2_tree" },
  ];
  let phase = "cut"; // 'cut' | 'ice' | 'bake' | 'done'
  const cutSet = new Set();
  const icedSet = new Set();

  setCaption("Let's bake yummy biscuits! Tap the dough to cut 4 Christmas shapes.", "ch2_intro");

  function draw() {
    const pipPose = phase === "done" ? "happy" : "craft";
    const posyPose = phase === "done" ? "twirl" : "happy";
    const ovenLabel =
      phase === "bake"
        ? "🔥 Tap Oven to Bake!"
        : phase === "baking"
        ? "Baking... 1, 2, 3!"
        : phase === "done"
        ? "✨ Ding! Yummy!"
        : "Cozy Oven";

    stage.innerHTML = `
      <div class="scene ch2-bg">
        <div class="chapter-badge">Chapter 2: Baking Yummy Biscuits</div>
        <div class="kitchen-layout">
          <div class="kitchen-char">${renderPip(pipPose)}</div>

          <div class="baking-center">
            <div class="oven-box ${phase === "bake" ? "ready" : ""} ${phase === "baking" ? "baking" : ""}" id="ovenBox">
              <div class="oven-window" id="ovenWin">
                ${phase === "done" ? "🍪✨🍪" : phase === "baking" ? "🔥 1... 2... 3..." : phase === "bake" ? "TAP ME!" : "—"}
              </div>
              <div class="oven-label">${ovenLabel}</div>
            </div>

            <div class="dough-board">
              ${shapes
                .map((s) => {
                  const isCut = cutSet.has(s.key);
                  const isIced = icedSet.has(s.key);
                  const isBaked = phase === "done";
                  return `
                    <button class="biscuit-slot ${isCut ? "cut" : ""}" type="button" data-shape="${s.key}">
                      ${
                        isCut
                          ? renderBiscuit(s.key, isIced, isBaked)
                          : `<span style="font-size:28px;">🥣</span><span class="slot-hint">Cut ${s.label}</span>`
                      }
                      ${isCut && !isIced && phase === "ice" ? '<span class="slot-hint">✨ Ice me!</span>' : ""}
                    </button>
                  `;
                })
                .join("")}
            </div>
          </div>

          <div class="kitchen-char">${renderPosy(posyPose)}</div>
        </div>
      </div>
    `;

    stage.querySelectorAll(".biscuit-slot").forEach((btn) => {
      btn.addEventListener("click", () => {
        unlockAudio();
        const key = btn.dataset.shape;
        const item = shapes.find((s) => s.key === key);
        if (phase === "cut" && !cutSet.has(key)) {
          cutSet.add(key);
          sfx.pop();
          popWord(item.label + "!", 50, 38);
          playVoice(item.voice);
          if (cutSet.size === 4) {
            phase = "ice";
            setTimeout(() => setCaption("Now tap each biscuit to add colourful icing!", "ch2_icing_prompt"), 950);
          }
          draw();
        } else if (phase === "ice" && !icedSet.has(key)) {
          icedSet.add(key);
          sfx.warmChime();
          popWord("Pretty icing! ✨", 50, 38);
          if (icedSet.size === 4) {
            phase = "bake";
            setCaption("Pretty icing! Now tap the warm oven to bake!", "ch2_icing_done");
          }
          draw();
        }
      });
    });

    const ovenBox = document.getElementById("ovenBox");
    ovenBox.addEventListener("click", () => {
      if (phase !== "bake") return;
      unlockAudio();
      phase = "baking";
      draw();
      setCaption("One, two, three... Ding! Yummy golden biscuits!", "ch2_bake");
      setTimeout(() => {
        sfx.ovenDing();
        phase = "done";
        draw();
        popWord("Ding! Yummy! 🍪", 50, 28);
        state.completed.add(2);
        renderDots();
        showNext("Chapter 3: Decorate the Tree →", () => goChapter(3));
      }, 1700);
    });
  }

  draw();
}

// ================= CHAPTER 3: HANGING TREATS & PIP'S SNEAKY NIBBLES =================
function renderChapter3() {
  // 3 rounds: biscuit -> choc -> cane
  const rounds = [
    {
      type: "biscuit",
      name: "Biscuit",
      hangVoice: "ch3_hang_biscuit",
      posyLeaveVoice: "ch3_posy_bells",
      posyLeaveText: "Posy: “I'll get the chocolate bells! Wait here, Pip!”",
      pipYumVoice: "ch3_pip_yum",
      pipYumText: "Pip: “Mmm... those biscuits look so yummy!” Tap to watch Pip nibble!",
      returnVoice: "ch3_where_biscuits",
      returnText: "Posy: “Oh! Where did the biscuits go?” Let's hang the chocolate bells!",
    },
    {
      type: "choc",
      name: "Chocolate Bell",
      hangVoice: "ch3_hang_bell",
      posyLeaveVoice: "ch3_posy_canes",
      posyLeaveText: "Posy: “I'll get the candy canes! Wait here, Pip!”",
      pipYumVoice: "ch3_pip_choc",
      pipYumText: "Pip: “Mmm... chocolate bells! Yum, yum!” Tap the chocolate bells!",
      returnVoice: "ch3_where_bells",
      returnText: "Posy: “Oh dear! Where are the chocolate bells?” Let's hang the candy canes!",
    },
    {
      type: "cane",
      name: "Candy Cane",
      hangVoice: "ch3_hang_cane",
      posyLeaveVoice: "ch3_posy_star",
      posyLeaveText: "Posy: “I'll get the shiny golden star!”",
      pipYumVoice: "ch3_pip_cane",
      pipYumText: "Pip: “Chomp, chomp!” Tap the candy canes...",
      returnVoice: null,
      returnText: "Oh no! The tree is bare again, and Pip's tummy rumbles!",
    },
  ];

  const spots = [
    { x: 132, y: 176 },
    { x: 205, y: 186 },
    { x: 168, y: 248 },
  ];

  let roundIdx = 0;
  let sub = "hang"; // 'hang' | 'eat' | 'returned' | 'sickEnd'
  let onTree = [];
  let pipCrumbs = false;
  let pipPose = "happy";
  let posyPose = "happy";
  let posyAway = false;

  setCaption("Let's hang the yummy biscuits on the Christmas tree! Tap the biscuits!", "ch3_intro");

  function iconFor(type) {
    if (type === "biscuit") return renderBiscuit("star", true, true);
    if (type === "choc") return renderChocBell();
    return renderCandyCane();
  }

  function draw() {
    const r = rounds[roundIdx];
    const remainingToHang = 3 - onTree.length;

    let trayHtml = "";
    if (sub === "hang") {
      trayHtml = [0, 1, 2]
        .map(
          (i) => `
          <button class="tray-item ${i < onTree.length ? "used" : "highlight"}" type="button" data-hang="${i}">
            ${iconFor(r.type)}
            <span>Hang ${r.name}</span>
          </button>
        `
        )
        .join("");
    } else if (sub === "eat") {
      trayHtml = `
        <button class="tray-item highlight" id="nibbleBtn" type="button">
          😋 Tap to watch Pip nibble! (${onTree.length} left)
        </button>
      `;
    } else if (sub === "returned") {
      trayHtml = `
        <button class="tray-item highlight" id="nextRoundBtn" type="button">
          🎄 Next Treats: ${rounds[roundIdx + 1].name}s →
        </button>
      `;
    }

    stage.innerHTML = `
      <div class="scene living-bg">
        <div class="chapter-badge">Chapter 3: Yummy Treats &amp; Sneaky Pip! (Round ${roundIdx + 1}/3)</div>
        <div class="doorway"></div>
        <div class="room-stage">
          <div class="room-main">
            <div class="room-char ${sub === "eat" ? "sneak-close" : ""}" id="ch3Pip">
              ${renderPip(pipPose, { crumbs: pipCrumbs })}
            </div>
            <div class="tree-wrap" id="ch3Tree">
              ${renderChristmasTree({ treats: onTree })}
            </div>
            <div class="room-char ${posyAway ? "away" : ""}" id="ch3Posy">
              ${renderPosy(posyPose)}
            </div>
          </div>
          <div class="tray-bar">${trayHtml}</div>
        </div>
      </div>
    `;

    stage.querySelectorAll("[data-hang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (sub !== "hang" || onTree.length >= 3) return;
        unlockAudio();
        sfx.pop();
        const spot = spots[onTree.length];
        onTree.push({ type: r.type, x: spot.x, y: spot.y, id: onTree.length });
        popWord("Yummy!", 50, 32);
        if (onTree.length < 3) {
          playVoice(r.hangVoice);
          draw();
        } else {
          // Posy steps out!
          posyAway = true;
          pipPose = "sneaky";
          sub = "eat";
          setCaption(r.posyLeaveText, r.posyLeaveVoice);
          draw();
          setTimeout(() => {
            if (state.chapter === 3 && sub === "eat") {
              setCaption(r.pipYumText, r.pipYumVoice);
            }
          }, 2300);
        }
      });
    });

    function eatOne() {
      if (sub !== "eat" || onTree.length === 0) return;
      unlockAudio();
      onTree.pop();
      pipPose = "munch";
      if (r.type === "choc" || r.type === "cane") pipCrumbs = true;
      sfx.crunch();
      popWord(r.type === "cane" ? "Chomp, chomp!" : "Crunch, munch!", 44, 34);
      if (onTree.length > 0) {
        playVoice("ch3_crunch");
        draw();
      } else if (roundIdx < 2) {
        // Posy returns surprised!
        sub = "returned";
        posyAway = false;
        posyPose = "surprised";
        pipPose = "sneaky";
        setCaption(r.returnText, r.returnVoice);
        draw();
      } else {
        // Round 3 finished: Pip gets a tummy ache!
        sub = "sickEnd";
        posyAway = false;
        posyPose = "surprised";
        pipPose = "sick";
        sfx.rumble();
        popWord("Grumble... 😣", 36, 42);
        setCaption("Oh no! Pip ate ALL the decorations and now his tummy hurts!", "ch3_pip_cane");
        state.completed.add(3);
        renderDots();
        draw();
        showNext("Chapter 4: Help Poor Pip →", () => goChapter(4));
      }
    }

    const nibbleBtn = document.getElementById("nibbleBtn");
    if (nibbleBtn) nibbleBtn.addEventListener("click", eatOne);
    document.getElementById("ch3Tree").addEventListener("click", eatOne);
    document.getElementById("ch3Pip").addEventListener("click", eatOne);

    const nextRoundBtn = document.getElementById("nextRoundBtn");
    if (nextRoundBtn) {
      nextRoundBtn.addEventListener("click", () => {
        unlockAudio();
        roundIdx++;
        sub = "hang";
        onTree = [];
        pipPose = "happy";
        posyPose = "happy";
        setCaption(`Let's hang the ${rounds[roundIdx].name.toLowerCase()}s on the tree!`, rounds[roundIdx].hangVoice);
        draw();
      });
    }
  }

  draw();
}

// ================= CHAPTER 4: POOR PIP'S TUMMY ACHE & A BIG CUDDLE =================
function renderChapter4() {
  const done = { water: false, rub: false, cuddle: false };
  setCaption("Poor Pip: “I'm sorry, Posy... I ate all the decorations.” Tap to help Posy care for Pip!", "ch4_intro");
  setTimeout(() => {
    if (state.chapter === 4 && !done.water && !done.rub && !done.cuddle) {
      playVoice("ch4_sorry");
    }
  }, 3600);

  function draw() {
    const allDone = done.water && done.rub && done.cuddle;
    const pipPose = done.cuddle ? "cuddle" : "sick";
    const posyPose = allDone ? "happy" : "caring";

    stage.innerHTML = `
      <div class="scene ch4-bg">
        <div class="chapter-badge">Chapter 4: Poor Pip's Tummy Ache &amp; A Big Cuddle</div>
        <div class="sofa-scene">
          <div class="sofa-stage">
            <div class="sofa-back"></div>
            <div class="sofa-chars ${done.cuddle ? "cuddling" : ""}">
              <div id="ch4Pip">${renderPip(pipPose)}</div>
              <div id="ch4Posy">${renderPosy(posyPose)}</div>
            </div>
          </div>

          <div class="care-bar">
            <button class="care-btn ${done.water ? "done" : "next-care"}" id="waterBtn" type="button">
              🥤 ${done.water ? "Warm Water ✓" : "1. Give Warm Water"}
            </button>
            <button class="care-btn ${done.rub ? "done" : done.water ? "next-care" : ""}" id="rubBtn" type="button">
              ✋ ${done.rub ? "Tummy Rub ✓" : "2. Rub Pip's Tummy"}
            </button>
            <button class="care-btn ${done.cuddle ? "done" : done.rub ? "next-care" : ""}" id="cuddleBtn" type="button">
              💛 ${done.cuddle ? "Big Cuddle ✓" : "3. Give a Big Cuddle"}
            </button>
          </div>
        </div>
      </div>
    `;

    function checkAll() {
      if (done.water && done.rub && done.cuddle) {
        state.completed.add(4);
        renderDots();
        setTimeout(() => {
          if (state.chapter === 4) {
            setCaption("Posy: “It's okay, Pip! Let's make decorations we can't eat!”", "ch4_done");
            sfx.celebrate();
            showNext("Chapter 5: Make Paper Crafts →", () => goChapter(5));
          }
        }, 1600);
      }
    }

    document.getElementById("waterBtn").addEventListener("click", () => {
      unlockAudio();
      done.water = true;
      sfx.sip();
      popWord("Sip, sip! 💧", 45, 34);
      setCaption("Sip, sip! Warm water helps Pip feel better.", "ch4_water");
      draw();
      checkAll();
    });

    const doRub = () => {
      unlockAudio();
      done.rub = true;
      sfx.warmChime();
      popWord("Rub, rub... better! ✨", 42, 42);
      setCaption("Rub, rub, rub! Pip's tummy feels much better!", "ch4_rub");
      draw();
      checkAll();
    };
    document.getElementById("rubBtn").addEventListener("click", doRub);
    document.getElementById("ch4Pip").addEventListener("click", doRub);

    const doCuddle = () => {
      unlockAudio();
      done.cuddle = true;
      sfx.warmChime();
      popWord("Big warm cuddle! 💛", 52, 28);
      setCaption("Posy gives Pip a big, warm cuddle!", "ch4_cuddle");
      draw();
      checkAll();
    };
    document.getElementById("cuddleBtn").addEventListener("click", doCuddle);
    document.getElementById("ch4Posy").addEventListener("click", doCuddle);
  }

  draw();
}

// ================= CHAPTER 5: MAKING PAPER DECORATIONS =================
function renderChapter5() {
  let step = "stars"; // 'stars' | 'paint' | 'chain' | 'done'
  const starColors = [
    { key: "pink", color: "#f06292", label: "Pink Star", voice: "ch5_pink_star" },
    { key: "blue", color: "#4fc3f7", label: "Blue Star", voice: "ch5_blue_star" },
    { key: "yellow", color: "#ffd54f", label: "Yellow Star", voice: "ch5_yellow_star" },
    { key: "green", color: "#66bb6a", label: "Green Star", voice: "ch5_green_star" },
  ];
  const paintItems = [
    { key: "b1", kind: "bell", label: "Red Bell", voice: "ch5_paint_bell" },
    { key: "f1", kind: "flake", label: "Snowflake", voice: "ch5_paint_flake" },
    { key: "b2", kind: "bell", label: "Gold Bell", voice: "ch5_paint_bell" },
    { key: "f2", kind: "flake", label: "Snowflake", voice: "ch5_paint_flake" },
  ];
  const chainStrips = [
    { key: "c1", color: "#e74c3c", label: "Red Link" },
    { key: "c2", color: "#ffd54f", label: "Yellow Link" },
    { key: "c3", color: "#4fc3f7", label: "Blue Link" },
    { key: "c4", color: "#66bb6a", label: "Green Link" },
  ];

  const doneStars = new Set();
  const donePaint = new Set();
  const doneChain = new Set();

  setCaption("Let's make pretty paper decorations! Tap the paper sheets to snip 4 bright stars!", "ch5_intro");

  function draw() {
    let banner = "✂️ Craft 1/3: Snip 4 Paper Stars!";
    let cardsHtml = "";

    if (step === "stars") {
      cardsHtml = starColors
        .map((s) => {
          const isDone = doneStars.has(s.key);
          return `
            <button class="craft-card ${isDone ? "done" : ""}" type="button" data-star="${s.key}">
              ${
                isDone
                  ? renderPaperStar(s.color)
                  : `<div style="width:66%;height:66%;border-radius:10px;background:${s.color};border:2.5px solid #231f20;display:grid;place-items:center;font-size:26px;">✂️</div>`
              }
              <span class="craft-label">${isDone ? s.label + " ✓" : "Snip " + s.label}</span>
            </button>
          `;
        })
        .join("");
    } else if (step === "paint") {
      banner = "🎨 Craft 2/3: Paint Paper Bells & Snowflakes!";
      cardsHtml = paintItems
        .map((p) => {
          const isDone = donePaint.has(p.key);
          return `
            <button class="craft-card ${isDone ? "done" : ""}" type="button" data-paint="${p.key}">
              ${p.kind === "bell" ? renderPaperBell(isDone) : renderPaperFlake(isDone)}
              <span class="craft-label">${isDone ? p.label + " ✓" : "🎨 Paint " + p.label}</span>
            </button>
          `;
        })
        .join("");
    } else {
      banner = step === "done" ? "🎉 All Paper Decorations Ready!" : "🔗 Craft 3/3: Link a Paper Chain!";
      cardsHtml = chainStrips
        .map((c) => {
          const isDone = doneChain.has(c.key);
          return `
            <button class="craft-card ${isDone ? "done" : ""}" type="button" data-chain="${c.key}">
              <svg viewBox="0 0 80 80" class="prop-svg">
                ${
                  isDone
                    ? `<ellipse cx="40" cy="40" rx="28" ry="18" fill="none" stroke="${c.color}" stroke-width="11"/><ellipse cx="40" cy="40" rx="28" ry="18" fill="none" stroke="#231f20" stroke-width="2.2"/>`
                    : `<rect x="14" y="28" width="52" height="24" rx="6" fill="${c.color}" stroke="#231f20" stroke-width="2.4"/>`
                }
              </svg>
              <span class="craft-label">${isDone ? "Linked! ✓" : "Link " + c.label}</span>
            </button>
          `;
        })
        .join("");
    }

    stage.innerHTML = `
      <div class="scene ch5-bg">
        <div class="chapter-badge">Chapter 5: Making Paper Decorations</div>
        <div class="craft-scene">
          <div class="craft-top">
            ${renderPip(step === "done" ? "happy" : "craft")}
            <div class="craft-banner">${banner}</div>
            ${renderPosy(step === "done" ? "twirl" : "craft")}
          </div>
          <div class="craft-table">${cardsHtml}</div>
        </div>
      </div>
    `;

    stage.querySelectorAll("[data-star]").forEach((btn) => {
      btn.addEventListener("click", () => {
        unlockAudio();
        const k = btn.dataset.star;
        if (doneStars.has(k)) return;
        doneStars.add(k);
        const item = starColors.find((s) => s.key === k);
        sfx.snip();
        popWord("Snip, snip! ✂️", 50, 38);
        playVoice(item.voice);
        if (doneStars.size === 4) {
          step = "paint";
          setTimeout(() => setCaption("Now tap to paint paper bells and snowflakes!", "ch5_paint_prompt"), 1000);
        }
        draw();
      });
    });

    stage.querySelectorAll("[data-paint]").forEach((btn) => {
      btn.addEventListener("click", () => {
        unlockAudio();
        const k = btn.dataset.paint;
        if (donePaint.has(k)) return;
        donePaint.add(k);
        const item = paintItems.find((p) => p.key === k);
        sfx.brush();
        popWord("Swish, swish! 🎨", 50, 38);
        playVoice(item.voice);
        if (donePaint.size === 4) {
          step = "chain";
          setTimeout(() => setCaption("Now tap the paper strips to make a colourful paper chain!", "ch5_chain_prompt"), 1000);
        }
        draw();
      });
    });

    stage.querySelectorAll("[data-chain]").forEach((btn) => {
      btn.addEventListener("click", () => {
        unlockAudio();
        const k = btn.dataset.chain;
        if (doneChain.has(k)) return;
        doneChain.add(k);
        sfx.pop();
        popWord("Link, link! 🔗", 50, 38);
        if (doneChain.size < 4) {
          playVoice("ch5_chain_link");
        } else {
          step = "done";
          sfx.celebrate();
          setCaption("Hooray! Pretty paper decorations we can't eat!", "ch5_done");
          state.completed.add(5);
          renderDots();
          showNext("Chapter 6: Light Up the Tree →", () => goChapter(6));
        }
        draw();
      });
    });
  }

  draw();
}

// ================= CHAPTER 6: LIGHT UP THE TREE & CHRISTMAS PARTY =================
function renderChapter6() {
  const decoItems = [
    { id: "pink", type: "star-pink", label: "Pink Star", x: 132, y: 170 },
    { id: "blue", type: "star-blue", label: "Blue Star", x: 206, y: 168 },
    { id: "yellow", type: "star-yellow", label: "Yellow Star", x: 112, y: 230 },
    { id: "green", type: "star-green", label: "Green Star", x: 224, y: 232 },
    { id: "bell", type: "bell", label: "Paper Bell", x: 150, y: 266 },
    { id: "chain", type: "chain", label: "Paper Chain", x: 194, y: 266 },
  ];

  let placed = new Set();
  let lit = false;
  let pipInBox = false;
  let posyTwirl = false;

  setCaption("Let's hang our pretty paper decorations on the Christmas tree!", "ch6_intro");

  function iconFor(item) {
    if (item.type === "star-pink") return renderPaperStar("#f06292");
    if (item.type === "star-blue") return renderPaperStar("#4fc3f7");
    if (item.type === "star-yellow") return renderPaperStar("#ffd54f");
    if (item.type === "star-green") return renderPaperStar("#66bb6a");
    if (item.type === "bell") return renderPaperBell(true);
    return `<svg viewBox="0 0 80 80" class="prop-svg"><ellipse cx="26" cy="40" rx="16" ry="11" fill="none" stroke="#e74c3c" stroke-width="8"/><ellipse cx="52" cy="40" rx="16" ry="11" fill="none" stroke="#ffd54f" stroke-width="8"/></svg>`;
  }

  function draw() {
    const allHung = placed.size === decoItems.length;
    const papersOnTree = decoItems
      .filter((d) => placed.has(d.id) && d.type !== "chain")
      .map((d) => ({ type: d.type, x: d.x, y: d.y }));
    if (placed.has("bell")) papersOnTree.push({ type: "flake", x: 196, y: 268 });

    let bottomBar = "";
    if (!allHung) {
      bottomBar = decoItems
        .map(
          (d) => `
          <button class="tray-item ${placed.has(d.id) ? "used" : "highlight"}" type="button" data-deco="${d.id}">
            ${iconFor(d)}
            <span>${d.label}</span>
          </button>
        `
        )
        .join("");
    } else if (!lit) {
      bottomBar = `
        <button class="tray-item highlight" id="tapStarCta" type="button">
          ⭐ Tap the Golden Star at the Top!
        </button>
      `;
    } else {
      const playing = isMusicPlaying();
      const song = getSong();
      bottomBar = `
        <button class="music-pill" id="songJingleBtn" type="button">${playing && song === "jingle" ? "🎵 Jingle Bells (Playing)" : "🎵 Jingle Bells"}</button>
        <button class="music-pill" id="songWishBtn" type="button">${playing && song === "wish" ? "🎶 Merry Christmas (Playing)" : "🎶 We Wish You..."}</button>
        <button class="music-pill" id="boxPlayBtn" type="button">📦 ${pipInBox ? "Pip Jump Out!" : "Pip in Box!"}</button>
      `;
    }

    stage.innerHTML = `
      <div class="scene living-bg ${lit ? "eve-glow" : ""}">
        <div class="chapter-badge">Chapter 6: ${lit ? "Merry Christmas Party! 🎄" : "Light Up the Tree!"}</div>
        ${lit ? makeSnowLayer(28) : ""}

        <div class="snow-window" id="snowWindow" title="Tap the snowy window!">
          ${makeSnowLayer(10)}
        </div>

        <div class="room-stage">
          <div class="room-main">
            <div class="room-char" id="ch6Pip">
              ${renderPip(pipInBox ? "box" : lit ? "jump" : "happy")}
            </div>

            <div class="tree-wrap" id="ch6Tree">
              ${
                allHung && !lit
                  ? `<button class="star-btn-top" id="topStarBtn" type="button" aria-label="Put golden star on top">
                      <svg viewBox="0 0 60 60" width="46" height="46"><polygon points="${starPoints(30, 30, 24, 11)}" fill="#ffd54f" stroke="#231f20" stroke-width="2.5"/></svg>
                    </button>`
                  : ""
              }
              ${renderChristmasTree({
                lit,
                showStar: lit,
                showPaperChain: placed.has("chain"),
                papers: papersOnTree,
              })}
              ${
                lit
                  ? `<div style="display:flex;gap:8px;margin-top:-18px;z-index:9;">
                      <span style="font-size:28px;">🎁</span>
                      <span style="font-size:32px;">🎁</span>
                      <span style="font-size:28px;">🎁</span>
                    </div>`
                  : ""
              }
            </div>

            <div class="room-char ${posyTwirl ? "twirl-anim" : ""}" id="ch6Posy">
              ${renderPosy(lit ? "twirl" : "happy")}
            </div>
          </div>

          <div class="tray-bar">${bottomBar}</div>
        </div>
      </div>
    `;

    stage.querySelectorAll("[data-deco]").forEach((btn) => {
      btn.addEventListener("click", () => {
        unlockAudio();
        const id = btn.dataset.deco;
        if (placed.has(id)) return;
        placed.add(id);
        sfx.pop();
        popWord("Pretty! ✨", 50, 34);
        if (placed.size < decoItems.length) {
          playVoice("ch6_hang_paper");
        } else {
          setCaption("Now tap the big golden star at the top of the tree!", "ch6_star_prompt");
        }
        draw();
      });
    });

    function lightUp() {
      if (lit || !allHung) return;
      unlockAudio();
      lit = true;
      pipInBox = true;
      sfx.celebrate();
      startMusic("jingle");
      popWord("Merry Christmas! ⭐🎄", 50, 26);
      setCaption("Merry Christmas, Pip and Posy! Tap Pip, Posy, the box, or the snowy window to play!", "ch6_party");
      state.completed.add(6);
      renderDots();
      draw();
      showNext("🔄 Read Again", () => goChapter(1));
    }

    const topStarBtn = document.getElementById("topStarBtn");
    if (topStarBtn) topStarBtn.addEventListener("click", lightUp);
    const tapStarCta = document.getElementById("tapStarCta");
    if (tapStarCta) tapStarCta.addEventListener("click", lightUp);

    document.getElementById("ch6Pip").addEventListener("click", () => {
      if (!lit) return;
      unlockAudio();
      pipInBox = !pipInBox;
      sfx.pop();
      popWord(pipInBox ? "Peekaboo! 📦" : "Hooray! 🐰", 32, 34);
      playVoice("ch6_box");
      draw();
    });

    document.getElementById("ch6Posy").addEventListener("click", () => {
      if (!lit) return;
      unlockAudio();
      posyTwirl = true;
      sfx.warmChime();
      popWord("Wheee! 🐭✨", 68, 34);
      playVoice("ch6_twirl");
      draw();
      setTimeout(() => { posyTwirl = false; }, 750);
    });

    document.getElementById("ch6Tree").addEventListener("click", () => {
      if (!lit) return;
      unlockAudio();
      sfx.jingle();
      popWord("Jingle, jingle! 🔔", 50, 30);
      playVoice("ch6_jingle");
    });

    document.getElementById("snowWindow").addEventListener("click", () => {
      unlockAudio();
      sfx.warmChime();
      popWord("Pretty snow! ❄️", 18, 28);
      playVoice("ch6_snow");
    });

    const jBtn = document.getElementById("songJingleBtn");
    if (jBtn) {
      jBtn.addEventListener("click", () => {
        if (isMusicPlaying() && getSong() === "jingle") stopMusic();
        else startMusic("jingle");
        draw();
      });
    }
    const wBtn = document.getElementById("songWishBtn");
    if (wBtn) {
      wBtn.addEventListener("click", () => {
        if (isMusicPlaying() && getSong() === "wish") stopMusic();
        else startMusic("wish");
        draw();
      });
    }
    const bBtn = document.getElementById("boxPlayBtn");
    if (bBtn) {
      bBtn.addEventListener("click", () => {
        unlockAudio();
        pipInBox = !pipInBox;
        sfx.pop();
        popWord(pipInBox ? "Peekaboo! 📦" : "Hooray! 🐰", 32, 34);
        playVoice("ch6_box");
        draw();
      });
    }
  }

  draw();
}

// ================= ROUTER =================
function goChapter(n) {
  stopVoice();
  if (n !== 6) stopMusic();
  hideNext();
  state.chapter = n;
  renderDots();

  if (n === 0) renderSplash();
  else if (n === 1) renderChapter1();
  else if (n === 2) renderChapter2();
  else if (n === 3) renderChapter3();
  else if (n === 4) renderChapter4();
  else if (n === 5) renderChapter5();
  else if (n === 6) renderChapter6();
}

// Boot
renderDots();
goChapter(0);
