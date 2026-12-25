(() => {
  const ASSET_V = "20261225en";
  const chapters = [
    { title: "Chapter 1 · The Tree & Biscuits", video: "videos/ch1_tree_bake.mp4?v=" + ASSET_V, poster: "images/scene_tree_pot.jpg?v=" + ASSET_V, images: ["images/scene_tree_pot.jpg", "images/scene_bare.jpg", "images/scene_bake.jpg", "images/scene_biscuits.jpg"] },
    { title: "Chapter 2 · The Missing Biscuit", video: "videos/ch2_biscuit_missing.mp4?v=" + ASSET_V, poster: "images/scene_missing.jpg?v=" + ASSET_V, images: ["images/scene_missing.jpg", "images/scene_canes.jpg"] },
    { title: "Chapter 3 · The Bare Tree", video: "videos/ch3_bare_tree.mp4?v=" + ASSET_V, poster: "images/scene_canes.jpg?v=" + ASSET_V, images: ["images/scene_canes.jpg", "images/scene_bells.jpg", "images/scene_bare.jpg"] },
    { title: "Chapter 4 · Looking After Pip", video: "videos/ch4_sick_pip.mp4?v=" + ASSET_V, poster: "images/scene_sofa.jpg?v=" + ASSET_V, images: ["images/scene_sofa.jpg"] },
    { title: "Chapter 5 · A Snowy Idea", video: "videos/ch5_snow_idea.mp4?v=" + ASSET_V, poster: "images/scene_snow.jpg?v=" + ASSET_V, images: ["images/scene_snow.jpg", "images/scene_idea.jpg"] },
    { title: "Chapter 6 · Paper Decorations", video: "videos/ch6_paper_craft.mp4?v=" + ASSET_V, poster: "images/scene_craft.jpg?v=" + ASSET_V, images: ["images/scene_craft.jpg", "images/scene_decorated.jpg"] },
    { title: "Chapter 7 · Christmas Presents", video: "videos/ch7_presents.mp4?v=" + ASSET_V, poster: "images/scene_gifts.jpg?v=" + ASSET_V, images: ["images/scene_gifts.jpg", "images/scene_play.jpg", "images/scene_finale.jpg"] },
  ];

  const $ = (id) => document.getElementById(id);
  const cover = $("cover"), cinema = $("cinema"), play = $("play");
  const clip = $("clip"), overlay = $("playOverlay"), bar = $("bar");
  const scene = $("scene"), promptEl = $("prompt"), actions = $("actions");
  const countEl = $("count"), nextRow = $("nextRow"), fx = $("fx");

  let audioCtx = null;
  let chapter = 0;
  let phase = "cover";
  let autoTimer = null;
  let endedOnce = false;

  const blobCache = {};
  const prefetchJobs = {};
  const imageWarm = {};
  const buffering = $("buffering");

  const voicePlayer = new Audio();
  voicePlayer.preload = "auto";
  let lastVoiceKey = null;
  let lastVoiceText = "";

  function setBar(ratio) {
    const r = Math.max(0, Math.min(1, ratio || 0));
    bar.style.transform = "scaleX(" + r + ")";
  }
  function showBuffering() { if (buffering) buffering.classList.add("show"); }
  function hideBuffering() { if (buffering) buffering.classList.remove("show"); }

  function warmImages(i) {
    if (i < 0 || i >= chapters.length) return;
    (chapters[i].images || []).forEach((src) => {
      const url = src + (src.indexOf("?") >= 0 ? "" : "?v=" + ASSET_V);
      if (imageWarm[url]) return;
      imageWarm[url] = true;
      const im = new Image();
      im.decoding = "async";
      im.src = url;
    });
  }

  function prefetchVideo(i) {
    if (i < 0 || i >= chapters.length) return;
    if (blobCache[i] || prefetchJobs[i]) return;
    if (typeof fetch !== "function" || typeof URL === "undefined" || !URL.createObjectURL) return;
    const ctrl = typeof AbortController === "function" ? new AbortController() : null;
    const job = { ctrl: ctrl, aborted: false };
    prefetchJobs[i] = job;
    const opts = ctrl ? { signal: ctrl.signal } : {};
    fetch(chapters[i].video, opts)
      .then((res) => {
        if (!res.ok) throw new Error("video fetch failed");
        return res.blob();
      })
      .then((blob) => {
        if (job.aborted) return;
        blobCache[i] = URL.createObjectURL(blob);
        delete prefetchJobs[i];
      })
      .catch(() => {
        if (prefetchJobs[i] === job) delete prefetchJobs[i];
      });
  }

  function cancelPrefetch(i) {
    const job = prefetchJobs[i];
    if (!job) return;
    job.aborted = true;
    if (job.ctrl) { try { job.ctrl.abort(); } catch (_) {} }
    delete prefetchJobs[i];
  }

  function prefetchNext(i) {
    const n = i + 1;
    if (n >= chapters.length) return;
    prefetchVideo(n);
    warmImages(n);
  }

  function unlockAudio() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    if (!audioCtx) audioCtx = new AC();
    if (audioCtx.state === "suspended") audioCtx.resume();
  }

  function stopVoice() {
    try { voicePlayer.pause(); voicePlayer.currentTime = 0; } catch (_) {}
    if (window.speechSynthesis) {
      try { window.speechSynthesis.cancel(); } catch (_) {}
    }
  }

  function speakFallback(text) {
    if (!window.speechSynthesis || !text) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-GB";
      u.rate = 0.9;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  function say(key, fallbackText) {
    lastVoiceKey = key;
    lastVoiceText = fallbackText || "";
    stopVoice();
    if (!key) return;
    voicePlayer.src = "audio/" + key + ".mp3?v=" + ASSET_V;
    const p = voicePlayer.play();
    if (p && p.catch) p.catch(() => speakFallback(fallbackText));
  }

  function tone(freq, dur, type, gain, when) {
    if (!audioCtx) return;
    const t0 = audioCtx.currentTime + (when || 0);
    const o = audioCtx.createOscillator();
    const g = audioCtx.createGain();
    o.type = type || "sine";
    o.frequency.setValueAtTime(freq, t0);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(gain || 0.18, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g).connect(audioCtx.destination);
    o.start(t0);
    o.stop(t0 + dur + 0.02);
  }

  const sfx = {
    chime(n) {
      const base = 523 + (n || 0) * 60;
      tone(base, 0.28, "triangle", 0.16, 0);
      tone(base * 1.5, 0.32, "sine", 0.1, 0.08);
    },
    pop() { tone(680, 0.12, "square", 0.08, 0); tone(920, 0.1, "sine", 0.08, 0.05); },
    crunch() {
      tone(180, 0.08, "sawtooth", 0.08, 0);
      tone(140, 0.09, "square", 0.07, 0.07);
      tone(220, 0.08, "sawtooth", 0.06, 0.14);
    },
    gulp() {
      tone(320, 0.16, "sine", 0.12, 0);
      tone(220, 0.18, "sine", 0.12, 0.14);
      tone(160, 0.2, "sine", 0.1, 0.28);
    },
    snip() { tone(1400, 0.05, "square", 0.06, 0); tone(1100, 0.05, "square", 0.06, 0.08); },
    sparkle() {
      [880, 1174, 1568, 2093].forEach((f, i) => tone(f, 0.18, "sine", 0.08, i * 0.06));
    },
    jingle() {
      const notes = [659, 659, 659, 659, 659, 659, 659, 784, 523, 587, 659];
      notes.forEach((f, i) => tone(f, 0.22, "triangle", 0.12, i * 0.16));
    },
  };

  function show(el) {
    [cover, cinema, play].forEach((s) => s.classList.add("hidden"));
    el.classList.remove("hidden");
  }

  function stopVideo() {
    clearTimeout(autoTimer);
    clip.pause();
  }

  function renderDots() {
    const dots = $("dots");
    dots.innerHTML = "";
    chapters.forEach((c, i) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "dot" + (phase !== "cover" && i === chapter ? " on" : "");
      b.textContent = String(i + 1);
      b.setAttribute("aria-label", c.title);
      b.addEventListener("click", () => {
        unlockAudio();
        openChapter(i);
      });
      dots.appendChild(b);
    });
  }

  function openChapter(i) {
    chapter = i;
    phase = "cinema";
    endedOnce = false;
    stopVoice();
    stopVideo();
    show(cinema);
    $("cinemaTitle").textContent = "🎬 " + chapters[i].title;
    $("toPlay").classList.remove("pulse");
    setBar(0);
    clip.poster = chapters[i].poster || chapters[i].images[0];
    if (blobCache[i]) {
      clip.src = blobCache[i];
    } else {
      cancelPrefetch(i);
      clip.src = chapters[i].video;
    }
    clip.load();
    showBuffering();
    const p = clip.play();
    if (p && p.catch) p.catch(() => overlay.classList.add("show"));
    renderDots();
    warmImages(i);
  }

  function enterPlay() {
    stopVideo();
    hideBuffering();
    phase = "play";
    show(play);
    $("playTitle").textContent = "🎮 " + chapters[chapter].title;
    renderDots();
    startPlay(chapter);
    prefetchNext(chapter);
  }

  promptEl.style.cursor = "pointer";
  promptEl.addEventListener("click", () => {
    unlockAudio();
    if (lastVoiceKey) say(lastVoiceKey, lastVoiceText);
  });

  clip.addEventListener("play", () => {
    stopVoice();
    overlay.classList.remove("show");
    prefetchNext(chapter);
  });
  clip.addEventListener("pause", () => {
    hideBuffering();
    if (phase === "cinema" && !clip.ended) overlay.classList.add("show");
  });
  clip.addEventListener("timeupdate", () => {
    if (clip.duration) setBar(clip.currentTime / clip.duration);
  });
  clip.addEventListener("ended", () => {
    endedOnce = true;
    overlay.classList.remove("show");
    hideBuffering();
    $("toPlay").classList.add("pulse");
    setBar(1);
    clearTimeout(autoTimer);
    autoTimer = setTimeout(() => {
      if (phase === "cinema" && endedOnce) enterPlay();
    }, 1500);
  });

  ["loadstart", "waiting", "stalled"].forEach((ev) => {
    clip.addEventListener(ev, () => {
      if (phase === "cinema") showBuffering();
    });
  });
  ["playing", "canplay", "ended", "error"].forEach((ev) => {
    clip.addEventListener(ev, hideBuffering);
  });
  clip.addEventListener("playing", () => prefetchNext(chapter));

  overlay.addEventListener("click", () => {
    unlockAudio();
    clip.play().catch(() => {});
  });
  clip.addEventListener("click", () => {
    unlockAudio();
    if (clip.paused) clip.play().catch(() => {});
    else clip.pause();
  });
  $("replayClip").addEventListener("click", () => {
    unlockAudio();
    endedOnce = false;
    clearTimeout(autoTimer);
    $("toPlay").classList.remove("pulse");
    clip.currentTime = 0;
    clip.play().catch(() => overlay.classList.add("show"));
  });
  $("toPlay").addEventListener("click", () => { unlockAudio(); enterPlay(); });
  $("rewatch").addEventListener("click", () => { unlockAudio(); openChapter(chapter); });
  $("startBtn").addEventListener("click", () => {
    unlockAudio();
    sfx.pop();
    openChapter(0);
  });

  function setScene(src) { scene.src = src + (src.indexOf("?") >= 0 ? "" : "?v=" + ASSET_V); }
  function setPrompt(t, voiceKey) {
    promptEl.textContent = "🔊 " + t;
    if (voiceKey) say(voiceKey, t);
  }
  function clearActions() { actions.innerHTML = ""; nextRow.innerHTML = ""; countEl.textContent = ""; fx.innerHTML = ""; }

  function button(label, onClick, cls) {
    const b = document.createElement("button");
    b.type = "button";
    b.className = "act" + (cls ? " " + cls : "");
    b.textContent = label;
    b.addEventListener("click", () => { unlockAudio(); onClick(b); });
    actions.appendChild(b);
    return b;
  }

  function nextButton(label, fn) {
    nextRow.innerHTML = "";
    const b = document.createElement("button");
    b.type = "button";
    b.className = "big go pulse";
    b.textContent = label;
    b.addEventListener("click", () => { unlockAudio(); fn(); });
    nextRow.appendChild(b);
  }

  function goNextChapter() {
    if (chapter < chapters.length - 1) openChapter(chapter + 1);
    else {
      stopVoice();
      phase = "cover";
      show(cover);
      renderDots();
    }
  }

  function sparkleAt() {
    const s = document.createElement("div");
    s.className = "spark";
    s.textContent = "✨";
    s.style.left = 20 + Math.random() * 60 + "%";
    s.style.top = 30 + Math.random() * 40 + "%";
    fx.appendChild(s);
    setTimeout(() => s.remove(), 1000);
  }

  function confetti() {
    const colors = ["#e24b4b", "#f0b429", "#2f9e62", "#4c8dff", "#e07ad3"];
    for (let i = 0; i < 36; i++) {
      const c = document.createElement("div");
      c.className = "confetti";
      c.style.left = Math.random() * 100 + "%";
      c.style.background = colors[i % colors.length];
      c.style.animationDelay = Math.random() * 0.4 + "s";
      fx.appendChild(c);
    }
  }

  function startPlay(i) {
    clearActions();
    if (i === 0) play1();
    else if (i === 1) play2();
    else if (i === 2) play3();
    else if (i === 3) play4();
    else if (i === 4) play5();
    else if (i === 5) play6();
    else play7();
  }

  function play1() {
    let placed = false;
    let hung = 0;
    setScene("images/scene_tree_pot.jpg");
    setPrompt("Tap the Christmas tree to put it in the red pot!", "ch1_pot");
    const treeBtn = button("🎄 Put in Red Pot", () => {
      if (placed) return;
      placed = true;
      sfx.pop();
      setScene("images/scene_bare.jpg");
      setPrompt("Great job! Now let's look at the freshly baked biscuits.", "ch1_pot_done");
      treeBtn.classList.add("done");
      setTimeout(() => {
        clearActions();
        setScene("images/scene_bake.jpg");
        setPrompt("Tap each biscuit to hang it on the Christmas tree!", "ch1_bake");
        const names = ["Gingerbread", "Star", "Heart", "Tree", "Flower"];
        const icons = ["🍪", "⭐", "❤️", "🎄", "🌸"];
        names.forEach((name, idx) => {
          button(icons[idx] + " " + name, (b) => {
            if (b.classList.contains("done")) return;
            b.classList.add("done");
            hung += 1;
            sfx.chime(hung);
            countEl.textContent = Array.from({ length: hung }, (_, k) => k + 1).join(" ");
            sparkleAt();
            if (hung === 5) {
              setScene("images/scene_biscuits.jpg");
              setPrompt("1, 2, 3, 4, 5! All five biscuits are on the tree!", "ch1_done");
              nextButton("Next Chapter ➜", goNextChapter);
            }
          });
        });
      }, 1200);
    });
  }

  function play2() {
    let counted = 0;
    let canes = 0;
    setScene("images/scene_missing.jpg");
    setPrompt("Count with Posy! How many biscuits are left on the tree?", "ch2_count");
    for (let i = 1; i <= 4; i++) {
      button("🍪 Biscuit " + i, (b) => {
        if (b.classList.contains("done")) return;
        b.classList.add("done");
        counted += 1;
        sfx.chime(counted);
        countEl.textContent = Array.from({ length: counted }, (_, k) => k + 1).join(" ");
        if (counted === 4) {
          setPrompt("There were five, and now there are only four! Let's hang the candy canes.", "ch2_four");
          setTimeout(hangCanes, 800);
        }
      });
    }
    function hangCanes() {
      actions.innerHTML = "";
      for (let i = 1; i <= 4; i++) {
        button("🍬 Candy Cane " + i, (b) => {
          if (b.classList.contains("done")) return;
          b.classList.add("done");
          canes += 1;
          sfx.pop();
          sparkleAt();
          countEl.textContent = "🍬 ".repeat(canes).trim();
          if (canes === 4) {
            setScene("images/scene_canes.jpg");
            setPrompt("Four red-and-white candy canes! They look so pretty!", "ch2_done");
            nextButton("Next Chapter ➜", goNextChapter);
          }
        });
      }
    }
  }

  function play3() {
    let bells = 0;
    let munched = 0;
    setScene("images/scene_canes.jpg");
    setPrompt("Help Pip hang three shiny chocolate bells on the tree!", "ch3_bells");
    for (let i = 1; i <= 3; i++) {
      button("🔔 Bell " + i, (b) => {
        if (b.classList.contains("done")) return;
        b.classList.add("done");
        bells += 1;
        sfx.chime(bells + 2);
        if (bells === 3) {
          setScene("images/scene_bells.jpg");
          setPrompt("Posy went to get the star. Tap Pip to see what he does!", "ch3_munch_intro");
          setTimeout(munch, 700);
        }
      });
    }
    function munch() {
      actions.innerHTML = "";
      const b = button("😋 Pip Takes a Bite", () => {
        if (munched >= 6) return;
        munched += 1;
        sfx.crunch();
        scene.classList.remove("shake");
        void scene.offsetWidth;
        scene.classList.add("shake");
        countEl.textContent = "Crunch! ".repeat(Math.min(munched, 3)).trim();
        if (munched >= 3) setScene("images/scene_bare.jpg");
        if (munched === 1) {
          setPrompt("Munch, munch, munch! Oh no, the decorations are disappearing!", "ch3_munch");
        } else if (munched >= 6) {
          b.classList.add("done");
          setScene("images/scene_bare.jpg");
          setPrompt("Oh dear! All the decorations are gone!", "ch3_done");
          sfx.pop();
          nextButton("Next Chapter ➜", goNextChapter);
        } else {
          promptEl.textContent = "🔊 Munch, munch... fewer decorations left!";
        }
      });
    }
  }

  function play4() {
    const done = { rub: false, water: false, hug: false };
    setScene("images/scene_sofa.jpg");
    setPrompt("Poor Pip has a sore tummy on the sofa. Let's look after him!", "ch4_intro");
    const checks = () => {
      if (done.rub && done.water && done.hug) {
        setTimeout(() => {
          setPrompt("Pip feels much better now. Posy says: \"I know.\"", "ch4_done");
          nextButton("Next Chapter ➜", goNextChapter);
        }, 900);
      }
    };
    button("🤲 Rub Tummy", (b) => {
      if (done.rub) return;
      done.rub = true; b.classList.add("done"); sfx.pop();
      setPrompt("Gentle tummy rub! Pip feels a little better.", "ch4_rub");
      checks();
    });
    button("🥛 Warm Water", (b) => {
      if (done.water) return;
      done.water = true; b.classList.add("done"); sfx.gulp();
      setPrompt("Gulp, gulp! Pip drinks a nice warm cup of water.", "ch4_water");
      checks();
    });
    button("🤗 Big Hug", (b) => {
      if (done.hug) return;
      done.hug = true; b.classList.add("done"); sfx.chime(3);
      setPrompt("Posy gives Pip a big warm hug!", "ch4_hug");
      checks();
    });
  }

  function play5() {
    let flakes = 0;
    setScene("images/scene_snow.jpg");
    setPrompt("Tap the sparkly snowflakes to play in the fresh snowy air!", "ch5_snow");
    for (let i = 1; i <= 5; i++) {
      button("❄️ Snowflake " + i, (b) => {
        if (b.classList.contains("done")) return;
        b.classList.add("done");
        flakes += 1;
        sfx.sparkle();
        sparkleAt();
        countEl.textContent = "❄️".repeat(flakes);
        if (flakes === 5) {
          setPrompt("Pip feels all better and starts to smile!", "ch5_better");
          setTimeout(() => {
            actions.innerHTML = "";
            setScene("images/scene_idea.jpg");
            setPrompt("Look at the bare tree. Tap the bright idea!", "ch5_idea");
            button("💡 Let's make paper decorations!", (b) => {
              b.classList.add("done");
              sfx.chime(4);
              setPrompt("What a brilliant idea!", "ch5_done");
              nextButton("Next Chapter ➜", goNextChapter);
            });
          }, 1200);
        }
      });
    }
  }

  function play6() {
    const items = [
      ["✂️ Paper Chain", "images/scene_craft.jpg"],
      ["⭐ Paper Star", "images/scene_craft.jpg"],
      ["❤️ Paper Heart", "images/scene_craft.jpg"],
      ["🌟 Big Star", "images/scene_decorated.jpg"],
    ];
    let made = 0;
    setScene("images/scene_craft.jpg");
    setPrompt("Tap the paper crafts to make decorations for the tree!", "ch6_craft");
    items.forEach(([label]) => {
      button(label, (b) => {
        if (b.classList.contains("done")) return;
        b.classList.add("done");
        made += 1;
        sfx.snip();
        sparkleAt();
        if (made === 4) {
          setScene("images/scene_decorated.jpg");
          setPrompt("All the paper decorations are up! Now turn on the cosy lights.", "ch6_lights");
          actions.innerHTML = "";
          button("💡 Turn On Lights", (lb) => {
            lb.classList.add("done");
            sfx.sparkle();
            sparkleAt();
            setScene("images/scene_decorated.jpg");
            setPrompt("The Christmas tree is glowing! It looks wonderful!", "ch6_done");
            nextButton("Next Chapter ➜", goNextChapter);
          });
        }
      });
    });
  }

  function play7() {
    let opened = 0;
    let brushes = 0;
    setScene("images/scene_gifts.jpg");
    setPrompt("It's Christmas morning! Let's open the presents!", "ch7_intro");
    button("🎁 Posy's Present", (b) => {
      if (b.dataset.open) return;
      b.dataset.open = "1";
      b.classList.add("done");
      opened += 1;
      sfx.pop();
      setPrompt("Posy got yellow spotty scissors! ✂️", "ch7_posy");
      check();
    });
    button("🎁 Pip's Present", (b) => {
      if (b.dataset.open) return;
      b.dataset.open = "1";
      b.classList.add("done");
      opened += 1;
      sfx.pop();
      setScene("images/scene_play.jpg");
      setPrompt("Pip got a rainbow toothbrush! Tap 3 times to brush his teeth.", "ch7_pip");
      brushButton();
      check();
    });
    button("🎁 Big Toys", (b) => {
      if (b.dataset.open) return;
      b.dataset.open = "1";
      b.classList.add("done");
      opened += 1;
      sfx.pop();
      setPrompt("And a blue aeroplane, a little frog, and a block castle!", "ch7_toys");
      check();
    });

    function brushButton() {
      if ($("brushBtn")) return;
      const b = button("🪥 Brush Teeth", () => {
        if (brushes >= 3) return;
        brushes += 1;
        sfx.sparkle();
        sparkleAt();
        countEl.textContent = "✨".repeat(brushes);
        if (brushes >= 3) {
          b.classList.add("done");
          setPrompt("Sparkly clean teeth! Well done!", "ch7_brush_done");
          check();
        }
      });
      b.id = "brushBtn";
    }

    function check() {
      if (opened === 3 && brushes >= 3) {
        setTimeout(() => {
          setScene("images/scene_finale.jpg");
          setPrompt("Merry Christmas, Pip and Posy!", "ch7_finale");
          confetti();
          sfx.jingle();
          nextButton("🔄 Watch & Play Again", () => openChapter(0));
        }, 900);
      }
    }
  }

  renderDots();
  prefetchVideo(0);
  warmImages(0);
})();
