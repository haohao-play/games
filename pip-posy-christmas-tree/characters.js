// Faithful Axel Scheffler-style Pip & Posy character renderer
// Modeled directly on the official "Pip and Posy: The Christmas Tree" picture book cover

export const CHAR_DEFS = `
  <defs>
    <filter id="inkWobble" x="-6%" y="-6%" width="112%" height="112%">
      <feTurbulence type="fractalNoise" baseFrequency="0.032" numOctaves="2" seed="7" result="noise"/>
      <feDisplacementMap in="SourceGraphic" in2="noise" scale="1.25" xChannelSelector="R" yChannelSelector="G"/>
    </filter>
    <radialGradient id="pipFur" cx="42%" cy="32%" r="68%">
      <stop offset="0%" stop-color="#a8aaae"/>
      <stop offset="55%" stop-color="#8b8d92"/>
      <stop offset="100%" stop-color="#707278"/>
    </radialGradient>
    <linearGradient id="pipFurLimb" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#9b9da2"/>
      <stop offset="100%" stop-color="#75777d"/>
    </linearGradient>
    <linearGradient id="pinkInner" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#efb6b4"/>
      <stop offset="100%" stop-color="#dc9390"/>
    </linearGradient>
    <linearGradient id="pipTeal" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0%" stop-color="#227574"/>
      <stop offset="50%" stop-color="#1b6161"/>
      <stop offset="100%" stop-color="#164e4f"/>
    </linearGradient>
    <linearGradient id="knitWhite" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#faf8f2"/>
      <stop offset="100%" stop-color="#e7e3d8"/>
    </linearGradient>
    <linearGradient id="knitRed" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#e44434"/>
      <stop offset="100%" stop-color="#c32d21"/>
    </linearGradient>
    <radialGradient id="posyFur" cx="40%" cy="30%" r="70%">
      <stop offset="0%" stop-color="#cf944a"/>
      <stop offset="55%" stop-color="#b57834"/>
      <stop offset="100%" stop-color="#915b22"/>
    </radialGradient>
    <linearGradient id="posyYellow" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#f7d358"/>
      <stop offset="100%" stop-color="#e2b432"/>
    </linearGradient>
    <linearGradient id="posySkirt" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#8067b3"/>
      <stop offset="100%" stop-color="#60498f"/>
    </linearGradient>
    <linearGradient id="cardboard" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#d8a86e"/>
      <stop offset="100%" stop-color="#b8844b"/>
    </linearGradient>
  </defs>
`;

function reindeerSil(x, y, scale = 1) {
  return `<g transform="translate(${x},${y}) scale(${scale})" fill="#3b2618">
    <ellipse cx="0" cy="0" rx="5.2" ry="2.5"/>
    <path d="M3.5,-1.5 L6.2,-5.2 L8.2,-4.8 L6.2,-2.5 L5.2,0.5 Z"/>
    <path d="M5.8,-5 L5.2,-7.6 M5.8,-5 L7.2,-7.2 M6.6,-5.2 L8.1,-6.6" stroke="#3b2618" stroke-width="0.9" stroke-linecap="round"/>
    <path d="M-3.5,1.8 L-6.2,5.6 M-1.5,2 L-3,5.8 M2.2,1.8 L4.4,5.6 M3.8,1.2 L6.5,4.2" stroke="#3b2618" stroke-width="1.35" stroke-linecap="round"/>
    <circle cx="-5.5" cy="-1.2" r="1.1"/>
  </g>`;
}

function miniStar(cx, cy, r = 5.5, fill = "#d93829") {
  let pts = [];
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5;
    const rad = i % 2 === 0 ? r : r * 0.44;
    pts.push(`${(cx + Math.cos(a) * rad).toFixed(1)},${(cy + Math.sin(a) * rad).toFixed(1)}`);
  }
  return `<polygon points="${pts.join(' ')}" fill="${fill}" stroke="#7c1d15" stroke-width="0.6"/>`;
}

/**
 * Render Axel Scheffler's PIP (Grey furry rabbit in reindeer Christmas jumper & dark teal corduroy trousers)
 * poses: 'happy' | 'pull' | 'sneaky' | 'munch' | 'sick' | 'cuddle' | 'craft' | 'box' | 'jump'
 */
