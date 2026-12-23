// The drawings use a shared 160 × 190 coordinate space so every joint can be posed independently.
export const ink = "#211e1b",
  white = "#fffdf4",
  red = "#ef493d",
  blue = "#4286d8",
  yellow = "#ffce3d",
  green = "#61a95c",
  orange = "#ff9850";
export const path = (d, fill = "none", more = "") =>
  `<path d="${d}" fill="${fill}" ${more}/>`;
export const oval = (x, y, rx, ry, fill, more = "") =>
  `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${fill}" ${more}/>`;
export const box = (x, y, w, h, r, fill) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}"/>`;
export const group = (s, t = "", more = "") =>
  `<g transform="${t}" ${more}>${s}</g>`;
export const at = (x, y, s, art) =>
  group(art, `translate(${x} ${y}) scale(${s})`);
export const label = (x, y, str, size = 22, color = ink) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" stroke="none" fill="${color}" font-weight="900" font-family="system-ui,sans-serif">${str}</text>`;
export const star = (x, y, s = 1, c = yellow) =>
  at(
    x,
    y,
    s,
    path("M0 -12 4 -4 13 -3 7 4 8 13 0 9 -9 13 -8 4 -14 -3 -5 -5Z", c),
  );
export function flower(x, y, s = 1, c = white) {
  return at(
    x,
    y,
    s,
    Array.from({ length: 5 }, (_, i) =>
      group(oval(0, -8, 5, 8, c), `rotate(${72 * i})`),
    ).join("") + oval(0, 0, 4, 4, yellow),
  );
}
const colors = {
  Maisy: white,
  Charley: "#66ae60",
  Eddie: "#a6aba1",
  Tallulah: "#ffcf32",
  Cyril: "#b7763f",
  Koala: "#a4a6a2",
  Donkey: "#9a9d97",
  Ostrich: "#edcdae",
  Flamingo: "#f6a7b2",
  Penguin: "#353b42",
  Panda: "#fffdf4",
  Cat: "#414047",
  Dog: "#fffdf4",
  Horse: "#ad764f",
  Sheep: "#faf5e8",
  Kangaroo: "#b48149",
  Raccoon: "#aaa59b",
  Duck: "#ffdb4d",
  Seagull: "#f9f5e6",
};
const outfits = {
  bath: white,
  undies: white,
  redShirt: red,
  overalls: blue,
  pajamas: "#7194ce",
  smock: yellow,
  swimsuit: "#76bdba",
  flowerDress: red,
  winter: blue,
  soccer: red,
  jacket: orange,
  coat: white,
  starry: blue,
  dress: "#648ccc",
  shirt: orange,
};
function head(name, c, o) {
  let h = "",
    eyeX = 89,
    eyeY = 50,
    mouth = "";
  const ear = (x, y, rx, ry, inner) =>
    oval(x, y, rx, ry, c) +
    oval(x, y, rx * 0.55, ry * 0.64, inner, 'stroke="none"');
  const bird = [
    "Tallulah",
    "Duck",
    "Ostrich",
    "Flamingo",
    "Seagull",
    "Penguin",
  ].includes(name);
  if (name === "Maisy") {
    h =
      ear(52, 24, 13, 19, "#f7bd94") +
      ear(81, 20, 12, 17, "#f7bd94") +
      path(
        "M43 38 Q51 24 75 29 Q97 30 117 43 L135 50 Q139 62 115 66 Q99 74 83 80 Q62 90 48 76 Q34 62 43 38Z",
        c,
      ) +
      oval(132, 52, 8, 11, ink);
    h += path(
      "M109 42l-2 -16 M118 43l1 -16 M125 44l5 -13 M113 64l-1 13 M119 62l4 14 M125 61l6 9",
      "none",
      'stroke="#d78445" stroke-width="2.7"',
    );
  } else if (name === "Charley") {
    h =
      path(
        "M38 71Q29 43 46 32Q53 19 64 32Q73 20 82 37L133 34Q151 40 134 55L83 60L78 78Z",
        c,
      ) + path("M83 56l5 9 6 -10 6 8 6 -10 7 7 6 -10", "white");
    h += group(
      path("M61 61Q94 64 135 54Q143 72 111 74L73 76Z", c),
      "rotate(" + (o.jaw || 0) + " 64 63)",
      'data-joint="jaw"',
    );
    eyeX = 69;
    eyeY = 37;
  } else if (name === "Eddie") {
    h =
      oval(78, 54, 38, 37, c) +
      oval(49, 58, 22, 29, c) +
      path(
        "M100 45Q122 52 117 79Q116 94 130 87Q142 77 142 88Q127 120 107 99Q97 87 101 67",
        c,
        `transform="rotate(${o.trunk || 0} 102 56)"`,
      ) +
      path("M99 68q13 10 20 -2q-3 17 -18 11", white);
  } else if (bird) {
    if (["Ostrich", "Flamingo"].includes(name))
      h += path("M59 103Q76 78 66 32L81 30Q97 88 79 107Z", c);
    h +=
      oval(78, 50, 31, 30, c) +
      path(
        "M102 44q24 -1 37 14l-36 5Z",
        name === "Flamingo" ? "#e3ad72" : orange,
      );
    if (name === "Penguin") h += oval(88, 53, 14, 20, white);
    if (name === "Tallulah")
      h += path(
        "M61 24Q39 11 40 25Q39 40 58 32Q76 45 74 28Q74 18 61 24Z",
        o.bow || blue,
      );
  } else {
    const tall = ["Donkey", "Horse", "Kangaroo"].includes(name),
      pointed = ["Cat", "Dog", "Raccoon", "Cyril"].includes(name);
    h += tall
      ? ear(54, 15, 8, 24, "#ddafa0") + ear(77, 13, 8, 23, "#ddafa0")
      : pointed
        ? path("M39 48l0 -35 25 19 21 -2 17 -19 -1 37Z", c)
        : ear(43, 33, 18, 17, name === "Panda" ? ink : "#d8cabb") +
          ear(94, 29, 17, 16, name === "Panda" ? ink : "#d8cabb");
    h += oval(71, 55, 36, 33, c);
    if (name === "Panda" || name === "Raccoon")
      h += oval(58, 50, 10, 11, ink) + oval(88, 49, 10, 11, ink);
    if (tall || name === "Dog")
      h += oval(97, 67, 25, 16, name === "Horse" ? "#d1ac80" : c);
    if (name === "Sheep")
      h += oval(80, 58, 23, 21, "#615b53") + oval(62, 35, 24, 13, white);
    h += oval(
      name === "Koala" ? 80 : 99,
      61,
      name === "Koala" ? 10 : 6,
      name === "Koala" ? 14 : 5,
      ink,
    );
    if (name === "Koala")
      h += path("M74 23Q56 9 55 22Q53 35 72 29Q89 41 89 25Q90 13 74 23Z", red);
  }
  const eye = (x, y) =>
    o.closed
      ? path(`M${x - 4} ${y}q4 5 8 0`)
      : oval(x, y, o.wide ? 4.8 : 2.7, o.wide ? 6 : 4, ink, 'stroke="none"');
  h += eye(eyeX, eyeY) + eye(eyeX - 19, eyeY + 2);
  if (name !== "Charley")
    mouth = o.open
      ? oval(91, 73, 7, 5, "#d96864")
      : path(o.happy ? "M66 69q12 18 26 0" : "M75 72q7 6 13 -1");
  if (o.happy) h += oval(62, 64, 8, 5, "#f5ac94", 'stroke="none"');
  if (o.hat)
    h += path(
      "M36 28L52 18Q53 -12 77 -3Q89 0 95 18L112 22Q101 34 36 28Z",
      o.hat,
    );
  if (name === "Donkey" || name === "Horse")
    h += path("M44 34l-10 7 4 -12 -9 4 7 -13 -7 1 9 -11 8 19Z", "#51443b");
  if (name === "Dog")
    h +=
      path("M46 32Q29 20 28 53Q27 67 41 56Z", "#514b44") +
      oval(69, 53, 5, 7, "#504d48");
  if (name === "Raccoon")
    h +=
      path("M40 42q29 4 49 -4l11 9q-9 18 -23 9q-21 12 -37 -5Z", "#555855") +
      oval(61, 49, 3, 4, white) +
      oval(87, 47, 3, 4, white);
  if (name === "Ostrich")
    h += path(
      "M61 26q-7 -12 -2 -17 M67 25q-2 -12 5 -15",
      "none",
      'stroke-width="2"',
    );
  return group(
    h + mouth,
    `translate(${o.headX || 0} ${o.headY || 0}) rotate(${o.head || 0} 70 77) scale(${o.faceScale || 1} 1)`,
    'data-joint="head"',
  );
}
export function character(name = "Maisy", o = {}) {
  const c = colors[name] || white,
    cloth =
      o.color ||
      outfits[o.outfit] ||
      {
        Charley: orange,
        Tallulah: blue,
        Cyril: yellow,
        Koala: blue,
        Donkey: red,
        Eddie: "#e39861",
      }[name] ||
      red;
  const wild = [
    "Horse",
    "Sheep",
    "Panda",
    "Cat",
    "Dog",
    "Ostrich",
    "Duck",
    "Seagull",
    "Flamingo",
  ].includes(name);
  const limb = (d, col, w) =>
    path(d, "none", `stroke="${ink}" stroke-width="${w + 5}"`) +
    path(d, "none", `stroke="${col}" stroke-width="${w}"`);
  let tail = "";
  if (
    [
      "Maisy",
      "Cat",
      "Dog",
      "Kangaroo",
      "Charley",
      "Donkey",
      "Raccoon",
      "Horse",
    ].includes(name)
  )
    tail = limb(
      "M48 134Q25 153 18 131Q13 110 4 118",
      name === "Maisy" ? "#edb789" : c,
      name === "Charley" || name === "Raccoon" ? 13 : 5,
    );
  if (name === "Cyril")
    tail = path("M55 140Q7 146 5 98Q5 64 32 67Q59 68 40 95Q25 120 55 120Z", c);
  const leg = (x, a) =>
    group(
      limb(`M${x} 134l0 27`, c, 10) +
        oval(x + 4, 169, 12, 5, wild ? c : "#e8a05e"),
      `rotate(${a} ${x} 134)`,
      `data-joint="leg-${x}"`,
    );
  let body = oval(66, 113, 29, 37, c);
  if ((!wild || o.outfit === "coat") && o.outfit !== "bath") {
    body += path(
      "M47 81Q64 87 81 81L96 133Q69 143 37 132Z",
      o.outfit === "undies" ? c : cloth,
    );
    if (o.outfit === "overalls")
      body += path("M47 84l8 1 4 16 16 -1 2 -15 8 1 7 43 -47 2Z", "#578bc7");
    if (o.outfit === "undies")
      body += path("M39 126Q64 133 92 124L80 145 57 148Z", white);
    if (
      ["flowerDress", "dress", "pajamas", "starry", "undies"].includes(
        o.outfit,
      ) ||
      ["Tallulah", "Donkey", "Koala"].includes(name)
    ) {
      for (const [x, y] of [
        [53, 101],
        [70, 108],
        [84, 122],
        [52, 126],
      ])
        body +=
          o.outfit === "starry"
            ? star(x, y, 0.34, yellow)
            : oval(x, y, 3, 3, white, 'stroke="none"');
    }
    if (name === "Charley" || o.outfit === "swimsuit")
      body += path(
        "M47 97l37 -2 M44 111l44 -2",
        "none",
        `stroke="${white}" stroke-width="6"`,
      );
  }
  if (o.outfit === "soccer") body += label(67, 115, "1", 20, white);
  if (o.outfit === "smock")
    body += path("M52 112h27l-3 14q-12 7 -22 -1Z", "#f4ae42");
  if (o.outfit === "winter")
    body += path("M45 82q18 9 40 1l3 10 -18 3 10 18 -12 5 -9 -24 -17 -2Z", red);
  if (o.outfit === "flowerDress") body += flower(63, 115, 0.46, "#fff2ae");
  if (o.outfit === "coat")
    body +=
      path(
        "M51 84l11 16 7 -11 7 7 7 -11 M67 94v36",
        "none",
        'stroke-width="1.8"',
      ) + box(74, 107, 11, 8, 1, white);
  if (name === "Koala" || name === "Tallulah")
    body += path("M41 121q28 11 49 0l7 15q-33 12 -61 -1Z", cloth);
  if (name === "Charley" && !o.hat)
    body += path("M43 133q23 6 44 -1l-1 19 -18 2 -3 -9 -5 10 -17 -1Z", blue);
  const arm = (x, a, far) =>
    group(
      limb(`M${x} 94q${far ? -14 : 9} 14 ${far ? -20 : 17} 27`, c, 10),
      `rotate(${a} ${x} 94)`,
      `data-joint="arm-${x}"`,
    );
  if (name === "Raccoon")
    tail += path(
      "M19 130l-4 4 M26 142l-1 5 M37 140l3 5",
      "none",
      'stroke-width="5"',
    );
  if (name === "Penguin") body += oval(74, 112, 17, 24, "#fffbec");
  if (name === "Sheep")
    body += Array.from({ length: 8 }, (_, i) =>
      oval(
        52 + (i % 3) * 14,
        91 + Math.floor(i / 3) * 14,
        12,
        10,
        "#fffaf0",
        'stroke-width="1"',
      ),
    ).join("");
  if (name === "Kangaroo")
    body += path("M42 118q17 10 45 -1q-7 36 -34 23Z", "#cf9c63");
  const art =
    tail +
    leg(51, o.legL || 0) +
    leg(80, o.legR || 0) +
    arm(47, o.armL || 0, true) +
    body +
    head(name, c, o) +
    (o.outfit === "coat" && name === "Flamingo"
      ? path("M52 32l3 -18 34 -2 5 17Z", white) +
        path("M69 16v11 M64 21h11", "none", 'stroke="#c94e42" stroke-width="3"')
      : "") +
    arm(82, o.armR || 0, false);
  return group(
    art,
    "",
    `stroke="${ink}" stroke-width="3.8" stroke-linejoin="round" stroke-linecap="round"`,
  );
}
export const drawMaisy = (opts) => character("Maisy", opts);
export const drawCharley = (opts) => character("Charley", opts);
export const drawEddie = (opts) => character("Eddie", opts);
export const drawTallulah = (opts) => character("Tallulah", opts);
export const drawCyril = (opts) => character("Cyril", opts);
export const drawKoala = (opts) => character("Koala", opts);
export const drawDonkey = (opts) => character("Donkey", opts);
export const drawOstrich = (opts) => character("Ostrich", opts);
export const drawFlamingo = (opts) => character("Flamingo", opts);
export const drawPenguin = (opts) => character("Penguin", opts);
export const drawPanda = (opts) => character("Panda", opts);
export const drawCat = (opts) => character("Cat", opts);
export const drawDog = (opts) => character("Dog", opts);
export const drawHorse = (opts) => character("Horse", opts);
export const drawSheep = (opts) => character("Sheep", opts);
export const drawKangaroo = (opts) => character("Kangaroo", opts);
export const drawRaccoon = (opts) => character("Raccoon", opts);
export const drawDuck = (opts) => character("Duck", opts);
export const drawSeagull = (opts) => character("Seagull", opts);
export function countingItem(n, x, y, w, h) {
  return `<image href="./art/item-${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}"/>`;
}
