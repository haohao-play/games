// Axel Scheffler-inspired storybook props & illustrated scene SVG elements

export function starPoints(cx, cy, rOuter, rInner, points = 5) {
  const pts = [];
  for (let i = 0; i < points * 2; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / points;
    const r = i % 2 === 0 ? rOuter : rInner;
    pts.push(`${(cx + Math.cos(a) * r).toFixed(1)},${(cy + Math.sin(a) * r).toFixed(1)}`);
  }
  return pts.join(" ");
}

// Hand-drawn lush pine Christmas tree (matches the book cover's green pine tree in a red-brown pot!)
export function renderChristmasTree(opts = {}) {
  const {
    lit = false,
    showStar = false,
    showPaperChain = false,
    treats = [], // [{type:'biscuit'|'choc'|'cane', x, y, id}]
    papers = [], // [{type:'star-pink'|'star-blue'|'star-yellow'|'star-green'|'bell'|'flake', x, y}]
  } = opts;

  const fairyLights = lit ? `
    <g class="twinkle-lights">
      <circle cx="155" cy="95" r="5" fill="#fff176"/><circle cx="190" cy="108" r="5" fill="#ff7043"/>
      <circle cx="128" cy="145" r="5.5" fill="#81d4fa"/><circle cx="170" cy="152" r="5.5" fill="#fff176"/>
      <circle cx="218" cy="155" r="5.5" fill="#f48fb1"/><circle cx="105" cy="202" r="6" fill="#fff176"/>
      <circle cx="150" cy="212" r="6" fill="#ff7043"/><circle cx="200" cy="208" r="6" fill="#81d4fa"/>
      <circle cx="242" cy="214" r="6" fill="#fff176"/><circle cx="95" cy="258" r="6" fill="#f48fb1"/>
      <circle cx="145" cy="264" r="6" fill="#fff176"/><circle cx="205" cy="262" r="6" fill="#ff7043"/>
      <circle cx="255" cy="260" r="6" fill="#81d4fa"/>
    </g>` : "";

  const paperChainSvg = showPaperChain ? `
    <g stroke="#231f20" stroke-width="1.6">
      <!-- Top colorful paper chain garland -->
      <ellipse cx="136" cy="142" rx="9" ry="5" transform="rotate(18 136 142)" fill="#e74c3c"/>
      <ellipse cx="150" cy="147" rx="9" ry="5" transform="rotate(12 150 147)" fill="#f7d358"/>
      <ellipse cx="165" cy="150" rx="9" ry="5" transform="rotate(5 165 150)" fill="#4fc3f7"/>
      <ellipse cx="180" cy="151" rx="9" ry="5" transform="rotate(-4 180 151)" fill="#f06292"/>
      <ellipse cx="195" cy="148" rx="9" ry="5" transform="rotate(-14 195 148)" fill="#66bb6a"/>
      <ellipse cx="209" cy="143" rx="9" ry="5" transform="rotate(-22 209 143)" fill="#e74c3c"/>
      <!-- Lower colorful paper chain garland -->
      <ellipse cx="98" cy="238" rx="10" ry="5.5" transform="rotate(20 98 238)" fill="#4fc3f7"/>
      <ellipse cx="114" cy="244" rx="10" ry="5.5" transform="rotate(14 114 244)" fill="#f06292"/>
      <ellipse cx="131" cy="249" rx="10" ry="5.5" transform="rotate(8 131 249)" fill="#f7d358"/>
      <ellipse cx="148" cy="252" rx="10" ry="5.5" transform="rotate(2 148 252)" fill="#e74c3c"/>
      <ellipse cx="166" cy="253" rx="10" ry="5.5" transform="rotate(-2 166 253)" fill="#66bb6a"/>
      <ellipse cx="184" cy="252" rx="10" ry="5.5" transform="rotate(-8 184 252)" fill="#4fc3f7"/>
      <ellipse cx="202" cy="248" rx="10" ry="5.5" transform="rotate(-14 202 248)" fill="#f06292"/>
      <ellipse cx="219" cy="243" rx="10" ry="5.5" transform="rotate(-20 219 243)" fill="#f7d358"/>
      <ellipse cx="235" cy="236" rx="10" ry="5.5" transform="rotate(-26 235 236)" fill="#e74c3c"/>
    </g>` : "";

  const treatEls = treats.map(t => {
    if (t.type === "biscuit") {
      return `<g class="tree-treat" data-id="${t.id}" transform="translate(${t.x},${t.y})">
        <line x1="0" y1="-18" x2="0" y2="-8" stroke="#d93829" stroke-width="2"/>
        <polygon points="${starPoints(0, 0, 16, 7.5)}" fill="#d99a4e" stroke="#231f20" stroke-width="1.8"/>
        <polygon points="${starPoints(0, 0, 10, 4.8)}" fill="#fff4e0"/>
        <circle cx="-3" cy="-2" r="1.8" fill="#e53935"/><circle cx="3" cy="2" r="1.8" fill="#43a047"/><circle cx="1" cy="-4" r="1.6" fill="#1e88e5"/>
      </g>`;
    }
    if (t.type === "choc") {
      return `<g class="tree-treat" data-id="${t.id}" transform="translate(${t.x},${t.y})">
        <line x1="0" y1="-20" x2="0" y2="-11" stroke="#f7d358" stroke-width="2"/>
        <path d="M-11,8 C-11,-5 -7,-12 0,-12 C7,-12 11,-5 11,8 L14,12 L-14,12 Z" fill="#c9882b" stroke="#231f20" stroke-width="1.8"/>
        <path d="M-6,-4 C-4,-8 2,-9 5,-5" fill="none" stroke="#ffe599" stroke-width="2" stroke-linecap="round"/>
        <circle cx="0" cy="13" r="3.5" fill="#7c4a1d" stroke="#231f20" stroke-width="1.4"/>
      </g>`;
    }
    return `<g class="tree-treat" data-id="${t.id}" transform="translate(${t.x},${t.y})">
      <path d="M0,14 L0,-6 C0,-14 11,-14 11,-6" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round"/>
      <path d="M0,14 L0,-6 C0,-14 11,-14 11,-6" fill="none" stroke="#d93829" stroke-width="7" stroke-dasharray="5,5" stroke-linecap="round"/>
      <path d="M0,14 L0,-6 C0,-14 11,-14 11,-6" fill="none" stroke="#231f20" stroke-width="1.4" stroke-linecap="round"/>
    </g>`;
  }).join("");

  const paperEls = papers.map(p => {
    if (p.type.startsWith("star-")) {
      const col = { "star-pink": "#f06292", "star-blue": "#4fc3f7", "star-yellow": "#ffd54f", "star-green": "#66bb6a" }[p.type] || "#ffd54f";
      return `<g transform="translate(${p.x},${p.y})">
        <line x1="0" y1="-20" x2="0" y2="-10" stroke="#231f20" stroke-width="1.5"/>
        <polygon points="${starPoints(0, 0, 17, 7.5)}" fill="${col}" stroke="#231f20" stroke-width="1.8"/>
      </g>`;
    }
    if (p.type === "bell") {
      return `<g transform="translate(${p.x},${p.y})">
        <line x1="0" y1="-19" x2="0" y2="-10" stroke="#d93829" stroke-width="1.8"/>
        <path d="M-11,9 C-11,-4 -7,-11 0,-11 C7,-11 11,-4 11,9 L15,13 L-15,13 Z" fill="#e53935" stroke="#231f20" stroke-width="1.8"/>
        <path d="M-8,6 L8,6" stroke="#ffd54f" stroke-width="3"/>
        <circle cx="0" cy="14" r="3.5" fill="#ffd54f" stroke="#231f20" stroke-width="1.4"/>
      </g>`;
    }
    return `<g transform="translate(${p.x},${p.y})">
      <line x1="0" y1="-19" x2="0" y2="-10" stroke="#231f20" stroke-width="1.5"/>
      <g stroke="#e53935" stroke-width="3.5" stroke-linecap="round">
        <line x1="0" y1="-12" x2="0" y2="12"/><line x1="-12" y1="0" x2="12" y2="0"/>
        <line x1="-8.5" y1="-8.5" x2="8.5" y2="8.5"/><line x1="8.5" y1="-8.5" x2="-8.5" y2="8.5"/>
      </g>
      <circle cx="0" cy="0" r="3.5" fill="#fff8e1" stroke="#231f20" stroke-width="1.3"/>
    </g>`;
  }).join("");

  const topStar = showStar ? `
    <g class="top-star-lit" transform="translate(170, 42)">
      ${lit ? '<circle cx="0" cy="0" r="34" fill="#fff176" opacity="0.45"/>' : ''}
      <polygon points="${starPoints(0, 0, 24, 10.5)}" fill="#ffd54f" stroke="#231f20" stroke-width="2.2" stroke-linejoin="round"/>
    </g>` : "";

  return `<svg viewBox="0 0 340 360" xmlns="http://www.w3.org/2000/svg" class="tree-svg">
    <!-- Red-brown pot & trunk -->
    <rect x="155" y="280" width="30" height="36" fill="#7c4f2b" stroke="#231f20" stroke-width="2.2"/>
    <path d="M126,304 L214,304 L204,348 C202,353 138,353 136,348 Z" fill="#c94b38" stroke="#231f20" stroke-width="2.3" stroke-linejoin="round"/>
    <rect x="120" y="296" width="100" height="13" rx="5" fill="#df5b46" stroke="#231f20" stroke-width="2.2"/>

    <!-- Layered hand-drawn pine boughs -->
    <path d="M170,46 L128,110 L146,108 L96,174 L120,171 L64,238 L94,234 L48,292 C95,302 245,302 292,292 L246,234 L276,238 L220,171 L244,174 L194,108 L212,110 Z"
          fill="#2d8649" stroke="#231f20" stroke-width="2.5" stroke-linejoin="round"/>
    <!-- Pine texture & lighter highlight boughs -->
    <path d="M170,56 L138,108 L156,108 L112,170 L136,168 L84,232 L114,230 L74,284 C122,292 218,292 266,284 L226,230 L256,232 L204,168 L228,170 L184,108 L202,108 Z"
          fill="#389c57" opacity="0.55"/>
    <g stroke="#1b5e30" stroke-width="2" stroke-linecap="round" opacity="0.55">
      <line x1="150" y1="120" x2="170" y2="115"/><line x1="190" y1="125" x2="172" y2="120"/>
      <line x1="122" y1="184" x2="155" y2="178"/><line x1="218" y1="186" x2="185" y2="180"/>
      <line x1="96" y1="248" x2="140" y2="242"/><line x1="244" y1="248" x2="198" y2="242"/>
    </g>

    ${paperChainSvg}
    ${fairyLights}
    ${treatEls}
    ${paperEls}
    ${topStar}
  </svg>`;
}

