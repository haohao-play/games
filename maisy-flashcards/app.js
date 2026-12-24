import { cards as daily } from "./scenes-daily.js?v=20261224stomp6angry";
import { cards as body } from "./scenes-body.js?v=20261224stomp6angry";
import { cards as play } from "./scenes-play.js?v=20261224stomp6angry";
import { cards as actions } from "./scenes-numbers-act.js?v=20261224stomp6angry";
import { cards as count } from "./scenes-numbers-count.js?v=20261224stomp6angry";
import { cards as travel } from "./scenes-travel.js?v=20261224stomp6angry";
import {
  unlock,
  speakCard,
  registerCards,
  soundEnabled,
  stopVoice,
} from "./audio.js?v=20261224stomp6angry";
import { icon, logo, landscape } from "./illustrations.js?v=20261224stomp6angry";
export const cards = [
  ...daily,
  ...body,
  ...play,
  ...actions,
  ...count,
  ...travel,
];
registerCards(cards);
const categories = {
  all: ["All Cards", "grid", "#293d66"],
  daily: ["Daily Life", "daily", "#f5b800"],
  body: ["Body & Actions", "body", "#3b6fc2"],
  play: ["Animals & Play", "play", "#c81d25"],
  numbers_act: ["Action Numbers", "numbers_act", "#3c6e2f"],
  numbers_count: ["Count 1–10", "numbers_count", "#3c6e2f"],
  travel: ["Out & About", "travel", "#3c6e2f"],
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
const ASSET_V = encodeURIComponent(new URLSearchParams(location.search).get("v") || "20261224stomp6angry");
const file = (n) => "./art/" + String(n).padStart(2, "0") + ".webp?v=" + ASSET_V;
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
    auto = read("auto-v2", true),
    scroll = 0,
    lastSpokenId = null,
    lastSpokenAt = 0;
  const triggerCardAudio = (c, force = false) => {
    if (!c) return;
    if (!force && !auto) return;
    const now = Date.now();
    if (!force && lastSpokenId === c.id && now - lastSpokenAt < 500) return;
    lastSpokenId = c.id;
    lastSpokenAt = now;
    speakCard(c);
  };
  const filtered = () =>
    cards.filter((c) => category === "all" || c.category === category);
  const totals = () => {
    $("#stars").innerHTML =
      icon("star") + `<b>${stars.size}</b><span>/ ${cards.length}</span>`;
    $("#stars").setAttribute(
      "aria-label",
      `${stars.size} of ${cards.length} stars collected`,
    );
  };
  const sound = () => {
    soundEnabled(!muted);
    $("#sound").innerHTML = icon(muted ? "mute" : "sound");
    $("#sound").setAttribute("aria-pressed", String(!muted));
    $("#sound").title = $("#sound").ariaLabel = muted
      ? "Unmute sound"
      : "Mute sound";
  };
  sound();
  totals();
  $("#brandmark").innerHTML = logo();
  $("#landscape").innerHTML = landscape();
  $("#start").innerHTML = icon("start") + "Start Playing";
  $("#wall-title").innerHTML = icon("book") + "Flashcards";
  const grid = () => {
    const visible = filtered();
    $("#wall-count").textContent = visible.length + " cards";
    $("#tabs").innerHTML = Object.entries(categories)
      .map(
        ([k, [name, ic, color]]) =>
          `<button data-cat="${k}" style="--category:${color}" aria-pressed="${category === k}">${icon(ic)}${name}<small>${k === "all" ? cards.length : cards.filter((c) => c.category === k).length}</small></button>`,
      )
      .join("");
    $("#grid").innerHTML = visible
      .map(
        (c) =>
          `<button class="flash" data-id="${c.id}" style="--field:${palette[cards.indexOf(c) % palette.length]};--category:${categories[c.category][2]}"><span class="picture"><span class="num">${String(cards.indexOf(c) + 1).padStart(2, "0")}</span><span class="cardstar ${stars.has(c.id) ? "won" : ""}">${icon(stars.has(c.id) ? "star" : "empty")}</span><img src="${file(c.num)}" loading="${c.num <= 8 ? "eager" : "lazy"}" alt="" draggable="false"></span><span class="caption"><span class="card-copy"><strong lang="en">${c.en}</strong></span><span class="card-arrow">${icon("arrow")}</span></span></button>`,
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
      star.innerHTML = icon("star") + " Starred";
      star.classList.add("won");
    }
  };
  const stage = (c) => {
    dispose?.();
    const deck = filtered(),
      i = deck.indexOf(c);
    $("#hub").hidden = true;
    $("#stage").hidden = false;
    const [cat, ic, color] = categories[c.category];
    $("#stage").innerHTML =
      `<div class="stage-top"><button id="wall">${icon("back")}All Cards</button><span>${i + 1} / ${deck.length}</span></div><article class="playcard" style="--category:${color}"><div class="stage-label"><span>${icon(ic)} ${cat}</span><span id="earned" class="${stars.has(c.id) ? "won" : ""}">${icon(stars.has(c.id) ? "star" : "empty")} ${stars.has(c.id) ? "Starred" : "Tap to Play"}</span></div><div id="scene"></div><div class="lesson"><h1 lang="en">${c.en}</h1><p lang="en">${c.prompt}</p><div class="speech"><button id="en">${icon("sound")}Listen</button><label><input id="auto" type="checkbox" ${auto ? "checked" : ""}>Auto-read</label></div></div></article><div class="controls"><button id="prev" ${i === 0 ? "disabled" : ""}>${icon("back")}Prev</button><button id="replay">${icon("repeat")}Replay</button><button id="next" ${i === deck.length - 1 ? "disabled" : ""}>Next${icon("arrow")}</button></div>`;
    dispose = c.mount($("#scene"), () => mark(c));
    $("#wall").onclick = () => {
      stopVoice();
      location.hash = "";
    };
    $("#en").onclick = () => {
      unlock();
      triggerCardAudio(c, true);
    };
    $("#auto").onchange = (e) => {
      unlock();
      auto = e.target.checked;
      save("auto-v2", auto);
      if (auto) triggerCardAudio(c, true);
      else stopVoice();
    };
    $("#prev").onclick = () => open(deck[i - 1]);
    $("#next").onclick = () => open(deck[i + 1]);
    $("#replay").onclick = () => {
      unlock();
      triggerCardAudio(c, true);
      stage(c);
    };
    triggerCardAudio(c, false);
  };
  const open = (c) => {
    if (!c) return;
    unlock();
    // Play synchronously inside the user tap/click gesture for iOS/Feishu/WeChat
    triggerCardAudio(c, false);
    location.hash = "card/" + c.id;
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
    unlock();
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
    if (!muted && active) triggerCardAudio(active, true);
  };
  for (const ev of ["touchstart", "pointerdown", "click", "keydown"]) {
    window.addEventListener(ev, unlock, { capture: true, passive: true });
  }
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
