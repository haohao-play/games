(() => {
  const ASSET_V = "20261225smooth";
  const chapters = [
    { title: "第1章 · 搬树和烤饼干", video: "videos/ch1_tree_bake.mp4?v=" + ASSET_V, poster: "images/scene_tree_pot.jpg?v=" + ASSET_V, images: ["images/scene_tree_pot.jpg", "images/scene_bare.jpg", "images/scene_bake.jpg", "images/scene_biscuits.jpg"] },
    { title: "第2章 · 少了一块饼干", video: "videos/ch2_biscuit_missing.mp4?v=" + ASSET_V, poster: "images/scene_missing.jpg?v=" + ASSET_V, images: ["images/scene_missing.jpg", "images/scene_canes.jpg"] },
    { title: "第3章 · 光秃秃的圣诞树", video: "videos/ch3_bare_tree.mp4?v=" + ASSET_V, poster: "images/scene_canes.jpg?v=" + ASSET_V, images: ["images/scene_canes.jpg", "images/scene_bells.jpg", "images/scene_bare.jpg"] },
    { title: "第4章 · 照顾肚子疼的皮普", video: "videos/ch4_sick_pip.mp4?v=" + ASSET_V, poster: "images/scene_sofa.jpg?v=" + ASSET_V, images: ["images/scene_sofa.jpg"] },
    { title: "第5章 · 雪地里的好主意", video: "videos/ch5_snow_idea.mp4?v=" + ASSET_V, poster: "images/scene_snow.jpg?v=" + ASSET_V, images: ["images/scene_snow.jpg", "images/scene_idea.jpg"] },
    { title: "第6章 · 彩色纸装饰", video: "videos/ch6_paper_craft.mp4?v=" + ASSET_V, poster: "images/scene_craft.jpg?v=" + ASSET_V, images: ["images/scene_craft.jpg", "images/scene_decorated.jpg"] },
    { title: "第7章 · 圣诞节拆礼物", video: "videos/ch7_presents.mp4?v=" + ASSET_V, poster: "images/scene_gifts.jpg?v=" + ASSET_V, images: ["images/scene_gifts.jpg", "images/scene_play.jpg", "images/scene_finale.jpg"] },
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

  function setBar(ratio) {
    const r = Math.max(0, Math.min(1, ratio || 0));
    bar.style.transform = "scaleX(" + r + ")";
  }

  function showBuffering() {
    if (buffering) buffering.classList.add("show");
  }
  function hideBuffering() {
    if (buffering) buffering.classList.remove("show");
  }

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
    if (job.ctrl) {
      try { job.ctrl.abort(); } catch (e) {}
    }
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
    stopVideo();
    show(cinema);
    $("cinemaTitle").textContent = "🎬 " + chapters[i].title;
    $("toPlay").classList.remove("pulse");
    setBar(0);
    clip.poster = chapters[i].poster || chapters[i].images[0];
    if (blobCache[i]) {
      clip.src = blobCache[i];
    } else {
      // Stream this chapter directly and stop any background download of the same file.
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

  clip.addEventListener("play", () => { overlay.classList.remove("show"); prefetchNext(chapter); });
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
  function setPrompt(t) { promptEl.textContent = t; }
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
    setPrompt("点一点圣诞树，把它放进红花盆里！");
    const treeBtn = button("🎄 放进红花盆", () => {
      if (placed) return;
      placed = true;
      sfx.pop();
      setScene("images/scene_bare.jpg");
      setPrompt("圣诞树放好啦！再去看看刚烤好的饼干。");
      treeBtn.classList.add("done");
      setTimeout(() => {
        clearActions();
        setScene("images/scene_bake.jpg");
        setPrompt("点一点刚烤好的饼干，挂到圣诞树上！");
        const names = ["姜饼人", "星星", "爱心", "圣诞树", "小花"];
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
              setPrompt("1、2、3、4、5！五块饼干都挂好啦！");
              nextButton("下一章 ➜", goNextChapter);
            }
          });
        });
      }, 700);
    });
  }

  function play2() {
    let counted = 0;
    let canes = 0;
    setScene("images/scene_missing.jpg");
    setPrompt("和波西一起数一数，树上还剩几块饼干？");
    for (let i = 1; i <= 4; i++) {
      button("🍪 第" + i + "块", (b) => {
        if (b.classList.contains("done")) return;
        b.classList.add("done");
        counted += 1;
        sfx.chime(counted);
        countEl.textContent = Array.from({ length: counted }, (_, k) => k + 1).join(" ");
        if (counted === 4) {
          setPrompt("原本有5块，现在只有4块啦！再挂上拐杖糖吧。");
          setTimeout(hangCanes, 600);
        }
      });
    }
    function hangCanes() {
      actions.innerHTML = "";
      for (let i = 1; i <= 4; i++) {
        button("🍬 拐杖糖 " + i, (b) => {
          if (b.classList.contains("done")) return;
          b.classList.add("done");
          canes += 1;
          sfx.pop();
          sparkleAt();
          countEl.textContent = "🍬 ".repeat(canes).trim();
          if (canes === 4) {
            setScene("images/scene_canes.jpg");
            setPrompt("四根红白拐杖糖挂好啦！");
            nextButton("下一章 ➜", goNextChapter);
          }
        });
      }
    }
  }

  function play3() {
    let bells = 0;
    let munched = 0;
    setScene("images/scene_canes.jpg");
    setPrompt("帮皮普把3个巧克力铃铛挂到树上！");
    for (let i = 1; i <= 3; i++) {
      button("🔔 铃铛 " + i, (b) => {
        if (b.classList.contains("done")) return;
        b.classList.add("done");
        bells += 1;
        sfx.chime(bells + 2);
        if (bells === 3) {
          setScene("images/scene_bells.jpg");
          setPrompt("铃铛挂好啦！波西去拿星星了……点一点皮普，看看他偷偷做了什么。");
          setTimeout(munch, 500);
        }
      });
    }
    function munch() {
      actions.innerHTML = "";
      const b = button("😋 皮普偷偷吃一口", () => {
        if (munched >= 6) return;
        munched += 1;
        sfx.crunch();
        scene.classList.remove("shake");
        void scene.offsetWidth;
        scene.classList.add("shake");
        countEl.textContent = "咔嚓！".repeat(Math.min(munched, 3));
        if (munched >= 3) setScene("images/scene_bare.jpg");
        if (munched >= 6) {
          b.classList.add("done");
          setScene("images/scene_bare.jpg");
          setPrompt("哎呀！装饰品全都不见了！");
          sfx.pop();
          nextButton("下一章 ➜", goNextChapter);
        } else {
          setPrompt("咔嚓咔嚓……树上的装饰越来越少了！");
        }
      });
    }
  }

  function play4() {
    const done = { rub: false, water: false, hug: false };
    setScene("images/scene_sofa.jpg");
    setPrompt("皮普躺在沙发上，肚子不舒服。好好来照顾他吧！");
    const checks = () => {
      if (done.rub && done.water && done.hug) {
        setPrompt("皮普觉得舒服多了。波西说：我知道。");
        nextButton("下一章 ➜", goNextChapter);
      }
    };
    button("🤲 揉揉肚子", (b) => {
      if (done.rub) return;
      done.rub = true; b.classList.add("done"); sfx.pop();
      setPrompt("轻轻揉揉，皮普的肚子舒服一点了。");
      checks();
    });
    button("🥛 喝杯温水", (b) => {
      if (done.water) return;
      done.water = true; b.classList.add("done"); sfx.gulp();
      setPrompt("咕嘟咕嘟，皮普喝了一杯温水。");
      checks();
    });
    button("🤗 波西抱抱", (b) => {
      if (done.hug) return;
      done.hug = true; b.classList.add("done"); sfx.chime(3);
      setPrompt("波西给了皮普一个暖暖的抱抱。");
      checks();
    });
  }

  function play5() {
    let flakes = 0;
    setScene("images/scene_snow.jpg");
    setPrompt("点一点亮晶晶的雪花，和皮普、波西一起呼吸新鲜空气！");
    for (let i = 1; i <= 5; i++) {
      button("❄️ 雪花 " + i, (b) => {
        if (b.classList.contains("done")) return;
        b.classList.add("done");
        flakes += 1;
        sfx.sparkle();
        sparkleAt();
        countEl.textContent = "❄️".repeat(flakes);
        if (flakes === 5) {
          setPrompt("皮普好多了，笑起来啦！");
          setTimeout(() => {
            actions.innerHTML = "";
            setScene("images/scene_idea.jpg");
            setPrompt("回到屋里，看看光秃秃的树。点一点好主意！");
            button("💡 我们用彩色纸做装饰品吧！", (b) => {
              b.classList.add("done");
              sfx.chime(4);
              setPrompt("这个主意太棒了！");
              nextButton("下一章 ➜", goNextChapter);
            });
          }, 700);
        }
      });
    }
  }

  function play6() {
    const items = [
      ["✂️ 彩色纸链", "images/scene_craft.jpg"],
      ["⭐ 纸星星", "images/scene_craft.jpg"],
      ["❤️ 纸爱心", "images/scene_craft.jpg"],
      ["🌟 大星星", "images/scene_decorated.jpg"],
    ];
    let made = 0;
    setScene("images/scene_craft.jpg");
    setPrompt("点一点剪刀和彩纸，做好装饰挂到树上！");
    items.forEach(([label]) => {
      button(label, (b) => {
        if (b.classList.contains("done")) return;
        b.classList.add("done");
        made += 1;
        sfx.snip();
        sparkleAt();
        if (made === 4) {
          setScene("images/scene_decorated.jpg");
          setPrompt("纸装饰都挂好啦！再点亮暖暖的小灯。");
          actions.innerHTML = "";
          button("💡 点亮小彩灯", (lb) => {
            lb.classList.add("done");
            sfx.sparkle();
            sparkleAt();
            setScene("images/scene_decorated.jpg");
            setPrompt("圣诞树亮起来了，真漂亮！");
            nextButton("下一章 ➜", goNextChapter);
          });
        }
      });
    });
  }

  function play7() {
    let opened = 0;
    let brushes = 0;
    setScene("images/scene_gifts.jpg");
    setPrompt("圣诞节早上，一起拆礼物吧！");
    button("🎁 波西的小礼物", (b) => {
      if (b.dataset.open) return;
      b.dataset.open = "1";
      b.classList.add("done");
      opened += 1;
      sfx.pop();
      setPrompt("波西得到了黄色波点剪刀！✂️");
      check();
    });
    button("🎁 皮普的小礼物", (b) => {
      if (b.dataset.open) return;
      b.dataset.open = "1";
      b.classList.add("done");
      opened += 1;
      sfx.pop();
      setScene("images/scene_play.jpg");
      setPrompt("皮普得到了彩虹牙刷！点三下，帮他刷刷牙。");
      brushButton();
      check();
    });
    button("🎁 大玩具", (b) => {
      if (b.dataset.open) return;
      b.dataset.open = "1";
      b.classList.add("done");
      opened += 1;
      sfx.pop();
      setPrompt("还有蓝色小飞机、小青蛙和积木城堡！");
      check();
    });

    function brushButton() {
      if ($("brushBtn")) return;
      const b = button("🪥 刷刷牙", () => {
        if (brushes >= 3) return;
        brushes += 1;
        sfx.sparkle();
        sparkleAt();
        countEl.textContent = "✨".repeat(brushes);
        if (brushes >= 3) {
          b.classList.add("done");
          setPrompt("牙齿刷得亮晶晶！");
          check();
        }
      });
      b.id = "brushBtn";
    }

    function check() {
      if (opened === 3 && brushes >= 3) {
        setScene("images/scene_finale.jpg");
        setPrompt("圣诞快乐！波西和皮普！");
        confetti();
        sfx.jingle();
        nextButton("🔄 再看一遍、再玩一次", () => openChapter(0));
      }
    }
  }

  renderDots();
  prefetchVideo(0);
  warmImages(0);
})();