// Biscuit SVG for Chapter 2 & 3
export function renderBiscuit(shape = "star", iced = false, baked = false) {
  const dough = baked ? "#d99443" : "#ecc78c";
  const stroke = "#231f20";
  let body = "";
  let icing = "";
  if (shape === "star") {
    body = `<polygon points="${starPoints(40, 40, 32, 14.5)}" fill="${dough}" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round"/>`;
    icing = iced ? `<polygon points="${starPoints(40, 40, 21, 9.5)}" fill="#fff8ec" stroke="#e53935" stroke-width="1.8"/><circle cx="34" cy="36" r="2.8" fill="#e53935"/><circle cx="46" cy="38" r="2.8" fill="#43a047"/><circle cx="40" cy="46" r="2.8" fill="#1e88e5"/>` : "";
  } else if (shape === "heart") {
    body = `<path d="M40,66 C14,48 12,26 24,18 C32,13 38,19 40,24 C42,19 48,13 56,18 C68,26 66,48 40,66 Z" fill="${dough}" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round"/>`;
    icing = iced ? `<path d="M40,56 C23,44 21,30 29,24 C34,21 38,25 40,29 C42,25 46,21 51,24 C59,30 57,44 40,56 Z" fill="#f48fb1"/><circle cx="35" cy="36" r="2.5" fill="#fff"/><circle cx="45" cy="35" r="2.5" fill="#fff176"/><circle cx="40" cy="45" r="2.5" fill="#fff"/>` : "";
  } else if (shape === "bell") {
    body = `<path d="M18,58 C18,32 26,16 40,16 C54,16 62,32 62,58 L67,65 L13,65 Z" fill="${dough}" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round"/>`;
    icing = iced ? `<path d="M23,48 L57,48" stroke="#ffd54f" stroke-width="6" stroke-linecap="round"/><circle cx="40" cy="32" r="5" fill="#e53935"/><circle cx="31" cy="58" r="2.6" fill="#43a047"/><circle cx="49" cy="58" r="2.6" fill="#43a047"/>` : "";
  } else {
    body = `<path d="M40,12 L22,36 L30,36 L16,58 L35,58 L35,68 L45,68 L45,58 L64,58 L50,36 L58,36 Z" fill="${dough}" stroke="${stroke}" stroke-width="2.4" stroke-linejoin="round"/>`;
    icing = iced ? `<path d="M40,18 L27,36 L33,36 L23,54 L57,54 L47,36 L53,36 Z" fill="#66bb6a"/><circle cx="40" cy="30" r="3" fill="#ffd54f"/><circle cx="34" cy="45" r="3" fill="#e53935"/><circle cx="46" cy="46" r="3" fill="#4fc3f7"/>` : "";
  }
  return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" class="prop-svg">${body}${icing}</svg>`;
}

