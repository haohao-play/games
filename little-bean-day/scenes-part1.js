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

  // p05: 早饭香，要吃好， (faithful to frame_06.jpg — brimming full breakfast table!)
  SCENES.p05 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#e4eef9", "#f4f8fd");

    // Soft sky-blue upper wall wash (faithful to book)
    ctx.save();
    ctx.fillStyle = "rgba(182, 210, 238, 0.45)";
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, 188);
    ctx.quadraticCurveTo(W * 0.55, 162, 250, 198);
    ctx.quadraticCurveTo(185, 222, 160, 128);
    ctx.quadraticCurveTo(95, 118, 0, 175);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Ornate scalloped pedestal clock on top-left (7:30)
    ctx.save();
    ctx.translate(128, 225);
    ctx.fillStyle = "#f2f7fd"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    // Curly-footed pedestal base
    ctx.beginPath();
    ctx.moveTo(-42, 42);
    ctx.quadraticCurveTo(-50, 56, -34, 58);
    ctx.quadraticCurveTo(-18, 58, -14, 42);
    ctx.quadraticCurveTo(0, 56, 14, 42);
    ctx.quadraticCurveTo(18, 58, 34, 58);
    ctx.quadraticCurveTo(50, 56, 42, 42);
    ctx.quadraticCurveTo(22, 22, 14, 2);
    ctx.lineTo(-14, 2);
    ctx.quadraticCurveTo(-22, 22, -42, 42);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Round stand shelf
    ctx.beginPath(); ctx.ellipse(0, -4, 42, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Neck
    ctx.beginPath(); ctx.rect(-10, -34, 20, 26); ctx.fill(); ctx.stroke();
    // Scalloped floral clock bezel
    ctx.beginPath();
    const petals = 14;
    for (let i = 0; i < petals; i++) {
      const a = (i / petals) * Math.PI * 2;
      const px = Math.cos(a) * 38;
      const py = -72 + Math.sin(a) * 40;
      ctx.moveTo(px + 9, py);
      ctx.arc(px, py, 9, 0, Math.PI * 2);
    }
    ctx.fill(); ctx.stroke();
    D.drawClock(ctx, 0, -72, 30, Math.PI * 0.72, -Math.PI / 2 + t * 0.5);
    ctx.restore();

    // Cute blue vintage tabletop radio with curly antenna
    ctx.save();
    ctx.translate(318, 198);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    // Curly antenna
    ctx.beginPath();
    ctx.moveTo(22, -26);
    ctx.bezierCurveTo(38, -36, 16, -46, 30, -56);
    ctx.bezierCurveTo(42, -64, 22, -74, 38, -82);
    ctx.stroke();
    // Radio shadow/base
    ctx.fillStyle = "#b8d0e8";
    ctx.beginPath(); ctx.ellipse(0, 6, 42, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Radio dome body
    ctx.fillStyle = "#7aaad6";
    ctx.beginPath();
    ctx.moveTo(-36, 4);
    ctx.quadraticCurveTo(-36, -28, 0, -28);
    ctx.quadraticCurveTo(36, -28, 36, 4);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Speaker grille & dial
    ctx.fillStyle = "#d9eaf8";
    ctx.beginPath(); ctx.arc(14, -10, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-24, -14); ctx.lineTo(-8, -14);
    ctx.moveTo(-24, -8); ctx.lineTo(-8, -8);
    ctx.moveTo(-24, -2); ctx.lineTo(-8, -2);
    ctx.stroke();
    ctx.restore();

    // Floating musical/morning circles trailing across upper wall
    ctx.save();
    ctx.strokeStyle = "rgba(55, 75, 95, 0.55)"; ctx.lineWidth = 1.6;
    const circles = [
      [212, 232, 6], [260, 212, 9], [435, 198, 15], [528, 200, 17],
      [624, 198, 19], [716, 198, 21], [804, 198, 22], [872, 198, 23], [932, 198, 24]
    ];
    for (let i = 0; i < circles.length; i++) {
      const [cx, cy, cr] = circles[i];
      const bob = Math.sin(t * 2.2 + i * 0.7) * 2.5;
      ctx.beginPath(); ctx.arc(cx, cy + bob, cr, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();

    // Helper: draw curly spiral-back wire chair (faithful to book)
    function drawSpiralChair(cx, cy, lean) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(lean || 0);
      ctx.strokeStyle = INK; ctx.lineWidth = 2;
      // Wire back arch with inner spiral curl
      ctx.fillStyle = "rgba(244, 249, 255, 0.75)";
      ctx.beginPath();
      ctx.moveTo(-34, 12);
      ctx.bezierCurveTo(-48, -42, -32, -84, 0, -84);
      ctx.bezierCurveTo(32, -84, 48, -42, 34, 12);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Decorative spiral inside chair back
      ctx.beginPath();
      ctx.moveTo(-18, -8);
      ctx.bezierCurveTo(-24, -46, -8, -68, 8, -60);
      ctx.bezierCurveTo(22, -52, 16, -28, 0, -30);
      ctx.bezierCurveTo(-10, -32, -8, -46, 2, -45);
      ctx.stroke();
      // Green round seat cushion
      ctx.fillStyle = "#6db43a";
      ctx.beginPath(); ctx.ellipse(0, 18, 32, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // Back & side chairs + seated characters (drawn behind table)
    // Back-left pea, back-mid-left pea, back-mid-right pea, Dad on upper-right, side-left, side-right
    drawSpiralChair(212, 412, -0.32);
    drawSpiralChair(378, 354, -0.06);
    drawSpiralChair(582, 350, 0.06);
    drawSpiralChair(802, 424, 0.34);
    drawSpiralChair(122, 535, -0.42);
    drawSpiralChair(890, 545, 0.38);

    // 5 little peas + Bean Dad seated around the back/sides
    const chew0 = Math.sin(t * 5.0) * 2.5;
    const chew1 = Math.sin(t * 5.0 + 1.1) * 2.5;
    const chew2 = Math.sin(t * 5.0 + 2.2) * 2.5;
    const chew3 = Math.sin(t * 5.0 + 3.3) * 2.5;
    const chew4 = Math.sin(t * 5.0 + 4.4) * 2.5;

    // Upper-left pea
    D.drawPea(ctx, 232, 412 + chew0, 27, { noLegs: true, openMouth: Math.sin(t * 4) > 0.25, armL: 0.45, armR: 0.35 });
    // Back-left pea
    D.drawPea(ctx, 382, 358 + chew1, 27, { noLegs: true, openMouth: Math.sin(t * 4 + 1) > 0.25, armL: 0.4, armR: 0.4 });
    // Back-right pea
    D.drawPea(ctx, 578, 356 + chew2, 27, { noLegs: true, openMouth: Math.sin(t * 4 + 2) > 0.25, armL: 0.4, armR: 0.4 });
    // Bean Dad on upper-right holding white teacup!
    D.drawDad(ctx, 760, 414 + Math.sin(t * 3) * 2.5, 1.08, { noLegs: true, dir: -1, armL: 0.15, armR: 0.4 });
    // Dad's white teacup
    ctx.save();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    D.roundRect(ctx, 702, 412, 22, 18, 5); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(713, 412, 11, 4, 0, 0, Math.PI * 2); ctx.fillStyle = "#e7f1fa"; ctx.fill(); ctx.stroke();
    ctx.restore();

    // Lower-left pea
    D.drawPea(ctx, 138, 526 + chew3, 27, { noLegs: true, openMouth: Math.sin(t * 4 + 3) > 0.25, armL: 0.5, armR: 0.35 });
    // Lower-right pea
    D.drawPea(ctx, 868, 540 + chew4, 27, { noLegs: true, dir: -1, openMouth: Math.sin(t * 4 + 4) > 0.25, armL: 0.35, armR: 0.5 });

    // Big arch-top white-cloth dining table (faithful to frame_06.jpg!)
    ctx.save();
    // 4 curved table legs
    ctx.fillStyle = "#e8f0f9"; ctx.strokeStyle = INK; ctx.lineWidth = 2.3;
    const drawLeg = (lx, ly, dir) => {
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.quadraticCurveTo(lx + dir * 16, ly + 36, lx + dir * 8, ly + 66);
      ctx.lineTo(lx - dir * 8, ly + 66);
      ctx.quadraticCurveTo(lx, ly + 36, lx - dir * 12, ly);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(lx, ly + 68, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    };
    drawLeg(156, 616, -1);
    drawLeg(802, 622, 1);

    // Tablecloth top (curved rounded back, wide straight front)
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(116, 612);
    ctx.lineTo(175, 488);
    ctx.bezierCurveTo(235, 362, 735, 362, 818, 488);
    ctx.lineTo(862, 624);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Front edge lip
    ctx.fillStyle = "#dce8f6";
    ctx.beginPath();
    ctx.moveTo(116, 612); ctx.lineTo(862, 624);
    ctx.lineTo(856, 634); ctx.lineTo(122, 622);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();

    // === BRIMMING-FULL BREAKFAST SPREAD ON THE TABLE (faithful to frame_06.jpg!) ===
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;

    // Helper: draw a shaped slice of toast (arched top, golden-brown crust)
    function drawToastSlice(tx, ty, scale, rot) {
      ctx.save();
      ctx.translate(tx, ty);
      ctx.rotate(rot || 0);
      ctx.scale(scale || 1, scale || 1);
      // Crust outline
      ctx.fillStyle = "#c98b3e";
      ctx.beginPath();
      ctx.moveTo(-14, 10);
      ctx.lineTo(-13, -4);
      ctx.bezierCurveTo(-18, -13, -6, -17, 0, -14);
      ctx.bezierCurveTo(6, -17, 18, -13, 13, -4);
      ctx.lineTo(14, 10);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Cream bread crumb inside
      ctx.fillStyle = "#fff7df";
      ctx.beginPath();
      ctx.moveTo(-11, 7);
      ctx.lineTo(-10, -3);
      ctx.bezierCurveTo(-13, -9, -4, -12, 0, -10);
      ctx.bezierCurveTo(4, -12, 13, -9, 10, -3);
      ctx.lineTo(11, 7);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Helper: tall glass of milk/water
    function drawMilkGlass(gx, gy) {
      ctx.save();
      ctx.translate(gx, gy);
      ctx.fillStyle = "#eef6fd";
      ctx.beginPath();
      ctx.moveTo(-9, -15); ctx.lineTo(9, -15);
      ctx.lineTo(7, 12); ctx.lineTo(-7, 12);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Milk level inside
      ctx.fillStyle = "#ffffff";
      ctx.beginPath();
      ctx.moveTo(-7.5, -5); ctx.lineTo(7.5, -5);
      ctx.lineTo(6.5, 11); ctx.lineTo(-6.5, 11);
      ctx.closePath();
      ctx.fill();
      // Rim ellipse
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.ellipse(0, -15, 9, 3.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // Helper: full individual place setting (big plate + toast + tall milk glass + small side saucer)
    function drawPlaceSetting(px, py, toastRot, glassDx, glassDy, saucerDx, saucerDy) {
      // Big round plate
      ctx.fillStyle = "#f4f8fd";
      ctx.beginPath(); ctx.ellipse(px, py, 36, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "rgba(42,58,74,0.28)"; ctx.lineWidth = 1.1;
      ctx.beginPath(); ctx.ellipse(px, py, 27, 14, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
      // Toast slice on plate
      drawToastSlice(px, py - 1, 0.92, toastRot);
      // Tall milk glass beside plate
      if (glassDx !== null) drawMilkGlass(px + glassDx, py + glassDy);
      // Small round side saucer
      if (saucerDx !== null) {
        ctx.fillStyle = "#f4f8fd";
        ctx.beginPath(); ctx.ellipse(px + saucerDx, py + saucerDy, 16, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }

    // 6 individual place settings around the table!
    // Back-left pea
    drawPlaceSetting(396, 405, -0.15, -56, 2, 46, 30);
    // Back-right pea
    drawPlaceSetting(544, 405, 0.12, 62, 4, 48, 36);
    // Upper-left pea
    drawPlaceSetting(292, 456, -0.25, 62, -4, 48, 36);
    // Lower-left pea
    drawPlaceSetting(232, 524, -0.2, 4, -44, 52, -26);
    // Dad (upper-right)
    drawPlaceSetting(692, 468, 0.2, -16, -34, 62, 46);
    // Lower-right pea
    drawPlaceSetting(780, 568, 0.15, -18, -36, -68, -28);

    // Baby's place setting (front-left) — plate with 2 cute little round buns/muffins
    ctx.fillStyle = "#f4f8fd";
    ctx.beginPath(); ctx.ellipse(294, 588, 32, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e6b868";
    ctx.beginPath(); ctx.arc(283, 586, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(306, 589, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Mom's empty plate at front-right
    ctx.fillStyle = "#f4f8fd";
    ctx.beginPath(); ctx.ellipse(672, 600, 38, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(42,58,74,0.28)"; ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.ellipse(672, 600, 28, 14, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;

    // === CENTERPIECE #1: Scalloped white bread & pastry platter (center-left) ===
    ctx.save();
    ctx.translate(425, 492);
    // Ruffled scalloped platter rim
    ctx.fillStyle = "#f7fbff";
    ctx.beginPath();
    const sc = 12;
    for (let i = 0; i < sc; i++) {
      const a = (i / sc) * Math.PI * 2;
      const sx = Math.cos(a) * 52;
      const sy = Math.sin(a) * 24;
      ctx.moveTo(sx + 13, sy);
      ctx.arc(sx, sy, 13, 0, Math.PI * 2);
    }
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 50, 23, 0, 0, Math.PI * 2); ctx.fill();
    // 4 upright stacked toast slices in a neat row!
    for (let i = 3; i >= 0; i--) {
      drawToastSlice(22 - i * 11, -12 + i * 2, 1.0, -0.08);
    }
    // 2 swirled cinnamon rolls / pastries in front!
    const drawRoll = (rx, ry) => {
      ctx.fillStyle = "#f3d18a";
      ctx.beginPath(); ctx.ellipse(rx, ry, 13, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(rx, ry, 5, 0, Math.PI * 1.6); ctx.stroke();
    };
    drawRoll(12, 8);
    drawRoll(34, 11);
    ctx.restore();

    // === CENTERPIECE #2: Pedestal fruit bowl / compote stand (center) ===
    ctx.save();
    ctx.translate(518, 466);
    // Pedestal foot & stem
    ctx.fillStyle = "#eef5fc";
    ctx.beginPath(); ctx.ellipse(0, 24, 24, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.rect(-7, 6, 14, 18); ctx.fill(); ctx.stroke();
    // Bowl cup
    ctx.beginPath();
    ctx.ellipse(0, 2, 34, 15, 0, 0, Math.PI);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 0, 34, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Yellow pear on left
    ctx.fillStyle = "#f4dc4d";
    ctx.beginPath();
    ctx.moveTo(-18, -2);
    ctx.bezierCurveTo(-28, -2, -24, -18, -16, -24);
    ctx.bezierCurveTo(-12, -30, -6, -30, -4, -22);
    ctx.bezierCurveTo(2, -14, 0, -2, -10, -1);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-11, -29); ctx.lineTo(-13, -36); ctx.stroke();
    // Rosy-brown apple/peach in middle-back
    ctx.fillStyle = "#c9854a";
    ctx.beginPath(); ctx.arc(6, -15, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Cluster of green grapes cascading on right!
    ctx.fillStyle = "#76ba42";
    const grapes = [[14, -4], [22, -6], [28, -2], [18, 3], [26, 4], [22, 9], [12, 3]];
    for (const [gx, gy] of grapes) {
      ctx.beginPath(); ctx.arc(gx, gy, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // === CENTERPIECE #3: Butter dish with square pat of yellow butter (center-right) ===
    ctx.save();
    ctx.translate(604, 496);
    ctx.fillStyle = "#f4f8fd";
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f8dc56";
    ctx.beginPath(); ctx.rect(-8, -7, 16, 10); ctx.fill(); ctx.stroke();
    ctx.restore();

    // === CENTERPIECE #4: Sugar / jam bowl with spoon (front-left of Mom) ===
    ctx.save();
    ctx.translate(352, 548);
    // Saucer under bowl
    ctx.fillStyle = "#f4f8fd";
    ctx.beginPath(); ctx.ellipse(0, 8, 28, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Two handles
    ctx.beginPath(); ctx.arc(-20, -2, 6, Math.PI * 0.5, Math.PI * 1.5); ctx.stroke();
    ctx.beginPath(); ctx.arc(20, -2, 6, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    // Bowl body
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.ellipse(0, 0, 20, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d9ecfa";
    ctx.beginPath(); ctx.ellipse(0, -4, 15, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Little spoon sticking out!
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-2, -4); ctx.lineTo(-14, -22); ctx.lineTo(-20, -20); ctx.stroke();
    ctx.restore();

    // === CENTERPIECE #5: Large round bread cutting board with half-loaf, slice & bread knife (front-right) ===
    ctx.save();
    ctx.translate(658, 542);
    // Thick wooden/ceramic round cutting board
    ctx.fillStyle = "#dce8f5";
    ctx.beginPath(); ctx.ellipse(0, 6, 62, 31, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f7fbff";
    ctx.beginPath(); ctx.ellipse(0, 0, 62, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Half-loaf of golden-crust bread on right side of board
    ctx.fillStyle = "#c98b3e";
    ctx.beginPath();
    ctx.moveTo(6, -12);
    ctx.bezierCurveTo(10, -34, 48, -32, 54, -12);
    ctx.lineTo(52, 6);
    ctx.lineTo(14, 12);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Cut face of loaf
    ctx.fillStyle = "#fff6dc";
    ctx.beginPath();
    ctx.moveTo(6, -12);
    ctx.bezierCurveTo(4, -26, 22, -26, 24, -12);
    ctx.lineTo(24, 12);
    ctx.lineTo(6, 8);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Freshly cut slice lying flat on left side of board
    drawToastSlice(-34, -4, 1.0, -0.1);
    // Serrated bread knife lying across the board!
    ctx.fillStyle = "#dfe9f4";
    ctx.beginPath();
    ctx.moveTo(-14, -10); ctx.lineTo(10, 18); ctx.lineTo(4, 22); ctx.lineTo(-18, -6);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#8a684a";
    ctx.beginPath(); ctx.ellipse(12, 24, 9, 4.5, 0.75, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // === Mom's teacup & saucer receiving the pour! ===
    ctx.save();
    ctx.translate(458, 574);
    ctx.fillStyle = "#f4f8fd";
    ctx.beginPath(); ctx.ellipse(0, 8, 22, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    D.roundRect(ctx, -12, -8, 24, 17, 6); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(13, 0, 5, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke();
    ctx.fillStyle = "#f5d79b";
    ctx.beginPath(); ctx.ellipse(0, -6, 10, 3.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Rising steam wisps from warm breakfast & tea
    D.drawSteam(ctx, 458, 558, t, 2);
    D.drawSteam(ctx, 518, 434, t + 0.8, 2);
    ctx.restore();

    // === FOREGROUND CHARACTERS & CHAIRS ===
    // Baby Pea in tall wire high-chair (front-left)
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    // Wire high-chair legs
    ctx.beginPath();
    ctx.moveTo(234, 620); ctx.lineTo(212, 688);
    ctx.moveTo(278, 620); ctx.lineTo(298, 688);
    ctx.moveTo(246, 626); ctx.lineTo(238, 686);
    ctx.moveTo(266, 626); ctx.lineTo(274, 686);
    ctx.moveTo(222, 658); ctx.lineTo(288, 658);
    ctx.stroke();
    // Green cushion seat
    ctx.fillStyle = "#6db43a";
    ctx.beginPath(); ctx.ellipse(256, 616, 26, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    D.drawBaby(ctx, 256, 598 + Math.sin(t * 4) * 2, 1.0, {});
    // High-chair wire arm loops
    ctx.beginPath();
    ctx.arc(232, 600, 14, Math.PI * 0.4, Math.PI * 1.6);
    ctx.stroke();
    ctx.restore();

    // Empty spiral-back chair in front-center-left (Mom's chair)
    ctx.save();
    ctx.translate(384, 668);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-26, 18); ctx.lineTo(-30, 56);
    ctx.moveTo(26, 18); ctx.lineTo(30, 56);
    ctx.stroke();
    drawSpiralChair(0, 0, 0);
    ctx.restore();

    // Bean Mom standing front-center pouring from white teapot into teacup!
    const pourTilt = Math.sin(t * 2.5) * 0.12;
    D.drawMom(ctx, 538, 628 + Math.sin(t * 2.4) * 2, 1.18, {
      dir: -1,
      headscarf: true,
      apron: false,
      armL: -0.55 + pourTilt,
      armR: -0.35
    });

    // White teapot held by Mom + warm pouring stream into teacup
    ctx.save();
    ctx.translate(508, 540);
    ctx.rotate(-0.28 + pourTilt * 0.6);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    // Handle
    ctx.beginPath(); ctx.arc(20, -2, 11, -Math.PI * 0.55, Math.PI * 0.55); ctx.stroke();
    // Spout
    ctx.beginPath();
    ctx.moveTo(-16, -2); ctx.quadraticCurveTo(-30, -10, -34, -18);
    ctx.lineTo(-27, -19); ctx.quadraticCurveTo(-22, -10, -14, -8);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Teapot body
    ctx.beginPath(); ctx.ellipse(0, 0, 21, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Lid & knob
    ctx.beginPath(); ctx.ellipse(0, -16, 11, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -22, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Pouring stream from teapot spout to teacup
    ctx.save();
    ctx.strokeStyle = "#e8be6c"; ctx.lineWidth = 2.6;
    ctx.setLineDash([5, 3]);
    ctx.lineDashOffset = -t * 28;
    ctx.beginPath();
    ctx.moveTo(476, 535);
    ctx.quadraticCurveTo(462, 548, 458, 567);
    ctx.stroke();
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p06: 吃饱饭，上学校。
  SCENES.p06 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#eaf1f8", "#f3f7fc");

    // House doorway on left
    ctx.fillStyle = "#dce8f5"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    D.roundRect(ctx, 40, 145, 220, 460, 12); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f7efd8";
    D.roundRect(ctx, 68, 175, 164, 430, 6); ctx.fill(); ctx.stroke();
    // Garden path
    ctx.fillStyle = "#dce4ec";
    ctx.beginPath(); ctx.moveTo(68, 605); ctx.lineTo(1000, 605); ctx.lineTo(1000, 720); ctx.lineTo(0, 720); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(0, 605); ctx.lineTo(1000, 605); ctx.stroke();

    // Bean Mom waving goodbye at doorway with Baby Pea
    D.drawMom(ctx, 165, 520, 1.18, { dir: 1, armR: -1.1 + Math.sin(t * 7) * 0.35 });
    D.drawBaby(ctx, 126, 512, 0.9, {});

    // Bean Dad heading off with briefcase
    const dx = 760 + p * 90;
    D.drawDad(ctx, dx, 525, 1.12, { dir: 1, walk: t * 5.2, briefcase: true });

    // 5 little peas in yellow school caps & satchels trotting eagerly!
    const bagColors = ["#e67e55", "#5a9bd6", "#f0b840", "#d66fa0", "#5da87a"];
    for (let i = 0; i < 5; i++) {
      const px = 295 + i * 82 + p * 110;
      const bounce = Math.abs(Math.sin(t * 6.5 + i * 0.8)) * 12;
      D.drawPea(ctx, px, 568 - bounce, 21, {
        cap: true,
        bag: true,
        bagColor: bagColors[i],
        legL: Math.sin(t * 6.5 + i) * 0.6,
        legR: -Math.sin(t * 6.5 + i) * 0.6,
        armL: Math.sin(t * 6.5 + i) * 0.5,
        armR: -Math.sin(t * 6.5 + i) * 0.5
      });
    }

    D.drawCaption(ctx, text, W);
  };

  // p07: 过马路，要小心，
  SCENES.p07 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#e4ecf6", "#edf3fa");

    // Diagonal bean-town street & sidewalks (faithful to book)
    const roadAngle = -0.12;
    ctx.save();
    ctx.fillStyle = "#c8d4e3";
    ctx.beginPath(); ctx.moveTo(0, 260); ctx.lineTo(1000, 140); ctx.lineTo(1000, 560); ctx.lineTo(0, 680); ctx.closePath(); ctx.fill();
    // Crisp road curb lines
    ctx.strokeStyle = "rgba(42,58,74,0.32)";
    ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(0, 260); ctx.lineTo(1000, 140); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 680); ctx.lineTo(1000, 560); ctx.stroke();

    // Crosswalk (斑马线) spanning cleanly across the road from bottom curb to top curb
    const cwStartX = 365, cwStartY = 610;
    const cwEndX = 535, cwEndY = 208;
    const cwPoint = (s) => ({
      x: cwStartX + (cwEndX - cwStartX) * s,
      y: cwStartY + (cwEndY - cwStartY) * s
    });

    // Subtle stop lines on both sides of the zebra crossing
    ctx.strokeStyle = "rgba(255,255,255,0.85)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(355, 405); ctx.lineTo(430, 225);
    ctx.moveTo(470, 595); ctx.lineTo(545, 415);
    ctx.stroke();

    // 9 crisp white zebra stripes parallel to the road along the crosswalk centerline
    for (let i = 0; i < 9; i++) {
      const s = 0.05 + (i / 8) * 0.90;
      const pt = cwPoint(s);
      ctx.save();
      ctx.translate(pt.x, pt.y);
      ctx.rotate(roadAngle);
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = "rgba(42,58,74,0.18)";
      ctx.lineWidth = 1.2;
      D.roundRect(ctx, -70, -11, 140, 22, 4);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // Sparkling town fountain at bottom-left
    ctx.save();
    ctx.translate(140, 615);
    ctx.fillStyle = "#88b6d9"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 15, 68, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#a8d2f0";
    ctx.fillRect(-10, -45, 20, 58); ctx.strokeRect(-10, -45, 20, 58);
    // Animated water arcs
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.5;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(0, -45);
      ctx.quadraticCurveTo(i * 22, -75 - Math.sin(t * 5 + i) * 6, i * 38, 10);
      ctx.stroke();
    }
    ctx.restore();

    // Tall green bean traffic officer tower on right
    ctx.save();
    ctx.translate(805, 305);
    ctx.fillStyle = "#7ec43c"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    D.roundRect(ctx, -28, -95, 56, 125, 20); ctx.fill(); ctx.stroke();
    // Traffic light eyes (green for pedestrians crossing!)
    ctx.fillStyle = "#89cc44";
    ctx.beginPath(); ctx.arc(-11, -72, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = Math.sin(t * 3) > 0 ? "#e65c4f" : "#9c4e48";
    ctx.beginPath(); ctx.arc(11, -72, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Officer waving arm to guide the peas safely across
    ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-28, -25); ctx.lineTo(-60, -42 + Math.sin(t * 5) * 12); ctx.stroke();
    ctx.restore();

    // Pea-pod cars politely pulling up and waiting behind the stop lines!
    const easeStop = 1 - Math.pow(1 - Math.min(1, p * 2.2), 3);
    const car1X = 120 + easeStop * 105; // stops cleanly left of crosswalk around x=225
    const car2X = 870 - easeStop * 135; // stops cleanly right of crosswalk around x=735
    const idle1 = Math.sin(t * 10) * 1.1;
    const idle2 = Math.sin(t * 10 + 1.5) * 1.1;
    drawPeaCar(ctx, car1X, 305 - car1X * 0.12 + idle1, 0.98, 1);
    drawPeaCar(ctx, car2X, 575 - car2X * 0.12 + idle2, 1.02, -1);

    // Bean Dad (carrying briefcase, continuing directly from p06!) leading 5 little peas RIGHT ON the zebra crossing!
    // Drawn back-to-front (highest y last) for natural 2.5D depth
    const dadS = 0.56 + p * 0.36; // moves along crosswalk centerline from s=0.56 to s=0.92
    const stepSpacing = 0.108;

    const dadPt = cwPoint(dadS);
    D.drawDad(ctx, dadPt.x, dadPt.y - 50, 0.88, {
      dir: 1,
      walk: t * 5.2,
      briefcase: true,
      armL: -0.55 + Math.sin(t * 4.5) * 0.15,
      armR: 0.75 + Math.sin(t * 5.2) * 0.1
    });

    for (let i = 0; i < 5; i++) {
      const peaS = dadS - (i + 1) * stepSpacing;
      const pt = cwPoint(peaS);
      const bounce = Math.abs(Math.sin(t * 6 + i * 0.7)) * 5.5;
      D.drawPea(ctx, pt.x, pt.y - 24 - bounce, 16, {
        cap: true,
        dir: 1,
        legL: Math.sin(t * 6 + i) * 0.5,
        legR: -Math.sin(t * 6 + i) * 0.5
      });
    }

    D.drawCaption(ctx, text, W);
  };

  // p08: 幼儿园，我来啦。
  SCENES.p08 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#e7eff8", "#f0f5fb");

    // Kindergarten arched gate & fence on right
    ctx.save();
    ctx.fillStyle = "#f9f5e6"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    D.roundRect(ctx, 560, 155, 380, 290, 16); ctx.fill(); ctx.stroke();
    // Gate arch
    ctx.fillStyle = "#89cc44";
    ctx.beginPath(); ctx.arc(715, 295, 92, Math.PI, 0); ctx.lineTo(807, 445); ctx.lineTo(623, 445); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fff9e8";
    ctx.beginPath(); ctx.arc(715, 295, 68, Math.PI, 0); ctx.lineTo(783, 445); ctx.lineTo(647, 445); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Decorative wrought-iron fence
    ctx.strokeStyle = "#4c6382"; ctx.lineWidth = 2.2;
    for (let fx = 575; fx < 930; fx += 24) {
      if (fx > 625 && fx < 805) continue;
      ctx.beginPath(); ctx.moveTo(fx, 340); ctx.lineTo(fx, 445); ctx.stroke();
    }
    ctx.restore();

    // Street foreground
    ctx.fillStyle = "#d0dbe8";
    ctx.fillRect(0, 445, W, 275);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 445); ctx.lineTo(1000, 445); ctx.stroke();

    // Cabbage bus rolling in from left!
    const busX = 110 + p * 210;
    ctx.save();
    ctx.translate(busX, 555);
    ctx.fillStyle = "#c8e6a8"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(0, 0, 74, 46, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#7ab844"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(-18, 0, 32, -1, 1); ctx.arc(12, 0, 32, -1, 1); ctx.stroke();
    ctx.fillStyle = "#3a4654"; ctx.strokeStyle = INK;
    ctx.beginPath(); ctx.arc(-36, 42, 11, 0, Math.PI * 2); ctx.arc(36, 42, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Pea-pod car arriving
    drawPeaCar(ctx, 430 + p * 140, 625, 1.05, 1);

    // Colorful bean kids skipping happily toward the kindergarten gate!
    const colors = ["#89cc44", "#2f333a", "#c84c4c", "#f5f4ee", "#e6b84c", "#89cc44", "#89cc44"];
    for (let i = 0; i < colors.length; i++) {
      const kx = 290 + i * 68 + p * 135;
      const ky = 472 - (i % 2) * 32 - Math.abs(Math.sin(t * 6.5 + i * 0.9)) * 16;
      D.drawPea(ctx, kx, ky, 18, {
        color: colors[i],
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

  // p10: 老师漂亮又可爱。
  SCENES.p10 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f0f4fa", "#f8f9fc");

    // Rainbow arch over puppet theater stage
    ctx.save();
    const rbColors = ["#e86a5c", "#f4a842", "#f6dc4c", "#89cc44", "#5aa9e6", "#7a6cc8"];
    for (let i = 0; i < rbColors.length; i++) {
      ctx.strokeStyle = rbColors[i];
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.arc(W / 2, 340, 290 - i * 14, Math.PI, 0);
      ctx.stroke();
    }
    ctx.restore();

    // Puppet stage booth
    ctx.save();
    ctx.fillStyle = "#fff8e8"; ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    D.roundRect(ctx, 295, 250, 410, 210, 12); ctx.fill(); ctx.stroke();
    // Red theater curtains on sides
    ctx.fillStyle = "#d95b5b";
    D.roundRect(ctx, 295, 250, 48, 210, 8); ctx.fill(); ctx.stroke();
    D.roundRect(ctx, 657, 250, 48, 210, 8); ctx.fill(); ctx.stroke();
    // Lower stage skirt
    ctx.fillStyle = "#6996c8";
    D.roundRect(ctx, 285, 375, 430, 95, 8); ctx.fill(); ctx.stroke();

    // Teacher peeking happily behind stage performing puppet show!
    D.drawTeacher(ctx, 500, 330 + Math.sin(t * 3) * 4, 0.95, { ribbon: true, armL: -0.9, armR: -0.9 });
    // Two cute animated hand puppets bouncing!
    const pup1Y = 305 - Math.abs(Math.sin(t * 6)) * 18;
    const pup2Y = 305 - Math.abs(Math.cos(t * 6)) * 18;
    // Rabbit puppet
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(420, pup1Y - 22, 6, 16, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(434, pup1Y - 22, 6, 16, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(427, pup1Y, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Bear puppet
    ctx.fillStyle = "#c48b58";
    ctx.beginPath(); ctx.arc(560, pup2Y - 14, 7, 0, Math.PI * 2); ctx.arc(584, pup2Y - 14, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(572, pup2Y, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Picture-story frame (kamishibai) with second teacher on right corner
    ctx.save();
    ctx.fillStyle = "#d9a86c"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, 810, 330, 128, 92, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#eef6ff";
    ctx.fillRect(822, 342, 104, 68);
    ctx.fillStyle = "#89cc44"; ctx.beginPath(); ctx.arc(874, 382, 16, 0, Math.PI * 2); ctx.fill();
    D.drawTeacher(ctx, 800, 405, 0.72, { color: "#98cf58", armR: -0.4 });
    ctx.restore();

    // Audience of colorful bean kids clapping happily in front!
    const audience = ["#89cc44", "#2f333a", "#c84c4c", "#f5f4ee", "#e6b84c", "#89cc44", "#89cc44", "#5c4a38", "#89cc44"];
    for (let i = 0; i < audience.length; i++) {
      const ax = 175 + i * 78;
      const ay = 570 + (i % 2) * 32 - Math.abs(Math.sin(t * 5.5 + i)) * 8;
      const clap = Math.sin(t * 10 + i) * 0.4;
      D.drawPea(ctx, ax, ay, 21, {
        color: audience[i],
        armL: -0.7 + clap,
        armR: -0.7 - clap,
        openMouth: Math.sin(t * 4 + i) > 0.2
      });
    }

    D.drawCaption(ctx, text, W);
  };

  // p11: 高高兴兴吃午饭，
  SCENES.p11 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#ebf0f8", "#f3f6fb");

    // Top curved decorative wall band (purple/green like book)
    ctx.save();
    ctx.strokeStyle = "#6c76b8"; ctx.lineWidth = 20;
    ctx.beginPath(); ctx.arc(500, 420, 480, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
    ctx.restore();

    // Helper: draw yellow peanut/donut-shaped lunch table
    function drawLunchTable(tx, ty, wide, kids) {
      ctx.save();
      ctx.fillStyle = "#e8c448"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
      if (wide) {
        D.roundRect(ctx, tx - 110, ty - 48, 220, 96, 48); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ebf0f8";
        ctx.beginPath(); ctx.arc(tx - 46, ty, 18, 0, Math.PI * 2); ctx.arc(tx + 46, ty, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath(); ctx.ellipse(tx, ty, 78, 50, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ebf0f8";
        ctx.beginPath(); ctx.ellipse(tx, ty, 22, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      // Little bowls on table
      ctx.fillStyle = "#ffffff";
      for (let i = 0; i < kids.length; i++) {
        const a = (i / kids.length) * Math.PI * 2 - 0.5;
        const bx = tx + Math.cos(a) * (wide ? 82 : 52);
        const by = ty + Math.sin(a) * 30;
        ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();

      // Colorful bean friends eating around table
      for (let i = 0; i < kids.length; i++) {
        const a = (i / kids.length) * Math.PI * 2 - 0.5;
        const kx = tx + Math.cos(a) * (wide ? 124 : 88);
        const ky = ty + Math.sin(a) * 62 + Math.sin(t * 4.5 + i) * 3;
        D.drawPea(ctx, kx, ky, 18, { color: kids[i], noLegs: true, openMouth: Math.sin(t * 4 + i) > 0.25 });
      }
    }

    drawLunchTable(315, 290, true, ["#89cc44", "#2f333a", "#c84c4c", "#f5f4ee", "#89cc44", "#e6b84c"]);
    drawLunchTable(685, 260, false, ["#89cc44", "#f5f4ee", "#5c4a38", "#89cc44"]);
    drawLunchTable(345, 550, true, ["#89cc44", "#e6b84c", "#89cc44", "#2f333a", "#c84c4c", "#f5f4ee"]);

    // Teacher rolling a steaming soup cart on bottom-right!
    const cartX = 760 - p * 95;
    ctx.save();
    ctx.translate(cartX, 550);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    D.roundRect(ctx, -45, -18, 90, 44, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3a4654";
    ctx.beginPath(); ctx.arc(-28, 32, 7, 0, Math.PI * 2); ctx.arc(28, 32, 7, 0, Math.PI * 2); ctx.fill();
    // Big steaming soup pot
    ctx.fillStyle = "#98cf58";
    D.roundRect(ctx, -26, -50, 52, 34, 8); ctx.fill(); ctx.stroke();
    D.drawSteam(ctx, 0, -56, t, 3);
    ctx.restore();
    D.drawTeacher(ctx, cartX + 74, 540, 0.9, { armL: 0.2, armR: 0.4 });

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
