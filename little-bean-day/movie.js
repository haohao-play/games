// Continuous 60fps animated picture-book cinema engine + Web Audio narration & gentle BGM
(function () {
  const W = 1000;
  const H = 720;
  const CROSSFADE_SEC = 0.65;

  // Exact ffprobe durations (seconds) + natural visual breathing holds (1.4s - 1.8s; 3.6s on p24 ending card)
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

  // Build cumulative timeline with explicit audio file paths ready immediately
  let totalDuration = 0;
  const TIMELINE = SCENE_PLAN.map((s, idx) => {
    const dur = s.audioDur + s.hold;
    const start = totalDuration;
    totalDuration += dur;
    return {
      index: idx,
      id: s.id,
      audioDur: s.audioDur,
      hold: s.hold,
      dur: dur,
      start: start,
      end: totalDuration,
      mood: s.mood,
      display: s.display,
      file: "audio/" + s.id + ".mp3"
    };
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
          if (byId[s.id].display) s.display = byId[s.id].display;
          if (byId[s.id].file) s.file = byId[s.id].file;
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
  let dimTimer = null;

  // Bulletproof Web Audio engine (single unlocked AudioContext for BOTH BGM and all 25 narration clips)
  // + single unlocked <audio> fallback for environments where decodeAudioData is unavailable.
  let audioCtx = null;
  let bgmGain = null;
  let narrationGain = null;
  let bgmNextNoteTime = 0;
  let bgmStep = 0;
  let audioUnlocked = false;

  let currentBufferSource = null;
  let narrationToken = 0;
  const rawBufferCache = new Map();     // id -> Promise<ArrayBuffer>
  const decodedBufferCache = new Map(); // id -> Promise<AudioBuffer>
  const playedScenes = [];

  // Single reusable fallback <audio> element (never create per-scene Audio elements)
  const fallbackAudio = new Audio();
  fallbackAudio.preload = "auto";
  fallbackAudio.setAttribute("playsinline", "");
  fallbackAudio.setAttribute("webkit-playsinline", "");
  let fallbackUnlocked = false;
  const SILENT_WAV = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

  const MOOD_SCALES = {
    morning:      { notes: [523.25, 659.25, 783.99, 659.25, 587.33, 783.99, 880.00, 783.99], tempo: 0.48, vol: 0.065 },
    kindergarten: { notes: [523.25, 587.33, 659.25, 783.99, 880.00, 783.99, 659.25, 587.33], tempo: 0.38, vol: 0.065 },
    nap:          { notes: [440.00, 523.25, 659.25, 523.25, 392.00, 493.88, 587.33, 493.88], tempo: 0.85, vol: 0.042 },
    evening:      { notes: [440.00, 523.25, 587.33, 659.25, 523.25, 440.00, 392.00, 440.00], tempo: 0.58, vol: 0.058 },
    bedtime:      { notes: [392.00, 493.88, 587.33, 493.88, 349.23, 440.00, 523.25, 440.00], tempo: 0.78, vol: 0.045 },
    lullaby:      { notes: [392.00, 440.00, 523.25, 440.00, 392.00, 329.63, 392.00, 329.63], tempo: 0.96, vol: 0.032 }
  };

  function setIosPlayback() {
    try {
      if (navigator.audioSession && navigator.audioSession.type !== "playback") {
        navigator.audioSession.type = "playback";
      }
    } catch (e) {}
  }

  function ensureAudioCtx() {
    setIosPlayback();
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) {
      if (!audioCtx) {
        audioCtx = new AC();
        bgmGain = audioCtx.createGain();
        bgmGain.gain.value = muted ? 0 : 0.06;
        bgmGain.connect(audioCtx.destination);
        narrationGain = audioCtx.createGain();
        narrationGain.gain.value = muted ? 0 : 1.0;
        narrationGain.connect(audioCtx.destination);
        bgmNextNoteTime = audioCtx.currentTime + 0.1;
      }
      if (audioCtx.state === "suspended") {
        audioCtx.resume().catch(() => {});
      }
      if (!audioUnlocked) {
        audioUnlocked = true;
        try {
          const silentBuf = audioCtx.createBuffer(1, 1, 22050);
          const s = audioCtx.createBufferSource();
          s.buffer = silentBuf;
          s.connect(audioCtx.destination);
          s.start(0);
        } catch (e) {}
      }
    }
    if (!fallbackUnlocked) {
      fallbackUnlocked = true;
      try {
        fallbackAudio.src = SILENT_WAV;
        const p = fallbackAudio.play();
        if (p && typeof p.then === "function") {
          p.then(() => { try { fallbackAudio.pause(); } catch (e) {} }).catch(() => {});
        }
      } catch (e) {}
    }
  }

  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && mode === "playing" && audioCtx && audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }
  });

  function fetchRawAudio(scene) {
    if (!rawBufferCache.has(scene.id)) {
      const p = fetch(scene.file)
        .then(res => {
          if (!res.ok) throw new Error("HTTP " + res.status);
          return res.arrayBuffer();
        })
        .catch(err => {
          rawBufferCache.delete(scene.id);
          throw err;
        });
      rawBufferCache.set(scene.id, p);
    }
    return rawBufferCache.get(scene.id);
  }

  function decodeAudioDataCompat(ctxObj, arrayBuf) {
    const copy = arrayBuf.slice(0);
    return new Promise((resolve, reject) => {
      try {
        const res = ctxObj.decodeAudioData(copy, resolve, reject);
        if (res && typeof res.then === "function") {
          res.then(resolve, reject);
        }
      } catch (err) {
        reject(err);
      }
    });
  }

  function getDecodedBuffer(scene) {
    if (!audioCtx) return Promise.reject(new Error("no AudioContext"));
    if (!decodedBufferCache.has(scene.id)) {
      const p = fetchRawAudio(scene)
        .then(ab => decodeAudioDataCompat(audioCtx, ab))
        .catch(err => {
          decodedBufferCache.delete(scene.id);
          throw err;
        });
      decodedBufferCache.set(scene.id, p);
    }
    return decodedBufferCache.get(scene.id);
  }

  function preloadAhead(idx) {
    for (let k = 1; k <= 3; k++) {
      if (idx + k < TIMELINE.length) {
        const nextScene = TIMELINE[idx + k];
        if (audioCtx) {
          getDecodedBuffer(nextScene).catch(() => {});
        } else {
          fetchRawAudio(nextScene).catch(() => {});
        }
      }
    }
  }

  // Warm the first 4 clips' raw bytes immediately on page load so start is instant
  for (let i = 0; i < Math.min(4, TIMELINE.length); i++) {
    fetchRawAudio(TIMELINE[i]).catch(() => {});
  }

  function scheduleBgm(mood, fadeFactor) {
    if (!audioCtx || !bgmGain || mode !== "playing" || muted) return;
    if (audioCtx.state !== "running") return;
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

  function stopNarration() {
    narrationToken++;
    if (currentBufferSource) {
      try { currentBufferSource.stop(); } catch (e) {}
      try { currentBufferSource.disconnect(); } catch (e) {}
      currentBufferSource = null;
    }
    try { fallbackAudio.pause(); } catch (e) {}
  }

  function playViaFallback(scene, offsetSec) {
    if (muted || mode !== "playing") return;
    try {
      fallbackAudio.pause();
      fallbackAudio.src = scene.file;
      fallbackAudio.muted = muted;
      fallbackAudio.volume = 1.0;
      fallbackAudio.currentTime = Math.max(0, Math.min(offsetSec || 0, Math.max(0, scene.audioDur - 0.1)));
      const p = fallbackAudio.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    } catch (e) {}
  }

  function triggerNarrationForScene(scene, offsetInScene) {
    if (muted || mode !== "playing") return;
    stopNarration();
    const myToken = narrationToken;
    const requestedOffset = Math.max(0, offsetInScene || 0);
    preloadAhead(scene.index);

    if (!audioCtx) {
      playViaFallback(scene, requestedOffset);
      return;
    }

    if (audioCtx.state === "suspended") {
      audioCtx.resume().catch(() => {});
    }

    getDecodedBuffer(scene)
      .then(buffer => {
        if (myToken !== narrationToken || mode !== "playing" || muted) return;
        // If narration just started near scene entry, play from 0 so first syllable isn't clipped
        const liveOffset = Math.max(0, movieTime - scene.start);
        const startOffset = requestedOffset < 0.25 && liveOffset < 0.85 ? 0 : Math.min(liveOffset, Math.max(0, buffer.duration - 0.08));
        if (startOffset >= buffer.duration - 0.05) return;

        const src = audioCtx.createBufferSource();
        src.buffer = buffer;
        src.connect(narrationGain);
        src.onended = () => {
          if (currentBufferSource === src) currentBufferSource = null;
        };
        currentBufferSource = src;
        playedScenes.push({ id: scene.id, index: scene.index, t: Number(movieTime.toFixed(2)), engine: "webaudio" });
        src.start(0, startOffset);
      })
      .catch(() => {
        if (myToken !== narrationToken || mode !== "playing" || muted) return;
        playedScenes.push({ id: scene.id, index: scene.index, t: Number(movieTime.toFixed(2)), engine: "fallback" });
        playViaFallback(scene, requestedOffset);
      });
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
    lastAudioSceneIdx = 0;
    lastFrameTs = performance.now();
    triggerNarrationForScene(TIMELINE[0], 0);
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
      stopNarration();
      playerBar.classList.remove("dimmed");
    } else {
      ensureAudioCtx();
      mode = "playing";
      lastFrameTs = performance.now();
      const s = getSceneAt(movieTime);
      lastAudioSceneIdx = s.index;
      const localT = movieTime - s.start;
      if (!muted && localT < s.audioDur - 0.15) {
        triggerNarrationForScene(s, localT);
      }
      resetDimTimer();
    }
    updateUI();
  }

  function seekToTime(targetSec) {
    ensureAudioCtx();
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

  let isDraggingProgress = false;
  let activeDragPointerId = null;

  function tick(ts) {
    if (!lastFrameTs) lastFrameTs = ts;
    const dt = Math.min(0.08, Math.max(0, (ts - lastFrameTs) / 1000));
    lastFrameTs = ts;

    if (mode === "cover") {
      coverIdleTime += dt;
    } else if (mode === "playing" && !isDraggingProgress) {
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
        const rem = totalDuration - movieTime;
        const fadeFactor = rem < 4.5 ? Math.max(0.02, rem / 4.5) : 1;
        scheduleBgm(scene.mood, fadeFactor);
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
    ensureAudioCtx();
    muted = !muted;
    if (bgmGain && audioCtx) {
      bgmGain.gain.setTargetAtTime(muted ? 0 : 0.06, audioCtx.currentTime, 0.08);
    }
    if (narrationGain && audioCtx) {
      narrationGain.gain.setTargetAtTime(muted ? 0 : 1.0, audioCtx.currentTime, 0.05);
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

  function clientXToTime(clientX) {
    const rect = progressTrack.getBoundingClientRect();
    if (!rect.width) return movieTime;
    const frac = Math.max(0, Math.min(1, (clientX - rect.left) / rect.width));
    return Math.max(0, Math.min(totalDuration - 0.01, frac * totalDuration));
  }

  function scrubToClientX(clientX) {
    movieTime = clientXToTime(clientX);
    if (mode === "cover" || mode === "ended") {
      mode = "paused";
    }
    const s = getSceneAt(movieTime);
    lastAudioSceneIdx = s.index;
    updateUI();
    renderFrame();
  }

  function finishProgressDrag(clientX) {
    if (!isDraggingProgress) return;
    isDraggingProgress = false;
    activeDragPointerId = null;
    progressTrack.classList.remove("dragging");
    const target = typeof clientX === "number" ? clientXToTime(clientX) : movieTime;
    lastFrameTs = performance.now();
    seekToTime(target);
    renderFrame();
    resetDimTimer();
  }

  progressTrack.addEventListener("pointerdown", (e) => {
    if (e.button !== undefined && e.button !== 0 && e.pointerType === "mouse") return;
    e.preventDefault();
    ensureAudioCtx();
    isDraggingProgress = true;
    activeDragPointerId = e.pointerId;
    progressTrack.classList.add("dragging");
    if (progressTrack.setPointerCapture) {
      try { progressTrack.setPointerCapture(e.pointerId); } catch (_) {}
    }
    stopNarration();
    scrubToClientX(e.clientX);
    resetDimTimer();
  });

  progressTrack.addEventListener("pointermove", (e) => {
    if (!isDraggingProgress) return;
    if (activeDragPointerId !== null && e.pointerId !== activeDragPointerId) return;
    e.preventDefault();
    scrubToClientX(e.clientX);
    resetDimTimer();
  });

  progressTrack.addEventListener("pointerup", (e) => {
    if (activeDragPointerId !== null && e.pointerId !== activeDragPointerId) return;
    finishProgressDrag(e.clientX);
  });

  progressTrack.addEventListener("pointercancel", (e) => {
    if (activeDragPointerId !== null && e.pointerId !== activeDragPointerId) return;
    finishProgressDrag();
  });

  // Fallback for environments where pointer events are not dispatched on drag
  progressTrack.addEventListener("lostpointercapture", () => {
    if (isDraggingProgress) finishProgressDrag();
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
      sceneCount: TIMELINE.length,
      audioCtxState: audioCtx ? audioCtx.state : "none",
      playedCount: playedScenes.length,
      playedScenes: playedScenes.slice(-10)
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