export function renderChocBell() {
  return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" class="prop-svg">
    <path d="M40,8 L40,16" stroke="#ffd54f" stroke-width="3" stroke-linecap="round"/>
    <path d="M20,56 C20,30 27,16 40,16 C53,16 60,30 60,56 L66,64 L14,64 Z" fill="#d4922a" stroke="#231f20" stroke-width="2.4" stroke-linejoin="round"/>
    <path d="M28,32 C31,24 41,22 47,26" fill="none" stroke="#fff0b3" stroke-width="3.5" stroke-linecap="round"/>
    <circle cx="40" cy="66" r="6" fill="#6d3e16" stroke="#231f20" stroke-width="2"/>
  </svg>`;
}

export function renderCandyCane() {
  return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" class="prop-svg">
    <path d="M36,68 L36,28 C36,14 58,14 58,28" fill="none" stroke="#231f20" stroke-width="15" stroke-linecap="round"/>
    <path d="M36,68 L36,28 C36,14 58,14 58,28" fill="none" stroke="#ffffff" stroke-width="11" stroke-linecap="round"/>
    <path d="M36,68 L36,28 C36,14 58,14 58,28" fill="none" stroke="#e53935" stroke-width="11" stroke-dasharray="8,8" stroke-linecap="round"/>
  </svg>`;
}

