/* haohao-sound.js — 点开游戏就有游戏提示音 (opening chime + welcome voice)
   Configure per page before loading this file:
     window.HAOHAO_SOUND = { welcome: "./audio/welcome.mp3" | "data:audio/mpeg;base64,..." | null };
   - On load: tries to play a cheerful chime + the lesson welcome voice.
   - If the browser blocks autoplay (phones / iPad / Feishu in-app browser): shows a
     kid-friendly pill "🔊 点一下开启游戏提示音" and plays the prompt on the very first tap anywhere.
   - Uses its own <audio> element, so it never interferes with the game's AudioEngine. */
(function () {
  if (window.HaohaoSound) return;
  var cfg = window.HAOHAO_SOUND || {};
  var welcomeSrc = cfg.welcome || null;
  var introStarted = false;  // intro playback has begun
  var introPlaying = false;
  var introEndedAt = 0;
  var autoTried = false;
  var ctx = null, pill = null, voice = null;
  var gameVoiceStarted = false; // the game itself began speaking a clip
  var pendingVoiceTimer = null;

  function ensureCtx() {
    try {
      if (!ctx) { var AC = window.AudioContext || window.webkitAudioContext; if (AC) ctx = new AC(); }
      if (ctx && ctx.state === "suspended" && ctx.resume) { var p = ctx.resume(); if (p && p.catch) p.catch(function () {}); }
    } catch (e) {}
    return ctx;
  }

  // Cheerful ascending chime: C5 E5 G5 C6 E6 with a soft sparkle overtone.
  function chime() {
    var c = ensureCtx();
    if (!c) return false;
    if (c.state !== "running") {
      // resume() is async: ring the chime as soon as the context is running.
      try { var rp = c.resume && c.resume(); if (rp && rp.then) rp.then(function () { ringChime(c); }).catch(function () {}); } catch (e) {}
      return false;
    }
    return ringChime(c);
  }
  function ringChime(c) {
    try {
      var notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
      var t0 = c.currentTime + 0.02;
      notes.forEach(function (f, i) {
        var t = t0 + i * 0.11;
        [1, 2].forEach(function (h) {
          var o = c.createOscillator(), g = c.createGain();
          o.type = h === 1 ? "triangle" : "sine";
          o.frequency.setValueAtTime(f * h, t);
          g.gain.setValueAtTime(0.0001, t);
          g.gain.exponentialRampToValueAtTime(h === 1 ? 0.22 : 0.06, t + 0.015);
          g.gain.exponentialRampToValueAtTime(0.0001, t + (i === notes.length - 1 ? 0.7 : 0.32));
          o.connect(g); g.connect(c.destination);
          o.start(t); o.stop(t + 0.75);
        });
      });
      return true;
    } catch (e) { return false; }
  }

  function makePill() {
    if (pill || !document.body) return;
    pill = document.createElement("button");
    pill.id = "haohao-sound-pill";
    pill.type = "button";
    pill.setAttribute("aria-label", "点一下开启游戏提示音");
    pill.innerHTML = "🔊 点一下开启游戏提示音";
    var s = pill.style;
    s.position = "fixed"; s.left = "50%"; s.bottom = "calc(18px + env(safe-area-inset-bottom, 0px))";
    s.transform = "translateX(-50%)"; s.zIndex = "99999";
    s.border = "3px solid #ffd147"; s.borderRadius = "999px"; s.padding = "12px 22px";
    s.fontSize = "18px"; s.fontWeight = "800"; s.color = "#7a3e00";
    s.background = "#fff7d6"; s.boxShadow = "0 6px 0 #f0b400, 0 10px 22px rgba(0,0,0,.18)";
    s.fontFamily = "inherit"; s.cursor = "pointer"; s.whiteSpace = "nowrap";
    s.display = "none"; s.animation = "haohaoPillPulse 1.2s ease-in-out infinite";
    if (!document.getElementById("haohao-sound-style")) {
      var st = document.createElement("style"); st.id = "haohao-sound-style";
      st.textContent = "@keyframes haohaoPillPulse{0%,100%{transform:translateX(-50%) scale(1)}50%{transform:translateX(-50%) scale(1.06)}}";
      (document.head || document.documentElement).appendChild(st);
    }
    document.body.appendChild(pill);
  }
  // 好好妈妈 asked (17:41) to remove on-screen "播放开场提示音" style text, so the
  // fallback hint is disabled: when autoplay is blocked, the first tap anywhere plays the prompt.
  var SHOW_PILL = false;
  function showPill() {
    if (!SHOW_PILL) return;
    if (introStarted) return;
    if (!document.body) { document.addEventListener("DOMContentLoaded", showPill); return; }
    makePill(); if (pill && !introStarted) pill.style.display = "block";
  }
  function hidePill() { if (pill) pill.style.display = "none"; }

  function finishIntro() { if (!introPlaying) return; introPlaying = false; introEndedAt = Date.now(); }

  function playVoice(delayMs) {
    voice = new Audio();
    voice.preload = "auto";
    voice.setAttribute("playsinline", "");
    voice.setAttribute("webkit-playsinline", "");
    voice.volume = 1;
    voice.src = welcomeSrc;
    voice.onended = finishIntro;
    voice.onerror = finishIntro;
    var go = function () {
      pendingVoiceTimer = null;
      if (gameVoiceStarted) { finishIntro(); return; } // game is already talking: don't talk over it
      try {
        var p = voice.play();
        if (p && p.catch) p.catch(function () { finishIntro(); });
      } catch (e) { finishIntro(); }
    };
    if (delayMs) pendingVoiceTimer = setTimeout(go, delayMs); else go();
    setTimeout(finishIntro, 20000); // safety
  }

  function beginIntro(voiceAlreadyStarted) {
    if (introStarted) return;
    introStarted = true; introPlaying = true;
    hidePill();
    ensureCtx();
    // Pages that already ship the shared HaohaoSFX opening chime play it themselves; avoid a double chime.
    if (!window.HaohaoSFX) chime();
    if (!welcomeSrc) { setTimeout(finishIntro, 1300); return; }
    if (voiceAlreadyStarted) {
      voice.onended = finishIntro;
      voice.onerror = finishIntro;
      setTimeout(finishIntro, 20000);
    } else {
      playVoice(520); // let the chime ring first
    }
  }

  function onGesture() {
    ensureCtx();
    if (!introStarted) beginIntro(false);
    else hidePill();
  }
  ["pointerdown", "touchstart", "touchend", "mousedown", "click", "keydown"].forEach(function (ev) {
    document.addEventListener(ev, onGesture, { passive: true, capture: true });
  });

  function tryAutoplay() {
    if (autoTried || introStarted) return;
    autoTried = true;
    ensureCtx();
    if (welcomeSrc) {
      try {
        voice = new Audio();
        voice.preload = "auto";
        voice.setAttribute("playsinline", "");
        voice.volume = 1;
        voice.src = welcomeSrc;
        var p = voice.play(); // audible probe with the real welcome voice
        if (p && p.then) {
          p.then(function () {
            if (introStarted) return;
            beginIntro(true); // autoplay allowed: keep the welcome voice going, add the chime
          }).catch(function () {
            if (!introStarted) showPill();
          });
        } else {
          beginIntro(true);
        }
      } catch (e) { showPill(); }
    } else {
      var c = ensureCtx();
      var check = function () {
        if (introStarted) return;
        if (c && c.state === "running") beginIntro(false);
        else showPill();
      };
      if (c && c.state === "suspended") setTimeout(check, 300); else check();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(tryAutoplay, 50); });
  else setTimeout(tryAutoplay, 50);
  window.addEventListener("load", function () { setTimeout(tryAutoplay, 50); });

  // If the game starts its own voice clip (e.g. the child taps a card right away),
  // stop the opening welcome voice so they don't talk over each other.
  try {
    var proto = window.HTMLMediaElement && HTMLMediaElement.prototype;
    if (proto && proto.play) {
      var origPlay = proto.play;
      proto.play = function () {
        try {
          var src = String(this.getAttribute("src") || this.src || "");
          if (this !== voice && src.indexOf("data:audio/wav") !== 0) {
            gameVoiceStarted = true;
            if (voice && introPlaying && introStarted) {
              if (pendingVoiceTimer) { clearTimeout(pendingVoiceTimer); pendingVoiceTimer = null; }
              try { voice.pause(); } catch (e) {}
              finishIntro();
            }
          }
        } catch (e) {}
        return origPlay.apply(this, arguments);
      };
    }
  } catch (e) {}

  // Voice clips are played through Web Audio in the lesson engine, so watch AudioEngine too:
  // if the game starts talking, cancel the opening welcome voice instead of talking over it.
  function hookEngine() {
    var AE = null;
    try { AE = (typeof AudioEngine !== "undefined") ? AudioEngine : window.AudioEngine; } catch (e) { AE = window.AudioEngine; }
    if (!AE || AE.__haohaoHooked) return;
    AE.__haohaoHooked = true;
    ["play", "playSeq"].forEach(function (name) {
      var orig = AE[name];
      if (typeof orig !== "function") return;
      AE[name] = function () {
        gameVoiceStarted = true;
        if (voice && introPlaying && introStarted) {
          if (pendingVoiceTimer) { clearTimeout(pendingVoiceTimer); pendingVoiceTimer = null; }
          try { voice.pause(); } catch (e) {}
          finishIntro();
        }
        return orig.apply(this, arguments);
      };
    });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", hookEngine); else hookEngine();
  window.addEventListener("load", hookEngine);

  window.HaohaoSound = {
    chime: chime,
    // The lesson's own "welcome" voice after pressing Start is skipped while the opening
    // prompt is playing / about to play / just finished, so the two don't overlap.
    introActive: function () {
      if (!introStarted) return true;            // pending: the first tap will play it
      if (introPlaying) return true;
      return Date.now() - introEndedAt < 1500;   // just finished
    },
    started: function () { return introStarted; },
    pillVisible: function () { return !!(pill && pill.style.display !== "none"); }
  };
})();