export function renderPip(pose = "happy", opts = {}) {
  const flip = opts.flip ? 'transform="translate(220,0) scale(-1,1)"' : "";
  const crumbs = opts.crumbs || pose === "munch";
  const eyeShiftX = pose === "sneaky" ? 2.5 : (pose === "pull" ? 2 : 0);
  const eyeShiftY = pose === "sick" ? 2 : (pose === "sneaky" ? 1 : 0);
  const armsInFront = pose === "sick" || pose === "cuddle" || pose === "munch";

  let leftArm = "";
  let rightArm = "";
  if (pose === "happy" || pose === "jump") {
    leftArm = `
      <g>
        <path d="M74,174 C52,168 38,154 28,136 C24,129 34,121 41,128 C51,139 62,150 78,156 Z" fill="url(#knitWhite)"/>
        <path d="M62,153 L55,166 M49,142 L41,153" stroke="#2f7d44" stroke-width="7"/>
        <path d="M36,128 L29,138" stroke="#d93829" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M74,174 C52,168 38,154 28,136 C24,129 34,121 41,128 C51,139 62,150 78,156 Z" fill="none" stroke="#231f20" stroke-width="2.1" stroke-linejoin="round"/>
        <path d="M29,131 C20,127 16,118 22,113 C25,110 29,113 30,116 C31,111 36,110 38,115 C41,114 43,119 40,124 L37,129 Z" fill="url(#pipFurLimb)" stroke="#231f20" stroke-width="2" stroke-linejoin="round"/>
      </g>`;
    rightArm = `
      <g>
        <path d="M144,174 C165,168 179,154 189,136 C193,129 183,121 176,128 C166,139 155,150 139,156 Z" fill="url(#knitWhite)"/>
        <path d="M155,153 L162,166 M168,142 L176,153" stroke="#2f7d44" stroke-width="7"/>
        <path d="M181,128 L188,138" stroke="#d93829" stroke-width="6.5" stroke-linecap="round"/>
        <path d="M144,174 C165,168 179,154 189,136 C193,129 183,121 176,128 C166,139 155,150 139,156 Z" fill="none" stroke="#231f20" stroke-width="2.1" stroke-linejoin="round"/>
        <path d="M188,131 C197,127 201,118 195,113 C192,110 188,113 187,116 C186,111 181,110 179,115 C176,114 174,119 177,124 L180,129 Z" fill="url(#pipFurLimb)" stroke="#231f20" stroke-width="2" stroke-linejoin="round"/>
      </g>`;
  } else if (pose === "pull") {
    leftArm = `
      <g>
        <path d="M76,170 C58,176 42,182 32,188 C26,191 31,201 38,199 C52,195 66,190 80,185 Z" fill="url(#knitWhite)"/>
        <path d="M62,175 L66,189 M47,181 L51,195" stroke="#2f7d44" stroke-width="6.5"/>
        <path d="M35,187 L38,198" stroke="#d93829" stroke-width="6" stroke-linecap="round"/>
        <path d="M76,170 C58,176 42,182 32,188 C26,191 31,201 38,199 C52,195 66,190 80,185 Z" fill="none" stroke="#231f20" stroke-width="2.1"/>
        <ellipse cx="27" cy="195" rx="9" ry="7.5" fill="url(#pipFurLimb)" stroke="#231f20" stroke-width="2"/>
      </g>`;
    rightArm = `
      <g>
        <path d="M142,168 C162,162 178,166 190,174 C196,178 190,189 182,186 C168,180 156,178 140,182 Z" fill="url(#knitWhite)"/>
        <path d="M156,166 L154,180 M171,167 L169,182" stroke="#2f7d44" stroke-width="6.5"/>
        <path d="M185,173 L182,185" stroke="#d93829" stroke-width="6" stroke-linecap="round"/>
        <path d="M142,168 C162,162 178,166 190,174 C196,178 190,189 182,186 C168,180 156,178 140,182 Z" fill="none" stroke="#231f20" stroke-width="2.1"/>
        <ellipse cx="195" cy="181" rx="9" ry="7.5" fill="url(#pipFurLimb)" stroke="#231f20" stroke-width="2"/>
      </g>`;
  } else if (pose === "sick" || pose === "cuddle") {
    // Rendered IN FRONT of jumper so Pip clearly clutches his tummy!
    leftArm = `
      <g>
        <path d="M77,164 C56,176 58,205 90,213 C96,214 99,202 92,199 C76,193 74,182 84,173 Z" fill="url(#knitWhite)"/>
        <path d="M67,178 L78,183 M68,194 L79,198" stroke="#2f7d44" stroke-width="6"/>
        <path d="M84,200 L89,211" stroke="#d93829" stroke-width="5.5"/>
        <path d="M77,164 C56,176 58,205 90,213 C96,214 99,202 92,199 C76,193 74,182 84,173 Z" fill="none" stroke="#231f20" stroke-width="2.1"/>
        <ellipse cx="98" cy="207" rx="10" ry="7.5" fill="url(#pipFurLimb)" stroke="#231f20" stroke-width="2"/>
      </g>`;
    rightArm = `
      <g>
        <path d="M141,164 C162,176 160,205 128,213 C122,214 119,202 126,199 C142,193 144,182 134,173 Z" fill="url(#knitWhite)"/>
        <path d="M151,178 L140,183 M150,194 L139,198" stroke="#2f7d44" stroke-width="6"/>
        <path d="M134,200 L129,211" stroke="#d93829" stroke-width="5.5"/>
        <path d="M141,164 C162,176 160,205 128,213 C122,214 119,202 126,199 C142,193 144,182 134,173 Z" fill="none" stroke="#231f20" stroke-width="2.1"/>
        <ellipse cx="120" cy="207" rx="10" ry="7.5" fill="url(#pipFurLimb)" stroke="#231f20" stroke-width="2"/>
      </g>`;
  } else if (pose === "munch" || pose === "sneaky") {
    leftArm = `
      <g>
        <path d="M74,172 C58,182 54,198 66,208 C72,213 80,204 75,198 C69,192 71,185 80,180 Z" fill="url(#knitWhite)"/>
        <path d="M62,185 L73,190" stroke="#2f7d44" stroke-width="6.5"/>
        <path d="M66,202 L75,205" stroke="#d93829" stroke-width="5.5"/>
        <path d="M74,172 C58,182 54,198 66,208 C72,213 80,204 75,198 C69,192 71,185 80,180 Z" fill="none" stroke="#231f20" stroke-width="2.1"/>
        <ellipse cx="75" cy="211" rx="8.5" ry="7" fill="url(#pipFurLimb)" stroke="#231f20" stroke-width="2"/>
      </g>`;
    rightArm = `
      <g>
        <path d="M142,172 C164,166 168,144 150,134 C143,130 137,140 144,145 C154,151 151,158 139,161 Z" fill="url(#knitWhite)"/>
        <path d="M151,158 L160,162 M154,144 L147,150" stroke="#2f7d44" stroke-width="6"/>
        <path d="M146,134 L141,142" stroke="#d93829" stroke-width="5.5"/>
        <path d="M142,172 C164,166 168,144 150,134 C143,130 137,140 144,145 C154,151 151,158 139,161 Z" fill="none" stroke="#231f20" stroke-width="2.1"/>
        <ellipse cx="139" cy="136" rx="9" ry="7.5" fill="url(#pipFurLimb)" stroke="#231f20" stroke-width="2"/>
      </g>`;
  } else {
    leftArm = `
      <g>
        <path d="M76,170 C54,162 42,146 36,128 C33,120 45,115 49,124 C56,138 64,148 80,156 Z" fill="url(#knitWhite)"/>
        <path d="M62,150 L55,162 M50,137 L42,148" stroke="#2f7d44" stroke-width="7"/>
        <path d="M44,122 L36,131" stroke="#d93829" stroke-width="6"/>
        <path d="M76,170 C54,162 42,146 36,128 C33,120 45,115 49,124 C56,138 64,148 80,156 Z" fill="none" stroke="#231f20" stroke-width="2.1"/>
        <ellipse cx="38" cy="117" rx="9" ry="8" fill="url(#pipFurLimb)" stroke="#231f20" stroke-width="2"/>
      </g>`;
    rightArm = `
      <g>
        <path d="M142,170 C164,162 176,146 182,128 C185,120 173,115 169,124 C162,138 154,148 138,156 Z" fill="url(#knitWhite)"/>
        <path d="M156,150 L163,162 M168,137 L176,148" stroke="#2f7d44" stroke-width="7"/>
        <path d="M174,122 L182,131" stroke="#d93829" stroke-width="6"/>
        <path d="M142,170 C164,162 176,146 182,128 C185,120 173,115 169,124 C162,138 154,148 138,156 Z" fill="none" stroke="#231f20" stroke-width="2.1"/>
        <ellipse cx="180" cy="117" rx="9" ry="8" fill="url(#pipFurLimb)" stroke="#231f20" stroke-width="2"/>
      </g>`;
  }

  let mouth = "";
  let brows = "";
  let eyes = "";
  if (pose === "cuddle") {
    eyes = `
      <path d="M88,113 Q96,105 104,113" fill="none" stroke="#231f20" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M113,113 Q121,105 129,113" fill="none" stroke="#231f20" stroke-width="2.5" stroke-linecap="round"/>
      <ellipse cx="87" cy="126" rx="8" ry="4.5" fill="#f3a6a6" opacity="0.55"/>
      <ellipse cx="131" cy="126" rx="8" ry="4.5" fill="#f3a6a6" opacity="0.55"/>
    `;
    mouth = `<path d="M109,128 L109,137 M97,136 Q109,147 121,136" fill="none" stroke="#231f20" stroke-width="2.2" stroke-linecap="round"/>`;
  } else {
    eyes = `
      <ellipse cx="98" cy="110" rx="8.6" ry="11.2" fill="#ffffff" stroke="#231f20" stroke-width="2.1"/>
      <ellipse cx="118" cy="109" rx="8.6" ry="11.2" fill="#ffffff" stroke="#231f20" stroke-width="2.1"/>
      <circle cx="${99 + eyeShiftX}" cy="${111 + eyeShiftY}" r="2.7" fill="#1b1817"/>
      <circle cx="${117 + eyeShiftX}" cy="${110 + eyeShiftY}" r="2.7" fill="#1b1817"/>
      <circle cx="${100.2 + eyeShiftX}" cy="${109.6 + eyeShiftY}" r="0.9" fill="#ffffff"/>
      <circle cx="${118.2 + eyeShiftX}" cy="${108.6 + eyeShiftY}" r="0.9" fill="#ffffff"/>
    `;
    if (pose === "sick") {
      brows = `
        <path d="M87,98 Q95,95 103,92" fill="none" stroke="#231f20" stroke-width="2" stroke-linecap="round"/>
        <path d="M129,97 Q121,94 113,91" fill="none" stroke="#231f20" stroke-width="2" stroke-linecap="round"/>
      `;
      mouth = `<path d="M109,129 L109,135 M98,142 Q109,134 120,142" fill="none" stroke="#231f20" stroke-width="2.2" stroke-linecap="round"/>`;
    } else if (pose === "munch") {
      mouth = `
        <path d="M109,128 L109,133" stroke="#231f20" stroke-width="2" stroke-linecap="round"/>
        <ellipse cx="110" cy="140" rx="10" ry="7.5" fill="#7c2929" stroke="#231f20" stroke-width="2"/>
        <ellipse cx="110" cy="144" rx="6" ry="3" fill="#e58080"/>
      `;
    } else if (pose === "sneaky") {
      mouth = `<path d="M109,128 L109,135 M98,137 Q112,145 124,133" fill="none" stroke="#231f20" stroke-width="2.2" stroke-linecap="round"/>`;
    } else {
      mouth = `<path d="M109,128 L109,138 M96,136 Q109,148 122,135" fill="none" stroke="#231f20" stroke-width="2.2" stroke-linecap="round"/>`;
    }
  }

  const crumbMarks = crumbs ? `
    <g fill="#5b341b">
      <circle cx="92" cy="136" r="2.3"/><circle cx="96" cy="142" r="1.7"/>
      <circle cx="126" cy="134" r="2.4"/><circle cx="122" cy="143" r="1.8"/>
      <circle cx="101" cy="146" r="1.5"/>
    </g>` : "";

  const lowerBody = pose === "box" ? `
    <g>
      <polygon points="44,200 176,200 168,295 52,295" fill="url(#cardboard)" stroke="#231f20" stroke-width="2.3" stroke-linejoin="round"/>
      <polygon points="44,200 22,224 44,230" fill="#c7955a" stroke="#231f20" stroke-width="2.1" stroke-linejoin="round"/>
      <polygon points="176,200 198,224 176,230" fill="#c7955a" stroke="#231f20" stroke-width="2.1" stroke-linejoin="round"/>
      <line x1="110" y1="200" x2="110" y2="295" stroke="#8a5d2e" stroke-width="1.6" stroke-dasharray="6,4" opacity="0.6"/>
      <rect x="64" y="232" width="92" height="14" rx="3" fill="#e6c38d" opacity="0.65"/>
    </g>
  ` : `
    <g>
      <path d="M74,228 C61,225 56,235 61,243 C56,248 63,257 73,253 C77,255 83,249 80,242 Z" fill="#f9f8f4" stroke="#231f20" stroke-width="2" stroke-linejoin="round"/>
      <path d="M76,225 L142,225 L144,274 C144,278 138,280 120,280 L114,280 L111,255 L107,255 L104,280 L96,280 C82,280 76,278 76,274 Z" fill="url(#pipTeal)" stroke="#231f20" stroke-width="2.2" stroke-linejoin="round"/>
      <g stroke="#0e3c3d" stroke-width="1.2" opacity="0.65">
        <line x1="84" y1="227" x2="84" y2="278"/><line x1="92" y1="227" x2="92" y2="278"/>
        <line x1="100" y1="227" x2="100" y2="278"/><line x1="118" y1="227" x2="118" y2="278"/>
        <line x1="126" y1="227" x2="126" y2="278"/><line x1="134" y1="227" x2="134" y2="278"/>
      </g>
      <path d="M84,278 L84,289 C84,296 92,300 112,300 C123,300 127,295 124,290 C121,286 108,286 103,285 L103,278 Z" fill="url(#pipFurLimb)" stroke="#231f20" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M117,278 L117,288 C117,294 125,298 146,298 C156,298 160,293 157,288 C154,284 141,284 136,283 L136,278 Z" fill="url(#pipFurLimb)" stroke="#231f20" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M114,291 L122,293 M112,295 L120,297 M147,289 L155,291 M145,293 L153,295" stroke="#231f20" stroke-width="1.3" stroke-linecap="round"/>
    </g>
  `;

  const jumper = `
    <g>
      <path d="M74,160 C74,152 88,148 109,148 C130,148 144,152 144,160 L147,225 C147,230 130,232 109,232 C88,232 71,230 71,225 Z" fill="url(#knitWhite)" stroke="#231f20" stroke-width="2.2" stroke-linejoin="round"/>
      <path d="M84,166 Q90,169 96,166 Q102,169 109,166 Q116,169 122,166 Q128,169 134,166" fill="none" stroke="#c8c4b8" stroke-width="1.5"/>
      <path d="M82,175 Q88,178 94,175 Q100,178 109,175 Q118,178 124,175 Q130,178 136,175" fill="none" stroke="#c8c4b8" stroke-width="1.5"/>
      <path d="M73,182 L145,182 L146,220 L72,220 Z" fill="url(#knitRed)"/>
      <path d="M72.5,191 L145.5,191 L145.8,211 L72.2,211 Z" fill="#faf7f0"/>
      <line x1="75" y1="186.5" x2="143" y2="186.5" stroke="#faf7f0" stroke-width="2" stroke-dasharray="3,4"/>
      <line x1="75" y1="215.5" x2="143" y2="215.5" stroke="#faf7f0" stroke-width="2" stroke-dasharray="3,4"/>
      ${reindeerSil(86, 201, 0.98)}
      ${reindeerSil(109, 201, 0.98)}
      ${reindeerSil(131, 201, 0.98)}
      <path d="M72,220 L146,220 L146.5,227 C146.5,230 130,232 109,232 C88,232 71.5,230 71.5,227 Z" fill="#e0ddd4"/>
      <path d="M88,150 Q109,163 130,150" fill="none" stroke="#d93829" stroke-width="5.5" stroke-linecap="round"/>
      <path d="M74,160 C74,152 88,148 109,148 C130,148 144,152 144,160 L147,225 C147,230 130,232 109,232 C88,232 71,230 71,225 Z" fill="none" stroke="#231f20" stroke-width="2.2" stroke-linejoin="round"/>
    </g>
  `;

  return `<svg viewBox="0 0 220 310" xmlns="http://www.w3.org/2000/svg" class="char-svg pip-svg" aria-label="Pip the rabbit">
    ${CHAR_DEFS}
    <g ${flip} filter="url(#inkWobble)">
      ${pose === "box" ? "" : lowerBody}
      ${armsInFront ? jumper + leftArm + rightArm : leftArm + rightArm + jumper}
      ${pose === "box" ? lowerBody : ""}
      <g>
        <path d="M86,86 C70,62 52,32 50,15 C49,9 58,9 64,16 C75,30 89,54 98,79 Z" fill="url(#pipFur)" stroke="#231f20" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M86,80 C74,58 61,34 57,20 C56,16 61,16 65,22 C73,34 83,55 92,76 Z" fill="url(#pinkInner)" stroke="#7c5656" stroke-width="1.2"/>
        <path d="M113,78 C117,50 124,20 131,8 C135,3 142,7 141,16 C139,34 134,62 126,84 Z" fill="url(#pipFur)" stroke="#231f20" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M118,75 C121,50 127,25 132,14 C135,11 137,14 136,21 C134,37 129,58 123,78 Z" fill="url(#pinkInner)" stroke="#7c5656" stroke-width="1.2"/>
      </g>
      <g>
        <path d="M108,76 C126,76 139,92 141,113 C143,134 131,154 109,154 C87,154 75,135 77,113 C79,92 91,76 108,76 Z" fill="url(#pipFur)" stroke="#231f20" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M81,96 L84,99 M79,115 L83,115 M82,135 L86,133 M136,96 L133,99 M138,116 L134,116 M135,136 L131,134 M105,80 L107,84 M112,80 L111,84" stroke="#4f5156" stroke-width="1.4" stroke-linecap="round" opacity="0.7"/>
        ${eyes}
        ${brows}
        <path d="M102,123 Q109,120 116,123 L109,130 Z" fill="#e59797" stroke="#231f20" stroke-width="1.7" stroke-linejoin="round"/>
        ${mouth}
        ${crumbMarks}
        <g stroke-linecap="round">
          <path d="M89,128 L58,125 M88,133 L56,134 M90,138 L60,143" stroke="#231f20" stroke-width="2.8" opacity="0.45"/>
          <path d="M89,128 L58,125 M88,133 L56,134 M90,138 L60,143" stroke="#ffffff" stroke-width="1.5"/>
          <path d="M128,127 L159,122 M129,132 L161,131 M127,137 L157,140" stroke="#231f20" stroke-width="2.8" opacity="0.45"/>
          <path d="M128,127 L159,122 M129,132 L161,131 M127,137 L157,140" stroke="#ffffff" stroke-width="1.5"/>
        </g>
      </g>
    </g>
  </svg>`;
}