export function renderPaperStar(color = "#f06292") {
  return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" class="prop-svg">
    <polygon points="${starPoints(40, 40, 32, 14)}" fill="${color}" stroke="#231f20" stroke-width="2.4" stroke-linejoin="round"/>
  </svg>`;
}

export function renderPaperBell(painted = false) {
  return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" class="prop-svg">
    <path d="M20,56 C20,30 27,16 40,16 C53,16 60,30 60,56 L66,64 L14,64 Z" fill="${painted ? '#e53935' : '#fbf7ee'}" stroke="#231f20" stroke-width="2.4" stroke-linejoin="round"/>
    ${painted ? '<path d="M22,49 L58,49" stroke="#ffd54f" stroke-width="6"/><circle cx="40" cy="66" r="5.5" fill="#ffd54f" stroke="#231f20" stroke-width="2"/>' : '<path d="M32,36 L48,36" stroke="#c8c2b4" stroke-width="2" stroke-dasharray="4,4"/>'}
  </svg>`;
}

export function renderPaperFlake(painted = false) {
  const col = painted ? "#29b6f6" : "#d8d2c5";
  return `<svg viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg" class="prop-svg">
    <g stroke="${col}" stroke-width="6" stroke-linecap="round">
      <line x1="40" y1="12" x2="40" y2="68"/><line x1="12" y1="40" x2="68" y2="40"/>
      <line x1="20" y1="20" x2="60" y2="60"/><line x1="60" y1="20" x2="20" y2="60"/>
    </g>
    <circle cx="40" cy="40" r="8" fill="${painted ? '#ffd54f' : '#fbf7ee'}" stroke="#231f20" stroke-width="2"/>
  </svg>`;
}
