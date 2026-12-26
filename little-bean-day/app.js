/* 《小豆子的一天》 animated picture-book short film */
(function () {
  "use strict";

  var SCENES = [
    { t: "07:00", icon: "☀️", title: "早上好，起床啦！", audio: "s1", mood: "morning",
      text: "清晨太阳公公笑，小鸟窗前轻轻叫！豆豆一家伸懒腰，刷刷牙齿洗洗脸，早起宝宝精神好！" },
    { t: "07:30", icon: "🥛", title: "香喷喷的早餐", audio: "s2", mood: "morning",
      text: "早餐摆满小圆桌，热热牛奶真好喝！爸爸妈妈笑呵呵，小豆豆吃得圆滚滚，背上书包出发啰！" },
    { t: "08:15", icon: "🎒", title: "排排走，去幼儿园！", audio: "s3", mood: "morning",
      text: "挥挥小手告别爸爸，妈妈牵着小豆豆走！路边花儿点点头，幼儿园的大门开，豆豆老师笑眯眯来！" },
    { t: "09:30", icon: "🛝", title: "幼儿园里做游戏！", audio: "s4", mood: "play",
      text: "幼儿园里真热闹，好多豆豆一起跳！滑梯上面咻咻滑，秋千荡得高高哒，交到朋友笑哈哈！" },
    { t: "10:45", icon: "🎨", title: "搭积木与画画歌", audio: "s5", mood: "play",
      text: "进到教室真有趣，五彩积木搭高楼！画个太阳笑咪咪，拍拍小手唱首歌，小豆豆玩得真快活！" },
    { t: "12:00", icon: "🍱", title: "午餐时光和午睡", audio: "s6", mood: "play",
      text: "中午饭菜香喷喷，自己吃饭真能干！吃饱盖好小被子，闭上眼睛打个盹，梦里还有小星星！" },
    { t: "16:30", icon: "🌇", title: "傍晚放学回家啦！", audio: "s7", mood: "sunset",
      text: "夕阳西下晚霞红，妈妈来接小豆豆！挥手告别好朋友，老师明天再见哟，蹦蹦跳跳回家喽！" },
    { t: "18:30", icon: "🛁", title: "泡泡浴和全家晚餐", audio: "s8", mood: "sunset",
      text: "回家先洗泡泡澡，哗啦哗啦真舒服！全家围坐吃晚饭，讲讲今天好玩事，豆豆一家真幸福！" },
    { t: "20:30", icon: "🌙", title: "晚安，小豆豆！", audio: "s9", mood: "night",
      text: "月亮弯弯挂树梢，星星一闪一闪亮！钻进暖暖豆荚被，爸爸妈妈亲一口。晚安呀，可爱的小豆豆，明天又是开心的一天！" }
  ];

  var INK = "#4a3b32";
  var stage = document.getElementById("stage");
  var VW = 1000, VH = 700, PORTRAIT = false;

  /* ---------------- tiny SVG helpers ---------------- */
  function n(v) { return Math.round(v * 10) / 10; }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;"); }

  /* ---------------- characters ----------------
     Local coordinate system: body centred at (0,0), radius ~50.
     kind: papa | mama | little | baby | teacher | soy | adzuki | pea2 */
  var LOOKS = {
    papa:    { r: 58, fill: "#6fbf52", shade: "#5aa342", belly: "#a6dd84" },
    mama:    { r: 54, fill: "#7cc95b", shade: "#63ad47", belly: "#b0e28f" },
    little:  { r: 46, fill: "#62cf45", shade: "#4cb233", belly: "#a8e77f" },
    baby:    { r: 33, fill: "#b4e36f", shade: "#98cc55", belly: "#d6f3a4" },
    teacher: { r: 56, fill: "#86c95f", shade: "#6caf49", belly: "#b6e394" },
    soy:     { r: 42, fill: "#f3d465", shade: "#dcba45", belly: "#fbe9a4" },
    adzuki:  { r: 42, fill: "#e2705e", shade: "#c65747", belly: "#f2a394" },
    pea2:    { r: 42, fill: "#a9dc7c", shade: "#8cc461", belly: "#d0efb2" }
  };

  var uid = 0;
  /**
   * o: { kind, x, y, s, flip, pose, asleep, hat, backpack, talk, cls, tap, eyes }
   * pose: idle | hop | walk | wave | stretch | brush | spoon | dance | sleep
   */
  function pea(o) {
    var k = o.kind || "little", L = LOOKS[k];
    var r = L.r, s = o.s == null ? 1 : o.s;
    var pose = o.pose || "idle";
    var asleep = !!o.asleep || pose === "sleep";
    var id = "g" + (++uid);
    var out = [];
    var cls = ["pea", "tapme"];
    if (pose === "walk") cls.push("walking");
    if (o.cls) cls.push(o.cls);
    out.push('<g class="' + cls.join(" ") + '" data-tap="' + (o.tap || "chime") + '" transform="translate(' + n(o.x) + ' ' + n(o.y) + ') scale(' + n(s * (o.flip ? -1 : 1)) + ' ' + n(s) + ')">');
    out.push('<g class="wbob">');
    var motion = pose === "hop" || pose === "dance" ? "hop" : (pose === "walk" ? "" : "bob");
    if (pose === "dance") motion = "dance";
    out.push('<g class="' + motion + '">');

    // shadow
    out.push('<ellipse cx="0" cy="' + n(r + 30) + '" rx="' + n(r * 0.85) + '" ry="7" fill="#4a3b32" opacity=".10"/>');

    // legs
    var legY = r - 6, footY = r + 26;
    var shoe = k === "baby" ? "#fff6e0" : (k === "adzuki" ? "#8e3b30" : "#5b7fb8");
    out.push('<g class="leg-l"><path d="M' + n(-r * 0.36) + ' ' + n(legY) + ' Q' + n(-r * 0.40) + ' ' + n(footY - 6) + ' ' + n(-r * 0.40) + ' ' + n(footY) + '" stroke="' + INK + '" stroke-width="7" stroke-linecap="round" fill="none"/><ellipse cx="' + n(-r * 0.46) + '" cy="' + n(footY + 2) + '" rx="13" ry="7.5" fill="' + shoe + '" stroke="' + INK + '" stroke-width="3"/></g>');
    out.push('<g class="leg-r"><path d="M' + n(r * 0.36) + ' ' + n(legY) + ' Q' + n(r * 0.40) + ' ' + n(footY - 6) + ' ' + n(r * 0.40) + ' ' + n(footY) + '" stroke="' + INK + '" stroke-width="7" stroke-linecap="round" fill="none"/><ellipse cx="' + n(r * 0.46) + '" cy="' + n(footY + 2) + '" rx="13" ry="7.5" fill="' + shoe + '" stroke="' + INK + '" stroke-width="3"/></g>');

    // backpack behind body (little pea going out)
    if (o.backpack) {
      out.push('<rect x="' + n(-r - 20) + '" y="' + n(-r * 0.35) + '" width="30" height="' + n(r * 1.05) + '" rx="12" fill="#e2554a" stroke="' + INK + '" stroke-width="3.5"/>');
      out.push('<rect x="' + n(-r - 16) + '" y="' + n(r * 0.15) + '" width="22" height="16" rx="6" fill="#f28b7c" stroke="' + INK + '" stroke-width="2.5"/>');
    }

    // arms
    var armY = r * 0.12;
    function arm(side, mode) {
      var sx = side * r * 0.86;
      var d, clsA = "", extra = "";
      if (mode === "up") { // stretch / wave raised
        d = 'M' + n(sx) + ' ' + n(armY) + ' Q' + n(side * (r + 22)) + ' ' + n(-r * 0.35) + ' ' + n(side * (r + 16)) + ' ' + n(-r * 0.95);
      } else if (mode === "wave") {
        d = 'M' + n(sx) + ' ' + n(armY) + ' Q' + n(side * (r + 22)) + ' ' + n(-r * 0.2) + ' ' + n(side * (r + 24)) + ' ' + n(-r * 0.8);
        clsA = ' class="arm-wave"';
      } else if (mode === "brush") {
        d = 'M' + n(sx) + ' ' + n(armY + 6) + ' Q' + n(side * (r + 16)) + ' ' + n(armY + 4) + ' ' + n(side * (r * 0.55)) + ' ' + n(r * 0.42);
        clsA = ' class="arm-brush"';
        extra = '<g transform="translate(' + n(side * (r * 0.5)) + ' ' + n(r * 0.40) + ')"><rect x="-4" y="-22" width="8" height="26" rx="4" fill="#7ec8f0" stroke="' + INK + '" stroke-width="2.5"/><rect x="-6" y="-30" width="12" height="9" rx="3" fill="#fff" stroke="' + INK + '" stroke-width="2"/></g>';
      } else if (mode === "spoon") {
        d = 'M' + n(sx) + ' ' + n(armY + 4) + ' Q' + n(side * (r + 14)) + ' ' + n(armY + 18) + ' ' + n(side * (r * 0.62)) + ' ' + n(r * 0.62);
        clsA = ' class="arm-stir"';
        extra = '<g transform="translate(' + n(side * (r * 0.58)) + ' ' + n(r * 0.62) + ')"><rect x="-2.5" y="-4" width="5" height="22" rx="2.5" fill="#d9b27a" stroke="' + INK + '" stroke-width="2"/><ellipse cx="0" cy="-9" rx="7" ry="9" fill="#f1d7a8" stroke="' + INK + '" stroke-width="2"/></g>';
      } else if (mode === "hold") {
        d = 'M' + n(sx) + ' ' + n(armY) + ' Q' + n(side * (r + 26)) + ' ' + n(armY + 16) + ' ' + n(side * (r + 40)) + ' ' + n(armY + 26);
      } else if (mode === "clap") {
        d = 'M' + n(sx) + ' ' + n(armY) + ' Q' + n(side * (r + 10)) + ' ' + n(armY + 20) + ' ' + n(side * (r * 0.25)) + ' ' + n(r * 0.55);
        clsA = ' class="clap"';
      } else { // down
        d = 'M' + n(sx) + ' ' + n(armY) + ' Q' + n(side * (r + 16)) + ' ' + n(armY + 18) + ' ' + n(side * (r + 8)) + ' ' + n(armY + 34);
      }
      var handX, handY;
      return '<g' + clsA + '><path d="' + d + '" stroke="' + INK + '" stroke-width="11" stroke-linecap="round" fill="none"/><path d="' + d + '" stroke="' + L.fill + '" stroke-width="6" stroke-linecap="round" fill="none"/>' + extra + '</g>';
    }
    var la = "down", ra = "down";
    if (pose === "stretch") { la = "up"; ra = "up"; }
    else if (pose === "wave") { ra = "wave"; }
    else if (pose === "brush") { ra = "brush"; }
    else if (pose === "spoon") { ra = "spoon"; }
    else if (pose === "dance" || pose === "clap") { la = "clap"; ra = "clap"; }
    else if (pose === "holdL") { la = "hold"; }
    else if (pose === "holdR") { ra = "hold"; }
    else if (pose === "carry") { la = "hold"; ra = "hold"; }
    out.push(arm(-1, la));
    out.push(arm(1, ra));

    // body
    out.push('<defs><radialGradient id="' + id + '" cx="38%" cy="32%" r="75%"><stop offset="0" stop-color="' + L.belly + '"/><stop offset=".55" stop-color="' + L.fill + '"/><stop offset="1" stop-color="' + L.shade + '"/></radialGradient></defs>');
    out.push('<ellipse class="breathe" cx="0" cy="0" rx="' + n(r * 1.02) + '" ry="' + n(r) + '" fill="url(#' + id + ')" stroke="' + INK + '" stroke-width="4"/>');
    out.push('<ellipse cx="' + n(-r * 0.36) + '" cy="' + n(-r * 0.42) + '" rx="' + n(r * 0.26) + '" ry="' + n(r * 0.15) + '" fill="#fff" opacity=".38" transform="rotate(-30 ' + n(-r * 0.36) + ' ' + n(-r * 0.42) + ')"/>');

    // clothing
    if (k === "papa") {
      out.push('<path d="M' + n(-r * 0.55) + ' ' + n(r * 0.62) + ' Q0 ' + n(r * 1.02) + ' ' + n(r * 0.55) + ' ' + n(r * 0.62) + ' L' + n(r * 0.42) + ' ' + n(r * 0.98) + ' Q0 ' + n(r * 1.12) + ' ' + n(-r * 0.42) + ' ' + n(r * 0.98) + ' Z" fill="#dcecff" stroke="' + INK + '" stroke-width="3"/>');
      out.push('<path d="M' + n(-r * 0.34) + ' ' + n(r * 0.66) + ' L0 ' + n(r * 0.86) + ' L' + n(-r * 0.08) + ' ' + n(r * 0.62) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>');
      out.push('<path d="M' + n(r * 0.34) + ' ' + n(r * 0.66) + ' L0 ' + n(r * 0.86) + ' L' + n(r * 0.08) + ' ' + n(r * 0.62) + ' Z" fill="#fff" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>');
      out.push('<path d="M-6 ' + n(r * 0.84) + ' L6 ' + n(r * 0.84) + ' L9 ' + n(r * 1.12) + ' L0 ' + n(r * 1.2) + ' L-9 ' + n(r * 1.12) + ' Z" fill="#4f7fd1" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>');
      out.push('<path d="M-6 ' + n(r * 0.93) + ' L6 ' + n(r * 0.95) + ' M-7 ' + n(r * 1.03) + ' L7 ' + n(r * 1.05) + '" stroke="#dcecff" stroke-width="3"/>');
    } else if (k === "mama") {
      out.push('<path d="M' + n(-r * 0.62) + ' ' + n(r * 0.42) + ' Q0 ' + n(r * 0.62) + ' ' + n(r * 0.62) + ' ' + n(r * 0.42) + ' Q' + n(r * 0.78) + ' ' + n(r * 0.9) + ' ' + n(r * 0.5) + ' ' + n(r * 1.02) + ' Q0 ' + n(r * 1.12) + ' ' + n(-r * 0.5) + ' ' + n(r * 1.02) + ' Q' + n(-r * 0.78) + ' ' + n(r * 0.9) + ' ' + n(-r * 0.62) + ' ' + n(r * 0.42) + ' Z" fill="#f58f7c" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>');
      out.push('<path d="M' + n(-r * 0.3) + ' ' + n(r * 0.46) + ' Q' + n(-r * 0.34) + ' ' + n(r * 0.1) + ' ' + n(-r * 0.2) + ' ' + n(-r * 0.02) + ' M' + n(r * 0.3) + ' ' + n(r * 0.46) + ' Q' + n(r * 0.34) + ' ' + n(r * 0.1) + ' ' + n(r * 0.2) + ' ' + n(-r * 0.02) + '" stroke="#f58f7c" stroke-width="6" fill="none" stroke-linecap="round"/>');
      out.push('<path d="M-9 ' + n(r * 0.74) + ' C-9 ' + n(r * 0.66) + ' -1 ' + n(r * 0.66) + ' 0 ' + n(r * 0.73) + ' C1 ' + n(r * 0.66) + ' 9 ' + n(r * 0.66) + ' 9 ' + n(r * 0.74) + ' C9 ' + n(r * 0.82) + ' 0 ' + n(r * 0.9) + ' 0 ' + n(r * 0.9) + ' C0 ' + n(r * 0.9) + ' -9 ' + n(r * 0.82) + ' -9 ' + n(r * 0.74) + ' Z" fill="#ffd6cf"/>');
    } else if (k === "baby") {
      out.push('<path d="M' + n(-r * 0.62) + ' ' + n(r * 0.2) + ' Q0 ' + n(r * 0.42) + ' ' + n(r * 0.62) + ' ' + n(r * 0.2) + ' Q' + n(r * 0.5) + ' ' + n(r * 1.02) + ' 0 ' + n(r * 1.05) + ' Q' + n(-r * 0.5) + ' ' + n(r * 1.02) + ' ' + n(-r * 0.62) + ' ' + n(r * 0.2) + ' Z" fill="#fffdf6" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>');
      out.push('<circle cx="0" cy="' + n(r * 0.66) + '" r="4.5" fill="#f6b7c8"/>');
      if (o.rattle !== false) {
        out.push('<g transform="translate(' + n(r + 12) + ' ' + n(r * 0.55) + ') rotate(20)"><rect x="-2.5" y="0" width="5" height="18" rx="2.5" fill="#f3c36b" stroke="' + INK + '" stroke-width="2"/><circle cx="0" cy="-5" r="9" fill="#ffd36e" stroke="' + INK + '" stroke-width="2.5"/><circle cx="-3" cy="-7" r="2" fill="#fff" opacity=".8"/></g>');
      }
    } else if (k === "teacher") {
      out.push('<path d="M' + n(-r * 0.7) + ' ' + n(r * 0.5) + ' Q0 ' + n(r * 0.72) + ' ' + n(r * 0.7) + ' ' + n(r * 0.5) + ' L' + n(r * 0.62) + ' ' + n(r * 1.02) + ' Q0 ' + n(r * 1.14) + ' ' + n(-r * 0.62) + ' ' + n(r * 1.02) + ' Z" fill="#b79be0" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>');
      out.push('<circle cx="' + n(r * 0.42) + '" cy="' + n(r * 0.62) + '" r="6" fill="#ffd36e" stroke="' + INK + '" stroke-width="2"/>');
    } else if (k === "little" && o.scarf) {
      out.push('<path d="M' + n(-r * 0.7) + ' ' + n(r * 0.62) + ' Q0 ' + n(r * 0.86) + ' ' + n(r * 0.7) + ' ' + n(r * 0.62) + '" stroke="#f2b23e" stroke-width="9" fill="none" stroke-linecap="round"/>');
    }

    // cheeks
    out.push('<ellipse cx="' + n(-r * 0.56) + '" cy="' + n(r * 0.2) + '" rx="' + n(r * 0.2) + '" ry="' + n(r * 0.12) + '" fill="#ff9d8a" opacity=".62"/>');
    out.push('<ellipse cx="' + n(r * 0.56) + '" cy="' + n(r * 0.2) + '" rx="' + n(r * 0.2) + '" ry="' + n(r * 0.12) + '" fill="#ff9d8a" opacity=".62"/>');

    // eyes
    var ex = r * 0.32, ey = -r * 0.12, er = Math.max(5.5, r * 0.13);
    var bcls = "blink" + (o.bd ? " " + o.bd : "");
    if (asleep) {
      out.push('<path d="M' + n(-ex - er * 1.3) + ' ' + n(ey) + ' Q' + n(-ex) + ' ' + n(ey + er * 1.4) + ' ' + n(-ex + er * 1.3) + ' ' + n(ey) + '" stroke="' + INK + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>');
      out.push('<path d="M' + n(ex - er * 1.3) + ' ' + n(ey) + ' Q' + n(ex) + ' ' + n(ey + er * 1.4) + ' ' + n(ex + er * 1.3) + ' ' + n(ey) + '" stroke="' + INK + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>');
    } else if (o.happyEyes) {
      out.push('<path d="M' + n(-ex - er * 1.3) + ' ' + n(ey + er * 0.4) + ' Q' + n(-ex) + ' ' + n(ey - er * 1.3) + ' ' + n(-ex + er * 1.3) + ' ' + n(ey + er * 0.4) + '" stroke="' + INK + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>');
      out.push('<path d="M' + n(ex - er * 1.3) + ' ' + n(ey + er * 0.4) + ' Q' + n(ex) + ' ' + n(ey - er * 1.3) + ' ' + n(ex + er * 1.3) + ' ' + n(ey + er * 0.4) + '" stroke="' + INK + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>');
    } else {
      [-1, 1].forEach(function (sd) {
        var cx = sd * ex;
        out.push('<g class="' + bcls + '"><ellipse cx="' + n(cx) + '" cy="' + n(ey) + '" rx="' + n(er * 0.95) + '" ry="' + n(er * 1.2) + '" fill="' + INK + '"/><circle cx="' + n(cx + er * 0.32) + '" cy="' + n(ey - er * 0.45) + '" r="' + n(er * 0.38) + '" fill="#fff"/></g>');
      });
    }

    // glasses
    if (k === "papa" || k === "teacher") {
      var gr = er * 2.05;
      out.push('<g fill="rgba(255,255,255,.22)" stroke="' + INK + '" stroke-width="3"><circle cx="' + n(-ex) + '" cy="' + n(ey) + '" r="' + n(gr) + '"/><circle cx="' + n(ex) + '" cy="' + n(ey) + '" r="' + n(gr) + '"/></g>');
      out.push('<path d="M' + n(-ex + gr) + ' ' + n(ey - 2) + ' Q0 ' + n(ey - 7) + ' ' + n(ex - gr) + ' ' + n(ey - 2) + '" stroke="' + INK + '" stroke-width="3" fill="none"/>');
    }

    // mouth
    var my = r * 0.3;
    if (asleep) {
      out.push('<path d="M-6 ' + n(my) + ' Q0 ' + n(my + 5) + ' 6 ' + n(my) + '" stroke="' + INK + '" stroke-width="3" fill="none" stroke-linecap="round"/>');
    } else if (o.yawn) {
      out.push('<ellipse cx="0" cy="' + n(my + 4) + '" rx="' + n(r * 0.16) + '" ry="' + n(r * 0.22) + '" fill="#8e3b3b" stroke="' + INK + '" stroke-width="3"/><ellipse cx="0" cy="' + n(my + 10) + '" rx="' + n(r * 0.09) + '" ry="' + n(r * 0.08) + '" fill="#f28b8b"/>');
    } else {
      out.push('<path class="mouth-closed" d="M' + n(-r * 0.2) + ' ' + n(my) + ' Q0 ' + n(my + r * 0.24) + ' ' + n(r * 0.2) + ' ' + n(my) + '" stroke="' + INK + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>');
      out.push('<g class="mouth-open"><ellipse cx="0" cy="' + n(my + r * 0.1) + '" rx="' + n(r * 0.17) + '" ry="' + n(r * 0.15) + '" fill="#8e3b3b" stroke="' + INK + '" stroke-width="3"/><ellipse cx="0" cy="' + n(my + r * 0.17) + '" rx="' + n(r * 0.09) + '" ry="' + n(r * 0.05) + '" fill="#f28b8b"/></g>');
    }
    if (k === "papa") {
      out.push('<path d="M' + n(-r * 0.34) + ' ' + n(my - 3) + ' Q' + n(-r * 0.17) + ' ' + n(my - 10) + ' -2 ' + n(my - 2) + ' Q' + n(-r * 0.17) + ' ' + n(my + 1) + ' ' + n(-r * 0.34) + ' ' + n(my - 3) + ' Z" fill="#5a4636"/>');
      out.push('<path d="M' + n(r * 0.34) + ' ' + n(my - 3) + ' Q' + n(r * 0.17) + ' ' + n(my - 10) + ' 2 ' + n(my - 2) + ' Q' + n(r * 0.17) + ' ' + n(my + 1) + ' ' + n(r * 0.34) + ' ' + n(my - 3) + ' Z" fill="#5a4636"/>');
    }

    // head accessories
    if (k === "little") {
      out.push('<g class="sprout"><path d="M0 ' + n(-r + 2) + ' Q-2 ' + n(-r - 16) + ' 8 ' + n(-r - 24) + ' Q18 ' + n(-r - 30) + ' 14 ' + n(-r - 18) + ' Q11 ' + n(-r - 12) + ' 6 ' + n(-r - 18) + '" stroke="' + INK + '" stroke-width="3.5" fill="#8fdc62" stroke-linejoin="round"/></g>');
    }
    if (o.hat) {
      out.push('<path d="M' + n(-r * 0.78) + ' ' + n(-r * 0.62) + ' Q0 ' + n(-r * 1.42) + ' ' + n(r * 0.78) + ' ' + n(-r * 0.62) + ' Z" fill="#f7cf45" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>');
      out.push('<ellipse cx="0" cy="' + n(-r * 0.62) + '" rx="' + n(r * 1.02) + '" ry="' + n(r * 0.16) + '" fill="#f2bf2f" stroke="' + INK + '" stroke-width="3.5"/>');
      out.push('<circle cx="0" cy="' + n(-r * 1.02) + '" r="4" fill="#fff6d0" stroke="' + INK + '" stroke-width="2"/>');
    }
    if (k === "mama") {
      var by = -r * 0.92;
      out.push('<g transform="translate(0 ' + n(by) + ')"><path d="M0 0 C-12 -20 -36 -16 -30 0 C-36 16 -12 18 0 0 Z" fill="#f7a3b5" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><path d="M0 0 C12 -20 36 -16 30 0 C36 16 12 18 0 0 Z" fill="#f7a3b5" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><circle cx="0" cy="0" r="7" fill="#f58aa2" stroke="' + INK + '" stroke-width="3"/></g>');
    }
    if (k === "teacher") {
      out.push('<g transform="translate(' + n(r * 0.62) + ' ' + n(-r * 0.72) + ')"><g fill="#ff9fbe" stroke="' + INK + '" stroke-width="2"><circle cx="0" cy="-8" r="6"/><circle cx="8" cy="-2" r="6"/><circle cx="5" cy="8" r="6"/><circle cx="-5" cy="8" r="6"/><circle cx="-8" cy="-2" r="6"/></g><circle r="4" fill="#ffe27a"/></g>');
    }
    out.push('</g></g></g>');
    return out.join("");
  }

  /* ---------------- scenery bits ---------------- */
  function sun(x, y, r, color) {
    color = color || "#ffd35c";
    var rays = "";
    for (var i = 0; i < 12; i++) {
      var a = i * Math.PI / 6;
      rays += '<line x1="' + n(Math.cos(a) * (r + 8)) + '" y1="' + n(Math.sin(a) * (r + 8)) + '" x2="' + n(Math.cos(a) * (r + 26)) + '" y2="' + n(Math.sin(a) * (r + 26)) + '" stroke="' + color + '" stroke-width="7" stroke-linecap="round"/>';
    }
    return '<g class="tapme" data-tap="chime" transform="translate(' + n(x) + ' ' + n(y) + ')"><g class="sunpulse"><g class="rays">' + rays + '</g><circle r="' + n(r) + '" fill="' + color + '" stroke="' + INK + '" stroke-width="4"/><circle cx="' + n(-r * 0.3) + '" cy="' + n(r * 0.08) + '" r="' + n(r * 0.09) + '" fill="' + INK + '"/><circle cx="' + n(r * 0.3) + '" cy="' + n(r * 0.08) + '" r="' + n(r * 0.09) + '" fill="' + INK + '"/><path d="M' + n(-r * 0.22) + ' ' + n(r * 0.34) + ' Q0 ' + n(r * 0.56) + ' ' + n(r * 0.22) + ' ' + n(r * 0.34) + '" stroke="' + INK + '" stroke-width="3.5" fill="none" stroke-linecap="round"/><circle cx="' + n(-r * 0.5) + '" cy="' + n(r * 0.3) + '" r="' + n(r * 0.12) + '" fill="#ff9d8a" opacity=".6"/><circle cx="' + n(r * 0.5) + '" cy="' + n(r * 0.3) + '" r="' + n(r * 0.12) + '" fill="#ff9d8a" opacity=".6"/></g></g>';
  }
  function cloud(x, y, s, cls, color) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ')"><g class="cloud ' + (cls || "") + '" transform="scale(' + s + ')"><path d="M-50 10 Q-60 -14 -34 -16 Q-26 -38 0 -30 Q20 -44 34 -20 Q60 -20 52 6 Q56 18 40 18 L-40 18 Q-58 18 -50 10 Z" fill="' + (color || "#ffffff") + '" stroke="' + INK + '" stroke-width="3" opacity=".92"/></g></g>';
  }
  function bird(x, y, s) {
    return '<g class="tapme" data-tap="bird" transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + (s || 1) + ')"><g class="birdbob">' +
      '<ellipse class="wingL" cx="-16" cy="-4" rx="16" ry="9" fill="#7fb8ea" stroke="' + INK + '" stroke-width="3"/>' +
      '<ellipse cx="0" cy="0" rx="24" ry="18" fill="#8fc6f2" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<ellipse cx="4" cy="6" rx="14" ry="9" fill="#d8efff"/>' +
      '<path d="M-22 2 L-38 -6 L-34 6 L-40 12 Z" fill="#6aa6dd" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<circle cx="12" cy="-6" r="3.2" fill="' + INK + '"/><circle cx="13" cy="-7" r="1.1" fill="#fff"/>' +
      '<path d="M22 -2 L34 2 L22 6 Z" fill="#f5b23e" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/>' +
      '<circle cx="8" cy="2" r="4" fill="#ff9d8a" opacity=".6"/>' +
      '<path d="M-4 17 L-4 24 M6 17 L6 24" stroke="' + INK + '" stroke-width="3" stroke-linecap="round"/>' +
      '</g></g>';
  }
  function tree(x, y, s, cls) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + s + ')"><g class="sway ' + (cls || "") + '">' +
      '<rect x="-9" y="-90" width="18" height="92" rx="7" fill="#b9855a" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<circle cx="0" cy="-128" r="52" fill="#8fce6a" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<circle cx="-40" cy="-100" r="38" fill="#7fc25c" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<circle cx="40" cy="-100" r="38" fill="#9ad676" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<circle cx="0" cy="-128" r="52" fill="#8fce6a"/>' +
      '<circle cx="-14" cy="-140" r="10" fill="#fff" opacity=".25"/>' +
      '</g></g>';
  }
  function flower(x, y, s, color) {
    var p = "";
    for (var i = 0; i < 5; i++) {
      var a = i * Math.PI * 2 / 5 - Math.PI / 2;
      p += '<circle cx="' + n(Math.cos(a) * 11) + '" cy="' + n(Math.sin(a) * 11) + '" r="8" fill="' + color + '" stroke="' + INK + '" stroke-width="2.5"/>';
    }
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + s + ')"><g class="nod"><path d="M0 0 L0 -34" stroke="#5aa454" stroke-width="4" stroke-linecap="round"/><path d="M0 -16 Q-12 -22 -14 -12" stroke="#5aa454" stroke-width="3.5" fill="none"/><g transform="translate(0 -40)">' + p + '<circle r="6" fill="#ffe27a" stroke="' + INK + '" stroke-width="2.5"/><circle cx="-3" cy="1" r="1.2" fill="' + INK + '"/><circle cx="3" cy="1" r="1.2" fill="' + INK + '"/></g></g></g>';
  }
  function butterfly(x, y, s) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ')"><g class="flutter"><g transform="scale(' + s + ')"><ellipse class="wingL" cx="-11" cy="-4" rx="12" ry="10" fill="#f7a8d0" stroke="' + INK + '" stroke-width="2.5"/><ellipse class="wingL" cx="-9" cy="9" rx="9" ry="7" fill="#f9c4e0" stroke="' + INK + '" stroke-width="2.5"/><ellipse class="wingR" cx="11" cy="-4" rx="12" ry="10" fill="#f7a8d0" stroke="' + INK + '" stroke-width="2.5"/><ellipse class="wingR" cx="9" cy="9" rx="9" ry="7" fill="#f9c4e0" stroke="' + INK + '" stroke-width="2.5"/><ellipse cx="0" cy="2" rx="3" ry="12" fill="#6b4f3a"/></g></g></g>';
  }
  function star(x, y, r, cls, style) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var rr = i % 2 ? r * 0.45 : r, a = -Math.PI / 2 + i * Math.PI / 5;
      pts.push(n(Math.cos(a) * rr) + "," + n(Math.sin(a) * rr));
    }
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ')"><polygon class="tapme twinkle ' + (cls || "") + '" data-tap="chime" points="' + pts.join(" ") + '" fill="#ffe58a" stroke="#e8b84a" stroke-width="2" stroke-linejoin="round" style="' + (style || "") + '"/></g>';
  }
  function heart(cx, cy, s, fill) {
    return '<path transform="translate(' + n(cx) + ' ' + n(cy) + ') scale(' + s + ')" d="M0 8 C-14 -4 -10 -16 0 -8 C10 -16 14 -4 0 8 Z" fill="' + (fill || "#ff7f9a") + '" stroke="' + INK + '" stroke-width="1.6"/>';
  }
  function bubbles(list, rise) {
    return list.map(function (b, i) {
      return '<g transform="translate(' + n(b[0]) + ' ' + n(b[1]) + ')"><g class="tapme bubble" data-tap="pop" style="--d:' + b[2] + 's;--dl:-' + b[3] + 's;--rise:' + n(rise) + 'px;--dx:' + (i % 2 ? 18 : -16) + 'px"><circle r="' + b[4] + '" fill="rgba(190,230,255,.45)" stroke="#8fc4ea" stroke-width="2.5"/><circle cx="' + n(-b[4] * 0.35) + '" cy="' + n(-b[4] * 0.35) + '" r="' + n(b[4] * 0.25) + '" fill="#fff" opacity=".85"/><path d="M' + n(b[4] * 0.2) + ' ' + n(b[4] * 0.55) + ' A' + n(b[4] * 0.6) + ' ' + n(b[4] * 0.6) + ' 0 0 0 ' + n(b[4] * 0.6) + ' ' + n(b[4] * 0.1) + '" stroke="#f7b6e0" stroke-width="2" fill="none" opacity=".8"/></g></g>';
    }).join("");
  }
  function steam(x, y) {
    var s = "";
    for (var i = 0; i < 3; i++) {
      s += '<path class="steam t' + (i + 1) + '" d="M' + n(x + (i - 1) * 12) + ' ' + n(y) + ' q-7 -10 0 -20 q7 -10 0 -20" stroke="#ffffff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/>';
    }
    return s;
  }
  function paper() {
    return '<rect width="' + VW + '" height="' + VH + '" fill="#FFF9EC"/>';
  }
  function defsCommon() {
    return '<defs>' +
      '<linearGradient id="skyDay" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fd8ff"/><stop offset="1" stop-color="#e6f6ff"/></linearGradient>' +
      '<linearGradient id="skyMorn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe4ff"/><stop offset=".7" stop-color="#ffe9c4"/><stop offset="1" stop-color="#fff4dc"/></linearGradient>' +
      '<linearGradient id="skySet" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7a36b"/><stop offset=".55" stop-color="#ffd0a0"/><stop offset="1" stop-color="#ffe9c8"/></linearGradient>' +
      '<linearGradient id="skyNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f2758"/><stop offset="1" stop-color="#46508f"/></linearGradient>' +
      '<linearGradient id="wall" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff4dc"/><stop offset="1" stop-color="#fbe6c4"/></linearGradient>' +
      '<linearGradient id="pod" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9ad86f"/><stop offset="1" stop-color="#6fb84e"/></linearGradient>' +
      '<pattern id="dots" width="46" height="46" patternUnits="userSpaceOnUse"><circle cx="12" cy="12" r="4" fill="#f3d9a8" opacity=".55"/><circle cx="35" cy="35" r="3" fill="#cfe8bf" opacity=".7"/></pattern>' +
      '</defs>';
  }

  /* window with sky; returns frame. content inside clipped by caller via separate drawing */
  function windowFrame(x, y, w, h) {
    return '<rect x="' + n(x - 10) + '" y="' + n(y - 10) + '" width="' + n(w + 20) + '" height="' + n(h + 20) + '" rx="22" fill="none" stroke="#d9a86c" stroke-width="16"/><rect x="' + n(x - 10) + '" y="' + n(y - 10) + '" width="' + n(w + 20) + '" height="' + n(h + 20) + '" rx="22" fill="none" stroke="' + INK + '" stroke-width="4"/><rect x="' + n(x) + '" y="' + n(y) + '" width="' + n(w) + '" height="' + n(h) + '" rx="10" fill="none" stroke="' + INK + '" stroke-width="3"/>' +
      '<line x1="' + n(x + w / 2) + '" y1="' + n(y) + '" x2="' + n(x + w / 2) + '" y2="' + n(y + h) + '" stroke="#d9a86c" stroke-width="8"/>' +
      '<line x1="' + n(x) + '" y1="' + n(y + h / 2) + '" x2="' + n(x + w) + '" y2="' + n(y + h / 2) + '" stroke="#d9a86c" stroke-width="8"/>' +
      '<rect x="' + n(x - 22) + '" y="' + n(y + h + 8) + '" width="' + n(w + 44) + '" height="14" rx="6" fill="#c8915a" stroke="' + INK + '" stroke-width="3.5"/>';
  }

  /* pea-pod bed: big open pod */
  function podBed(cx, baseY, w, h) {
    var x0 = cx - w / 2, x1 = cx + w / 2;
    return '<g>' +
      '<path d="M' + n(x0) + ' ' + n(baseY - h * 0.55) + ' Q' + n(cx) + ' ' + n(baseY - h * 1.25) + ' ' + n(x1) + ' ' + n(baseY - h * 0.55) + ' Q' + n(cx) + ' ' + n(baseY - h * 0.35) + ' ' + n(x0) + ' ' + n(baseY - h * 0.55) + ' Z" fill="#b9e58f" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M' + n(x0 - 10) + ' ' + n(baseY - h * 0.62) + ' C' + n(x0 - 20) + ' ' + n(baseY + 10) + ' ' + n(x1 + 20) + ' ' + n(baseY + 10) + ' ' + n(x1 + 10) + ' ' + n(baseY - h * 0.62) + ' Q' + n(cx) + ' ' + n(baseY - h * 0.2) + ' ' + n(x0 - 10) + ' ' + n(baseY - h * 0.62) + ' Z" fill="url(#pod)" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<path d="M' + n(x1 + 6) + ' ' + n(baseY - h * 0.6) + ' q26 -30 10 -58 q-4 30 -22 50" fill="#7cc25a" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>' +
      '</g>';
  }
  function blanket(cx, topY, w, h, color) {
    var x0 = cx - w / 2;
    var dots = "";
    for (var i = 0; i < 5; i++) for (var j = 0; j < 2; j++) {
      dots += '<circle cx="' + n(x0 + w * (0.12 + i * 0.19)) + '" cy="' + n(topY + h * (0.35 + j * 0.34)) + '" r="7" fill="#fff" opacity=".55"/>';
    }
    return '<g class="blanket"><path d="M' + n(x0) + ' ' + n(topY + 18) + ' Q' + n(cx) + ' ' + n(topY - 16) + ' ' + n(x0 + w) + ' ' + n(topY + 18) + ' L' + n(x0 + w + 8) + ' ' + n(topY + h) + ' Q' + n(cx) + ' ' + n(topY + h + 22) + ' ' + n(x0 - 8) + ' ' + n(topY + h) + ' Z" fill="' + (color || "#ffd98a") + '" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' + dots +
      '<path d="M' + n(x0) + ' ' + n(topY + 18) + ' Q' + n(cx) + ' ' + n(topY - 16) + ' ' + n(x0 + w) + ' ' + n(topY + 18) + '" stroke="#fff3cf" stroke-width="10" fill="none" stroke-linecap="round" opacity=".9"/></g>';
  }

  /* ---------------- scenes ---------------- */
  function floorRoom(wallColor) {
    var fy = VH * (PORTRAIT ? 0.70 : 0.74);
    return '<rect width="' + VW + '" height="' + n(fy) + '" fill="' + (wallColor || "url(#wall)") + '"/>' +
      '<rect width="' + VW + '" height="' + n(fy) + '" fill="url(#dots)"/>' +
      '<rect y="' + n(fy) + '" width="' + VW + '" height="' + n(VH - fy) + '" fill="#e9c79a"/>' +
      '<path d="M0 ' + n(fy) + ' H' + VW + '" stroke="#c89a66" stroke-width="5"/>' +
      '<g stroke="#d8b07e" stroke-width="3" opacity=".7">' + floorLines(fy) + '</g>';
  }
  function floorLines(fy) {
    var s = "";
    for (var i = 1; i < 6; i++) s += '<path d="M0 ' + n(fy + (VH - fy) * i / 6) + ' H' + VW + '"/>';
    return s;
  }

  function scene1() {
    var g = VH * (PORTRAIT ? 0.74 : 0.78);
    var s = paper() + defsCommon() + floorRoom();
    // window
    var ww = PORTRAIT ? VW * 0.46 : VW * 0.26, wh = PORTRAIT ? VH * 0.22 : VH * 0.40;
    var wx = PORTRAIT ? VW * 0.50 - ww / 2 : VW * 0.16, wy = VH * (PORTRAIT ? 0.06 : 0.10);
    var cid = "clipW1";
    s += '<clipPath id="' + cid + '"><rect x="' + n(wx) + '" y="' + n(wy) + '" width="' + n(ww) + '" height="' + n(wh) + '" rx="10"/></clipPath>';
    s += '<rect x="' + n(wx) + '" y="' + n(wy) + '" width="' + n(ww) + '" height="' + n(wh) + '" rx="10" fill="url(#skyMorn)"/>';
    s += '<g clip-path="url(#' + cid + ')">' + sun(wx + ww * 0.62, wy + wh * 0.62, Math.min(ww, wh) * 0.17) +
      '<path d="M' + n(wx) + ' ' + n(wy + wh * 0.86) + ' Q' + n(wx + ww * 0.5) + ' ' + n(wy + wh * 0.7) + ' ' + n(wx + ww) + ' ' + n(wy + wh * 0.86) + ' V' + n(wy + wh) + ' H' + n(wx) + ' Z" fill="#9fd37a"/>' +
      bird(wx + ww * 0.26, wy + wh * 0.72, Math.min(1.1, ww / 240)) + '</g>';
    s += windowFrame(wx, wy, ww, wh);
    // music notes from bird
    s += '<g transform="translate(' + n(wx + ww * 0.30) + ' ' + n(wy + wh * 0.55) + ')"><text class="note" font-size="30" fill="#5b8fd1">♪</text></g>';
    s += '<g transform="translate(' + n(wx + ww * 0.12) + ' ' + n(wy + wh * 0.45) + ')"><text class="note n2" font-size="24" fill="#7aa7e0">♫</text></g>';

    // bed
    var cx = VW * 0.5, bw = Math.min(VW * (PORTRAIT ? 0.74 : 0.70), 860);
    var bedTop = g - (PORTRAIT ? 150 : 130);
    s += podBed(cx, g + 40, bw, PORTRAIT ? 190 : 170);
    var sc = PORTRAIT ? 0.74 : 1.0;
    var py = bedTop + 10;
    var gap = bw / 4.6;
    s += '<g class="lift">';
    s += pea({ kind: "papa", x: cx - gap * 1.5, y: py - 10, s: sc * 0.98, pose: "stretch", bd: "b2" });
    s += pea({ kind: "mama", x: cx - gap * 0.5, y: py - 4, s: sc * 0.96, pose: "stretch" });
    s += pea({ kind: "little", x: cx + gap * 0.5, y: py + 6, s: sc * 0.98, pose: "stretch", bd: "b3" });
    s += pea({ kind: "baby", x: cx + gap * 1.45, y: py + 22, s: sc, pose: "stretch", yawn: true });
    s += blanket(cx, bedTop + (PORTRAIT ? 60 : 56), bw * 0.98, PORTRAIT ? 150 : 140, "#ffd98a");
    s += '</g>';
    // toothbrushes cups on a small stool at side? foam bubbles near mouths
    var foam = [];
    [cx - gap * 1.5, cx - gap * 0.5, cx + gap * 0.5, cx + gap * 1.45].forEach(function (x, i) {
      foam.push('<g class="foam" style="animation-delay:-' + (i * 0.25) + 's"><circle cx="' + n(x + 14) + '" cy="' + n(py + 30) + '" r="9" fill="#fff" stroke="#cfe6f5" stroke-width="2"/><circle cx="' + n(x + 28) + '" cy="' + n(py + 22) + '" r="6" fill="#fff" stroke="#cfe6f5" stroke-width="2"/><circle cx="' + n(x + 4) + '" cy="' + n(py + 40) + '" r="5" fill="#fff" stroke="#cfe6f5" stroke-width="2"/></g>');
    });
    s += '<g class="fadein-late showfoam" opacity="0">' + foam.join("") + '</g>';
    return s;
  }

  function scene2() {
    var s = paper() + defsCommon() + floorRoom();
    var ty = VH * (PORTRAIT ? 0.66 : 0.70);
    var tw = Math.min(VW * 0.86, 820);
    var cx = VW / 2;
    // table
    s += '<ellipse cx="' + n(cx) + '" cy="' + n(ty) + '" rx="' + n(tw / 2) + '" ry="' + n(PORTRAIT ? 60 : 54) + '" fill="#f6e2bd" stroke="' + INK + '" stroke-width="4"/>';
    s += '<rect x="' + n(cx - tw * 0.36) + '" y="' + n(ty + 20) + '" width="18" height="' + n(VH - ty) + '" fill="#c8915a" stroke="' + INK + '" stroke-width="3"/>';
    s += '<rect x="' + n(cx + tw * 0.36 - 18) + '" y="' + n(ty + 20) + '" width="18" height="' + n(VH - ty) + '" fill="#c8915a" stroke="' + INK + '" stroke-width="3"/>';
    // food
    function milk(x, y, k) {
      return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + k + ')"><path d="M-20 -40 L20 -40 L16 6 Q0 12 -16 6 Z" fill="#fff" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="0" cy="-40" rx="20" ry="7" fill="#f4fbff" stroke="' + INK + '" stroke-width="3"/><path d="M-18 -22 L18 -22 L16 6 Q0 12 -16 6 Z" fill="#eaf6ff" opacity=".0"/><circle cx="-6" cy="-18" r="3" fill="#bfe0f7"/></g>' + steam(x, y - 46 * k);
    }
    function egg(x, y, k) {
      return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + k + ')"><ellipse rx="46" ry="16" fill="#ffffff" stroke="' + INK + '" stroke-width="3"/><ellipse cx="0" cy="-4" rx="30" ry="12" fill="#fffdf4" stroke="#e8dcc0" stroke-width="2"/><circle cx="2" cy="-6" r="10" fill="#ffc23d" stroke="#e8a21f" stroke-width="2"/></g>';
    }
    function toast(x, y, k) {
      return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + k + ')"><path d="M-24 8 L-24 -16 Q-24 -30 -10 -28 Q0 -38 10 -28 Q24 -30 24 -16 L24 8 Q0 16 -24 8 Z" fill="#f2c27a" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/><path d="M-16 2 L-16 -14 Q-16 -22 -8 -21 Q0 -28 8 -21 Q16 -22 16 -14 L16 2 Z" fill="#fbe3b0"/></g>';
    }
    var fs = PORTRAIT ? 0.9 : 1;
    s += egg(cx - tw * 0.18, ty - 6, fs) + egg(cx + tw * 0.16, ty + 2, fs);
    s += toast(cx, ty - 18, fs);
    s += milk(cx - tw * 0.34, ty - 4, fs) + milk(cx + tw * 0.34, ty - 8, fs);

    var sc = PORTRAIT ? 0.95 : 1.05;
    if (PORTRAIT) {
      s += pea({ kind: "papa", x: cx - tw * 0.20, y: ty - 185, s: sc * 0.82, pose: "idle", bd: "b2" });
      s += pea({ kind: "mama", x: cx + tw * 0.20, y: ty - 181, s: sc * 0.82, pose: "wave" });
      s += pea({ kind: "little", x: cx - tw * 0.16, y: ty + 120, s: sc * 1.05, pose: "hop", hat: true, backpack: true, bd: "b3" });
      s += pea({ kind: "baby", x: cx + tw * 0.24, y: ty + 130, s: sc * 1.05, pose: "spoon" });
    } else {
      s += pea({ kind: "papa", x: cx - tw * 0.46, y: ty - 70, s: sc, pose: "idle", bd: "b2" });
      s += pea({ kind: "mama", x: cx + tw * 0.46, y: ty - 66, s: sc, pose: "wave" });
      s += pea({ kind: "little", x: cx - tw * 0.12, y: ty - 118, s: sc, pose: "hop", hat: true, backpack: true, bd: "b3" });
      s += pea({ kind: "baby", x: cx + tw * 0.14, y: ty - 104, s: sc, pose: "spoon" });
    }
    // little hearts
    s += '<g transform="translate(' + n(cx) + ' ' + n(ty - 200) + ')">' + '<g class="floatheart">' + heart(0, 0, 1.4) + '</g></g>';
    return s;
  }

  function outdoorSky(kind) {
    var horizon = VH * (PORTRAIT ? 0.62 : 0.66);
    var sky = kind === "set" ? "url(#skySet)" : "url(#skyDay)";
    var s = '<rect width="' + VW + '" height="' + VH + '" fill="' + sky + '"/>';
    if (kind === "set") {
      s += sun(VW * 0.78, horizon - VH * 0.10, PORTRAIT ? 52 : 60, "#ff9a4d");
      s += cloud(0, VH * 0.16, 1.1, "", "#ffd1dc") + cloud(0, VH * 0.28, 0.8, "c2", "#ffdbe3") + cloud(0, VH * 0.10, 0.7, "c3", "#ffe0c2");
    } else {
      s += sun(VW * 0.84, VH * 0.14, PORTRAIT ? 46 : 52);
      s += cloud(0, VH * 0.12, 1, "", "#fff") + cloud(0, VH * 0.24, 0.75, "c2", "#fff");
    }
    s += '<path d="M0 ' + n(horizon) + ' Q' + n(VW * 0.3) + ' ' + n(horizon - 50) + ' ' + n(VW * 0.6) + ' ' + n(horizon - 10) + ' T' + VW + ' ' + n(horizon - 20) + ' V' + VH + ' H0 Z" fill="' + (kind === "set" ? "#b9d98a" : "#a9dc86") + '"/>';
    s += '<rect y="' + n(horizon + 40) + '" width="' + VW + '" height="' + n(VH - horizon) + '" fill="' + (kind === "set" ? "#e8c79a" : "#efd3a6") + '"/>';
    s += '<path d="M0 ' + n(horizon + 40) + ' Q' + n(VW * 0.5) + ' ' + n(horizon + 10) + ' ' + VW + ' ' + n(horizon + 46) + '" stroke="' + (kind === "set" ? "#d9b27e" : "#dcbd8c") + '" stroke-width="6" fill="none"/>';
    return { s: s, horizon: horizon };
  }

  function kindergarten(x, baseY, s0) {
    return '<g transform="translate(' + n(x) + ' ' + n(baseY) + ') scale(' + s0 + ')">' +
      '<rect x="-130" y="-170" width="260" height="170" rx="10" fill="#fff1cf" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M-150 -166 L0 -262 L150 -166 Z" fill="#f28b6b" stroke="' + INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<circle cx="0" cy="-206" r="18" fill="#ffe27a" stroke="' + INK + '" stroke-width="3"/>' +
      '<path d="M-8 -206 Q0 -196 8 -206" stroke="' + INK + '" stroke-width="2.5" fill="none"/>' +
      '<rect x="-46" y="-112" width="92" height="112" rx="44" fill="#8fd0f0" stroke="' + INK + '" stroke-width="4"/>' +
      '<path d="M0 -112 V0" stroke="' + INK + '" stroke-width="3"/>' +
      '<rect x="-112" y="-140" width="46" height="42" rx="8" fill="#bfe6ff" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<rect x="66" y="-140" width="46" height="42" rx="8" fill="#bfe6ff" stroke="' + INK + '" stroke-width="3.5"/>' +
      '<rect x="-70" y="-150" width="140" height="30" rx="10" fill="#fff" stroke="' + INK + '" stroke-width="3"/>' +
      '<text x="0" y="-128" text-anchor="middle" font-size="22" font-weight="800" fill="#e07a2f" font-family="PingFang SC, Microsoft YaHei, sans-serif">豆豆幼儿园</text>' +
      '</g>';
  }

  function scene3() {
    var o = outdoorSky("day");
    var s = o.s + defsCommon();
    var hz = o.horizon;
    var ground = hz + (VH - hz) * 0.62;
    s += tree(VW * 0.10, hz + 50, PORTRAIT ? 0.8 : 1, "");
    s += tree(VW * (PORTRAIT ? 0.36 : 0.40), hz + 40, PORTRAIT ? 0.65 : 0.85, "s2");
    s += kindergarten(VW * (PORTRAIT ? 0.66 : 0.80), hz + 70, PORTRAIT ? 0.62 : 1);
    s += flower(VW * 0.22, ground + 70, 1, "#ff9fbe") + flower(VW * 0.30, ground + 86, 0.85, "#ffd36e") + flower(VW * 0.52, ground + 80, 0.95, "#c9a6f0");
    s += butterfly(VW * 0.30, hz - 20, 1) + butterfly(VW * 0.55, hz - 60, 0.8);

    var sc = PORTRAIT ? 0.82 : 1.1;
    // papa waves goodbye on the left, walks away
    s += '<g class="mv" style="animation: leavePapa 9s ease-in-out infinite">' + pea({ kind: "papa", x: VW * (PORTRAIT ? 0.20 : 0.14), y: ground - 40, s: sc, pose: "wave", flip: true, bd: "b2" }) + '</g>';
    // mama + baby + little walking toward gate
    s += '<g class="mv" style="animation: walkRight 10s linear infinite">';
    var mx = VW * (PORTRAIT ? 0.40 : 0.40);
    s += pea({ kind: "mama", x: mx, y: ground - 36, s: sc, pose: "walk", bd: "b3" });
    s += pea({ kind: "baby", x: mx - 10, y: ground - 36 - 70 * sc, s: sc * 0.9, pose: "idle" });
    s += pea({ kind: "little", x: mx + 120 * sc, y: ground - 20, s: sc, pose: "walk", hat: true, backpack: true });
    s += '<path d="M' + n(mx + 50 * sc) + ' ' + n(ground - 30) + ' Q' + n(mx + 80 * sc) + ' ' + n(ground - 10) + ' ' + n(mx + 84 * sc) + ' ' + n(ground - 16) + '" stroke="' + INK + '" stroke-width="5" fill="none" stroke-linecap="round" opacity=".0"/>';
    s += '</g>';
    // teacher at gate
    s += pea({ kind: "teacher", x: VW * (PORTRAIT ? 0.74 : 0.80), y: ground - 30, s: sc, pose: "wave", flip: true });
    var kf = '<style>@keyframes leavePapa{0%{transform:translateX(0)}60%{transform:translateX(' + n(-VW * 0.22) + 'px)}100%{transform:translateX(0)}}' +
      '@keyframes walkRight{0%{transform:translateX(' + n(-VW * (PORTRAIT ? 0.06 : 0.18)) + 'px)}100%{transform:translateX(' + n(VW * (PORTRAIT ? 0.05 : 0.16)) + 'px)}}</style>';
    return kf + s;
  }

  function scene4() {
    var o = outdoorSky("day");
    var s = o.s + defsCommon();
    var hz = o.horizon;
    var ground = hz + (VH - hz) * 0.55;
    // slide
    var sx = VW * (PORTRAIT ? 0.36 : 0.26), sb = ground + 60;
    var sh = PORTRAIT ? 230 : 250;
    s += '<g stroke="' + INK + '" stroke-width="4" stroke-linejoin="round">' +
      '<rect x="' + n(sx - 120) + '" y="' + n(sb - sh) + '" width="16" height="' + n(sh) + '" rx="6" fill="#f2b23e"/>' +
      '<rect x="' + n(sx - 70) + '" y="' + n(sb - sh) + '" width="16" height="' + n(sh) + '" rx="6" fill="#f2b23e"/>';
    for (var i = 1; i <= 4; i++) s += '<rect x="' + n(sx - 118) + '" y="' + n(sb - sh * i / 5) + '" width="62" height="10" rx="4" fill="#f7cf45"/>';
    s += '<rect x="' + n(sx - 126) + '" y="' + n(sb - sh - 12) + '" width="80" height="16" rx="6" fill="#ef7d6a"/>' +
      '<path d="M' + n(sx - 50) + ' ' + n(sb - sh) + ' C' + n(sx + 40) + ' ' + n(sb - sh + 10) + ' ' + n(sx + 60) + ' ' + n(sb - 60) + ' ' + n(sx + 170) + ' ' + n(sb - 16) + ' L' + n(sx + 170) + ' ' + n(sb + 4) + ' C' + n(sx + 50) + ' ' + n(sb - 36) + ' ' + n(sx + 30) + ' ' + n(sb - sh + 34) + ' ' + n(sx - 50) + ' ' + n(sb - sh + 24) + ' Z" fill="#6fc3ee" stroke="' + INK + '" stroke-width="4"/>' +
      '</g>';
    // little pea sliding
    var slidePath = 'animation: slideDown 4.2s ease-in-out infinite';
    s += '<g class="mv" style="' + slidePath + '">' + pea({ kind: "little", x: 0, y: 0, s: PORTRAIT ? 0.9 : 1, pose: "idle", hat: true, happyEyes: false }) + '</g>';
    var kf = '<style>@keyframes slideDown{0%,12%{transform:translate(' + n(sx - 86) + 'px,' + n(sb - sh - 50) + 'px) rotate(0)}20%{transform:translate(' + n(sx - 40) + 'px,' + n(sb - sh - 46) + 'px)}55%{transform:translate(' + n(sx + 70) + 'px,' + n(sb - sh * 0.42) + 'px) rotate(18deg)}75%{transform:translate(' + n(sx + 170) + 'px,' + n(sb - 60) + 'px) rotate(6deg)}86%,100%{transform:translate(' + n(sx + 230) + 'px,' + n(sb - 44) + 'px) rotate(0)}}</style>';

    // swing set
    var gx = VW * (PORTRAIT ? 0.66 : 0.74), top = ground - (PORTRAIT ? 250 : 270);
    s += '<g stroke="' + INK + '" stroke-width="4" stroke-linecap="round"><path d="M' + n(gx - 130) + ' ' + n(ground + 70) + ' L' + n(gx - 90) + ' ' + n(top) + ' L' + n(gx + 110) + ' ' + n(top) + ' L' + n(gx + 150) + ' ' + n(ground + 70) + '" fill="none"/><path d="M' + n(gx - 90) + ' ' + n(top) + ' L' + n(gx - 130) + ' ' + n(top) + '" /><path d="M' + n(gx - 150) + ' ' + n(ground + 70) + ' L' + n(gx - 80) + ' ' + n(top) + '"/></g>';
    s += '<rect x="' + n(gx - 96) + '" y="' + n(top - 8) + '" width="212" height="16" rx="8" fill="#ef7d6a" stroke="' + INK + '" stroke-width="4"/>';
    function swing(x, kind, cls, sc) {
      return '<g transform="translate(' + n(x) + ' ' + n(top + 8) + ')"><g class="swing ' + cls + '"><line x1="-22" y1="0" x2="-22" y2="170" stroke="#8a6a4a" stroke-width="4"/><line x1="22" y1="0" x2="22" y2="170" stroke="#8a6a4a" stroke-width="4"/>' +
        pea({ kind: kind, x: 0, y: 120, s: sc, pose: "idle", bd: "b2" }) +
        '<rect x="-34" y="166" width="68" height="12" rx="5" fill="#c8915a" stroke="' + INK + '" stroke-width="3"/></g></g>';
    }
    s += swing(gx - 30, "soy", "", PORTRAIT ? 0.8 : 0.9);
    s += swing(gx + 70, "adzuki", "sw2", PORTRAIT ? 0.8 : 0.9);

    // sandbox + friends jumping
    s += '<ellipse cx="' + n(VW * 0.5) + '" cy="' + n(VH - 40) + '" rx="' + n(VW * 0.22) + '" ry="34" fill="#f6dfa2" stroke="' + INK + '" stroke-width="4"/>';
    s += pea({ kind: "pea2", x: VW * 0.44, y: VH - 110, s: PORTRAIT ? 0.9 : 1, pose: "hop", bd: "b3" });
    s += pea({ kind: "teacher", x: VW * (PORTRAIT ? 0.62 : 0.58), y: VH - 120, s: PORTRAIT ? 0.9 : 1, pose: "clap" });
    return kf + s;
  }

  function scene5() {
    var s = paper() + defsCommon() + floorRoom("#fff7e6");
    var fy = VH * (PORTRAIT ? 0.70 : 0.74);
    // easel
    var ex = VW * (PORTRAIT ? 0.64 : 0.78), ey = fy + 10;
    var ew = PORTRAIT ? 180 : 240, eh = PORTRAIT ? 170 : 190;
    s += '<g fill="none" stroke="' + INK + '" stroke-width="4" stroke-linecap="round"><path d="M' + n(ex - ew * 0.4) + ' ' + n(ey + 60) + ' L' + n(ex) + ' ' + n(ey - eh - 40) + ' L' + n(ex + ew * 0.4) + ' ' + n(ey + 60) + '"/><path d="M' + n(ex) + ' ' + n(ey - eh * 0.3) + ' L' + n(ex + 10) + ' ' + n(ey + 70) + '"/></g>';
    s += '<rect x="' + n(ex - ew / 2) + '" y="' + n(ey - eh - 30) + '" width="' + n(ew) + '" height="' + n(eh) + '" rx="6" fill="#fffdf6" stroke="' + INK + '" stroke-width="4"/>';
    var px0 = ex, py0 = ey - eh * 0.55;
    var cols = ["#ef6b5a", "#f5a24a", "#f5d24a", "#7cc95b", "#6fb3ea"];
    cols.forEach(function (c, i) {
      var rr = ew * 0.36 - i * ew * 0.055;
      s += '<path class="draw" pathLength="1" style="--dd:' + (1 + i * 0.7) + 's" d="M' + n(px0 - rr) + ' ' + n(py0 + 20) + ' A' + n(rr) + ' ' + n(rr) + ' 0 0 1 ' + n(px0 + rr) + ' ' + n(py0 + 20) + '" stroke="' + c + '" stroke-width="' + n(ew * 0.045) + '" fill="none" stroke-linecap="round"/>';
    });
    var sr = ew * 0.11;
    s += '<g class="pop-in" style="animation-delay:4.6s"><circle cx="' + n(px0) + '" cy="' + n(py0 + 16) + '" r="' + n(sr) + '" fill="#ffd35c" stroke="' + INK + '" stroke-width="3"/><circle cx="' + n(px0 - sr * 0.35) + '" cy="' + n(py0 + 12) + '" r="2.6" fill="' + INK + '"/><circle cx="' + n(px0 + sr * 0.35) + '" cy="' + n(py0 + 12) + '" r="2.6" fill="' + INK + '"/><path d="M' + n(px0 - sr * 0.3) + ' ' + n(py0 + 22) + ' Q' + n(px0) + ' ' + n(py0 + 30) + ' ' + n(px0 + sr * 0.3) + ' ' + n(py0 + 22) + '" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round"/></g>';

    // blocks tower
    var bx = VW * (PORTRAIT ? 0.20 : 0.20), by = fy + 40;
    var blocks = [["#ef6b5a", 0], ["#f5c542", 1], ["#6fb3ea", 2], ["#7cc95b", 3], ["#c79bea", 4]];
    var bs = PORTRAIT ? 54 : 62;
    blocks.forEach(function (b, i) {
      var yy = by - bs * (i + 1);
      var xx = bx - bs / 2 + (i % 2 ? 6 : -6);
      s += '<g class="drop" style="--bd:' + (0.6 + i * 0.8) + 's"><rect x="' + n(xx) + '" y="' + n(yy) + '" width="' + bs + '" height="' + n(bs - 4) + '" rx="8" fill="' + b[0] + '" stroke="' + INK + '" stroke-width="3.5"/>' +
        '<text x="' + n(xx + bs / 2) + '" y="' + n(yy + bs * 0.68) + '" text-anchor="middle" font-size="' + n(bs * 0.5) + '" font-weight="800" fill="#fff" font-family="sans-serif">' + (i + 1) + '</text></g>';
    });

    // notes
    [[0.42, 0.16, "♪", ""], [0.52, 0.10, "♫", "n2"], [0.60, 0.18, "♪", "n3"]].forEach(function (m) {
      s += '<g transform="translate(' + n(VW * m[0]) + ' ' + n(VH * m[1] + 60) + ')"><text class="note ' + m[3] + '" font-size="44" fill="#e08a3c">' + m[2] + '</text></g>';
    });

    // characters dancing circle at bottom
    var cy = PORTRAIT ? VH * 0.86 : fy + (VH - fy) * 0.55;
    var sc = PORTRAIT ? 0.82 : 1;
    if (PORTRAIT) {
      s += pea({ kind: "soy", x: VW * 0.15, y: VH * 0.78, s: sc * 0.9, pose: "dance", bd: "b2" });
      s += pea({ kind: "little", x: VW * 0.39, y: VH * 0.80, s: sc * 1.05, pose: "dance", hat: true });
      s += pea({ kind: "teacher", x: VW * 0.63, y: VH * 0.79, s: sc, pose: "dance", bd: "b3" });
      s += pea({ kind: "adzuki", x: VW * 0.85, y: VH * 0.78, s: sc * 0.9, pose: "dance" });
    } else {
      s += pea({ kind: "soy", x: VW * 0.36, y: cy, s: sc * 0.9, pose: "dance", bd: "b2" });
      s += pea({ kind: "little", x: VW * 0.48, y: cy + 10, s: sc * 1.05, pose: "dance", hat: true });
      s += pea({ kind: "teacher", x: VW * 0.61, y: cy, s: sc, pose: "dance", bd: "b3" });
      s += pea({ kind: "adzuki", x: VW * 0.72, y: cy - 6, s: sc * 0.9, pose: "dance" });
    }
    return s;
  }

  function bento(x, y, k) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ') scale(' + k + ')"><rect x="-46" y="-30" width="92" height="60" rx="12" fill="#f28b7c" stroke="' + INK + '" stroke-width="3.5"/><rect x="-40" y="-24" width="80" height="48" rx="8" fill="#fff8ea" stroke="' + INK + '" stroke-width="2.5"/><path d="M0 -24 V24" stroke="' + INK + '" stroke-width="2.5"/><ellipse cx="-20" cy="0" rx="15" ry="12" fill="#fff" stroke="#e6dcc4" stroke-width="2"/><circle cx="18" cy="-8" r="8" fill="#8fd06a" stroke="' + INK + '" stroke-width="2"/><circle cx="24" cy="10" r="7" fill="#f2b23e" stroke="' + INK + '" stroke-width="2"/><circle cx="10" cy="10" r="6" fill="#ef7d6a" stroke="' + INK + '" stroke-width="2"/></g>';
  }

  function scene6() {
    var s = paper() + defsCommon();
    var fy = VH * (PORTRAIT ? 0.70 : 0.74);
    s += floorRoom();
    // window
    var ww = PORTRAIT ? VW * 0.40 : VW * 0.20, wh = PORTRAIT ? VH * 0.16 : VH * 0.30;
    var wx = VW * 0.5 - ww / 2, wy = VH * 0.06;
    s += '<rect x="' + n(wx) + '" y="' + n(wy) + '" width="' + n(ww) + '" height="' + n(wh) + '" rx="10" fill="url(#skyDay)"/>';
    s += '<g class="curtainL"><rect x="' + n(wx - 6) + '" y="' + n(wy - 6) + '" width="' + n(ww * 0.28) + '" height="' + n(wh + 12) + '" rx="8" fill="#f6b7a8" stroke="' + INK + '" stroke-width="3"/></g>';
    s += '<g class="curtainR"><rect x="' + n(wx + ww - ww * 0.28 + 6) + '" y="' + n(wy - 6) + '" width="' + n(ww * 0.28) + '" height="' + n(wh + 12) + '" rx="8" fill="#f6b7a8" stroke="' + INK + '" stroke-width="3"/></g>';
    s += windowFrame(wx, wy, ww, wh);

    // half 1 lunch
    var h1 = '<g class="half1">';
    var ty = fy + (VH - fy) * 0.25;
    var sc = PORTRAIT ? 0.76 : 1.05;
    var xs = PORTRAIT ? [0.16, 0.39, 0.61, 0.84] : [0.20, 0.40, 0.60, 0.80];
    var kinds = ["little", "soy", "adzuki", "pea2"];
    xs.forEach(function (fx, i) {
      var x = VW * fx;
      h1 += pea({ kind: kinds[i], x: x, y: ty - 70, s: sc, pose: "spoon", hat: i === 0, bd: i % 2 ? "b2" : "" });
      h1 += bento(x, ty + 30, PORTRAIT ? 0.85 : 1);
      h1 += steam(x, ty + 4);
    });
    h1 += '<rect x="' + n(VW * 0.06) + '" y="' + n(ty + 20) + '" width="' + n(VW * 0.88) + '" height="22" rx="8" fill="#e2b57e" stroke="' + INK + '" stroke-width="3.5"/>';
    h1 += '</g>';

    // half 2 nap
    var h2 = '<g class="half2">';
    var my = fy + (VH - fy) * 0.45;
    var mw = PORTRAIT ? VW * 0.40 : VW * 0.20;
    var pos = PORTRAIT ? [[0.27, 0], [0.73, 0], [0.27, 1], [0.73, 1]] : [[0.14, 0], [0.38, 0], [0.62, 0], [0.86, 0]];
    pos.forEach(function (p, i) {
      var x = VW * p[0];
      var y = my + (p[1] ? (VH - my) * 0.55 : 0) - (PORTRAIT && !p[1] ? 10 : 0);
      h2 += '<ellipse cx="' + n(x) + '" cy="' + n(y + 40) + '" rx="' + n(mw * 0.52) + '" ry="26" fill="#b9e58f" stroke="' + INK + '" stroke-width="3.5"/>';
      h2 += pea({ kind: kinds[i], x: x, y: y - 30, s: (PORTRAIT ? 0.85 : 0.95), asleep: true, hat: false });
      h2 += '<path d="M' + n(x - mw * 0.5) + ' ' + n(y + 6) + ' Q' + n(x) + ' ' + n(y - 16) + ' ' + n(x + mw * 0.5) + ' ' + n(y + 6) + ' L' + n(x + mw * 0.5) + ' ' + n(y + 50) + ' Q' + n(x) + ' ' + n(y + 66) + ' ' + n(x - mw * 0.5) + ' ' + n(y + 50) + ' Z" fill="' + ["#ffd98a", "#bfe0f7", "#f7c6d6", "#d8cdf5"][i] + '" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/>';
      h2 += '<text class="zzz" x="' + n(x + 30) + '" y="' + n(y - 70) + '" font-size="30" font-weight="800" fill="#6b7fc0" font-family="sans-serif">Z</text>';
      h2 += '<text class="zzz z2" x="' + n(x + 46) + '" y="' + n(y - 84) + '" font-size="22" font-weight="800" fill="#6b7fc0" font-family="sans-serif">z</text>';
    });
    h2 += star(VW * 0.12, VH * 0.30, 16, "", "") + star(VW * 0.88, VH * 0.26, 20, "", "animation-delay:-1s") + star(VW * 0.5, VH * 0.40, 12, "", "animation-delay:-.5s");
    h2 += '</g>';

    s += h1 + h2;
    s += '<rect class="dim" width="' + VW + '" height="' + VH + '" fill="#2c3568" opacity="0" style="pointer-events:none"/>';
    // dim overlay uses opacity via class; keep it translucent
    s = s.replace('fill="#2c3568" opacity="0"', 'fill="#2c3568"');
    return s;
  }

  function scene7() {
    var o = outdoorSky("set");
    var s = o.s + defsCommon();
    var hz = o.horizon;
    var ground = hz + (VH - hz) * 0.62;
    s += tree(VW * 0.08, hz + 50, PORTRAIT ? 0.75 : 0.95, "");
    s += kindergarten(VW * (PORTRAIT ? 0.58 : 0.66), hz + 70, PORTRAIT ? 0.62 : 1);
    s += flower(VW * 0.30, ground + 80, 0.9, "#ffb3c8") + flower(VW * 0.9, ground + 70, 1, "#ffd36e");
    var sc = PORTRAIT ? 0.8 : 1.1;
    var kx = VW * (PORTRAIT ? 0.56 : 0.66);
    s += pea({ kind: "teacher", x: kx + 90 * sc, y: ground - 30, s: sc, pose: "wave", bd: "b2" });
    s += pea({ kind: "soy", x: kx + 10, y: ground - 10, s: sc * 0.85, pose: "wave", bd: "b3" });
    s += pea({ kind: "adzuki", x: kx - 80 * sc, y: ground - 6, s: sc * 0.85, pose: "wave" });
    // mama arriving with baby
    s += '<g class="mv" style="animation: mamaIn 8s ease-in-out infinite">';
    var mx = VW * (PORTRAIT ? 0.24 : 0.24);
    s += pea({ kind: "mama", x: mx, y: ground - 30, s: sc, pose: "wave" });
    s += pea({ kind: "baby", x: mx - 6, y: ground - 30 - 72 * sc, s: sc * 0.9, pose: "wave" });
    s += '</g>';
    // little pea hops to mama
    s += '<g class="mv" style="animation: hopToMama 8s ease-in-out infinite">' + pea({ kind: "little", x: kx - 10, y: ground - 16, s: sc, pose: "hop", hat: true, backpack: true }) + '</g>';
    var kf = '<style>@keyframes mamaIn{0%{transform:translateX(' + n(-VW * (PORTRAIT ? 0.08 : 0.12)) + 'px)}28%,100%{transform:translateX(0)}}' +
      '@keyframes hopToMama{0%,25%{transform:translateX(0)}60%,100%{transform:translateX(' + n(mx - kx + 110 * sc) + 'px)}}</style>';
    s += '<g transform="translate(' + n(mx + 60) + ' ' + n(ground - 170) + ')"><g class="floatheart h2">' + heart(0, 0, 1.6) + '</g></g>';
    return kf + s;
  }

  function ducky(x, y, k) {
    return '<g transform="translate(' + n(x) + ' ' + n(y) + ')"><g class="duck tapme" data-tap="splash" transform="scale(' + k + ')"><ellipse cx="0" cy="6" rx="34" ry="22" fill="#ffd84a" stroke="' + INK + '" stroke-width="3.5"/><path d="M-30 4 Q-44 -6 -36 -16 Q-30 -4 -22 -2" fill="#ffd84a" stroke="' + INK + '" stroke-width="3" stroke-linejoin="round"/><circle cx="16" cy="-20" r="18" fill="#ffe066" stroke="' + INK + '" stroke-width="3.5"/><circle cx="20" cy="-24" r="3" fill="' + INK + '"/><path d="M32 -18 L46 -14 L32 -9 Z" fill="#f59a2e" stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M-12 4 Q0 14 14 2" stroke="#e8b62a" stroke-width="3" fill="none"/></g></g>';
  }

  function scene8() {
    var s = paper() + defsCommon();
    // ---------- half 1 bath ----------
    var h1 = '<g class="half1">';
    h1 += '<rect width="' + VW + '" height="' + VH + '" fill="#e8f6fb"/>';
    h1 += '<rect width="' + VW + '" height="' + VH + '" fill="url(#dots)"/>';
    var tubW = Math.min(VW * (PORTRAIT ? 0.92 : 0.66), 820), cx = VW / 2;
    var tubTop = VH * (PORTRAIT ? 0.56 : 0.52);
    var sc = PORTRAIT ? 1 : 1.05;
    h1 += pea({ kind: "papa", x: cx - tubW * 0.5 - (PORTRAIT ? -70 : 70), y: tubTop - 60, s: sc, pose: "wave", bd: "b2" });
    if (PORTRAIT) h1 = h1; // papa overlaps left rim
    h1 += pea({ kind: "little", x: cx - tubW * 0.16, y: tubTop - 20, s: sc, pose: "hop", happyEyes: true });
    h1 += pea({ kind: "baby", x: cx + tubW * 0.18, y: tubTop - 6, s: sc, pose: "hop", bd: "b3" });
    // bubble crowns
    [cx - tubW * 0.16, cx + tubW * 0.18].forEach(function (x, i) {
      var yy = tubTop - (i ? 50 : 78);
      h1 += '<g class="foam"><circle cx="' + n(x - 18) + '" cy="' + n(yy) + '" r="12" fill="#fff" opacity=".9" stroke="#cfe6f5" stroke-width="2"/><circle cx="' + n(x) + '" cy="' + n(yy - 10) + '" r="14" fill="#fff" opacity=".9" stroke="#cfe6f5" stroke-width="2"/><circle cx="' + n(x + 18) + '" cy="' + n(yy) + '" r="12" fill="#fff" opacity=".9" stroke="#cfe6f5" stroke-width="2"/></g>';
    });
    // tub front
    h1 += '<path d="M' + n(cx - tubW / 2) + ' ' + n(tubTop) + ' L' + n(cx + tubW / 2) + ' ' + n(tubTop) + ' Q' + n(cx + tubW / 2 - 6) + ' ' + n(VH * 0.92) + ' ' + n(cx + tubW * 0.36) + ' ' + n(VH * 0.94) + ' L' + n(cx - tubW * 0.36) + ' ' + n(VH * 0.94) + ' Q' + n(cx - tubW / 2 + 6) + ' ' + n(VH * 0.92) + ' ' + n(cx - tubW / 2) + ' ' + n(tubTop) + ' Z" fill="#f7fbff" stroke="' + INK + '" stroke-width="4.5" stroke-linejoin="round"/>';
    h1 += '<ellipse cx="' + n(cx) + '" cy="' + n(tubTop) + '" rx="' + n(tubW / 2 + 10) + '" ry="22" fill="#bfe6f7" stroke="' + INK + '" stroke-width="4"/>';
    h1 += '<path d="M' + n(cx - tubW * 0.4) + ' ' + n(tubTop + 30) + ' Q' + n(cx) + ' ' + n(tubTop + 46) + ' ' + n(cx + tubW * 0.4) + ' ' + n(tubTop + 30) + '" stroke="#d6eefb" stroke-width="8" fill="none" stroke-linecap="round"/>';
    h1 += ducky(cx + tubW * 0.34, tubTop - 6, PORTRAIT ? 0.9 : 1);
    var bl = [];
    for (var i = 0; i < 12; i++) {
      bl.push([cx - tubW * 0.45 + (i * tubW * 0.9 / 11), tubTop - 10 - (i % 3) * 8, 4 + (i % 4), i * 0.7, 10 + (i % 5) * 5]);
    }
    h1 += bubbles(bl, -(tubTop - 40));
    h1 += steam(cx - tubW * 0.2, tubTop - 30) + steam(cx + tubW * 0.1, tubTop - 40);
    h1 += '</g>';

    // ---------- half 2 dinner ----------
    var h2 = '<g class="half2">';
    h2 += '<rect width="' + VW + '" height="' + VH + '" fill="#3b3450" opacity="0"/>';
    h2 += '<rect width="' + VW + '" height="' + VH + '" fill="#fbe7c6"/>';
    h2 += '<rect width="' + VW + '" height="' + VH + '" fill="url(#dots)"/>';
    // lamp
    h2 += '<g transform="translate(' + n(VW * 0.5) + ' 0)"><line x1="0" y1="0" x2="0" y2="' + n(VH * 0.08) + '" stroke="' + INK + '" stroke-width="4"/><path d="M-60 ' + n(VH * 0.20) + ' L-36 ' + n(VH * 0.08) + ' L36 ' + n(VH * 0.08) + ' L60 ' + n(VH * 0.20) + ' Z" fill="#f2b23e" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="0" cy="' + n(VH * 0.21) + '" rx="50" ry="8" fill="#fff1b8"/></g>';
    h2 += '<path d="M' + n(VW * 0.5 - 60) + ' ' + n(VH * 0.2) + ' L' + n(VW * 0.08) + ' ' + n(VH * 0.8) + ' L' + n(VW * 0.92) + ' ' + n(VH * 0.8) + ' L' + n(VW * 0.5 + 60) + ' ' + n(VH * 0.2) + ' Z" fill="#fff3b0" opacity=".22"/>';
    var fy = VH * (PORTRAIT ? 0.72 : 0.74);
    h2 += '<rect y="' + n(fy) + '" width="' + VW + '" height="' + n(VH - fy) + '" fill="#dcb285"/>';
    var ty = fy + 10, tw = Math.min(VW * 0.84, 820);
    if (PORTRAIT) {
      h2 += pea({ kind: "papa", x: VW * 0.27, y: ty - 165, s: 0.82, pose: "idle", bd: "b2" });
      h2 += pea({ kind: "mama", x: VW * 0.73, y: ty - 161, s: 0.82, pose: "idle" });
      h2 += pea({ kind: "little", x: VW * 0.34, y: ty + 130, s: 1, pose: "spoon", bd: "b3" });
      h2 += pea({ kind: "baby", x: VW * 0.66, y: ty + 136, s: 1, pose: "spoon" });
    } else {
      h2 += pea({ kind: "papa", x: VW * 0.5 - tw * 0.46, y: ty - 60, s: 1.05, pose: "idle", bd: "b2" });
      h2 += pea({ kind: "mama", x: VW * 0.5 + tw * 0.46, y: ty - 56, s: 1.05, pose: "idle" });
      h2 += pea({ kind: "little", x: VW * 0.5 - tw * 0.12, y: ty - 112, s: 1, pose: "spoon", bd: "b3" });
      h2 += pea({ kind: "baby", x: VW * 0.5 + tw * 0.14, y: ty - 100, s: 1, pose: "spoon" });
    }
    h2 += '<ellipse cx="' + n(VW / 2) + '" cy="' + n(ty) + '" rx="' + n(tw / 2) + '" ry="' + n(PORTRAIT ? 58 : 52) + '" fill="#f8e6c4" stroke="' + INK + '" stroke-width="4"/>';
    h2 += '<rect x="' + n(VW / 2 - tw * 0.34) + '" y="' + n(ty + 20) + '" width="18" height="' + n(VH - ty) + '" fill="#b9855a" stroke="' + INK + '" stroke-width="3"/>';
    h2 += '<rect x="' + n(VW / 2 + tw * 0.34 - 18) + '" y="' + n(ty + 20) + '" width="18" height="' + n(VH - ty) + '" fill="#b9855a" stroke="' + INK + '" stroke-width="3"/>';
    [-0.26, -0.08, 0.1, 0.27].forEach(function (f, i) {
      h2 += '<ellipse cx="' + n(VW / 2 + tw * f) + '" cy="' + n(ty - 4 + (i % 2) * 8) + '" rx="34" ry="13" fill="#fff" stroke="' + INK + '" stroke-width="3"/><ellipse cx="' + n(VW / 2 + tw * f) + '" cy="' + n(ty - 6 + (i % 2) * 8) + '" rx="20" ry="7" fill="' + ["#f2b23e", "#8fd06a", "#ef8b6a", "#f6e2a0"][i] + '"/>';
    });
    [[0.40, 0.42], [0.52, 0.36], [0.62, 0.44]].forEach(function (p, i) {
      h2 += '<g transform="translate(' + n(VW * p[0]) + ' ' + n(VH * p[1]) + ')"><g class="floatheart h' + (i + 1) + '">' + heart(0, 0, 1.5) + '</g></g>';
    });
    h2 += '</g>';
    return s + h1 + h2;
  }

  function scene9() {
    var s = defsCommon();
    s += '<rect width="' + VW + '" height="' + VH + '" fill="#2b3158"/>';
    var fy = VH * (PORTRAIT ? 0.74 : 0.78);
    s += '<rect y="' + n(fy) + '" width="' + VW + '" height="' + n(VH - fy) + '" fill="#4a4468"/>';
    // window night
    var ww = PORTRAIT ? VW * 0.56 : VW * 0.30, wh = PORTRAIT ? VH * 0.24 : VH * 0.44;
    var wx = PORTRAIT ? VW * 0.5 - ww / 2 : VW * 0.14, wy = VH * (PORTRAIT ? 0.05 : 0.08);
    s += '<clipPath id="clipN"><rect x="' + n(wx) + '" y="' + n(wy) + '" width="' + n(ww) + '" height="' + n(wh) + '" rx="10"/></clipPath>';
    s += '<rect x="' + n(wx) + '" y="' + n(wy) + '" width="' + n(ww) + '" height="' + n(wh) + '" rx="10" fill="url(#skyNight)"/>';
    s += '<g clip-path="url(#clipN)">';
    for (var i = 0; i < 9; i++) {
      s += star(wx + ww * (0.08 + (i * 0.37) % 0.86), wy + wh * (0.1 + (i * 0.23) % 0.7), 6 + (i % 3) * 3, "", "animation-delay:-" + (i * 0.3) + "s");
    }
    var mx = wx + ww * 0.66, my = wy + wh * 0.36, mr = Math.min(ww, wh) * 0.2;
    s += '<g class="tapme" data-tap="chime" transform="translate(' + n(mx) + ' ' + n(my) + ')"><g class="rock"><path d="M' + n(mr * 0.3) + ' ' + n(-mr) + ' A' + n(mr) + ' ' + n(mr) + ' 0 1 0 ' + n(mr * 0.3) + ' ' + n(mr) + ' A' + n(mr * 0.78) + ' ' + n(mr * 0.78) + ' 0 1 1 ' + n(mr * 0.3) + ' ' + n(-mr) + ' Z" fill="#fff1b0" stroke="#e8cf7a" stroke-width="3" stroke-linejoin="round"/><circle cx="' + n(-mr * 0.35) + '" cy="' + n(-mr * 0.1) + '" r="2.6" fill="' + INK + '"/><path d="M' + n(-mr * 0.55) + ' ' + n(mr * 0.2) + ' Q' + n(-mr * 0.38) + ' ' + n(mr * 0.38) + ' ' + n(-mr * 0.2) + ' ' + n(mr * 0.22) + '" stroke="' + INK + '" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="' + n(-mr * 0.62) + '" cy="' + n(mr * 0.12) + '" r="4" fill="#ffb3a0" opacity=".7"/></g></g>';
    s += '</g>';
    s += windowFrame(wx, wy, ww, wh);

    // lamp
    var lx = PORTRAIT ? VW * 0.86 : VW * 0.88, ly = fy + 10;
    s += '<g><rect x="' + n(lx - 6) + '" y="' + n(ly - 90) + '" width="12" height="100" fill="#8a6a4a" stroke="' + INK + '" stroke-width="3"/><path d="M' + n(lx - 40) + ' ' + n(ly - 90) + ' L' + n(lx - 26) + ' ' + n(ly - 140) + ' L' + n(lx + 26) + ' ' + n(ly - 140) + ' L' + n(lx + 40) + ' ' + n(ly - 90) + ' Z" fill="#ffe2a0" stroke="' + INK + '" stroke-width="3.5" stroke-linejoin="round"/><ellipse cx="' + n(lx) + '" cy="' + n(ly + 10) + '" rx="34" ry="8" fill="#8a6a4a" stroke="' + INK + '" stroke-width="3"/></g>';
    s += '<circle class="lampglow" cx="' + n(lx) + '" cy="' + n(ly - 112) + '" r="' + n(VW * 0.5) + '" fill="#ffe6a0" opacity=".16"/>';

    var cx = VW * 0.5, bw = Math.min(VW * (PORTRAIT ? 0.74 : 0.70), 860);
    var g = fy + (VH - fy) * 0.55;
    var bedTop = g - (PORTRAIT ? 150 : 130);
    s += podBed(cx, g + 40, bw, PORTRAIT ? 190 : 170);
    var sc = PORTRAIT ? 0.74 : 1.0;
    var py = bedTop + 10, gap = bw / 4.6;
    s += pea({ kind: "papa", x: cx - gap * 1.5, y: py - 10, s: sc * 0.98, asleep: true });
    s += pea({ kind: "mama", x: cx - gap * 0.5, y: py - 4, s: sc * 0.96, asleep: true });
    s += pea({ kind: "little", x: cx + gap * 0.5, y: py + 6, s: sc * 0.98, asleep: true });
    s += pea({ kind: "baby", x: cx + gap * 1.45, y: py + 22, s: sc, asleep: true });
    s += blanket(cx, bedTop + (PORTRAIT ? 60 : 56), bw * 0.98, PORTRAIT ? 150 : 140, "#9fb4ee");
    // kiss heart from mama to little
    s += '<g transform="translate(' + n(cx + gap * 0.05) + ' ' + n(py - 60) + ')"><g class="floatheart kiss" style="animation-delay:6s">' + heart(0, 0, 1.8, "#ff8fab") + '</g></g>';
    s += '<text class="zzz" x="' + n(cx + gap * 0.7) + '" y="' + n(py - 70) + '" font-size="34" font-weight="800" fill="#dfe6ff" font-family="sans-serif">Z</text>';
    s += '<text class="zzz z2" x="' + n(cx + gap * 0.95) + '" y="' + n(py - 90) + '" font-size="26" font-weight="800" fill="#dfe6ff" font-family="sans-serif">z</text>';
    s += '<text class="zzz z3" x="' + n(cx - gap * 1.2) + '" y="' + n(py - 80) + '" font-size="28" font-weight="800" fill="#dfe6ff" font-family="sans-serif">z</text>';
    s += '<rect class="dim" width="' + VW + '" height="' + VH + '" fill="#0d1233" style="pointer-events:none"/>';
    return s;
  }

  var BUILDERS = [scene1, scene2, scene3, scene4, scene5, scene6, scene7, scene8, scene9];

  /* ---------------- sizing ---------------- */
  function measure() {
    var r = stage.getBoundingClientRect();
    var w = Math.max(200, r.width), h = Math.max(200, r.height);
    var aspect = w / h;
    PORTRAIT = aspect < 0.95;
    if (aspect >= 1) { VH = 760; VW = Math.round(760 * aspect); }
    else { VW = 760; VH = Math.round(760 / aspect); }
    VW = Math.min(VW, 2200); VH = Math.min(VH, 2200);
  }

  /* ---------------- audio: narration ---------------- */
  var voice = new Audio();
  voice.preload = "auto";
  var musicOn = true;

  /* ---------------- Web Audio BGM + SFX ---------------- */
  var AC = null, master = null, bgmGain = null, sfxGain = null;
  function ensureAC() {
    if (AC) { if (AC.state === "suspended") AC.resume().catch(function () {}); return; }
    var Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    AC = new Ctx();
    master = AC.createGain(); master.gain.value = 0.9; master.connect(AC.destination);
    bgmGain = AC.createGain(); bgmGain.gain.value = musicOn ? 0.16 : 0; bgmGain.connect(master);
    sfxGain = AC.createGain(); sfxGain.gain.value = 0.5; sfxGain.connect(master);
    startBgm();
  }
  function tone(freq, t, dur, type, gain, dest) {
    if (!AC) return;
    var o = AC.createOscillator(), g = AC.createGain();
    o.type = type || "sine"; o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(dest || sfxGain);
    o.start(t); o.stop(t + dur + 0.05);
  }
  var MOODS = {
    morning: { step: 0.36, mel: [72, 76, 79, 76, 74, 72, 69, 72, 76, 79, 81, 79, 76, 74, 72, 0], bass: [48, 55, 53, 55] },
    play:    { step: 0.28, mel: [76, 79, 81, 79, 76, 74, 76, 72, 74, 76, 79, 81, 84, 81, 79, 76], bass: [48, 53, 55, 53] },
    sunset:  { step: 0.46, mel: [69, 72, 76, 74, 72, 69, 67, 69, 72, 76, 74, 72, 69, 67, 64, 67], bass: [45, 52, 48, 52] },
    night:   { step: 0.62, mel: [76, 74, 72, 69, 67, 69, 72, 0, 74, 72, 69, 67, 64, 67, 69, 0], bass: [45, 52, 41, 48] }
  };
  var mood = "morning", bgmStep = 0, nextNote = 0, bgmTimer = null;
  function mtof(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  function startBgm() {
    if (bgmTimer || !AC) return;
    nextNote = AC.currentTime + 0.1;
    bgmTimer = setInterval(function () {
      if (!AC) return;
      var M = MOODS[mood];
      while (nextNote < AC.currentTime + 0.3) {
        var idx = bgmStep % M.mel.length;
        var m = M.mel[idx];
        if (m && !document.hidden) {
          tone(mtof(m), nextNote, M.step * 2.2, "sine", 0.55, bgmGain);
          tone(mtof(m) * 2, nextNote, M.step * 0.9, "triangle", 0.10, bgmGain);
        }
        if (idx % 4 === 0) {
          var b = M.bass[(idx / 4) % M.bass.length];
          tone(mtof(b), nextNote, M.step * 3.4, "sine", 0.35, bgmGain);
        }
        nextNote += M.step;
        bgmStep++;
      }
    }, 90);
  }
  function noiseBurst(t, dur, freq, gain, type) {
    if (!AC) return;
    var len = Math.floor(AC.sampleRate * dur);
    var buf = AC.createBuffer(1, len, AC.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    var src = AC.createBufferSource(); src.buffer = buf;
    var f = AC.createBiquadFilter(); f.type = type || "bandpass"; f.frequency.setValueAtTime(freq, t);
    var g = AC.createGain(); g.gain.value = gain;
    src.connect(f); f.connect(g); g.connect(sfxGain);
    src.start(t);
    return f;
  }
  function sfx(name) {
    if (!AC) return;
    var t = AC.currentTime + 0.01;
    if (name === "bird") {
      [0, 0.14, 0.26].forEach(function (dt, i) {
        var o = AC.createOscillator(), g = AC.createGain();
        o.type = "sine";
        o.frequency.setValueAtTime(2200 + i * 200, t + dt);
        o.frequency.exponentialRampToValueAtTime(3400 + i * 150, t + dt + 0.08);
        g.gain.setValueAtTime(0.0001, t + dt); g.gain.exponentialRampToValueAtTime(0.25, t + dt + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t + dt + 0.11);
        o.connect(g); g.connect(sfxGain); o.start(t + dt); o.stop(t + dt + 0.14);
      });
    } else if (name === "pop") {
      var o = AC.createOscillator(), g = AC.createGain();
      o.frequency.setValueAtTime(700, t); o.frequency.exponentialRampToValueAtTime(180, t + 0.09);
      g.gain.setValueAtTime(0.35, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.1);
      o.connect(g); g.connect(sfxGain); o.start(t); o.stop(t + 0.12);
    } else if (name === "splash") {
      var f = noiseBurst(t, 0.45, 900, 0.5);
      if (f) { f.frequency.setValueAtTime(500, t); f.frequency.exponentialRampToValueAtTime(2400, t + 0.35); }
    } else if (name === "whoosh") {
      var f2 = noiseBurst(t, 0.6, 600, 0.35);
      if (f2) { f2.frequency.setValueAtTime(1800, t); f2.frequency.exponentialRampToValueAtTime(300, t + 0.55); }
    } else if (name === "chime") {
      [1318, 1568, 2093].forEach(function (fr, i) { tone(fr, t + i * 0.07, 0.7, "sine", 0.22); tone(fr * 2.01, t + i * 0.07, 0.3, "sine", 0.05); });
    } else if (name === "giggle") {
      [0, 0.11, 0.22].forEach(function (dt, i) { tone(880 + i * 120, t + dt, 0.09, "triangle", 0.18); });
    }
  }

  /* ---------------- playback engine ---------------- */
  var cur = -1;          // -1 cover
  var runId = 0;
  var paused = false;
  var started = false;
  var currentSvg = null;
  var sceneTimers = [];

  var elTitle = document.getElementById("sceneTitle");
  var elDigital = document.getElementById("digital");
  var elHour = document.getElementById("hourHand");
  var elMin = document.getElementById("minuteHand");
  var elDot = document.getElementById("daydot");
  var elSub = document.getElementById("subline");
  var elPlay = document.getElementById("btnPlay");
  var elMusic = document.getElementById("btnMusic");
  var dots = Array.prototype.slice.call(document.querySelectorAll(".dot"));
  var ending = document.getElementById("ending");

  function minutesOf(t) { var p = t.split(":"); return (+p[0]) * 60 + (+p[1]); }
  var DAY_START = 7 * 60, DAY_END = 20 * 60 + 30;

  function setClock(t, icon) {
    var mins = minutesOf(t), h = Math.floor(mins / 60), m = mins % 60;
    elDigital.innerHTML = t + ' <small>' + icon + '</small>';
    elHour.setAttribute("transform", "rotate(" + n(((h % 12) + m / 60) * 30) + " 50 50)");
    elMin.setAttribute("transform", "rotate(" + n(m * 6) + " 50 50)");
    var p = Math.max(0, Math.min(1, (mins - DAY_START) / (DAY_END - DAY_START)));
    elDot.style.left = (p * 100) + "%";
  }

  function phrases(text) {
    var parts = text.match(/[^，。！？]+[，。！？]?/g) || [text];
    return parts;
  }
  var subPhrases = [], subIdx = -1;
  function setSubtitle(text, i) {
    subPhrases = phrases(text); subIdx = -1;
    showPhrase(0);
  }
  function showPhrase(i) {
    if (i === subIdx || !subPhrases[i]) return;
    subIdx = i;
    elSub.classList.add("swap");
    setTimeout(function () { elSub.textContent = subPhrases[i]; elSub.classList.remove("swap"); }, 160);
  }
  voice.addEventListener("timeupdate", function () {
    if (!voice.duration || !subPhrases.length) return;
    var total = subPhrases.reduce(function (a, p) { return a + p.length; }, 0);
    var target = voice.currentTime / voice.duration * total, acc = 0, idx = 0;
    for (var i = 0; i < subPhrases.length; i++) { acc += subPhrases[i].length; if (target <= acc) { idx = i; break; } idx = i; }
    showPhrase(idx);
  });

  function clearSceneTimers() { sceneTimers.forEach(clearTimeout); sceneTimers = []; }
  function later(fn, ms) { var t = setTimeout(fn, ms); sceneTimers.push(t); return t; }

  function renderScene(i) {
    measure();
    uid = 0;
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("class", "scene in");
    svg.setAttribute("viewBox", "0 0 " + VW + " " + VH);
    svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
    svg.innerHTML = BUILDERS[i]();
    stage.appendChild(svg);
    var old = currentSvg;
    currentSvg = svg;
    requestAnimationFrame(function () { svg.classList.remove("in"); });
    setTimeout(function () { svg.classList.remove("in"); }, 60);
    if (old) {
      old.classList.add("out");
      setTimeout(function () { if (old.parentNode) old.parentNode.removeChild(old); }, 650);
    }
    // remove any other stale scenes
    Array.prototype.slice.call(stage.querySelectorAll("svg.scene")).forEach(function (s) { if (s !== svg && s !== old && s.parentNode) s.parentNode.removeChild(s); });
    scheduleSceneEvents(i, svg);
  }

  function scheduleSceneEvents(i, svg) {
    if (i === 0) {
      later(function () { sfx("bird"); }, 900);
      later(function () { svg.classList.add("showlate"); var f = svg.querySelector(".showfoam"); if (f) f.setAttribute("opacity", "1"); }, 5200);
    }
    if (i === 3) {
      later(function () { sfx("whoosh"); }, 2600);
      later(function () { sfx("whoosh"); }, 6800);
    }
    if (i === 5) {
      later(function () { svg.classList.add("nightfall"); }, 5600);
    }
    if (i === 7) {
      later(function () { sfx("splash"); }, 1500);
      later(function () { svg.classList.add("second"); }, 5600);
    }
    if (i === 8) {
      later(function () { svg.classList.add("lampoff"); }, 9000);
    }
  }

  function wait(ms, id) {
    return new Promise(function (resolve) {
      var left = ms, last = performance.now();
      function tick(now) {
        if (id !== runId) return resolve(false);
        var dt = now - last; last = now;
        if (!paused && !document.hidden) left -= dt;
        if (left <= 0) return resolve(true);
        requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    });
  }

  function playVoice(src, id) {
    return new Promise(function (resolve) {
      var done = false;
      function finish() { if (done) return; done = true; voice.onended = null; voice.onerror = null; resolve(); }
      voice.onended = finish;
      voice.onerror = finish;
      voice.src = src;
      try { voice.currentTime = 0; } catch (e) {}
      var p = voice.play();
      if (p && p.catch) p.catch(function () { /* autoplay blocked or missing: fall back to timed hold */ setTimeout(finish, 9000); });
      if (paused) voice.pause();
      // safety timeout
      setTimeout(function () { if (id !== runId) finish(); }, 30000);
    });
  }
  function stopVoice() { try { voice.pause(); } catch (e) {} voice.onended = null; }

  function setTalking(on) {
    if (!currentSvg) return;
    var peas = currentSvg.querySelectorAll(".pea");
    for (var i = 0; i < peas.length; i++) peas[i].classList.toggle("talking", on);
  }

  function updateChrome(i) {
    var S = SCENES[i];
    elTitle.textContent = "第 " + (i + 1) + " 幕 · " + S.title + " " + S.icon;
    setClock(S.t, S.icon);
    dots.forEach(function (d, k) { d.classList.toggle("on", k === i); });
    mood = S.mood;
  }

  async function runScene(i, id) {
    cur = i;
    ending.classList.remove("show");
    clearSceneTimers();
    updateChrome(i);
    renderScene(i);
    setSubtitle(SCENES[i].text);
    if (!(await wait(600, id))) return;
    setTalking(true);
    await playVoice("audio/" + SCENES[i].audio + ".mp3", id);
    if (id !== runId) return;
    setTalking(false);
    if (subPhrases.length) showPhrase(subPhrases.length - 1);
    if (!(await wait(2200, id))) return;
    if (i < SCENES.length - 1) runScene(i + 1, id);
    else showEnding();
  }

  function showEnding() {
    ending.classList.add("show");
    elTitle.textContent = "晚安，小豆豆！ 🌙";
    sfx("chime");
  }

  function go(i) {
    if (!started) return;
    runId++;
    stopVoice();
    paused = false; setPausedUI();
    i = Math.max(0, Math.min(SCENES.length - 1, i));
    runScene(i, runId);
  }

  function setPausedUI() {
    elPlay.textContent = paused ? "▶ 播放" : "⏸ 暂停";
    document.body.classList.toggle("paused", paused);
    stage.classList.toggle("paused", paused);
  }
  function togglePause() {
    if (!started || cur < 0) return;
    if (ending.classList.contains("show")) { go(0); return; }
    paused = !paused;
    if (paused) { try { voice.pause(); } catch (e) {} }
    else if (voice.src && !voice.ended && voice.currentTime > 0) { voice.play().catch(function () {}); }
    setPausedUI();
  }

  /* ---------------- start ---------------- */
  var cover = document.getElementById("cover");
  function startFilm() {
    if (started) return;
    started = true;
    ensureAC();
    // unlock media element on iOS
    try { voice.src = "audio/intro.mp3"; } catch (e) {}
    cover.classList.add("hide");
    setTimeout(function () { cover.style.display = "none"; }, 700);
    runId++;
    var id = runId;
    cur = -1;
    elTitle.textContent = "小豆子的一天 🫛";
    setClock("07:00", "☀️");
    playVoice("audio/intro.mp3", id).then(function () {
      if (id !== runId) return;
      wait(500, id).then(function (ok) { if (ok) runScene(0, id); });
    });
  }
  document.getElementById("startBtn").addEventListener("click", function (e) { e.stopPropagation(); startFilm(); });
  cover.addEventListener("click", function (e) { if (e.target.closest("a")) return; startFilm(); });

  document.getElementById("btnPrev").addEventListener("click", function () { sfx("pop"); go(cur <= 0 ? 0 : cur - 1); });
  document.getElementById("btnNext").addEventListener("click", function () { sfx("pop"); go(cur + 1); });
  elPlay.addEventListener("click", function () { sfx("pop"); togglePause(); });
  document.getElementById("btnReplay").addEventListener("click", function () { sfx("pop"); go(0); });
  document.getElementById("endReplay").addEventListener("click", function () { sfx("chime"); go(0); });
  elMusic.addEventListener("click", function () {
    musicOn = !musicOn;
    ensureAC();
    if (bgmGain) bgmGain.gain.setTargetAtTime(musicOn ? 0.16 : 0, AC.currentTime, 0.05);
    elMusic.textContent = musicOn ? "🔊 音乐" : "🔇 音乐";
  });
  dots.forEach(function (d) {
    d.addEventListener("click", function () { sfx("pop"); go(+d.getAttribute("data-i")); });
  });

  /* tap surprises */
  stage.addEventListener("pointerdown", function (e) {
    var t = e.target.closest ? e.target.closest(".tapme") : null;
    if (!t || !started) return;
    ensureAC();
    var kind = t.getAttribute("data-tap") || "chime";
    sfx(kind === "chime" ? "chime" : kind);
    if (kind === "chime" && t.classList.contains("pea")) sfx("giggle");
    t.classList.remove("tapped");
    void t.getBoundingClientRect();
    t.classList.add("tapped");
    setTimeout(function () { t.classList.remove("tapped"); }, 650);
    sparkleAt(t);
  });
  function sparkleAt(el) {
    var svg = el.ownerSVGElement; if (!svg) return;
    var bb; try { bb = el.getBBox(); } catch (e) { return; }
    var g = document.createElementNS("http://www.w3.org/2000/svg", "g");
    var cx = bb.x + bb.width / 2, cy = bb.y;
    // account for transforms
    var pt = svg.createSVGPoint();
    var m = el.getScreenCTM(), sm = svg.getScreenCTM();
    if (m && sm) {
      pt.x = bb.x + bb.width / 2; pt.y = bb.y + bb.height * 0.2;
      var p = pt.matrixTransform(m).matrixTransform(sm.inverse());
      cx = p.x; cy = p.y;
    }
    var html = "";
    for (var i = 0; i < 5; i++) {
      var a = -Math.PI / 2 + (i - 2) * 0.5;
      html += '<text class="spark" x="' + n(cx + Math.cos(a) * 40) + '" y="' + n(cy + Math.sin(a) * 40) + '" font-size="26" text-anchor="middle" style="animation-delay:' + (i * 0.05) + 's">' + (i % 2 ? "✨" : "⭐") + '</text>';
    }
    g.innerHTML = html;
    svg.appendChild(g);
    setTimeout(function () { if (g.parentNode) g.parentNode.removeChild(g); }, 1100);
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) { try { voice.pause(); } catch (e) {} if (AC && AC.state === "running") AC.suspend().catch(function () {}); }
    else { if (AC && AC.state === "suspended") AC.resume().catch(function () {}); if (!paused && started && voice.src && !voice.ended && voice.currentTime > 0) voice.play().catch(function () {}); }
  });

  var resizeT = null, lastPortrait = null;
  window.addEventListener("resize", function () {
    clearTimeout(resizeT);
    resizeT = setTimeout(function () {
      var before = PORTRAIT;
      measure();
      if (cur >= 0 && currentSvg) {
        var was = currentSvg;
        uid = 0;
        var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("class", "scene");
        svg.setAttribute("viewBox", "0 0 " + VW + " " + VH);
        svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
        svg.innerHTML = BUILDERS[cur]();
        if (was.classList.contains("nightfall")) svg.classList.add("nightfall");
        if (was.classList.contains("second")) svg.classList.add("second");
        if (was.classList.contains("lampoff")) svg.classList.add("lampoff");
        if (was.classList.contains("showlate")) svg.classList.add("showlate");
        stage.insertBefore(svg, stage.firstChild);
        Array.prototype.slice.call(stage.querySelectorAll("svg.scene")).forEach(function (s) { if (s !== svg && s.parentNode) s.parentNode.removeChild(s); });
        currentSvg = svg;
        if (was.querySelector(".talking")) setTalking(true);
      }
    }, 180);
  });

  // initial clock
  setClock("07:00", "☀️");
  measure();
})();
