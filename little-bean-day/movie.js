// Continuous 60fps animated picture-book cinema engine + gentle procedural Web Audio score
(function () {
  const W = 1000;
  const H = 720;
  const CROSSFADE_SEC = 0.65;

  // Exact ffprobe durations (seconds) + natural visual breathing holds (1.4s - 1.8s; 3.2s on p24 ending card)
  const SCENE_PLAN = [
    { id: "cover", audioDur: 3.072, hold: 1.40, mood: "morning", display: "幼儿园好好玩 · 小豆子的一天" },
    { id: "p01",   audioDur: 3.432, hold: 1.50, mood: "morning", display: "早上好！宝贝们，起床啦——" },
    { id: "p02",   audioDur: 3.528, hold: 1.50, mood: "morning", display: "听到妈妈的声音，小豆子们起床了。" },
    { id: "p03",   audioDur: 2.280, hold: 1.65, mood: "morning", display: "先洗脸，后做操，" },
    { id: "p04",   audioDur: 1.872, hold: 1.65, mood: "morning", display: "再来帮忙做家务。" },
    { id: "p05",   audioDur: 2.136, hold: 1.60, mood: "morning", display: "早饭香，要吃好，" },
    { id: "p06",   audioDur: 2.160, hold: 1.55, mood: "morning", display: "吃饱饭，上学校。" },
    { id: "p07",   audioDur: 2.040, hold: 1.65, mood: "kindergarten", display: "过马路，要小心，" },
    { id: "p08",   audioDur: 1.992, hold: 1.55, mood: "kindergarten", display: "幼儿园，我来啦。" },
    { id: "p09",   audioDur: 1.848, hold: 1.75, mood: "kindergarten", display: "幼儿园里朋友多，" },
    { id: "p10",   audioDur: 1.896, hold: 1.65, mood: "kindergarten", display: "老师漂亮又可爱。" },
    { id: "p11",   audioDur: 1.992, hold: 1.60, mood: "kindergarten", display: "高高兴兴吃午饭，" },
    { id: "p12",   audioDur: 1.920, hold: 1.70, mood: "nap",          display: "安安静静睡午觉。" },
    { id: "p13",   audioDur: 3.216, hold: 1.65, mood: "kindergarten", display: "睡醒觉，荡秋千，玩滑水……" },
    { id: "p14",   audioDur: 2.400, hold: 1.60, mood: "evening",      display: "傍晚到了，该放学啦。" },
    { id: "p15",   audioDur: 3.720, hold: 1.50, mood: "evening",      display: "爸爸来接小豆子们，路上要买好吃的，" },
    { id: "p16",   audioDur: 4.128, hold: 1.50, mood: "evening",      display: "早餐面包样式多，你拿一袋，我拿一盒。" },
    { id: "p17",   audioDur: 2.088, hold: 1.65, mood: "evening",      display: "回到家，先洗澡，" },
    { id: "p18",   audioDur: 2.136, hold: 1.55, mood: "evening",      display: "洗干净，吃晚饭——" },
    { id: "p19",   audioDur: 3.000, hold: 1.55, mood: "evening",      display: "晚饭真好吃，饭后聊聊天，" },
    { id: "p20",   audioDur: 1.776, hold: 1.70, mood: "evening",      display: "开开心心玩一会儿……" },
    { id: "p21",   audioDur: 2.904, hold: 1.60, mood: "bedtime",      display: "时间到了，该上床睡觉啦。" },
    { id: "p22",   audioDur: 1.968, hold: 1.60, mood: "bedtime",      display: "爸爸妈妈，晚安！" },
    { id: "p23",   audioDur: 2.592, hold: 1.80, mood: "bedtime",      display: "很快，小豆子们睡着了。" },
    { id: "p24",   audioDur: 4.416, hold: 3.60, mood: "lullaby",      display: "呼——呼——呼——呼——" }
  ];

  // Build cumulative timeline
  let totalDuration = 0;
  const TIMELINE = SCENE_PLAN.map((s, idx) => {
    const dur = s.audioDur + s.hold;
    const start = totalDuration;
    totalDuration += dur;
    return Object.assign({}, s, { index: idx, dur, start, end: totalDuration, file: "audio/" + s.id + ".mp3" });
  });

  // Load narration.json to guarantee 100% synced display text
  fetch("narration.json")
    .then(r => (r.ok ? r.json() : null))
    .then(list => {
      if (!Array.isArray(list)) return;
      const byId = {};
      list.forEach(item => { byId[item.id] = item; });
      TIMELINE.forEach(s => {
        if (byId[s.id]) {
          s.display = byId[s.id].display;
          s.file = byId[s.id].file;
        }
      });
    })
    .catch(() => {});

  // DOM refs
  const canvas = document.getElementById("movieCanvas");
  const ctx = canvas.getContext("2d");
  const startOverlay = document.getElementById("startOverlay");
  const endOverlay = document.getElementById("endOverlay");
  const startBtn = document.getElementById("startBtn");
  const replayBtn = document.getElementById("replayBtn");
  const playPauseBtn = document.getElementById("playPauseBtn");
  const restartBtn = document.getElementById("restartBtn");
  const soundBtn = document.getElementById("soundBtn");
  const playerBar = document.getElementById("playerBar");
  const progressTrack = document.getElementById("progressTrack");
  const progressFill = document.getElementById("progressFill");
  const progressThumb = document.getElementById("progressThumb");
  const timeLabel = document.getElementById("timeLabel");

  // Offscreen buffers for crisp 2x DPR & smooth crossfades
  const bufA = document.createElement("canvas");
  const bufB = document.createElement("canvas");
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  function resizeCanvas() {
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    bufA.width = canvas.width;
    bufA.height = canvas.height;
    bufB.width = canvas.width;
    bufB.height = canvas.height;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // Playback state
  let mode = "cover"; // "cover" | "playing" | "paused" | "ended"
  let movieTime = 0;
  let lastFrameTs = 0;
  let coverIdleTime = 0;
  let muted = false;
  let lastAudioSceneIdx = -1;
  let currentAudio = null;
  const audioCache = new Map();
  let dimTimer = null;

  // Gentle procedural Web Audio BGM (music-box + warm pad)
  let audioCtx = null;
  let bgmGain = null;
  let bgmNextNoteTime = 0;
  let bgmStep = 0;

  const MOOD_SCALES = {
    morning:      { notes: [523.25, 659.25, 783.99, 659.25, 587.33, 783.99, 880.00, 783.99], tempo: 0.48, vol: 0.065 },
    kindergarten: { notes: [523.25, 587.33, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33], tempo: 0.38, vol: 0.065 },
    nap:          { notes: [440.00, 523.25, 659.25, 523.25, 392.00, 493.88, 587.33, 493.88], tempo: 0.85, vol: 0.042 },
    evening:      { notes: [440.00, 523.25, 587.33, 659.25, 523.25, 440.00, 392.00, 440.00], tempo: 0.58, vol: 0.058 },
    bedtime:      { notes: [392.00, 493.88, 587.33, 493.88, 349.23, 440.00, 523.25, 440.00], tempo: 0.78, vol: 0.045 },
    lullaby:      { notes: [392.00, 440.00, 523.25, 440.00, 392.00, 329.63, 392.00, 329.63], tempo: 0.96, vol: 0.032 }
  };

  function ensureAudioCtx() {
    if (audioCtx) {
      if (audioCtx.state === "suspended") audioCtx.resume().catch(() => {});
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audioCtx = new AC();
    bgmGain = audioCtx.createGain();
    bgmGain.gain.value = muted ? 0 : 0.06;
    bgmGain.connect(audioCtx.destination);
    bgmNextNoteTime = audioCtx.currentTime + 0.1;
  }

  function scheduleBgm(mood, fadeFactor) {
    if (!audioCtx || !bgmGain || mode !== "playing" || muted) return;
    const cfg = MOOD_SCALES[mood] || MOOD_SCALES.morning;
    const now = audioCtx.currentTime;
    if (bgmNextNoteTime < now - 0.5) bgmNextNoteTime = now + 0.05;

    while (bgmNextNoteTime < now + 0.25) {
      const freq = cfg.notes[bgmStep % cfg.notes.length];
      const osc = audioCtx.createOscillator();
      const noteGain = audioCtx.createGain();
      osc.type = (mood === "bedtime" || mood === "lullaby" || mood === "nap") ? "sine" : "triangle";
      osc.frequency.setValueAtTime(freq, bgmNextNoteTime);

      const peak = cfg.vol * (fadeFactor !== undefined ? fadeFactor : 1);
      noteGain.gain.setValueAtTime(0.0001, bgmNextNoteTime);
      noteGain.gain.linearRampToValueAtTime(peak, bgmNextNoteTime + 0.03);
      noteGain.gain.exponentialRampToValueAtTime(0.0001, bgmNextNoteTime + cfg.tempo * 1.45);

      osc.connect(noteGain);
      noteGain.connect(bgmGain);
      osc.start(bgmNextNoteTime);
      osc.stop(bgmNextNoteTime + cfg.tempo * 1.5);

      bgmStep++;
      bgmNextNoteTime += cfg.tempo;
    }
  }

  function getAudioEl(scene) {
    if (!audioCache.has(scene.id)) {
      const a = new Audio();
      a.preload = "auto";
      a.src = scene.file;
      audioCache.set(scene.id, a);
    }
    return audioCache.get(scene.id);
  }

  function preloadNext(idx) {
    if (idx + 1 < TIMELINE.length) {
      const a = getAudioEl(TIMELINE[idx + 1]);
      if (a.readyState === 0) a.load();
    }
  }

  function stopNarration() {
    if (currentAudio) {
      try { currentAudio.pause(); } catch (e) {}
      currentAudio = null;
    }
  }

  function triggerNarrationForScene(scene, offsetInScene) {
    if (muted || mode !== "playing") return;
    stopNarration();
    const a = getAudioEl(scene);
    a.muted = muted;
    a.volume = 1.0;
    try {
      a.currentTime = Math.min(Math.max(0, offsetInScene || 0), Math.max(0, scene.audioDur - 0.1));
      const prom = a.play();
      if (prom && typeof prom.catch === "function") prom.catch(() => {});
      currentAudio = a;
    } catch (e) {}
    preloadNext(scene.index);
  }

  function getSceneAt(t) {
    const clamped = Math.max(0, Math.min(totalDuration - 0.0001, t));
    for (let i = 0; i < TIMELINE.length; i++) {
      if (clamped < TIMELINE[i].end || i === TIMELINE.length - 1) {
        return TIMELINE[i];
      }
    }
    return TIMELINE[0];
  }

  function formatTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    const m = Math.floor(s / 60);
    const r = s % 60;
    return m + ":" + (r < 10 ? "0" : "") + r;
  }

  function updateUI() {
    const pct = Math.max(0, Math.min(100, (movieTime / totalDuration) * 100));
    progressFill.style.width = pct.toFixed(2) + "%";
    progressThumb.style.left = pct.toFixed(2) + "%";
    progressTrack.setAttribute("aria-valuenow", Math.round(pct));
    timeLabel.textContent = formatTime(movieTime) + " / " + formatTime(totalDuration);
    playPauseBtn.textContent = mode === "playing" ? "⏸" : "▶";
    soundBtn.textContent = muted ? "🔇" : "🔊";
    soundBtn.classList.toggle("muted", muted);
    startOverlay.classList.toggle("hidden", mode !== "cover");
    endOverlay.classList.toggle("hidden", mode !== "ended");
  }

  function resetDimTimer() {
    playerBar.classList.remove("dimmed");
    if (dimTimer) clearTimeout(dimTimer);
    if (mode === "playing") {
      dimTimer = setTimeout(() => {
        if (mode === "playing") playerBar.classList.add("dimmed");
      }, 3200);
    }
  }

  function startMovie() {
    ensureAudioCtx();
    mode = "playing";
    movieTime = 0;
    lastAudioSceneIdx = -1;
    lastFrameTs = performance.now();
    resetDimTimer();
    updateUI();
  }

  function togglePlayPause() {
    if (mode === "cover" || mode === "ended") {
      startMovie();
      return;
    }
    if (mode === "playing") {
      mode = "paused";
      if (currentAudio) { try { currentAudio.pause(); } catch (e) {} }
      playerBar.classList.remove("dimmed");
    } else {
      ensureAudioCtx();
      mode = "playing";
      lastFrameTs = performance.now();
      const s = getSceneAt(movieTime);
      const localT = movieTime - s.start;
      if (!muted && localT < s.audioDur - 0.15) {
        triggerNarrationForScene(s, localT);
      }
      resetDimTimer();
    }
    updateUI();
  }

  function seekToTime(targetSec) {
    movieTime = Math.max(0, Math.min(totalDuration - 0.01, targetSec));
    if (mode === "cover" || mode === "ended") {
      mode = "paused";
    }
    const s = getSceneAt(movieTime);
    lastAudioSceneIdx = s.index;
    stopNarration();
    if (mode === "playing" && !muted && (movieTime - s.start) < s.audioDur - 0.15) {
      triggerNarrationForScene(s, movieTime - s.start);
    }
    updateUI();
  }

  // Render a single scene onto a target buffer with gentle subtle camera motion
  function renderSceneTo(targetCanvas, scene, localT) {
    const g = targetCanvas.getContext("2d");
    const p = Math.max(0, Math.min(1, localT / scene.dur));
    g.save();
    g.setTransform(dpr, 0, 0, dpr, 0, 0);
    g.clearRect(0, 0, W, H);

    // Subtle cinema breathing/drift (1.00 -> 1.018 zoom) except cover idle
    if (scene.id !== "cover") {
      const zoom = 1 + p * 0.018;
      const panX = (scene.index % 2 === 0 ? 1 : -1) * (p - 0.5) * 8;
      g.translate(W / 2 + panX, H / 2);
      g.scale(zoom, zoom);
      g.translate(-W / 2, -H / 2);
    }

    const fn = window.SCENES[scene.id];
    if (fn) {
      fn(g, localT, p, W, H, scene.display);
    }
    g.restore();
  }

  function renderFrame() {
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (mode === "cover") {
      renderSceneTo(bufA, TIMELINE[0], coverIdleTime);
      ctx.drawImage(bufA, 0, 0);
      return;
    }

    const scene = getSceneAt(movieTime);
    const localT = movieTime - scene.start;
    renderSceneTo(bufA, scene, localT);
    ctx.drawImage(bufA, 0, 0);

    // Smooth crossfade from previous scene during the first CROSSFADE_SEC of each new scene
    if (scene.index > 0 && localT < CROSSFADE_SEC) {
      const prev = TIMELINE[scene.index - 1];
      const alpha = 1 - localT / CROSSFADE_SEC;
      renderSceneTo(bufB, prev, prev.dur + localT);
      ctx.save();
      ctx.globalAlpha = alpha * alpha;
      ctx.drawImage(bufB, 0, 0);
      ctx.restore();
    }
  }

  function tick(ts) {
    if (!lastFrameTs) lastFrameTs = ts;
    const dt = Math.min(0.08, Math.max(0, (ts - lastFrameTs) / 1000));
    lastFrameTs = ts;

    if (mode === "cover") {
      coverIdleTime += dt;
    } else if (mode === "playing") {
      movieTime += dt;
      if (movieTime >= totalDuration) {
        movieTime = totalDuration;
        mode = "ended";
        stopNarration();
        playerBar.classList.remove("dimmed");
        updateUI();
      } else {
        const scene = getSceneAt(movieTime);
        if (scene.index !== lastAudioSceneIdx) {
          lastAudioSceneIdx = scene.index;
          triggerNarrationForScene(scene, movieTime - scene.start);
        }
        // Fade out BGM gently on p24 ending card
        let fade = 1;
        if (scene.id === "p24") {
          const p24Progress = (movieTime - scene.start) / scene.dur;
          fade = Math.max(0, 1 - Math.max(0, (p24Progress - 0.35) / 0.65));
        }
        scheduleBgm(scene.mood, fade);
        updateUI();
      }
    }

    renderFrame();
    requestAnimationFrame(tick);
  }

  // Control listeners (ONLY on player buttons & progress bar — ZERO listeners on canvas!)
  startBtn.addEventListener("click", startMovie);
  replayBtn.addEventListener("click", startMovie);
  playPauseBtn.addEventListener("click", togglePlayPause);
  restartBtn.addEventListener("click", startMovie);
  soundBtn.addEventListener("click", () => {
    muted = !muted;
    if (bgmGain && audioCtx) {
      bgmGain.gain.setTargetAtTime(muted ? 0 : 0.06, audioCtx.currentTime, 0.08);
    }
    if (muted) {
      stopNarration();
    } else if (mode === "playing") {
      const s = getSceneAt(movieTime);
      const localT = movieTime - s.start;
      if (localT < s.audioDur - 0.15) triggerNarrationForScene(s, localT);
    }
    updateUI();
  });

  progressTrack.addEventListener("click", (e) => {
    const rect = progressTrack.getBoundingClientRect();
    const frac = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    seekToTime(frac * totalDuration);
  });

  document.addEventListener("mousemove", resetDimTimer, { passive: true });
  document.addEventListener("touchstart", resetDimTimer, { passive: true });

  // Expose minimal verification API
  window.__MOVIE__ = {
    getState: () => ({
      mode,
      movieTime,
      totalDuration,
      sceneId: getSceneAt(movieTime).id,
      sceneIndex: getSceneAt(movieTime).index,
      sceneCount: TIMELINE.length
    }),
    seekToScene: (id, progress) => {
      const s = TIMELINE.find(x => x.id === id);
      if (!s) return false;
      mode = "paused";
      stopNarration();
      movieTime = s.start + s.dur * (progress || 0.45);
      lastAudioSceneIdx = s.index;
      updateUI();
      renderFrame();
      return true;
    },
    showEnding: () => {
      mode = "ended";
      stopNarration();
      movieTime = totalDuration;
      updateUI();
      renderFrame();
    }
  };

  updateUI();
  requestAnimationFrame(tick);
})();