/**
 * Render Axel Scheffler's POSY (Warm brown furry mouse in yellow star jumper & purple polka-dot skirt)
 * poses: 'happy' | 'push' | 'surprised' | 'caring' | 'craft' | 'twirl'
 */
export function renderPosy(pose = "happy", opts = {}) {
  const flip = opts.flip ? 'transform="translate(220,0) scale(-1,1)"' : "";

  let leftArm = "";
  let rightArm = "";
  if (pose === "surprised" || pose === "twirl") {
    leftArm = `
      <g>
        <path d="M74,148 C54,136 40,120 32,104 C29,97 40,92 45,100 C54,114 64,126 80,134 Z" fill="url(#posyYellow)"/>
        <path d="M56,119 L48,128 M45,107 L37,115" stroke="#2f7d44" stroke-width="5"/>
        <path d="M39,97 L32,105" stroke="#2f7d44" stroke-width="6" stroke-linecap="round"/>
        <path d="M74,148 C54,136 40,120 32,104 C29,97 40,92 45,100 C54,114 64,126 80,134 Z" fill="none" stroke="#231f20" stroke-width="2.1"/>
        <ellipse cx="33" cy="94" rx="8.5" ry="7" fill="url(#posyFur)" stroke="#231f20" stroke-width="2"/>
      </g>`;
    rightArm = `
      <g>
        <path d="M132,148 C152,136 164,120 172,104 C175,97 164,92 159,100 C150,114 140,126 126,134 Z" fill="url(#posyYellow)"/>
        <path d="M148,119 L156,128 M159,107 L167,115" stroke="#2f7d44" stroke-width="5"/>
        <path d="M165,97 L172,105" stroke="#2f7d44" stroke-width="6" stroke-linecap="round"/>
        <path d="M132,148 C152,136 164,120 172,104 C175,97 164,92 159,100 C150,114 140,126 126,134 Z" fill="none" stroke="#231f20" stroke-width="2.1"/>
        <ellipse cx="171" cy="94" rx="8.5" ry="7" fill="url(#posyFur)" stroke="#231f20" stroke-width="2"/>
      </g>`;
  } else if (pose === "push" || pose === "caring") {
    leftArm = `
      <g>
        <path d="M78,142 C56,140 38,142 26,146 C19,148 22,160 30,159 C44,156 60,156 80,156 Z" fill="url(#posyYellow)"/>
        <path d="M58,142 L58,155 M42,143 L43,156" stroke="#d93829" stroke-width="5"/>
        <path d="M27,147 L29,157" stroke="#2f7d44" stroke-width="6" stroke-linecap="round"/>
        <path d="M78,142 C56,140 38,142 26,146 C19,148 22,160 30,159 C44,156 60,156 80,156 Z" fill="none" stroke="#231f20" stroke-width="2.1"/>
        <ellipse cx="20" cy="153" rx="8.5" ry="7" fill="url(#posyFur)" stroke="#231f20" stroke-width="2"/>
      </g>`;
    rightArm = `
      <g>
        <path d="M90,152 C68,156 50,162 38,167 C31,170 35,181 43,179 C57,174 74,170 94,166 Z" fill="url(#posyYellow)"/>
        <path d="M70,157 L72,170 M54,162 L56,174" stroke="#2f7d44" stroke-width="5"/>
        <path d="M40,167 L42,177" stroke="#2f7d44" stroke-width="6" stroke-linecap="round"/>
        <path d="M90,152 C68,156 50,162 38,167 C31,170 35,181 43,179 C57,174 74,170 94,166 Z" fill="none" stroke="#231f20" stroke-width="2.1"/>
        <ellipse cx="33" cy="174" rx="8.5" ry="7" fill="url(#posyFur)" stroke="#231f20" stroke-width="2"/>
      </g>`;
  } else {
    leftArm = `
      <g>
        <path d="M78,144 C56,144 40,140 28,134 C21,131 25,120 33,123 C46,129 60,132 80,132 Z" fill="url(#posyYellow)"/>
        <path d="M58,131 L56,143 M44,128 L41,139" stroke="#d93829" stroke-width="5"/>
        <path d="M31,124 L27,133" stroke="#2f7d44" stroke-width="6" stroke-linecap="round"/>
        <path d="M78,144 C56,144 40,140 28,134 C21,131 25,120 33,123 C46,129 60,132 80,132 Z" fill="none" stroke="#231f20" stroke-width="2.1"/>
        <ellipse cx="22" cy="127" rx="8.5" ry="7" fill="url(#posyFur)" stroke="#231f20" stroke-width="2"/>
      </g>`;
    rightArm = `
      <g>
        <path d="M126,148 C144,154 154,168 148,180 C145,187 134,182 136,175 C139,167 134,161 122,158 Z" fill="url(#posyYellow)"/>
        <path d="M136,155 L143,164" stroke="#2f7d44" stroke-width="5"/>
        <path d="M137,174 L146,178" stroke="#2f7d44" stroke-width="5.5"/>
        <path d="M126,148 C144,154 154,168 148,180 C145,187 134,182 136,175 C139,167 134,161 122,158 Z" fill="none" stroke="#231f20" stroke-width="2.1"/>
        <ellipse cx="140" cy="184" rx="7.5" ry="6.5" fill="url(#posyFur)" stroke="#231f20" stroke-width="2"/>
      </g>`;
  }

  const mouth = pose === "surprised"
    ? `<ellipse cx="55" cy="112" rx="4.5" ry="6" fill="#7c2929" stroke="#231f20" stroke-width="1.8"/>`
    : `<path d="M48,108 Q62,118 76,109" fill="none" stroke="#231f20" stroke-width="2.1" stroke-linecap="round"/>`;

  return `<svg viewBox="0 0 220 270" xmlns="http://www.w3.org/2000/svg" class="char-svg posy-svg" aria-label="Posy the mouse">
    ${CHAR_DEFS}
    <g ${flip} filter="url(#inkWobble)">
      <path d="M134,218 C166,228 186,210 194,176 C198,158 205,146 214,138" fill="none" stroke="#231f20" stroke-width="8.5" stroke-linecap="round"/>
      <path d="M134,218 C166,228 186,210 194,176 C198,158 205,146 214,138" fill="none" stroke="#efb4b4" stroke-width="5" stroke-linecap="round"/>
      <path d="M84,218 L84,244 C84,248 79,252 68,252 C60,252 57,248 60,244 C64,241 72,241 74,239 L74,218 Z" fill="url(#posyFur)" stroke="#231f20" stroke-width="2.1" stroke-linejoin="round"/>
      <path d="M114,218 L114,244 C114,248 109,252 98,252 C90,252 87,248 90,244 C94,241 102,241 104,239 L104,218 Z" fill="url(#posyFur)" stroke="#231f20" stroke-width="2.1" stroke-linejoin="round"/>
      <g>
        <path d="M74,190 L132,190 L144,224 C144,228 126,230 103,230 C80,230 62,228 62,224 Z" fill="url(#posySkirt)" stroke="#231f20" stroke-width="2.2" stroke-linejoin="round"/>
        <g fill="#f8f6f0" opacity="0.92">
          <circle cx="80" cy="200" r="2.7"/><circle cx="96" cy="198" r="2.7"/><circle cx="112" cy="200" r="2.7"/><circle cx="127" cy="199" r="2.6"/>
          <circle cx="72" cy="212" r="2.8"/><circle cx="88" cy="210" r="2.8"/><circle cx="104" cy="212" r="2.8"/><circle cx="120" cy="210" r="2.8"/><circle cx="134" cy="212" r="2.6"/>
          <circle cx="79" cy="222" r="2.6"/><circle cx="96" cy="222" r="2.6"/><circle cx="113" cy="222" r="2.6"/><circle cx="129" cy="222" r="2.5"/>
        </g>
      </g>
      ${leftArm}
      <g>
        <path d="M74,132 C74,126 88,123 103,123 C118,123 132,126 132,132 L135,190 C135,194 120,196 103,196 C86,196 71,194 71,190 Z" fill="url(#posyYellow)" stroke="#231f20" stroke-width="2.2" stroke-linejoin="round"/>
        <rect x="73" y="136" width="59" height="6" fill="#2f7d44" rx="1"/>
        <rect x="72" y="168" width="61" height="5.5" fill="#2f7d44" rx="1"/>
        ${miniStar(87, 154, 7, "#d93829")}
        ${miniStar(105, 155, 7, "#d93829")}
        ${miniStar(122, 154, 6.5, "#d93829")}
        <path d="M73,184 L80,177 L87,184 L94,177 L101,184 L108,177 L115,184 L122,177 L129,184 L134,179" fill="none" stroke="#d93829" stroke-width="2.8" stroke-linejoin="round"/>
        <path d="M84,126 Q103,136 122,126" fill="none" stroke="#2f7d44" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M74,132 C74,126 88,123 103,123 C118,123 132,126 132,132 L135,190 C135,194 120,196 103,196 C86,196 71,194 71,190 Z" fill="none" stroke="#231f20" stroke-width="2.2" stroke-linejoin="round"/>
      </g>
      ${rightArm}
      <g>
        <ellipse cx="118" cy="48" rx="22" ry="20" transform="rotate(-12 118 48)" fill="url(#posyFur)" stroke="#231f20" stroke-width="2.2"/>
        <ellipse cx="116" cy="49" rx="13" ry="12" transform="rotate(-12 116 49)" fill="url(#pinkInner)" stroke="#8c5956" stroke-width="1.2"/>
      </g>
      <g>
        <path d="M40,93 C49,77 67,62 91,58 C117,54 139,69 140,92 C141,115 123,130 98,129 C75,128 53,115 41,103 C37,99 38,96 40,93 Z" fill="url(#posyFur)" stroke="#231f20" stroke-width="2.2" stroke-linejoin="round"/>
        <path d="M84,63 L87,67 M102,62 L101,67 M132,85 L127,86 M130,106 L125,104 M110,123 L108,118 M75,120 L78,116" stroke="#6c3f14" stroke-width="1.5" stroke-linecap="round" opacity="0.7"/>
        <path d="M38,93 C35,96 36,102 41,103 C46,103 49,99 48,95 C46,92 41,91 38,93 Z" fill="#e79a9a" stroke="#231f20" stroke-width="1.8"/>
        <ellipse cx="83" cy="84" rx="10.2" ry="10.8" fill="#ffffff" stroke="#231f20" stroke-width="2.1"/>
        <circle cx="80.5" cy="84.5" r="2.8" fill="#1b1817"/>
        <circle cx="81.8" cy="83.1" r="0.9" fill="#ffffff"/>
        ${mouth}
        <ellipse cx="93" cy="102" rx="7" ry="4" fill="#e88d8d" opacity="0.35"/>
      </g>
      <g>
        <ellipse cx="139" cy="56" rx="22" ry="20" transform="rotate(16 139 56)" fill="url(#posyFur)" stroke="#231f20" stroke-width="2.2"/>
        <ellipse cx="138" cy="57" rx="13.5" ry="12.5" transform="rotate(16 138 57)" fill="url(#pinkInner)" stroke="#8c5956" stroke-width="1.2"/>
      </g>
    </g>
  </svg>`;
}
