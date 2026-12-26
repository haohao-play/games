// Scenes: cover, p01 .. p12 (faithful to Kako Satoshi's 《小豆子的一天》)
(function () {
  const D = window.DRAW;
  const INK = D.INK;
  const SCENES = (window.SCENES = window.SCENES || {});

  // Helper: draw a green pea-pod car
  function drawPeaCar(ctx, x, y, scale, dir) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale((dir || 1) * (scale || 1), scale || 1);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    // Pod body
    ctx.fillStyle = "#89cc44";
    ctx.beginPath();
    ctx.moveTo(-48, 8);
    ctx.quadraticCurveTo(-30, -24, 10, -22);
    ctx.quadraticCurveTo(46, -18, 52, 8);
    ctx.quadraticCurveTo(0, 18, -48, 8);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Window opening with pea passenger
    ctx.fillStyle = "#e8f4fd";
    ctx.beginPath();
    ctx.ellipse(-6, -6, 22, 11, 0, Math.PI, 0);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    D.drawPea(ctx, -6, -8, 8, { noLegs: true, noArms: true, noShadow: true });
    // Wheels
    ctx.fillStyle = "#3a4654";
    ctx.beginPath(); ctx.arc(-24, 14, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(24, 14, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e8f0f8";
    ctx.beginPath(); ctx.arc(-24, 14, 3.5, 0, Math.PI * 2); ctx.arc(24, 14, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // COVER
  SCENES.cover = function (ctx, t, p, W, H) {
    D.fillPaper(ctx, W, H, "#e9eff7", "#f2f6fb");

    // 6 little clocks across the top (faithful to cover)
    const hours = [7, 9, 12, 15, 18, 21];
    for (let i = 0; i < 6; i++) {
      const cx = 135 + i * 146;
      const ha = ((hours[i] % 12) / 12) * Math.PI * 2 - Math.PI / 2 + t * 0.08;
      const ma = t * 1.1 + i * 0.9;
      D.drawClock(ctx, cx, 62, 27, ha, ma, { lw: 2.2 });
    }

    // Blue pill badge "幼儿园好好玩"
    ctx.save();
    ctx.fillStyle = "#48689c";
    D.roundRect(ctx, W / 2 - 96, 118, 192, 34, 17);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = '600 18px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText("幼儿园好好玩", W / 2, 136);
    ctx.restore();

    // Smiling spinning sun on the left (faithful to cover)
    ctx.save();
    ctx.translate(225, 255);
    ctx.save();
    ctx.rotate(t * 0.25);
    ctx.strokeStyle = "#e88d2c";
    ctx.lineWidth = 3;
    for (let i = 0; i < 16; i++) {
      const a = (i / 16) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 46, Math.sin(a) * 46);
      ctx.lineTo(Math.cos(a) * (i % 2 === 0 ? 64 : 56), Math.sin(a) * (i % 2 === 0 ? 64 : 56));
      ctx.stroke();
    }
    ctx.restore();
    ctx.fillStyle = "#f9d648";
    ctx.strokeStyle = "#e07b24";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 42, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fff8df";
    ctx.beginPath(); ctx.arc(0, 0, 32, 0, Math.PI * 2); ctx.fill();
    // Sun face
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(-10, -5, 3, 0, Math.PI * 2); ctx.arc(10, -5, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "rgba(240,120,100,0.42)";
    ctx.beginPath(); ctx.arc(-17, 3, 5, 0, Math.PI * 2); ctx.arc(17, 3, 5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, 2, 9, 0.2, Math.PI - 0.2); ctx.stroke();
    ctx.restore();

    // Hand-drawn style Title "小豆子的一天"
    ctx.save();
    ctx.fillStyle = "#223142";
    ctx.font = '700 76px "STKaiti", "KaiTi", "PingFang SC", "Microsoft YaHei", serif';
    ctx.textAlign = "left";
    ctx.textBaseline = "middle";
    ctx.fillText("小豆子的", 335, 245);
    ctx.fillText("一天", 575, 340);

    ctx.font = '500 21px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillStyle = "#3c4f66";
    ctx.textAlign = "right";
    ctx.fillText("[日] 加古里子 文/图", 760, 412);
    ctx.fillText("王志庚 译", 760, 444);
    ctx.restore();

    // Cheerful Pea family peeking near the bottom-left & center-left
    const bob = Math.sin(t * 2.8) * 5;
    D.drawDad(ctx, 155, 455 + bob * 0.5, 0.85, { armR: -0.9 + Math.sin(t * 3) * 0.3 });
    D.drawMom(ctx, 228, 460 - bob * 0.4, 0.85, { armR: -0.7 + Math.cos(t * 3) * 0.25 });
    for (let i = 0; i < 5; i++) {
      const hop = Math.abs(Math.sin(t * 3.4 + i * 0.7)) * 11;
      D.drawPea(ctx, 300 + i * 42, 495 - hop, 16, {
        armL: -0.8 + Math.sin(t * 4 + i) * 0.4,
        armR: -0.8 + Math.cos(t * 4 + i) * 0.4
      });
    }

    // 7 iconic colored dots along the bottom (faithful to cover)
    const dotColors = ["#5b3a78", "#3e5894", "#3264a8", "#3b88b8", "#3aa88e", "#4eb85c", "#74cc3b"];
    for (let i = 0; i < 7; i++) {
      const dx = 122 + i * 126;
      const dy = 656 + Math.sin(t * 2.2 + i * 0.6) * 3;
      ctx.fillStyle = dotColors[i];
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.arc(dx, dy, 21, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }
  };

  // p01: 早上好！宝贝们，起床啦——
  SCENES.p01 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#e4ebf6", "#edf3fb");

    // Soft morning sunlight diagonal ray from right window
    ctx.save();
    const grad = ctx.createLinearGradient(W, 120, 420, H);
    grad.addColorStop(0, "rgba(255, 248, 210, 0.45)");
    grad.addColorStop(1, "rgba(255, 248, 210, 0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(W, 80); ctx.lineTo(W, 420); ctx.lineTo(420, H); ctx.lineTo(540, H);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Right window curtain gently swaying
    ctx.save();
    const sway = Math.sin(t * 1.8) * 10;
    ctx.fillStyle = "#dce6f4";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(860, 0);
    ctx.quadraticCurveTo(885 + sway, 140, 965 + sway * 0.6, 250);
    ctx.lineTo(1000, 260);
    ctx.lineTo(1000, 0);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Curtain folds
    ctx.beginPath();
    ctx.moveTo(910, 0); ctx.quadraticCurveTo(925 + sway * 0.7, 130, 980 + sway * 0.4, 240);
    ctx.moveTo(955, 0); ctx.quadraticCurveTo(965 + sway * 0.4, 120, 995, 230);
    ctx.stroke();
    ctx.restore();

    // Floor horizon
    ctx.strokeStyle = "rgba(42,58,74,0.18)";
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(40, 595); ctx.lineTo(960, 595); ctx.stroke();

    // Bean Mom walking cheerfully from left toward center with woven basket
    const mx = 160 + p * 170;
    const my = 515 + Math.abs(Math.sin(t * 5.2)) * -7;
    D.drawMom(ctx, mx, my, 1.25, { dir: 1, walk: t * 5.2, apron: true, headscarf: true, armL: 0.7, armR: -0.9 + Math.sin(t * 4) * 0.25 });

    // Woven basket on Mom's arm
    ctx.save();
    ctx.translate(mx - 42, my + 24);
    ctx.fillStyle = "#d9b468";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, 0, 22, Math.PI, 0); ctx.stroke();
    // Little flowers/towels peeking out
    ctx.fillStyle = "#89cc44";
    ctx.beginPath(); ctx.arc(-8, -4, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f4c842";
    ctx.beginPath(); ctx.arc(8, -5, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Ringing alarm clock bouncing at bottom right!
    const ringBounce = Math.abs(Math.sin(t * 14)) * 10;
    const ringTilt = Math.sin(t * 28) * 0.14;
    ctx.save();
    ctx.translate(765, 575 - ringBounce);
    ctx.rotate(ringTilt);
    // Bells
    ctx.fillStyle = "#b8cbe2";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(-20, -24, 10, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(20, -24, 10, Math.PI, 0); ctx.fill(); ctx.stroke();
    // Legs
    ctx.beginPath(); ctx.moveTo(-16, 22); ctx.lineTo(-22, 32); ctx.moveTo(16, 22); ctx.lineTo(22, 32); ctx.stroke();
    D.drawClock(ctx, 0, 0, 26, -Math.PI * 0.85, -Math.PI / 2, { face: "#ffffff" });
    // Ringing arcs
    ctx.strokeStyle = "#48689c";
    ctx.lineWidth = 2;
    const pulse = (t * 3) % 1;
    ctx.globalAlpha = 1 - pulse;
    ctx.beginPath(); ctx.arc(-24, -28, 12 + pulse * 14, Math.PI * 1.1, Math.PI * 1.65); ctx.stroke();
    ctx.beginPath(); ctx.arc(24, -28, 12 + pulse * 14, Math.PI * 1.35, Math.PI * 1.9); ctx.stroke();
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p02: 听到妈妈的声音，小豆子们起床了。
  SCENES.p02 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#e4ecf7", "#eef4fc");

    // Top-right window curtains + hanging green pea-pod hammock
    ctx.save();
    ctx.fillStyle = "#d5e2f3";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    // Left curtain
    ctx.beginPath();
    ctx.moveTo(640, 0); ctx.quadraticCurveTo(680, 120, 650, 230); ctx.lineTo(720, 230); ctx.quadraticCurveTo(730, 110, 705, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Hanging pea-pod bed swaying
    const podSway = Math.sin(t * 2.4) * 6;
    ctx.translate(825 + podSway, 175);
    ctx.rotate(Math.sin(t * 2.4) * 0.05);
    ctx.strokeStyle = "#5da032"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-75, -175); ctx.lineTo(-65, -20); ctx.moveTo(75, -175); ctx.lineTo(65, -20); ctx.stroke();
    ctx.fillStyle = "#89cc44"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-88, -18);
    ctx.quadraticCurveTo(0, 46, 88, -18);
    ctx.quadraticCurveTo(0, 6, -88, -18);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // 5 little peas hopping merrily out of bed across the room!
    const starts = [[780, 190], [670, 250], [560, 290], [450, 340], [330, 240]];
    const ends   = [[690, 360], [570, 395], [440, 415], [320, 385], [220, 340]];
    for (let i = 0; i < 5; i++) {
      const lp = Math.min(1, p * 1.15 + i * 0.04);
      const px = starts[i][0] + (ends[i][0] - starts[i][0]) * lp;
      const py = starts[i][1] + (ends[i][1] - starts[i][1]) * lp - Math.abs(Math.sin(t * 4.5 + i * 1.2)) * 28;
      D.drawPea(ctx, px, py, 20, {
        armL: -0.9 + Math.sin(t * 6 + i) * 0.5,
        armR: -0.9 + Math.cos(t * 6 + i) * 0.5,
        legL: Math.sin(t * 6 + i) * 0.5,
        legR: -Math.sin(t * 6 + i) * 0.5
      });
    }

    // Baby pea rocking in cradle on right
    ctx.save();
    ctx.translate(855, 390);
    ctx.rotate(Math.sin(t * 2.8) * 0.1);
    ctx.fillStyle = "#e8f0fa"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, 8, 42, 0.15, Math.PI - 0.15); ctx.stroke();
    D.roundRect(ctx, -36, -16, 72, 26, 10); ctx.fill(); ctx.stroke();
    D.drawBaby(ctx, 0, -14, 1.05, {});
    ctx.restore();

    // Sink + towel on bottom-left
    ctx.save();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    D.roundRect(ctx, 130, 505, 118, 34, 14); ctx.fill(); ctx.stroke();
    // Faucet
    ctx.beginPath(); ctx.moveTo(165, 505); ctx.lineTo(165, 475); ctx.quadraticCurveTo(165, 462, 182, 468); ctx.stroke();
    // Towel rack
    ctx.fillStyle = "#f2f7fc";
    D.roundRect(ctx, 270, 470, 54, 62, 4); ctx.fill(); ctx.stroke();
    // Oval mirror on right
    ctx.fillStyle = "#dce9f8";
    ctx.beginPath(); ctx.ellipse(840, 515, 38, 48, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Bean Dad in blue-white striped pajama pants brushing teeth!
    const brush = Math.sin(t * 14) * 5;
    D.drawDad(ctx, 680, 575, 1.25, { pajamas: true, dir: -1, armL: -0.5, armR: 0.4 });
    // Toothbrush + foam
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(628 + brush, 565); ctx.lineTo(668 + brush, 562); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(668 + brush, 561, 6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p03: 先洗脸，后做操， (Iconic two-band split layout!)
  SCENES.p03 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#ebf1f9", "#f2f6fc");

    // Iconic light-blue horizontal divider band
    ctx.fillStyle = "#b7d3ec";
    ctx.fillRect(0, 355, W, 118);

    // TOP BAND: 5 sequential washing stations
    // 1. Drinking cup
    D.drawPea(ctx, 130, 265, 22, { armL: -0.9 + Math.sin(t * 4) * 0.2, armR: 0.3 });
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, 88, 232 + Math.sin(t * 4) * 4, 18, 24, 3); ctx.fill(); ctx.stroke();

    // 2. Brushing teeth
    D.drawPea(ctx, 295, 265, 22, { armL: -0.4, armR: -0.6 });
    ctx.strokeStyle = "#e06c55"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(275 + Math.sin(t * 14) * 5, 270); ctx.lineTo(315 + Math.sin(t * 14) * 5, 270); ctx.stroke();

    // 3. Splashing face at faucet & basin
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(490, 298, 34, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(525, 265); ctx.lineTo(506, 265); ctx.lineTo(506, 278); ctx.stroke();
    // Water drops
    ctx.fillStyle = "#5aa9e6";
    for (let i = 0; i < 4; i++) {
      const dropP = (t * 3 + i * 0.25) % 1;
      ctx.beginPath(); ctx.arc(504 + Math.sin(i * 3) * 4, 280 + dropP * 20, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    D.drawPea(ctx, 452, 268 + Math.sin(t * 7) * 4, 22, { armR: -0.2, armL: 0.3 });

    // 4. Drying with towel
    D.drawPea(ctx, 648, 265, 22, { armL: -0.7, armR: -0.7 });
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, 636 + Math.sin(t * 9) * 4, 248, 34, 26, 4); ctx.fill(); ctx.stroke();

    // 5. Sitting on potty in toilet stall
    ctx.strokeStyle = "#5da032"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(845, 238, 44, Math.PI, 0); ctx.lineTo(889, 315); ctx.moveTo(801, 238); ctx.lineTo(801, 315); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, 822, 294, 46, 24, 8); ctx.fill(); ctx.stroke();
    D.drawPea(ctx, 845, 275 + Math.sin(t * 2.5) * 2, 21, { noLegs: true, armL: 0.4, armR: 0.4 });

    // BOTTOM BAND: Wall clock + Bean Dad in blue track pants leading 5 peas in calisthenics!
    D.drawClock(ctx, 175, 448, 28, -Math.PI * 0.72, -Math.PI / 2 + t * 0.5);

    const ex = Math.sin(t * 4.2); // synchronized exercise rhythm
    const armAngle = -0.2 - ex * 0.95;
    const bounce = Math.abs(ex) * 10;

    // Bean Dad in blue track pants leading on left
    D.drawDad(ctx, 128, 598 - bounce * 0.6, 1.15, {
      trackPants: true,
      armL: armAngle,
      armR: armAngle
    });

    // 5 little peas exercising in sync!
    for (let i = 0; i < 5; i++) {
      const px = 295 + i * 130;
      const tilt = Math.sin(t * 4.2 + (i % 2 === 0 ? 0 : 0.15)) * 0.16;
      D.drawPea(ctx, px, 610 - bounce, 24, {
        rot: tilt,
        armL: armAngle,
        armR: armAngle,
        legL: ex * 0.25,
        legR: -ex * 0.25
      });
    }

    D.drawCaption(ctx, text, W);
  };

  // p04: 再来帮忙做家务。 (Two-band layout!)
  SCENES.p04 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#ebf1f9", "#f2f6fc");
    ctx.fillStyle = "#b7d3ec";
    ctx.fillRect(0, 355, W, 118);

    // TOP BAND: watering flowers, Dad pushing baby stroller, feeding puppy by doghouse
    // Flower pot
    ctx.fillStyle = "#c87854"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(95, 310); ctx.lineTo(135, 310); ctx.lineTo(128, 342); ctx.lineTo(102, 342); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#5da032"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(115, 310); ctx.quadraticCurveTo(105, 270, 120, 242); ctx.stroke();
    ctx.fillStyle = "#d66fa0";
    ctx.beginPath(); ctx.arc(120, 238, 12, 0, Math.PI * 2); ctx.fill();
    // Pea watering flower
    D.drawPea(ctx, 215, 305, 21, { dir: -1, armL: -0.3 });
    ctx.fillStyle = "#76bf3c"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, 162, 278 + Math.sin(t * 4) * 3, 24, 18, 4); ctx.fill(); ctx.stroke();
    // Water spray
    ctx.fillStyle = "#5aa9e6";
    for (let i = 0; i < 4; i++) {
      const wp = (t * 2.5 + i * 0.25) % 1;
      ctx.beginPath(); ctx.arc(160 - wp * 35, 286 + wp * 26, 2.5, 0, Math.PI * 2); ctx.fill();
    }

    // Dad pushing baby stroller
    const sx = 460 + Math.sin(t * 1.4) * 38;
    D.drawDad(ctx, sx + 78, 255, 0.9, { dir: -1, trackPants: true, walk: t * 3.5, armL: 0.2 });
    // Stroller
    ctx.save();
    ctx.translate(sx, 282);
    ctx.fillStyle = "#e6f0fa"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, 0, 28, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    D.drawBaby(ctx, -4, -6, 0.85, {});
    ctx.fillStyle = "#3a4654";
    ctx.beginPath(); ctx.arc(-16, 30, 7, 0, Math.PI * 2); ctx.arc(16, 30, 7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Feeding puppy by yellow doghouse
    ctx.fillStyle = "#f4cf58"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(815, 340); ctx.lineTo(815, 276); ctx.lineTo(860, 242); ctx.lineTo(905, 276); ctx.lineTo(905, 340); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3d4858";
    ctx.beginPath(); ctx.arc(860, 340, 20, Math.PI, 0); ctx.fill();
    // Little wagging puppy
    ctx.fillStyle = "#b07c48"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(760, 326, 18, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(744, 314, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Tail wag
    ctx.beginPath(); ctx.moveTo(778, 320); ctx.lineTo(790, 308 + Math.sin(t * 12) * 6); ctx.stroke();
    D.drawPea(ctx, 690, 310, 20, { dir: 1, armR: 0.4 });

    // BOTTOM BAND: sweeping with broom, dustpan, tall rake, trash bin
    const sweep = Math.sin(t * 4.5) * 14;
    // 1. Pea with broom
    D.drawPea(ctx, 185, 600, 22, { armL: 0.3, armR: 0.5 });
    ctx.strokeStyle = "#8a623c"; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(155, 550); ctx.lineTo(130 + sweep, 640); ctx.stroke();
    ctx.fillStyle = "#d9b468"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(128 + sweep, 622); ctx.lineTo(106 + sweep, 650); ctx.lineTo(148 + sweep, 650); ctx.closePath(); ctx.fill(); ctx.stroke();

    // 2. Pea with dustpan
    D.drawPea(ctx, 375, 595, 22, { armL: 0.4, armR: 0.2 });
    ctx.fillStyle = "#7a9ec8"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(410, 636); ctx.lineTo(445, 628); ctx.lineTo(452, 646); ctx.lineTo(410, 646); ctx.closePath(); ctx.fill(); ctx.stroke();

    // 3. Pea holding tall leaf rake
    D.drawPea(ctx, 620, 598, 22, { armL: -0.2, armR: -0.4 });
    ctx.strokeStyle = "#8a623c"; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(660, 640); ctx.lineTo(668 + sweep * 0.4, 495); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath(); ctx.moveTo(668 + sweep * 0.4, 520); ctx.lineTo(668 + sweep * 0.4 + i * 7, 488); ctx.stroke();
    }

    // 4. Pea emptying trash bin
    ctx.fillStyle = "#6c8ec0"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    D.roundRect(ctx, 825, 575, 56, 70, 6); ctx.fill(); ctx.stroke();
    D.drawPea(ctx, 780, 608 + Math.sin(t * 4) * 4, 21, { dir: 1, armR: -0.8 });

    D.drawCaption(ctx, text, W);
  };

  // p05: 早饭香，要吃好， (Faithful to original book: richly laden breakfast table, spiral chairs, Mom pouring teapot, Dad with glasses, 5 peas + baby in highchair)
  SCENES.p05 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#d8e6f6", "#edf3fa");

    // Soft blue upper wall band with floating decorative circles & retro blue toaster/radio (faithful to book!)
    ctx.fillStyle = "#c8dcf2";
    ctx.fillRect(0, 0, W, 195);
    ctx.save();
    // Pedestal ornate clock on top-left (7:30)
    ctx.translate(128, 175);
    ctx.fillStyle = "#f4f8fd"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.ellipse(0, 68, 42, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-22, 62); ctx.quadraticCurveTo(-10, 32, -8, 14); ctx.lineTo(8, 14); ctx.quadraticCurveTo(10, 32, 22, 62); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Scalloped clock frame
    ctx.beginPath(); ctx.arc(0, -24, 38, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    D.drawClock(ctx, 0, -24, 28, Math.PI * 0.72, Math.PI * 0.5 + t * 0.4);
    ctx.restore();

    // Retro blue toaster/radio with curly cord & floating circles along wall
    ctx.save();
    ctx.fillStyle = "#7ea8d8"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, 292, 160, 68, 40, 18); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d8ebfc";
    ctx.beginPath(); ctx.arc(340, 180, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(348, 160);
    ctx.bezierCurveTo(362, 148, 342, 138, 358, 126);
    ctx.bezierCurveTo(372, 116, 352, 108, 368, 98);
    ctx.stroke();
    // Floating wall bubbles
    const bubbles = [[218, 220, 7], [262, 202, 10], [440, 188, 14], [525, 186, 16], [625, 184, 19], [725, 182, 22], [835, 182, 24], [935, 182, 24]];
    ctx.strokeStyle = "rgba(42,58,74,0.45)"; ctx.lineWidth = 1.5;
    for (let i = 0; i < bubbles.length; i++) {
      const [bx, by, br] = bubbles[i];
      ctx.beginPath(); ctx.arc(bx, by + Math.sin(t * 2 + i) * 2.5, br, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();

    // Helper: ornate spiral-back chair from original book
    function drawSpiralChair(cx, cy, s) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(s || 1, s || 1);
      ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
      ctx.fillStyle = "#f9fbfe";
      ctx.beginPath();
      ctx.ellipse(0, -34, 34, 48, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Spiral swirl inside chair back
      ctx.beginPath();
      ctx.arc(0, -36, 19, Math.PI * 0.2, Math.PI * 1.85);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(2, -36, 9, 0, Math.PI * 1.6);
      ctx.stroke();
      // Green seat cushion
      ctx.fillStyle = "#62b442";
      ctx.beginPath(); ctx.ellipse(0, 18, 28, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // Back & side chairs + 5 little peas + Bean Dad (holding cup!)
    const backPeas = [
      { x: 245, y: 378, cx: 225, cy: 365 },
      { x: 382, y: 328, cx: 382, cy: 318 },
      { x: 562, y: 326, cx: 562, cy: 316 },
      { x: 158, y: 492, cx: 135, cy: 485 },
      { x: 868, y: 498, cx: 888, cy: 488 }
    ];
    for (let i = 0; i < 3; i++) {
      const bp = backPeas[i];
      drawSpiralChair(bp.cx, bp.cy, 0.92);
      const chew = Math.sin(t * 5 + i * 1.2) * 3;
      D.drawPea(ctx, bp.x, bp.y + chew, 24, {
        noLegs: true,
        openMouth: Math.sin(t * 4 + i) > 0.25,
        armL: 0.45, armR: 0.45
      });
    }
    // Bean Dad with glasses sipping his morning cup at back-right!
    drawSpiralChair(758, 345, 1.05);
    D.drawDad(ctx, 725, 392 + Math.sin(t * 3) * 3, 1.08, { noLegs: true, dir: -1, armL: -0.25 + Math.sin(t * 3) * 0.15, armR: 0.5 });
    // Dad's teacup
    ctx.save();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    D.roundRect(ctx, 668, 385, 22, 18, 5); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Left & right side peas
    for (let i = 3; i < 5; i++) {
      const bp = backPeas[i];
      drawSpiralChair(bp.cx, bp.cy, 0.95);
      D.drawPea(ctx, bp.x, bp.y + Math.sin(t * 4.5 + i) * 3, 24, {
        noLegs: true,
        dir: i === 3 ? 1 : -1,
        openMouth: Math.sin(t * 3.8 + i) > 0.3,
        armL: 0.4, armR: 0.4
      });
    }

    // Large white-cloth breakfast table (curved back, wide front with ornate legs like book!)
    ctx.save();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    // Ornate table legs
    ctx.beginPath();
    ctx.moveTo(196, 598); ctx.quadraticCurveTo(186, 638, 206, 656); ctx.lineTo(222, 652); ctx.quadraticCurveTo(212, 626, 218, 598); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(806, 598); ctx.quadraticCurveTo(818, 638, 798, 656); ctx.lineTo(782, 652); ctx.quadraticCurveTo(792, 626, 786, 598); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Table top
    ctx.beginPath();
    ctx.moveTo(165, 595);
    ctx.quadraticCurveTo(215, 345, 505, 345);
    ctx.quadraticCurveTo(795, 345, 845, 595);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Crisp tablecloth front drop
    ctx.fillStyle = "#eef4fb";
    ctx.beginPath();
    ctx.moveTo(165, 595); ctx.lineTo(845, 595); ctx.lineTo(840, 610); ctx.lineTo(170, 610); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();

    // Helper: draw a plate with a thick golden-crust toast slice (吐司片)
    function drawToastPlate(px, py, rx, ry, hasGlass, glassSide) {
      ctx.save();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
      // Dinner plate
      ctx.fillStyle = "#f7fafe";
      ctx.beginPath(); ctx.ellipse(px, py, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(42,58,74,0.22)"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.ellipse(px, py, rx * 0.72, ry * 0.68, 0, 0, Math.PI * 2); ctx.stroke();
      // Thick toast slice with golden-brown crust
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
      ctx.fillStyle = "#b87c38";
      D.roundRect(ctx, px - 16, py - 9, 32, 18, 5); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff6de";
      D.roundRect(ctx, px - 13, py - 6, 26, 12, 3); ctx.fill();
      // Pat of butter / jam dab
      ctx.fillStyle = "#f6d24c";
      ctx.fillRect(px - 4, py - 3, 8, 5);
      // Small side plate
      ctx.fillStyle = "#f5f9fd";
      ctx.beginPath(); ctx.ellipse(px + (glassSide || 1) * (rx + 14), py + 6, 13, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Milk glass
      if (hasGlass) {
        const gx = px - (glassSide || 1) * (rx + 12);
        const gy = py - 8;
        ctx.fillStyle = "#e6f2fc";
        ctx.beginPath(); ctx.moveTo(gx - 7, gy - 12); ctx.lineTo(gx + 7, gy - 12); ctx.lineTo(gx + 5, gy + 10); ctx.lineTo(gx - 5, gy + 10); ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(gx - 5, gy - 5, 10, 13);
      }
      ctx.restore();
    }

    // 7 richly set individual toast plates + milk glasses around the table!
    drawToastPlate(395, 386, 36, 18, true, 1);
    drawToastPlate(552, 386, 36, 18, true, -1);
    drawToastPlate(300, 428, 35, 18, true, 1);
    drawToastPlate(685, 440, 35, 18, true, -1);
    drawToastPlate(245, 495, 34, 17, true, 1);
    drawToastPlate(772, 526, 34, 17, true, -1);
    // Mom's front-right plate & Baby's front-left plate with rolls
    ctx.save();
    ctx.fillStyle = "#f7fafe"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(668, 566, 34, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(298, 548, 34, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Baby's two mini round rolls
    ctx.fillStyle = "#e6b868";
    ctx.beginPath(); ctx.arc(288, 548, 7, 0, Math.PI * 2); ctx.arc(308, 546, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Baby's soup/cereal cup with spoon
    ctx.fillStyle = "#eef6fd";
    ctx.beginPath(); ctx.ellipse(362, 512, 22, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(362, 506, 14, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(362, 504); ctx.lineTo(352, 484); ctx.lineTo(342, 486); ctx.stroke();
    ctx.restore();

    // CENTER SPREAD: 1) Large scalloped sliced-bread & rolls platter!
    ctx.save();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(445, 466, 54, 28, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Row of 5 thick sliced toast pieces
    for (let s = 0; s < 5; s++) {
      const sx = 415 + s * 11;
      const sy = 456 - (s % 2) * 2;
      ctx.fillStyle = "#b87c38";
      D.roundRect(ctx, sx, sy - 10, 18, 22, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fff8e6";
      D.roundRect(ctx, sx + 2, sy - 7, 14, 16, 2); ctx.fill();
    }
    // Two cinnamon/butter rolls in front of toast slices
    ctx.fillStyle = "#e6b868";
    ctx.beginPath(); ctx.arc(452, 476, 8, 0, Math.PI * 2); ctx.arc(470, 474, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // 2) Footed fruit stand with yellow pear, grapes & apple!
    ctx.fillStyle = "#eef6fd";
    ctx.beginPath(); ctx.ellipse(534, 466, 24, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillRect(528, 452, 12, 14); ctx.strokeRect(528, 452, 12, 14);
    ctx.beginPath(); ctx.ellipse(534, 448, 34, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Yellow pear
    ctx.fillStyle = "#f4d248";
    ctx.beginPath(); ctx.ellipse(518, 434, 11, 16, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Red apple
    ctx.fillStyle = "#e66a54";
    ctx.beginPath(); ctx.arc(538, 434, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Green grapes cluster
    ctx.fillStyle = "#7ec442";
    for (const [gx, gy] of [[552, 432], [559, 438], [548, 442], [556, 446]]) {
      ctx.beginPath(); ctx.arc(gx, gy, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // 3) Butter dish with yellow butter pat
    ctx.fillStyle = "#f4f8fc";
    ctx.beginPath(); ctx.ellipse(610, 468, 22, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f6d448";
    D.roundRect(ctx, 600, 460, 18, 12, 2); ctx.fill(); ctx.stroke();

    // 4) Bread cutting board on right with crusty half-loaf, slice & bread knife!
    ctx.fillStyle = "#eef4fb";
    ctx.beginPath(); ctx.ellipse(662, 514, 62, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Crusty half bread loaf
    ctx.fillStyle = "#a86c2c";
    D.roundRect(ctx, 666, 488, 42, 30, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fff5d8";
    D.roundRect(ctx, 666, 496, 26, 22, 4); ctx.fill(); ctx.stroke();
    // Sliced piece beside loaf
    ctx.fillStyle = "#fff5d8";
    D.roundRect(ctx, 616, 498, 22, 18, 4); ctx.fill(); ctx.stroke();
    // Bread knife
    ctx.fillStyle = "#d4e0ec";
    ctx.beginPath(); ctx.moveTo(648, 494); ctx.lineTo(664, 526); ctx.lineTo(658, 530); ctx.lineTo(644, 496); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#8a5a36";
    D.roundRect(ctx, 658, 524, 14, 8, 2); ctx.fill(); ctx.stroke();

    // 5) Teacup & saucer being poured by Mom!
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.ellipse(468, 548, 24, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    D.roundRect(ctx, 456, 528, 24, 18, 5); ctx.fill(); ctx.stroke();
    D.drawSteam(ctx, 468, 518, t, 3);
    ctx.restore();

    // Baby pea in wire highchair at front-left
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(240, 568); ctx.lineTo(224, 655);
    ctx.moveTo(286, 568); ctx.lineTo(302, 655);
    ctx.moveTo(232, 616); ctx.lineTo(294, 616);
    ctx.stroke();
    ctx.fillStyle = "#62b442";
    ctx.beginPath(); ctx.ellipse(263, 574, 24, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    D.drawBaby(ctx, 263, 554 + Math.sin(t * 4) * 2, 1.0, {});
    ctx.restore();

    // Empty spiral chair in front-left-center (Mom's seat!)
    drawSpiralChair(392, 622, 0.92);

    // Bean Mom standing at front pouring warm milk/tea from white teapot into cup!
    const pourTilt = Math.sin(t * 2.4) * 0.08;
    D.drawMom(ctx, 548, 608 + Math.sin(t * 2.4) * 2.5, 1.18, { dir: -1, armL: -0.55 + pourTilt });
    // White teapot + pouring stream
    ctx.save();
    ctx.translate(514, 524);
    ctx.rotate(-0.22 + pourTilt);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Spout & handle
    ctx.beginPath(); ctx.moveTo(-20, -2); ctx.lineTo(-34, -10); ctx.lineTo(-30, 4); ctx.lineTo(-18, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(20, 0, 10, -Math.PI / 2, Math.PI / 2); ctx.stroke();
    ctx.restore();
    // Pouring stream into cup
    ctx.save();
    ctx.strokeStyle = "#f4dca2"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(482, 520); ctx.quadraticCurveTo(470, 526, 468, 534); ctx.stroke();
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p06: 吃饱饭，上学校。 (Faithful to original book: Mom holding Baby Pea at curly wrought-iron garden gate waving, Dad with briefcase heading off, 5 peas in blue caps past tall green lamp)
  SCENES.p06 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#d7e6f5", "#eef4fb");

    // Soft sky/garden wash & curved stepping-stone path
    ctx.save();
    ctx.fillStyle = "#c8dcf2";
    ctx.beginPath();
    ctx.moveTo(0, 520);
    ctx.quadraticCurveTo(380, 440, 620, 720);
    ctx.lineTo(0, 720);
    ctx.closePath();
    ctx.fill();
    // Stepping stones curving down-right
    const stones = [
      [105, 452, 22], [176, 446, 22], [250, 450, 21], [326, 468, 20],
      [396, 502, 18], [462, 545, 16], [525, 592, 14], [585, 636, 12], [642, 668, 10]
    ];
    ctx.fillStyle = "#f5f9fe"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    for (const [sx, sy, sr] of stones) {
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // Curly wrought-iron garden gate/fence on top-left (faithful to book!)
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    for (let i = 0; i < 6; i++) {
      const fx = 28 + i * 54;
      const fy = 225 - i * 10;
      ctx.beginPath(); ctx.arc(fx, fy, 30, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(fx, fy + 30); ctx.lineTo(fx, fy + 58); ctx.stroke();
    }
    ctx.restore();

    // Ornate curly vine potted plant at bottom-left
    ctx.save();
    ctx.strokeStyle = "#5c9e38"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(220, 710); ctx.quadraticCurveTo(200, 620, 145, 560);
    ctx.moveTo(220, 710); ctx.quadraticCurveTo(255, 640, 285, 575);
    ctx.moveTo(220, 665); ctx.quadraticCurveTo(340, 650, 395, 610);
    ctx.stroke();
    for (const [px, py] of [[145, 545], [285, 562], [395, 635]]) {
      ctx.fillStyle = "#a8c8e8"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
      D.roundRect(ctx, px - 14, py, 28, 26, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7ec43c";
      ctx.beginPath(); ctx.arc(px, py - 6, 18, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // Tall ornate green garden lamp post in center-right!
    ctx.save();
    ctx.translate(585, 420);
    ctx.fillStyle = "#84c44e"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    ctx.fillRect(-6, -120, 12, 235); ctx.strokeRect(-6, -120, 12, 235);
    // Leafy tiers along lamp post
    for (let k = 0; k < 5; k++) {
      const ly = 95 - k * 34;
      ctx.beginPath(); ctx.ellipse(-18, ly, 16, 6, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(18, ly, 16, 6, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Lantern glass & leafy cap
    ctx.fillStyle = "#fff9d8";
    D.roundRect(ctx, -20, -172, 40, 48, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#84c44e";
    ctx.beginPath(); ctx.moveTo(-36, -170); ctx.quadraticCurveTo(0, -214, 36, -170); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 118, 26, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Bean Mom (headscarf) holding Baby Pea at garden gate, waving goodbye!
    D.drawMom(ctx, 182, 340 + Math.sin(t * 2.5) * 2, 1.22, { dir: 1, armR: -0.9 + Math.sin(t * 6) * 0.28 });
    D.drawBaby(ctx, 224, 316 + Math.sin(t * 4) * 2.5, 1.05, {});
    // Two cute little green grasshoppers hopping near Mom!
    for (let g = 0; g < 2; g++) {
      const gx = 282 + g * 58 + Math.sin(t * 5 + g) * 6;
      const gy = 398 + g * 22 - Math.abs(Math.sin(t * 6 + g)) * 8;
      ctx.fillStyle = "#7ec43c"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(gx, gy, 10, 5, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(gx + 8, gy - 4, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Bean Dad (glasses, black briefcase, waving goodbye) heading off to work at top-right!
    const dx = 745 + p * 85;
    D.drawDad(ctx, dx, 232, 1.15, {
      dir: -1,
      walk: t * 4.8,
      briefcase: true,
      armL: -1.15 + Math.sin(t * 6.5) * 0.3
    });

    // 5 little peas in BLUE kindergarten caps & BLUE shoulder bags trotting happily out to school!
    const peaStarts = [
      [485, 425], [608, 442], [718, 422], [822, 382], [888, 305]
    ];
    for (let i = 0; i < 5; i++) {
      const px = peaStarts[i][0] + p * 65;
      const py = peaStarts[i][1] - p * 18 - Math.abs(Math.sin(t * 6.5 + i * 0.8)) * 10;
      D.drawPea(ctx, px, py, 22, {
        cap: true,
        capColor: "#5488c4",
        bag: true,
        bagColor: "#5488c4",
        legL: Math.sin(t * 6.5 + i) * 0.55,
        legR: -Math.sin(t * 6.5 + i) * 0.55,
        armL: -0.6 + Math.sin(t * 6.5 + i) * 0.4,
        armR: -0.6 - Math.sin(t * 6.5 + i) * 0.4
      });
    }

    D.drawCaption(ctx, text, W);
  };

  // p07: 过马路，要小心， (100% faithful to original book frame_07.jpg: 5 little peas walking neatly in a line on their own, Pea Traffic Policeman in green pod booth, pea-pod cars, purple eggplant, statue/fountain, yellow-hat bean lady)
  SCENES.p07 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#e2ecf7", "#eef4fb");

    // Diagonal bean-town street & sidewalks
    const roadAngle = -0.18;
    ctx.save();
    ctx.fillStyle = "#b8c7da";
    ctx.beginPath(); ctx.moveTo(0, 265); ctx.lineTo(1000, 95); ctx.lineTo(1000, 445); ctx.lineTo(0, 625); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = "rgba(42,58,74,0.35)"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(0, 265); ctx.lineTo(1000, 95); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 625); ctx.lineTo(1000, 445); ctx.stroke();

    // Crosswalk (斑马线) spanning cleanly across the road
    const cwStartX = 285, cwStartY = 562;
    const cwEndX = 500, cwEndY = 210;
    const cwPoint = (s) => ({
      x: cwStartX + (cwEndX - cwStartX) * s,
      y: cwStartY + (cwEndY - cwStartY) * s
    });

    for (let i = 0; i < 8; i++) {
      const s = 0.06 + (i / 7) * 0.88;
      const pt = cwPoint(s);
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(roadAngle);
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "rgba(42,58,74,0.2)"; ctx.lineWidth = 1.2;
      D.roundRect(ctx, -64, -10, 128, 20, 4);
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // White pea-pod car cruising on top-left lane
    ctx.save();
    ctx.translate(185 + p * 75, 195 - p * 14);
    ctx.rotate(roadAngle);
    ctx.fillStyle = "#f4f8fc"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-88, 12); ctx.quadraticCurveTo(0, -42, 88, 4); ctx.quadraticCurveTo(0, 34, -88, 12);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#dce8f6";
    ctx.beginPath(); ctx.arc(-28, 0, 14, 0, Math.PI * 2); ctx.arc(24, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    D.drawPea(ctx, 0, -2, 13, { noLegs: true, noArms: true });
    ctx.restore();

    // Pea-pod cars politely waiting behind crosswalk!
    const easeStop = 1 - Math.pow(1 - Math.min(1, p * 2.2), 3);
    const car1X = 110 + easeStop * 85;
    const car2X = 760 - easeStop * 95;
    drawPeaCar(ctx, car1X, 415 - car1X * 0.17 + Math.sin(t * 10), 1.05, 1);
    drawPeaCar(ctx, car2X, 345 - car2X * 0.15 + Math.sin(t * 10 + 1), 0.95, -1);

    // Tall green pea-pod Traffic Policeman Booth on right (faithful to frame_07.jpg!)
    ctx.save();
    ctx.translate(865, 295);
    ctx.fillStyle = "#76be3e"; ctx.strokeStyle = INK; ctx.lineWidth = 2.3;
    // Top twin-clock/signal eyes
    ctx.beginPath(); ctx.arc(-16, -135, 18, 0, Math.PI * 2); ctx.arc(16, -135, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(-16, -135, 12, 0, Math.PI * 2); ctx.arc(16, -135, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Pod booth body
    ctx.fillStyle = "#76be3e";
    D.roundRect(ctx, -46, -98, 92, 150, 38); ctx.fill(); ctx.stroke();
    // Inside doorway arch
    ctx.fillStyle = "#d8f0c8";
    D.roundRect(ctx, -30, -68, 60, 108, 24); ctx.fill(); ctx.stroke();
    // Pea Traffic Policeman inside booth wearing white police cap & waving baton!
    D.drawPea(ctx, 0, -8, 22, {
      cap: true,
      capColor: "#ffffff",
      armL: -0.9 + Math.sin(t * 5) * 0.35,
      armR: -0.4 - Math.sin(t * 5) * 0.2
    });
    ctx.restore();

    // Purple eggplant pedestrian strolling across right side (faithful to book!)
    const eggX = 710 - p * 45;
    const eggY = 395 + Math.sin(t * 5) * 3;
    ctx.save();
    ctx.translate(eggX, eggY);
    ctx.fillStyle = "#6c4a98"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.ellipse(0, -14, 18, 30, 0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#4874b8";
    D.roundRect(ctx, -12, 12, 24, 18, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(-5, -18, 2.2, 0, Math.PI * 2); ctx.arc(5, -18, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // 5 little peas in BLUE caps & shoulder bags walking neatly in a single-file line RIGHT ON the crosswalk (faithful to original book!)
    const leadS = 0.56 + p * 0.34;
    const stepSpacing = 0.115;
    for (let i = 0; i < 5; i++) {
      const peaS = leadS - i * stepSpacing;
      const pt = cwPoint(peaS);
      const bounce = Math.abs(Math.sin(t * 6.2 + i * 0.7)) * 6;
      D.drawPea(ctx, pt.x, pt.y - 24 - bounce, 18, {
        cap: true,
        capColor: "#5488c4",
        bag: true,
        bagColor: "#5488c4",
        dir: 1,
        legL: Math.sin(t * 6.2 + i) * 0.55,
        legR: -Math.sin(t * 6.2 + i) * 0.55,
        armL: -0.5 + Math.sin(t * 6.2 + i) * 0.3,
        armR: -0.5 - Math.sin(t * 6.2 + i) * 0.3
      });
    }

    // Ornate green town statue & splashing fountain at bottom foreground (faithful to book!)
    ctx.save();
    ctx.translate(545, 620);
    ctx.fillStyle = "#6ca88a"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.moveTo(-48, 65); ctx.lineTo(-22, -45); ctx.lineTo(22, -45); ctx.lineTo(48, 65); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#84c0a2";
    ctx.beginPath(); ctx.arc(0, -68, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Sparkling fountain at bottom-right corner
    ctx.save();
    ctx.translate(930, 645);
    ctx.fillStyle = "#88b6d9"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 18, 72, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.4;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(i * 22, -72 - Math.sin(t * 5 + i) * 6, i * 40, 12); ctx.stroke();
    }
    ctx.restore();

    // Green bean lady in yellow sunhat & patterned skirt with handbag strolling on bottom-right sidewalk!
    ctx.save();
    const ladyX = 765 - p * 40;
    const ladyY = 568 + Math.sin(t * 4) * 2;
    ctx.translate(ladyX, ladyY);
    ctx.fillStyle = "#88cc44"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, -22, 20, 32, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Yellow sunhat
    ctx.fillStyle = "#f4d248";
    ctx.beginPath(); ctx.ellipse(0, -52, 30, 10, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -56, 15, Math.PI, 0); ctx.fill(); ctx.stroke();
    // Patterned skirt
    ctx.fillStyle = "#e6f2e2";
    ctx.beginPath(); ctx.moveTo(-18, 4); ctx.lineTo(18, 4); ctx.lineTo(24, 28); ctx.lineTo(-24, 28); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Handbag
    ctx.fillStyle = "#a8a4c4";
    ctx.beginPath(); ctx.arc(28, 12, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Cute eyes & smile
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(-6, -26, 2.2, 0, Math.PI * 2); ctx.arc(6, -26, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p08: 幼儿园，我来啦。 (Faithful to original book frame_08.jpg: diagonal intersection, pea-pod traffic light, cabbage bus, wrought-iron kindergarten gate & Teacher greeting!)
  SCENES.p08 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#e4eef8", "#f0f5fb");

    // Diagonal busy vegetable-town intersection
    ctx.save();
    ctx.fillStyle = "#c4d3e4";
    ctx.beginPath(); ctx.moveTo(0, 210); ctx.lineTo(1000, 480); ctx.lineTo(1000, 680); ctx.lineTo(0, 420); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 210); ctx.lineTo(1000, 480); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 420); ctx.lineTo(1000, 680); ctx.stroke();
    ctx.restore();

    // Kindergarten wrought-iron fence & vine-wrapped arched gate on top-right!
    ctx.save();
    ctx.fillStyle = "#f9f6e8"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    D.roundRect(ctx, 595, 115, 370, 215, 16); ctx.fill(); ctx.stroke();
    // Decorative wrought-iron bars
    ctx.strokeStyle = "#485f7e"; ctx.lineWidth = 2.2;
    for (let fx = 612; fx < 815; fx += 24) {
      ctx.beginPath(); ctx.moveTo(fx, 195); ctx.lineTo(fx, 330); ctx.stroke();
      ctx.beginPath(); ctx.arc(fx + 12, 195, 12, Math.PI, 0); ctx.stroke();
    }
    // Vine-wrapped kindergarten gate arch on far right
    ctx.fillStyle = "#84c44e"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(890, 235, 68, Math.PI, 0); ctx.lineTo(958, 330); ctx.lineTo(822, 330); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fff8df";
    ctx.beginPath(); ctx.arc(890, 235, 50, Math.PI, 0); ctx.lineTo(940, 330); ctx.lineTo(840, 330); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Friendly Bean Teacher waving warmly at the kindergarten gate!
    D.drawTeacher(ctx, 892, 288 + Math.sin(t * 3) * 3, 0.92, { ribbon: true, armL: -1.1 + Math.sin(t * 6) * 0.3, armR: -0.7 });

    // Iconic Pea-Pod Traffic Light on tall green stalk!
    ctx.save();
    const lightIdx = Math.floor(t * 1.1) % 3;
    ctx.strokeStyle = "#569632"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(355, 455); ctx.lineTo(355, 225); ctx.quadraticCurveTo(355, 200, 385, 206); ctx.stroke();
    ctx.fillStyle = "#89cc44"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(422, 218, 44, 19, 0.14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const lights = [["#5ce668", "#587854"], ["#ffe44d", "#7a7248"], ["#ff6961", "#7a4b48"]];
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = lightIdx === i ? lights[i][0] : lights[i][1];
      ctx.beginPath(); ctx.arc(396 + i * 26, 214 + i * 4, 7.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // Cabbage Bus rolling along the road (faithful to book!)
    ctx.save();
    ctx.translate(650 - p * 85, 495 - p * 22);
    ctx.rotate(0.26);
    ctx.fillStyle = "#d8f0c4"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(0, 0, 74, 46, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#9ed878";
    ctx.beginPath(); ctx.ellipse(-18, -10, 24, 30, -0.2, 0, Math.PI * 2); ctx.ellipse(18, -10, 24, 30, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3a4654";
    ctx.beginPath(); ctx.arc(-36, 40, 11, 0, Math.PI * 2); ctx.arc(36, 40, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Green pea-pod car
    drawPeaCar(ctx, 430 + p * 95, 518 + p * 24, 1.0, 1);

    // 5 little peas (in blue caps) + colorful bean friends skipping happily toward the kindergarten gate!
    const friends = [
      { c: "#89cc44", cap: true }, { c: "#89cc44", cap: true }, { c: "#f5f4ee", cap: true },
      { c: "#a8744c", cap: true }, { c: "#2f333a", cap: true }, { c: "#c84c4c", cap: false }, { c: "#89cc44", cap: true }
    ];
    for (let i = 0; i < friends.length; i++) {
      const kx = 215 + i * 86 + p * 110;
      const ky = 398 - i * 16 - Math.abs(Math.sin(t * 6.5 + i * 0.9)) * 14;
      D.drawPea(ctx, kx, ky, 18, {
        color: friends[i].c,
        cap: friends[i].cap,
        capColor: "#5488c4",
        armL: -0.9 + Math.sin(t * 6 + i) * 0.4,
        armR: -0.9 + Math.cos(t * 6 + i) * 0.4
      });
    }

    D.drawCaption(ctx, text, W);
  };

  // p09: 幼儿园里朋友多， (Iconic yellow-white-blue concentric circular hall!)
  SCENES.p09 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f3e252", "#f6e86b");

    // Iconic concentric floor rings (white, blue, yellow, white)
    ctx.save();
    ctx.translate(W / 2, 415);
    const rings = [
      { rx: 410, ry: 255, c: "#b8d4ee" },
      { rx: 325, ry: 200, c: "#ffffff" },
      { rx: 235, ry: 145, c: "#f4df48" },
      { rx: 145, ry: 88,  c: "#ffffff" }
    ];
    for (const r of rings) {
      ctx.fillStyle = r.c;
      ctx.beginPath(); ctx.ellipse(0, 0, r.rx, r.ry, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Cubbies / bookshelves along the top curved wall
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    for (let i = 0; i < 9; i++) {
      const a = Math.PI * 1.12 + (i / 8) * Math.PI * 0.76;
      const cx = W / 2 + Math.cos(a) * 380;
      const cy = 400 + Math.sin(a) * 235;
      ctx.fillStyle = "#f7f9fc";
      D.roundRect(ctx, cx - 18, cy - 26, 36, 44, 5); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // Rotating circle of teacher + colorful bean friends holding hands!
    const friendColors = ["#89cc44", "#89cc44", "#2f333a", "#c84c4c", "#f5f4ee", "#e6b84c", "#89cc44", "#5c4a38", "#89cc44", "#d98448"];
    const total = friendColors.length + 1;
    const baseAngle = t * 0.55;
    const items = [];
    for (let i = 0; i < total; i++) {
      const a = baseAngle + (i / total) * Math.PI * 2;
      const x = W / 2 + Math.cos(a) * 215;
      const y = 415 + Math.sin(a) * 125;
      items.push({ i, a, x, y });
    }

    // Draw holding hands ring
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath();
    for (let k = 0; k < items.length; k++) {
      const pt = items[k];
      if (k === 0) ctx.moveTo(pt.x, pt.y);
      else ctx.lineTo(pt.x, pt.y);
    }
    ctx.closePath();
    ctx.stroke();
    ctx.restore();

    // Depth sort by y so front dancers overlap back dancers cleanly
    items.sort((a, b) => a.y - b.y);
    for (const item of items) {
      const hop = Math.abs(Math.sin(t * 5 + item.i * 0.7)) * 10;
      if (item.i === 0) {
        D.drawTeacher(ctx, item.x, item.y - 18 - hop * 0.6, 0.95, { armL: 0.2, armR: 0.2 });
      } else {
        D.drawPea(ctx, item.x, item.y - hop, 19, {
          color: friendColors[item.i - 1],
          armL: 0.1, armR: 0.1
        });
      }
    }

    D.drawCaption(ctx, text, W);
  };

  // p10: 老师漂亮又可爱。 (Faithful to original book p_teacher.jpg: warm yellow wall with 2 arched windows, rainbow puppet stage on right, kamishibai story circle with green teacher on bottom-left!)
  SCENES.p10 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f4e86c", "#e4edf8");

    // Warm yellow upper kindergarten wall
    ctx.fillStyle = "#f2e562";
    ctx.fillRect(0, 0, W, 240);
    // Floor blue-and-yellow rings
    ctx.fillStyle = "#c8ddf2";
    ctx.beginPath(); ctx.ellipse(260, 420, 290, 185, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f2e562";
    ctx.beginPath(); ctx.ellipse(240, 390, 115, 62, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.ellipse(240, 390, 52, 26, 0, 0, Math.PI * 2); ctx.fill();

    // Two arched windows on top-left showing outdoor trees (faithful to p_teacher.jpg!)
    for (const wx of [118, 285]) {
      ctx.save();
      ctx.fillStyle = "#c8e0f4"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(wx, 155, 52, Math.PI, 0); ctx.lineTo(wx + 52, 232); ctx.lineTo(wx - 52, 232); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Little tree outside
      ctx.fillStyle = "#84b868";
      ctx.beginPath(); ctx.arc(wx - 10, 188, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#987454";
      ctx.fillRect(wx - 13, 206, 6, 26);
      ctx.restore();
    }

    // Scalloped Rainbow Arch Stage on the right!
    ctx.save();
    const rbColors = ["#e86a5c", "#f4a842", "#f6dc4c", "#89cc44", "#5aa9e6"];
    for (let i = 0; i < rbColors.length; i++) {
      ctx.strokeStyle = rbColors[i]; ctx.lineWidth = 11;
      ctx.beginPath(); ctx.arc(735, 310, 235 - i * 12, Math.PI, 0); ctx.stroke();
    }
    // Stage platform & scalloped green/white skirt
    ctx.fillStyle = "#f2d864"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(740, 322, 165, 42, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Tan/yellow bean teacher dancing on stage with two hand puppets!
    D.drawTeacher(ctx, 742, 265 + Math.sin(t * 3.5) * 4, 0.92, { color: "#d8cc74", ribbon: true, armL: -0.9, armR: -0.9 });
    const pup1Y = 238 - Math.abs(Math.sin(t * 6)) * 16;
    const pup2Y = 238 - Math.abs(Math.cos(t * 6)) * 16;
    ctx.fillStyle = "#e66454"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(672, pup1Y, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(812, pup2Y, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Diverse bean kids seated watching the stage
    const stageKids = ["#f5f4ee", "#2f333a", "#89cc44", "#89cc44", "#c84c4c", "#a8744c", "#e6b84c", "#f5f4ee", "#89cc44"];
    for (let i = 0; i < stageKids.length; i++) {
      const kx = 545 + (i % 5) * 82 + (i >= 5 ? 36 : 0);
      const ky = 398 + (i >= 5 ? 48 : 0) - Math.abs(Math.sin(t * 5.5 + i)) * 6;
      D.drawPea(ctx, kx, ky, 18, { color: stageKids[i], noLegs: true, armL: -0.7, armR: -0.7 });
    }
    ctx.restore();

    // Bottom-left: Kamishibai (paper-theater) story circle with Green Bean Teacher! (faithful to p_teacher.jpg!)
    ctx.save();
    ctx.fillStyle = "#f2e562"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(275, 580, 175, 95, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.ellipse(275, 585, 132, 68, 0, 0, Math.PI * 2); ctx.fill();
    // Circle of bean kids listening attentively
    const storyKids = [
      [165, 562, "#f5f4ee"], [195, 518, "#2f333a"], [248, 505, "#89cc44"],
      [304, 512, "#f5f4ee"], [345, 526, "#c89664"], [225, 548, "#89cc44"],
      [278, 548, "#c84c4c"], [322, 558, "#89cc44"], [178, 616, "#89cc44"]
    ];
    for (let i = 0; i < storyKids.length; i++) {
      const [sx, sy, sc] = storyKids[i];
      D.drawPea(ctx, sx, sy + Math.sin(t * 3.5 + i) * 2, 17, { color: sc, noLegs: true });
    }
    // Wooden kamishibai frame & white story card
    ctx.fillStyle = "#c87e42"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, 224, 574, 90, 62, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(234, 582, 70, 44);
    ctx.fillRect(278, 598, 58, 36); ctx.strokeRect(278, 598, 58, 36);
    // Green Bean Teacher reading the story!
    D.drawTeacher(ctx, 392, 592 + Math.sin(t * 3) * 3, 0.9, { color: "#8cc84b", armL: -0.45 + Math.sin(t * 4) * 0.15 });
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p11: 高高兴兴吃午饭， (Faithful to original book: 4 yellow peanut/donut tables + 2 serving teachers!)
  SCENES.p11 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#ebf0f8", "#f3f6fb");

    // Top curved decorative wall band (purple/blue/green like book)
    ctx.save();
    ctx.strokeStyle = "#6c76b8"; ctx.lineWidth = 18;
    ctx.beginPath(); ctx.arc(500, 440, 495, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    ctx.strokeStyle = "#76b856"; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.arc(500, 440, 480, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    ctx.restore();

    // Helper: draw yellow peanut/donut-shaped lunch table
    function drawLunchTable(tx, ty, wide, kids) {
      ctx.save();
      ctx.fillStyle = "#e8c448"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
      if (wide) {
        D.roundRect(ctx, tx - 104, ty - 45, 208, 90, 45); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ebf0f8";
        ctx.beginPath(); ctx.arc(tx - 44, ty, 17, 0, Math.PI * 2); ctx.arc(tx + 44, ty, 17, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.ellipse(tx, ty, 74, 46, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ebf0f8";
        ctx.beginPath(); ctx.ellipse(tx, ty, 20, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      // Little lunch bowls on table
      ctx.fillStyle = "#ffffff";
      for (let i = 0; i < kids.length; i++) {
        const a = (i / kids.length) * Math.PI * 2 - 0.5;
        const bx = tx + Math.cos(a) * (wide ? 78 : 48);
        const by = ty + Math.sin(a) * 28;
        ctx.beginPath(); ctx.arc(bx, by, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();

      for (let i = 0; i < kids.length; i++) {
        const a = (i / kids.length) * Math.PI * 2 - 0.5;
        const kx = tx + Math.cos(a) * (wide ? 118 : 84);
        const ky = ty + Math.sin(a) * 58 + Math.sin(t * 4.5 + i) * 3;
        D.drawPea(ctx, kx, ky, 17, { color: kids[i], noLegs: true, openMouth: Math.sin(t * 4 + i) > 0.25 });
      }
    }

    // All 4 yellow donut tables!
    drawLunchTable(330, 295, true, ["#89cc44", "#2f333a", "#c84c4c", "#f5f4ee", "#89cc44", "#e6b84c"]);
    drawLunchTable(675, 225, false, ["#89cc44", "#f5f4ee", "#5c4a38", "#89cc44"]);
    drawLunchTable(725, 395, false, ["#e6b84c", "#89cc44", "#2f333a", "#f5f4ee"]);
    drawLunchTable(350, 560, true, ["#89cc44", "#e6b84c", "#89cc44", "#2f333a", "#c84c4c", "#f5f4ee"]);

    // Teacher #1 on top-left carrying lunch pot
    D.drawTeacher(ctx, 118, 285 + Math.sin(t * 3) * 3, 0.85, { color: "#d8cc74", armR: 0.2 });
    // Teacher #2 rolling steaming soup cart on bottom-right!
    const cartX = 765 - p * 85;
    ctx.save();
    ctx.translate(cartX, 565);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    D.roundRect(ctx, -44, -18, 88, 42, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3a4654";
    ctx.beginPath(); ctx.arc(-26, 30, 7, 0, Math.PI * 2); ctx.arc(26, 30, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#98cf58";
    D.roundRect(ctx, -25, -48, 50, 32, 8); ctx.fill(); ctx.stroke();
    D.drawSteam(ctx, 0, -54, t, 3);
    ctx.restore();
    D.drawTeacher(ctx, cartX + 72, 555, 0.88, { color: "#8cc84b", armL: 0.2, armR: 0.4 });

    D.drawCaption(ctx, text, W);
  };

  // p12: 安安静静睡午觉。
  SCENES.p12 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#7a88c4", "#6b79b8");

    // Green striped curtains on left
    ctx.save();
    ctx.fillStyle = "#e6f2d8"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.fillRect(0, 0, 128, 430); ctx.strokeRect(0, 0, 128, 430);
    ctx.fillStyle = "#98cf58";
    for (let x = 12; x < 120; x += 26) {
      ctx.fillRect(x, 0, 12, 430);
    }
    ctx.restore();

    // Small green bedside clock on bottom-left
    ctx.fillStyle = "#89cc44"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, 72, 485, 52, 58, 12); ctx.fill(); ctx.stroke();
    D.drawClock(ctx, 98, 514, 18, 0.4, -Math.PI / 2 + t * 0.2);

    // Rows of sleeping bean kids tucked under patterned quilts breathing gently!
    const beds = [
      { x: 240, y: 225, c: "#89cc44", q: "#f2f6fb", pat: "dots" },
      { x: 430, y: 215, c: "#5c4a38", q: "#e8f4dc", pat: "stripes" },
      { x: 635, y: 205, c: "#2f333a", q: "#f6ecd2", pat: "dots" },
      { x: 825, y: 195, c: "#89cc44", q: "#e4eef8", pat: "stripes" },
      { x: 280, y: 405, c: "#f5f4ee", q: "#e6f2d8", pat: "dots" },
      { x: 495, y: 395, c: "#89cc44", q: "#f7f4ea", pat: "stripes" },
      { x: 730, y: 380, c: "#c84c4c", q: "#e8f0fa", pat: "dots" },
      { x: 355, y: 565, c: "#89cc44", q: "#f6ecd2", pat: "stripes" },
      { x: 615, y: 555, c: "#e6b84c", q: "#e8f4dc", pat: "dots" }
    ];

    for (let i = 0; i < beds.length; i++) {
      const b = beds[i];
      const breath = Math.sin(t * 1.9 + i * 0.8) * 2.5;
      ctx.save();
      ctx.translate(b.x, b.y);
      ctx.rotate(-0.12);
      // Pillow
      ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
      D.roundRect(ctx, -56, -24, 34, 48, 8); ctx.fill(); ctx.stroke();
      // Sleeping bean head
      D.drawPea(ctx, -38, 0, 17, { color: b.c, sleep: true, noLegs: true, noArms: true, noShadow: true });
      // Quilt gently rising with breath
      ctx.fillStyle = b.q;
      D.roundRect(ctx, -20, -28 - breath * 0.5, 92, 56 + breath, 10); ctx.fill(); ctx.stroke();
      if (b.pat === "dots") {
        ctx.fillStyle = "#92a4d4";
        for (let dx = 0; dx < 64; dx += 18) {
          ctx.beginPath(); ctx.arc(-4 + dx, -8, 3, 0, Math.PI * 2); ctx.arc(4 + dx, 12, 3, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        ctx.strokeStyle = "#89cc44"; ctx.lineWidth = 2;
        for (let dx = 0; dx < 68; dx += 14) {
          ctx.beginPath(); ctx.moveTo(-8 + dx, -24); ctx.lineTo(-8 + dx, 24); ctx.stroke();
        }
      }
      ctx.restore();
      if (i % 3 === 0) D.drawZzz(ctx, b.x - 40, b.y - 35, t + i);
    }

    // Teacher tiptoeing quietly among the beds
    const tx = 860 - p * 120;
    const ty = 540 + Math.sin(t * 2.2) * 5;
    D.drawTeacher(ctx, tx, ty, 0.88, { color: "#8fc652", armL: 0.5, armR: -0.5 });

    D.drawCaption(ctx, text, W, { dark: true });
  };
})();
