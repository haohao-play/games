import { cards as daily } from "./scenes-daily.js";
import { cards as body } from "./scenes-body.js";
import { cards as play } from "./scenes-play.js";
import { cards as actions } from "./scenes-numbers-act.js";
import { cards as count } from "./scenes-numbers-count.js";
import { cards as travel } from "./scenes-travel.js";
import { unlock, speak, soundEnabled, stopVoice } from "./audio.js";
import { icon, logo, landscape } from "./illustrations.js";
export const cards = [
  ...daily,
  ...body,
  ...play,
  ...actions,
  ...count,
  ...travel,
];
const categories = {
  all: ["全部闪卡", "grid", "#293d66"],
  daily: ["日常生活", "daily", "#f5b800"],
  body: ["身体动作", "body", "#3b6fc2"],
  play: ["动物与玩耍", "play", "#c81d25"],
  numbers_act: ["数字动作", "numbers_act", "#3c6e2f"],
  numbers_count: ["数一数", "numbers_count", "#3c6e2f"],
  travel: ["出行游乐场", "travel", "#3c6e2f"],
};
const palette = [
  "#e2f1ed",
  "#fff0c0",
  "#f5dedf",
  "#e1eaf7",
  "#eee5f3",
  "#e4efda",
  "#fce2ce",
  "#e1e9f1",
];
const file = (n) => "./art/" + String(n).padStart(2, "0") + ".webp";
function read(k, d) {
  try {
    return JSON.parse(localStorage.getItem("maisy-" + k)) ?? d;
  } catch {
    return d;
  }
}
function save(k, v) {
  try {
    localStorage.setItem("maisy-" + k, JSON.stringify(v));
  } catch {}
}
function init() {
  const $ = (q) => document.querySelector(q),
    registered = read("stars", []),
    stars = new Set(
      cards
        .filter((c) => Array.isArray(registered) && registered.includes(c.id))
        .map((c) => c.id),
    );
  let category = "all",
    active = null,
    dispose = null,
    muted = read("muted", false),
    auto = read("auto", false),
    scroll = 0;
  const filtered = () =>
    cards.filter((c) => category === "all" || c.category === category);
  const totals = () => {
    $("#stars").innerHTML =
      icon("star") + `<b>${stars.size}</b><span>/ 76</span>`;
    $("#stars").setAttribute(
      "aria-label",
      `已获得 ${stars.size} 颗星，共 76 颗`,
    );
  };
  const sound = () => {
    soundEnabled(!muted);
    $("#sound").innerHTML = icon(muted ? "mute" : "sound");
    $("#sound").setAttribute("aria-pressed", String(!muted));
    $("#sound").title = $("#sound").ariaLabel = muted ? "打开声音" : "关闭声音";
  };
  sound();
  totals();
  $("#brandmark").innerHTML = logo();
  $("#landscape").innerHTML = landscape();
  $("#start").innerHTML = icon("start") + "开始玩闪卡";
  $("#wall-title").innerHTML = icon("book") + "闪卡收藏墙";
  const grid = () => {
    const visible = filtered();
    $("#wall-count").textContent = "共 " + visible.length + " 张闪卡";
    $("#tabs").innerHTML = Object.entries(categories)
      .map(
        ([k, [name, ic, color]]) =>
          `<button data-cat="${k}" style="--category:${color}" aria-pressed="${category === k}">${icon(ic)}${name}<small>${k === "all" ? cards.length : cards.filter((c) => c.category === k).length}</small></button>`,
      )
      .join("");
    $("#grid").innerHTML = visible
      .map(
        (c) =>
          `<button class="flash" data-id="${c.id}" style="--field:${palette[(c.num - 1) % palette.length]};--category:${categories[c.category][2]}"><span class="picture"><span class="num">${String(c.num).padStart(2, "0")}</span><span class="cardstar ${stars.has(c.id) ? "won" : ""}">${icon(stars.has(c.id) ? "star" : "empty")}</span><img src="${file(c.num)}" loading="${c.num <= 8 ? "eager" : "lazy"}" alt="" draggable="false"></span><span class="caption"><span class="card-copy"><strong lang="en">${c.en}</strong><span class="zh">${c.zh}</span></span><span class="card-arrow">${icon("arrow")}</span></span></button>`,
      )
      .join("");
  };
  const mark = (c) => {
    if (!stars.has(c.id)) {
      stars.add(c.id);
      save("stars", [...stars]);
      totals();
    }
    const star = $("#earned");
    if (star) {
      star.innerHTML = icon("star") + " 已收集";
      star.classList.add("won");
    }
  };
  const stage = (c) => {
    dispose?.();
    stopVoice();
    const deck = filtered(),
      i = deck.indexOf(c);
    $("#hub").hidden = true;
    $("#stage").hidden = false;
    const [cat, ic, color] = categories[c.category];
    $("#stage").innerHTML =
      `<div class="stage-top"><button id="wall">${icon("back")}返回闪卡墙</button><span>${i + 1} / ${deck.length}</span></div><article class="playcard" style="--category:${color}"><div class="stage-label"><span>${icon(ic)} ${cat}</span><span id="earned" class="${stars.has(c.id) ? "won" : ""}">${icon(stars.has(c.id) ? "star" : "empty")} ${stars.has(c.id) ? "已收集" : "待收集"}</span></div><div id="scene"></div><div class="lesson"><h1 lang="en">${c.en}</h1><h2>${c.zh}</h2><p>${c.prompt}</p><div class="speech"><button id="en">${icon("sound")}读英文</button><button id="zh">${icon("chat")}听中文意思</button><label><input id="auto" type="checkbox" ${auto ? "checked" : ""}>自动朗读</label></div></div></article><div class="controls"><button id="prev" ${i === 0 ? "disabled" : ""}>${icon("back")}上一个</button><button id="replay">${icon("repeat")}再玩一次</button><button id="next" ${i === deck.length - 1 ? "disabled" : ""}>下一个${icon("arrow")}</button></div>`;
    dispose = c.mount($("#scene"), () => mark(c));
    $("#wall").onclick = () => (location.hash = "");
    $("#en").onclick = () => speak(c.en);
    $("#zh").onclick = () => speak(`${c.zh}。好好，${c.prompt}`, "zh-CN");
    $("#auto").onchange = (e) => {
      auto = e.target.checked;
      save("auto", auto);
      if (auto) speak(c.en);
      else stopVoice();
    };
    $("#prev").onclick = () => open(deck[i - 1]);
    $("#next").onclick = () => open(deck[i + 1]);
    $("#replay").onclick = () => stage(c);
    if (auto) speak(c.en);
  };
  const open = (c) => {
    if (c) location.hash = "card/" + c.id;
  };
  const route = () => {
    const c = cards.find((c) => "#card/" + c.id === location.hash);
    if (c) {
      if (!active) scroll = window.scrollY;
      if (category !== "all" && category !== c.category) category = c.category;
      active = c;
      stage(c);
      window.scrollTo(0, 0);
    } else {
      dispose?.();
      dispose = null;
      stopVoice();
      const last = active;
      active = null;
      $("#hub").hidden = false;
      $("#stage").hidden = true;
      grid();
      if (last) {
        $("#grid")
          .querySelector(`[data-id="${last.id}"]`)
          ?.focus({ preventScroll: true });
        window.scrollTo(0, scroll);
      }
    }
  };
  $("#tabs").onclick = (e) => {
    const b = e.target.closest("button");
    if (b) {
      category = b.dataset.cat;
      grid();
      $("#tabs")
        .querySelector('[aria-pressed="true"]')
        .focus({ preventScroll: true });
    }
  };
  $("#grid").onclick = (e) =>
    open(cards.find((c) => c.id === e.target.closest("button")?.dataset.id));
  $("#start").onclick = () =>
    open(filtered().find((c) => !stars.has(c.id)) || filtered()[0]);
  $("#sound").onclick = () => {
    unlock();
    muted = !muted;
    save("muted", muted);
    sound();
  };
  window.addEventListener("pointerdown", unlock, { once: true, capture: true });
  window.addEventListener("keydown", unlock, { once: true, capture: true });
  window.addEventListener("hashchange", route);
  window.addEventListener("keydown", (e) => {
    if (!active) return;
    if (e.key === "Escape") location.hash = "";
    if (e.key === "ArrowRight") $("#next").click();
    if (e.key === "ArrowLeft") $("#prev").click();
  });
  route();
}
if (typeof document !== "undefined") init();
