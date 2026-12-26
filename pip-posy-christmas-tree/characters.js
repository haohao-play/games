// Pip (grey bunny) and Posy (brown mouse) — Axel Scheffler picture-book sprites.
const V = "v=2";

function spr(file, cls) {
  return '<image class="spr ' + cls + '" href="./img/' + file + '.png?' + V + '" x="0" y="0" width="160" height="230" preserveAspectRatio="xMidYMax meet"/>';
}

function star(cx, cy, r, fill) {
  const pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? r : r * 0.45;
    pts.push((cx + rr * Math.cos(a)).toFixed(1) + "," + (cy + rr * Math.sin(a)).toFixed(1));
  }
  return '<polygon points="' + pts.join(" ") + '" fill="' + fill + '" stroke="#c98a12" stroke-width="0.6"/>';
}

const PIP =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 230"><g class="happy">' +
  spr("pip-happy", "spr-happy") +
  spr("pip-munch", "spr-munch") +
  spr("pip-tummy", "spr-tummy") +
  spr("pip-sparkly", "spr-sparkly") +
  // chocolate / cookie crumbs near Pip's mouth
  '<g class="crumb crumb-happy" stroke="none">' +
    '<circle cx="72" cy="91" r="2.1" fill="#5a3218"/>' +
    '<circle cx="77" cy="94" r="1.5" fill="#6b3d1e"/>' +
    '<circle cx="91" cy="92" r="1.8" fill="#5a3218"/>' +
  '</g>' +
  '<g class="crumb crumb-munch" stroke="none">' +
    '<circle cx="78" cy="86" r="1.8" fill="#5a3218"/>' +
    '<circle cx="84" cy="89" r="1.4" fill="#6b3d1e"/>' +
    '<circle cx="73" cy="90" r="1.5" fill="#5a3218"/>' +
  '</g>' +
  '<g class="crumb crumb-sad" stroke="none">' +
    '<circle cx="74" cy="99" r="2.0" fill="#5a3218"/>' +
    '<circle cx="80" cy="102" r="1.5" fill="#6b3d1e"/>' +
    '<circle cx="90" cy="100" r="1.7" fill="#5a3218"/>' +
  '</g>' +
  // soft pink cheek glow
  '<g class="blush" stroke="none">' +
    '<ellipse cx="68" cy="86" rx="6" ry="3.4" fill="#f08a8a"/>' +
    '<ellipse cx="96" cy="87" rx="6" ry="3.4" fill="#f08a8a"/>' +
  '</g>' +
  // sparkle stars for the delighted gift moment
  '<g class="stars" stroke="none">' +
    star(28, 36, 7, "#ffd54a") +
    star(132, 28, 5.5, "#ffe58a") +
    star(140, 62, 4.2, "#ffd54a") +
    star(22, 78, 4, "#ffe58a") +
  '</g>' +
  "</g></svg>";

const POSY =
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 230"><g class="happy">' +
  spr("posy-happy", "spr-happy") +
  spr("posy-surprised", "spr-surprised") +
  '<g class="stars" stroke="none">' +
    star(30, 78, 6, "#ffd54a") +
    star(128, 70, 5, "#ffe58a") +
    star(118, 104, 3.8, "#ffd54a") +
  '</g>' +
  "</g></svg>";

export function charSVG(who, state = "happy") {
  const s = who === "pip" ? PIP : POSY;
  return s.replace(/<g class="\w+">/, '<g class="' + state + '">');
}
export function setState(el, state) {
  const g = el.querySelector("svg > g");
  if (g) g.setAttribute("class", state);
}
