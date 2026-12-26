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
// Shared helper: blue-and-white striped curtain with green polka dots & tie-back (p01, p02)
  function drawStripedCurtain(ctx, side, sway) {
    ctx.save();
    const isRight = side === "right";
    ctx.translate(isRight ? 1000 : 0, 0);
    if (!isRight) ctx.scale(-1, 1);
    ctx.beginPath();
    ctx.moveTo(-155, 0);
    ctx.quadraticCurveTo(-130 + sway, 120, -68 + sway * 0.6, 200);
    ctx.quadraticCurveTo(-92 + sway * 0.8, 255, -28 + sway * 0.4, 305);
    ctx.lineTo(0, 310);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.save();
    ctx.clip();
    ctx.fillStyle = "#f4f8fc";
    ctx.fillRect(-170, 0, 180, 320);
    ctx.fillStyle = "#8cb4e4";
    for (let x = -165; x < 10; x += 22) {
      ctx.fillRect(x, 0, 10, 320);
    }
    ctx.fillStyle = "#7ec442";
    for (let y = 24; y < 300; y += 36) {
      for (let x = -148; x < 0; x += 22) {
        ctx.beginPath();
        ctx.arc(x + ((y / 36) % 2) * 11, y, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.stroke();
    // Fold lines
    ctx.beginPath();
    ctx.moveTo(-110, 0); ctx.quadraticCurveTo(-95 + sway * 0.7, 110, -45 + sway * 0.4, 198);
    ctx.moveTo(-60, 0); ctx.quadraticCurveTo(-50 + sway * 0.4, 105, -22 + sway * 0.2, 196);
    ctx.stroke();
    // Tie-back band
    ctx.fillStyle = "#e8f2c8";
    ctx.beginPath();
    ctx.ellipse(-36 + sway * 0.4, 198, 36, 7, 0.12, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  // Shared helper: ornate curly wire chair (p02)
  function drawCurlyChair(ctx, x, y, scale, rock) {
    ctx.save();
    ctx.translate(x, y);
    if (rock) ctx.rotate(rock);
    ctx.scale(scale || 1, scale || 1);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    // Curly backrest
    ctx.fillStyle = "#eef6f0";
    ctx.beginPath();
    ctx.moveTo(-24, -56);
    ctx.bezierCurveTo(-32, -84, 32, -84, 24, -56);
    ctx.lineTo(20, 0); ctx.lineTo(-20, 0); ctx.closePath();
    ctx.stroke();
    // Inner scroll
    ctx.beginPath();
    ctx.arc(-10, -50, 9, 0, Math.PI * 1.6);
    ctx.moveTo(19, -50);
    ctx.arc(10, -50, 9, 0, Math.PI * 1.6);
    ctx.stroke();
    // Green cushion headrest & seat
    ctx.fillStyle = "#88c846";
    ctx.beginPath(); ctx.ellipse(0, -64, 18, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 4, 28, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Legs or rockers
    if (rock !== undefined) {
      ctx.beginPath();
      ctx.moveTo(-22, 12); ctx.lineTo(-26, 44);
      ctx.moveTo(22, 12); ctx.lineTo(26, 44);
      ctx.moveTo(-42, 40); ctx.quadraticCurveTo(0, 56, 42, 40);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-20, 12); ctx.lineTo(-24, 46);
      ctx.moveTo(20, 12); ctx.lineTo(24, 46);
      ctx.moveTo(-22, 30); ctx.lineTo(22, 30);
      ctx.stroke();
    }
    ctx.restore();
  }

  // p01: 早上好！宝贝们，起床啦——
  SCENES.p01 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f8fafd", "#e4eef9");

    // Soft sky-blue morning watercolor band along top
    const topG = ctx.createLinearGradient(0, 0, 0, 160);
    topG.addColorStop(0, "rgba(155, 195, 240, 0.35)");
    topG.addColorStop(1, "rgba(155, 195, 240, 0)");
    ctx.fillStyle = topG;
    ctx.fillRect(0, 0, W, 160);

    // Top-right striped curtain with green polka dots & tie-back
    drawStripedCurtain(ctx, "right", Math.sin(t * 1.8) * 7);

    // Bean Mom at left-middle-lower walking right, calling out with leafy veggies in yellow woven basket
    const mx = 235 + p * 95;
    const my = 490 + Math.abs(Math.sin(t * 5.0)) * -6;
    // Woven basket behind/on Mom's trailing arm
    ctx.save();
    ctx.translate(mx - 54, my + 12);
    ctx.fillStyle = "#e8c45e";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    // Handle
    ctx.beginPath(); ctx.arc(0, -4, 24, Math.PI, 0); ctx.stroke();
    // Leafy greens & veggies peeking out
    ctx.fillStyle = "#7cc43e";
    ctx.beginPath();
    ctx.ellipse(-12, -10, 12, 7, -0.5, 0, Math.PI * 2);
    ctx.ellipse(2, -14, 13, 8, -0.1, 0, Math.PI * 2);
    ctx.ellipse(14, -9, 11, 6, 0.4, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Basket body
    ctx.fillStyle = "#e8c45e";
    ctx.beginPath();
    ctx.moveTo(-28, -4); ctx.quadraticCurveTo(-24, 24, 0, 26); ctx.quadraticCurveTo(24, 24, 28, -4); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Basket weave lines
    ctx.strokeStyle = "rgba(42,58,74,0.45)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(-23, 6); ctx.lineTo(23, 6);
    ctx.moveTo(-18, 16); ctx.lineTo(18, 16);
    ctx.moveTo(-10, -4); ctx.lineTo(-8, 24);
    ctx.moveTo(10, -4); ctx.lineTo(8, 24);
    ctx.stroke();
    ctx.restore();

    D.drawMom(ctx, mx, my, 1.22, {
      dir: 1, walk: t * 5.0, apron: true, headscarf: true,
      armL: 0.75, armR: -0.95 + Math.sin(t * 4.5) * 0.22
    });

    // Gentle morning call waves near Mom
    ctx.save();
    ctx.strokeStyle = "rgba(84,132,196,0.45)";
    ctx.lineWidth = 2;
    const callP = (t * 1.4) % 1;
    ctx.globalAlpha = (1 - callP) * 0.8;
    ctx.beginPath(); ctx.arc(mx + 46, my - 38, 14 + callP * 26, -0.55, 0.45); ctx.stroke();
    ctx.beginPath(); ctx.arc(mx + 56, my - 38, 24 + callP * 26, -0.5, 0.4); ctx.stroke();
    ctx.restore();

    // Small blue-silver twin-bell alarm clock bouncing at bottom right
    const ringBounce = Math.abs(Math.sin(t * 14)) * 9;
    const ringTilt = Math.sin(t * 28) * 0.13;
    ctx.save();
    ctx.translate(770, 580 - ringBounce);
    ctx.rotate(ringTilt);
    ctx.fillStyle = "#b8cee6";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.arc(-18, -22, 9, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(18, -22, 9, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-14, 20); ctx.lineTo(-20, 30); ctx.moveTo(14, 20); ctx.lineTo(20, 30); ctx.stroke();
    D.drawClock(ctx, 0, 0, 24, -Math.PI * 0.85, -Math.PI / 2, { face: "#ffffff", rim: "#96b8e0" });
    ctx.strokeStyle = "#4c72a8";
    ctx.lineWidth = 1.9;
    const pulse = (t * 3) % 1;
    ctx.globalAlpha = 1 - pulse;
    ctx.beginPath(); ctx.arc(-22, -26, 10 + pulse * 14, Math.PI * 1.1, Math.PI * 1.65); ctx.stroke();
    ctx.beginPath(); ctx.arc(22, -26, 10 + pulse * 14, Math.PI * 1.35, Math.PI * 1.9); ctx.stroke();
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p02: 听到妈妈的声音，小豆子们起床了。
  SCENES.p02 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f6f9fd", "#dfeafa");

    // Soft sky-blue watercolor wash across top
    const topWash = ctx.createLinearGradient(0, 0, 0, 210);
    topWash.addColorStop(0, "rgba(135, 178, 232, 0.45)");
    topWash.addColorStop(1, "rgba(135, 178, 232, 0)");
    ctx.fillStyle = topWash;
    ctx.fillRect(0, 0, W, 210);

    // BOTH top-left and top-right blue-and-white striped curtains with green polka dots
    drawStripedCurtain(ctx, "left", Math.sin(t * 1.6) * 5);
    drawStripedCurtain(ctx, "right", Math.sin(t * 1.6 + 1) * 5);

    // Top-right: hanging green pea-pod hammock with curly tendrils + Baby Bean sleeping INSIDE!
    const rockH = Math.sin(t * 2.1) * 0.055;
    ctx.save();
    ctx.translate(775, 105);
    ctx.rotate(rockH);
    // Curly green tendrils
    ctx.strokeStyle = "#5c9e36";
    ctx.lineWidth = 2;
    for (const sx of [-58, 58]) {
      ctx.beginPath();
      ctx.moveTo(sx, 0);
      for (let k = 0; k < 5; k++) {
        ctx.bezierCurveTo(sx - 9, 16 + k * 14, sx + 9, 22 + k * 14, sx, 28 + k * 14);
      }
      ctx.stroke();
    }
    // Pea-pod hammock
    ctx.fillStyle = "#88ca42";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-66, 82);
    ctx.quadraticCurveTo(0, 126, 66, 82);
    ctx.quadraticCurveTo(0, 96, -66, 82);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Baby Bean tucked snugly inside hammock
    D.drawBaby(ctx, 0, 82, 0.95, { sleep: true });
    // Front lip of pod
    ctx.fillStyle = "#9ad854";
    ctx.beginPath();
    ctx.moveTo(-62, 84);
    ctx.quadraticCurveTo(0, 122, 62, 84);
    ctx.quadraticCurveTo(0, 108, -62, 84);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
    D.drawZzz(ctx, 815, 165, t);

    // Small round white baby-care table under hammock (yellow jar + baby bottle)
    ctx.save();
    ctx.translate(755, 315);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.ellipse(0, 0, 32, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-18, 8); ctx.lineTo(-22, 42); ctx.moveTo(18, 8); ctx.lineTo(22, 42); ctx.moveTo(0, 10); ctx.lineTo(0, 44); ctx.stroke();
    // Yellow jar
    ctx.fillStyle = "#f4cf4a";
    D.roundRect(ctx, -18, -18, 15, 16, 4); ctx.fill(); ctx.stroke();
    // Baby bottle
    ctx.fillStyle = "#eef7ff";
    D.roundRect(ctx, 6, -24, 12, 22, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f2b858";
    ctx.beginPath(); ctx.arc(12, -26, 4, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Ornate curly-wire rocking chair (right) & ornate oval standing mirror (far right)
    drawCurlyChair(ctx, 695, 435, 0.92, Math.sin(t * 2.2) * 0.06);
    ctx.save();
    ctx.translate(875, 405);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    // Curly legs
    ctx.beginPath(); ctx.moveTo(-16, 44); ctx.lineTo(-24, 82); ctx.moveTo(16, 44); ctx.lineTo(24, 82); ctx.moveTo(-22, 68); ctx.lineTo(22, 68); ctx.stroke();
    // Ornate oval mirror frame
    ctx.fillStyle = "#e6f2fc";
    ctx.beginPath(); ctx.ellipse(0, 0, 26, 48, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#98b8dc"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-12, -22); ctx.lineTo(8, -4); ctx.moveTo(-10, -4); ctx.lineTo(10, 16); ctx.stroke();
    // Top curly crown
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -54, 7, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    // Bottom-left: ornate curly chair + detailed white wall sink with dripping faucet & green-dotted white towel
    drawCurlyChair(ctx, 88, 565, 0.85, undefined);
    ctx.save();
    ctx.translate(225, 555);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    // Towel bar + green-dotted white towel
    ctx.beginPath(); ctx.moveTo(-62, -55); ctx.lineTo(-14, -55); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    D.roundRect(ctx, -56, -55, 34, 46, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#7cc440";
    for (let dy = -45; dy <= -18; dy += 12) {
      for (let dx = -48; dx <= -28; dx += 12) {
        ctx.beginPath(); ctx.arc(dx, dy, 2.3, 0, Math.PI * 2); ctx.fill();
      }
    }
    // White wall sink & curved faucet
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(-10, -10); ctx.lineTo(58, -10); ctx.quadraticCurveTo(52, 24, 24, 26); ctx.quadraticCurveTo(-6, 24, -10, -10);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d8e6f4";
    ctx.beginPath(); ctx.moveTo(16, 26); ctx.lineTo(16, 62); ctx.lineTo(32, 62); ctx.lineTo(32, 26); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Faucet
    ctx.beginPath(); ctx.moveTo(24, -10); ctx.lineTo(24, -30); ctx.quadraticCurveTo(24, -40, 14, -38); ctx.stroke();
    // Dripping water drop
    const dropY = -30 + ((t * 48) % 24);
    ctx.fillStyle = "#70b4f0";
    ctx.beginPath(); ctx.arc(14, dropY, 3, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // 5 little green beans in distinct waking-up poses!
    // 1. Upper-left: rubbing eyes with 3 sleepy thought-clouds
    D.drawPea(ctx, 290, 245, 22, { sleep: true, armL: -1.1, armR: -1.1, legL: 0.1, legR: -0.1 });
    ctx.save();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    for (const [cx, cy, cr] of [[255, 200, 11], [278, 185, 14], [308, 192, 10]]) {
      ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // 2. Upper-center: jumping joyfully & tossing off white pajama shirt & shorts!
    const jump2 = Math.abs(Math.sin(t * 5.2)) * 18;
    D.drawPea(ctx, 485, 248 - jump2, 22, { armL: -1.25, armR: -1.25, legL: 0.55, legR: -0.55 });
    // Flying white pajamas
    ctx.save();
    ctx.translate(442, 186 - Math.sin(t * 4) * 8);
    ctx.rotate(-0.35 + Math.sin(t * 3) * 0.12);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-14, -10); ctx.lineTo(-22, -2); ctx.lineTo(-14, 4); ctx.lineTo(-12, 14);
    ctx.lineTo(12, 14); ctx.lineTo(14, 4); ctx.lineTo(22, -2); ctx.lineTo(14, -10); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.save();
    ctx.translate(542, 198 - Math.cos(t * 4) * 7);
    ctx.rotate(0.3);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-12, -8); ctx.lineTo(12, -8); ctx.lineTo(14, 10); ctx.lineTo(3, 10); ctx.lineTo(0, 2); ctx.lineTo(-3, 10); ctx.lineTo(-14, 10); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();

    // 3. Mid-left: stretching smiling
    D.drawPea(ctx, 355, 378, 22, { armL: -0.9 + Math.sin(t * 3) * 0.2, armR: -0.9 + Math.sin(t * 3) * 0.2, legL: 0.2, legR: -0.2 });

    // 4. Mid-right: yawning wide
    D.drawPea(ctx, 545, 388, 22, { armL: -1.1, armR: -1.1, mouth: "open" });

    // 5. Lower-center: trotting happily toward sink
    const run5 = t * 6.5;
    D.drawPea(ctx, 455 - p * 45, 515 - Math.abs(Math.sin(run5)) * 9, 22, {
      dir: -1, legL: Math.sin(run5) * 0.6, legR: -Math.sin(run5) * 0.6, armL: -0.6, armR: 0.4
    });

    // Bottom-right: Dad Bean brushing teeth + holding water cup
    const brushWig = Math.sin(t * 14) * 5;
    D.drawDad(ctx, 735, 565, 1.08, {
      pajamas: true, dir: -1,
      armL: -0.55 + Math.sin(t * 14) * 0.14,
      armR: 0.2
    });
    // Toothbrush + foam
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(686 + brushWig, 558); ctx.lineTo(726 + brushWig, 555); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(726 + brushWig, 553, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Water cup in Dad's other hand
    ctx.fillStyle = "#e8f4ff";
    D.roundRect(ctx, 766, 558, 16, 20, 3); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Woven brown laundry basket overflowing with white laundry at far bottom-right
    ctx.save();
    ctx.translate(888, 595);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    // Overflowing white laundry
    ctx.fillStyle = "#ffffff";
    for (const [lx, ly, lr] of [[-18, -18, 15], [0, -24, 18], [18, -17, 15], [8, -10, 14]]) {
      ctx.beginPath(); ctx.arc(lx, ly, lr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Basket body
    ctx.fillStyle = "#c89d58";
    ctx.beginPath();
    ctx.moveTo(-38, -12); ctx.lineTo(-28, 34); ctx.lineTo(28, 34); ctx.lineTo(38, -12); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(42,58,74,0.45)"; ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-34, 4); ctx.lineTo(34, 4);
    ctx.moveTo(-31, 20); ctx.lineTo(31, 20);
    ctx.moveTo(-14, -12); ctx.lineTo(-10, 34);
    ctx.moveTo(14, -12); ctx.lineTo(10, 34);
    ctx.stroke();
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p03: 先洗脸，后做操，
  SCENES.p03 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f8fafd", "#e4eef9");

    // Soft blue watercolor middle dividing band
    const midBand = ctx.createLinearGradient(0, 315, 0, 405);
    midBand.addColorStop(0, "rgba(135, 180, 234, 0)");
    midBand.addColorStop(0.5, "rgba(135, 180, 234, 0.36)");
    midBand.addColorStop(1, "rgba(135, 180, 234, 0)");
    ctx.fillStyle = midBand;
    ctx.fillRect(0, 315, W, 90);

    // Green-rimmed round wall clock (6:30) in middle band
    D.drawClock(ctx, 290, 360, 26, Math.PI * 0.58, Math.PI * 0.5, { face: "#ffffff", rim: "#7cc242" });

    // === TOP ROW: 5 beans washing up ===
    // Bean 1: Gargling with water cup & sparkling water drops
    D.drawPea(ctx, 140, 235, 22, { armL: -0.95, armR: -0.4, mouth: "open", rot: -0.15 });
    ctx.save();
    ctx.fillStyle = "#e4f2ff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    D.roundRect(ctx, 102, 208, 16, 20, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#6bb4f2";
    for (let k = 0; k < 3; k++) {
      const dy = ((t * 40 + k * 10) % 24);
      ctx.beginPath(); ctx.arc(154 + k * 6, 202 - dy * 0.5, 2.8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Bean 2: Brushing teeth with foamy toothbrush
    const b2 = Math.sin(t * 14) * 5;
    D.drawPea(ctx, 285, 235, 22, { armL: -0.6 + Math.sin(t * 14) * 0.15, armR: 0.3 });
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(256 + b2, 232); ctx.lineTo(286 + b2, 232); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(286 + b2, 230, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Bean 3: Bending over YELLOW washbasin under wall faucet splashing water!
    ctx.save();
    // Faucet
    ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.moveTo(450, 170); ctx.lineTo(450, 194); ctx.quadraticCurveTo(450, 202, 440, 202); ctx.stroke();
    // Water stream
    ctx.strokeStyle = "#68b0f0"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(440, 202); ctx.lineTo(440, 250); ctx.stroke();
    // Yellow basin on stand
    ctx.fillStyle = "#f4cf44"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.moveTo(410, 250); ctx.lineTo(476, 250); ctx.quadraticCurveTo(470, 274, 443, 274); ctx.quadraticCurveTo(416, 274, 410, 250); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Splashes
    ctx.fillStyle = "#76bef6";
    for (let s = 0; s < 4; s++) {
      const ang = -2.4 + s * 0.55;
      const dist = 8 + ((t * 32 + s * 5) % 14);
      ctx.beginPath(); ctx.arc(442 + Math.cos(ang) * dist, 246 + Math.sin(ang) * dist, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    D.drawPea(ctx, 488, 232, 21, { dir: -1, rot: -0.25, armL: 0.3, armR: 0.5 });

    // Bean 4: Wiping face with green-dotted white towel
    D.drawPea(ctx, 635, 235, 22, { armL: -0.7, armR: -0.7 });
    ctx.save();
    ctx.translate(635 + Math.sin(t * 9) * 5, 232);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    D.roundRect(ctx, -18, -14, 36, 26, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#7ec440";
    for (const [dx, dy] of [[-8, -5], [6, -6], [-2, 4], [10, 5]]) {
      ctx.beginPath(); ctx.arc(dx, dy, 2.3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Bean 5: On white toilet inside green arch, with toilet paper roll on wall to its left!
    ctx.save();
    // Green bathroom arch
    ctx.strokeStyle = "#6cb23e"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(745, 286); ctx.lineTo(745, 195); ctx.arc(822, 195, 77, Math.PI, 0); ctx.lineTo(899, 286); ctx.stroke();
    // Toilet paper roll on left wall
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    D.roundRect(ctx, 756, 216, 18, 20, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(772, 228); ctx.lineTo(772, 250); ctx.lineTo(762, 250); ctx.lineTo(762, 236); ctx.stroke();
    // White toilet
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    D.roundRect(ctx, 846, 204, 24, 42, 5); ctx.fill(); ctx.stroke(); // tank
    ctx.beginPath(); ctx.ellipse(824, 252, 24, 11, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(808, 258); ctx.lineTo(812, 284); ctx.lineTo(840, 284); ctx.lineTo(844, 258); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    D.drawPea(ctx, 824, 228, 21, { noShadow: true, armL: 0.3, armR: 0.3, legL: 0.1, legR: -0.1 });

    // === BOTTOM ROW: Morning calisthenics! ===
    const exPhase = Math.sin(t * 5.2);
    // Dad Bean seen from BEHIND (blue sweatpants with white side stripes, arms swinging with motion lines!)
    ctx.save();
    ctx.translate(168, 535);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.3; ctx.lineCap = "round";
    // Shadow
    ctx.fillStyle = "rgba(42,58,74,0.13)";
    ctx.beginPath(); ctx.ellipse(0, 62, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
    // Blue sweatpants with white side stripes
    ctx.fillStyle = "#4874c4";
    ctx.beginPath();
    ctx.moveTo(-20, 14); ctx.lineTo(-24, 56); ctx.lineTo(-5, 56); ctx.lineTo(0, 32);
    ctx.lineTo(5, 56); ctx.lineTo(24, 56); ctx.lineTo(20, 14); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-19, 18); ctx.lineTo(-22, 53); ctx.moveTo(19, 18); ctx.lineTo(22, 53); ctx.stroke();
    // Feet
    ctx.strokeStyle = INK; ctx.lineWidth = 2.1; ctx.fillStyle = "#82c243";
    ctx.beginPath(); ctx.ellipse(-15, 58, 9, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(15, 58, 9, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Arms raised/swinging
    const dArm = -0.95 + exPhase * 0.65;
    ctx.beginPath();
    ctx.moveTo(-22, -4); ctx.lineTo(-22 - Math.cos(dArm) * 28, -4 + Math.sin(dArm) * 28);
    ctx.moveTo(22, -4); ctx.lineTo(22 + Math.cos(dArm) * 28, -4 + Math.sin(dArm) * 28);
    ctx.stroke();
    // Round green bean back-of-body & head
    ctx.fillStyle = "#84c442";
    ctx.beginPath(); ctx.ellipse(0, -14, 28, 36, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Motion lines around arms
    ctx.strokeStyle = "rgba(68,112,178,0.5)"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(-44, -22, 12, Math.PI * 0.8, Math.PI * 1.35); ctx.stroke();
    ctx.beginPath(); ctx.arc(44, -22, 12, -Math.PI * 0.35, Math.PI * 0.2); ctx.stroke();
    ctx.restore();

    // 5 little beans doing exercises — #3 and #4 playfully bumping with impact sparks!
    const bXs = [330, 455, 578, 636, 785];
    for (let i = 0; i < 5; i++) {
      const bump = (i === 2 || i === 3);
      const bx = bXs[i] + (i === 2 ? Math.abs(exPhase) * 6 : i === 3 ? -Math.abs(exPhase) * 6 : 0);
      const by = 548 - Math.abs(Math.sin(t * 5.2 + i * 0.4)) * 10;
      const aL = bump && i === 3 ? -0.4 : -1.0 + exPhase * 0.6;
      const aR = bump && i === 2 ? -0.4 : -1.0 + exPhase * 0.6;
      D.drawPea(ctx, bx, by, 22, {
        armL: aL, armR: aR,
        legL: exPhase * 0.35, legR: -exPhase * 0.35,
        rot: i === 2 ? 0.14 : i === 3 ? -0.14 : 0
      });
    }
    // Comic impact sparks between bean #3 and #4
    ctx.save();
    ctx.translate(607, 526);
    ctx.strokeStyle = "#e87838"; ctx.lineWidth = 2.2;
    const sp = 0.7 + Math.abs(exPhase) * 0.5;
    for (let k = 0; k < 5; k++) {
      const a = -Math.PI * 0.85 + k * 0.42;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 6, Math.sin(a) * 6);
      ctx.lineTo(Math.cos(a) * (15 * sp), Math.sin(a) * (15 * sp));
      ctx.stroke();
    }
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p04: 再来帮忙做家务。
  SCENES.p04 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f8fafd", "#e4eef9");

    // Soft sky-blue watercolor bands
    const band = ctx.createLinearGradient(0, 325, 0, 405);
    band.addColorStop(0, "rgba(135, 180, 234, 0)");
    band.addColorStop(0.5, "rgba(135, 180, 234, 0.32)");
    band.addColorStop(1, "rgba(135, 180, 234, 0)");
    ctx.fillStyle = band;
    ctx.fillRect(0, 325, W, 80);

    // === TOP ROW: Gardening, Bucket, Stroller Repair, Feeding Grasshoppers ===
    // Yellow pot with curly pink-blossom flowering vine
    ctx.save();
    ctx.translate(92, 268);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.fillStyle = "#f2cf46";
    ctx.beginPath(); ctx.moveTo(-22, -16); ctx.lineTo(-16, 22); ctx.lineTo(16, 22); ctx.lineTo(22, -16); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Curly vine
    ctx.strokeStyle = "#5aa436"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(0, -16); ctx.bezierCurveTo(-24, -46, 24, -68, -6, -98); ctx.stroke();
    // Leaves & pink blossoms
    ctx.fillStyle = "#7ec440"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(-14, -42, 10, 5, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(12, -62, 10, 5, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f69cb4";
    for (const [fx, fy] of [[-12, -74], [8, -86], [-6, -100]]) {
      ctx.beginPath(); ctx.arc(fx, fy, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fce266"; ctx.beginPath(); ctx.arc(fx, fy, 2.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f69cb4";
    }
    // Yellow trowel on ground
    ctx.fillStyle = "#f2cf46";
    ctx.beginPath(); ctx.ellipse(38, 20, 10, 4, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Bean #1 watering with white watering can
    D.drawPea(ctx, 185, 252, 20, { dir: -1, armL: 0.2, armR: -0.3 });
    ctx.save();
    ctx.translate(152, 248);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    D.roundRect(ctx, -10, -10, 22, 18, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-10, -2); ctx.lineTo(-28, -12); ctx.stroke();
    ctx.fillStyle = "#6bb4f2";
    for (let k = 0; k < 4; k++) {
      const dd = (t * 36 + k * 9) % 28;
      ctx.beginPath(); ctx.arc(-32 - dd * 0.4, -10 + dd, 2.3, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Bean #2 carrying splashing white bucket
    D.drawPea(ctx, 290, 254, 20, { armL: 0.45, armR: 0.45, legL: Math.sin(t * 5) * 0.4, legR: -Math.sin(t * 5) * 0.4 });
    ctx.save();
    ctx.translate(320, 266);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.moveTo(-12, -10); ctx.lineTo(-9, 14); ctx.lineTo(9, 14); ctx.lineTo(12, -10); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -10, 11, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = "#76bef6";
    ctx.beginPath(); ctx.arc(-4, -13 - Math.abs(Math.sin(t * 6)) * 5, 2.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Bean #3 holding wrench helping Dad repair white baby stroller (+ red/yellow tricycle!)
    D.drawPea(ctx, 412, 256, 20, { armR: -0.35 });
    ctx.save();
    ctx.strokeStyle = "#6e7f94"; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(432, 250); ctx.lineTo(454, 240); ctx.stroke();
    ctx.restore();

    // Dad Bean repairing stroller (glasses, blue striped pants, sweat drop)
    D.drawDad(ctx, 495, 242, 0.92, { dir: 1, pajamas: true, tilt: 0.14, armR: 0.35 + Math.sin(t * 8) * 0.18 });
    // Sweat drop
    ctx.fillStyle = "#72bcf6"; ctx.strokeStyle = INK; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.arc(474, 202 + Math.sin(t * 6) * 2, 3.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // White baby stroller
    ctx.save();
    ctx.translate(566, 258);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.moveTo(-26, -12); ctx.quadraticCurveTo(-24, 14, 0, 16); ctx.quadraticCurveTo(24, 14, 26, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-12, -12, 16, Math.PI, Math.PI * 1.6); ctx.stroke(); // hood
    ctx.beginPath(); ctx.moveTo(22, -12); ctx.lineTo(34, -30); ctx.stroke(); // handle
    ctx.fillStyle = "#485868";
    ctx.beginPath(); ctx.arc(-16, 24, 8, 0, Math.PI * 2); ctx.arc(16, 24, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Red-and-yellow tricycle nearby
    ctx.save();
    ctx.translate(515, 306);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.fillStyle = "#e8584a";
    ctx.beginPath(); ctx.arc(-16, 6, 8, 0, Math.PI * 2); ctx.arc(14, 6, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#f2c63e"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-16, 6); ctx.lineTo(-4, -10); ctx.lineTo(14, 6); ctx.moveTo(-4, -10); ctx.lineTo(-10, -18); ctx.stroke();
    ctx.restore();

    // Bean #4 setting food dish for 2 green grasshoppers + 3rd grasshopper chained to yellow-and-blue bug house + Bean #5 smiling!
    D.drawPea(ctx, 682, 256, 20, { armR: 0.45 });
    // Food dish
    ctx.fillStyle = "#f4f8fc"; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.ellipse(716, 282, 14, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // 2 hopping grasshoppers
    for (let g = 0; g < 2; g++) {
      const gx = 744 + g * 28, gy = 278 - Math.abs(Math.sin(t * 5 + g)) * 6;
      ctx.fillStyle = "#7ec43c"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(gx, gy, 10, 5, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(gx - 8, gy - 3, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Yellow-and-blue wooden bug house + 3rd grasshopper on leash
    ctx.save();
    ctx.translate(822, 252);
    ctx.fillStyle = "#f4d24a"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, -26, -8, 52, 38, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#5c8ed4";
    ctx.beginPath(); ctx.moveTo(-32, -8); ctx.lineTo(0, -32); ctx.lineTo(32, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3a4a5e";
    ctx.beginPath(); ctx.arc(0, 30, 12, Math.PI, 0); ctx.fill();
    // Leash & 3rd grasshopper
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-12, 26); ctx.quadraticCurveTo(-24, 34, -36, 28); ctx.stroke();
    ctx.fillStyle = "#7ec43c";
    ctx.beginPath(); ctx.ellipse(-42, 28, 9, 4.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Bean #5 standing & smiling
    D.drawPea(ctx, 898, 256, 20, { dir: -1, armL: -0.5, armR: 0.3 });

    // === BOTTOM ROW: ALL 5 beans sweeping, raking, and taking out trash! ===
    const sw = Math.sin(t * 6.5) * 0.22;
    // Fallen autumn leaves scattered along ground
    for (const [lx, ly, col] of [[118, 588, "#e6b84c"], [215, 594, "#d48c44"], [265, 586, "#e6b84c"], [375, 592, "#c8a248"], [555, 590, "#d48c44"], [662, 588, "#e6b84c"]]) {
      ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.ellipse(lx, ly, 8, 4, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Bean #1 sweeping with green leafy broom
    D.drawPea(ctx, 152, 545, 21, { armL: 0.3 + sw, armR: 0.5 + sw });
    ctx.save();
    ctx.translate(182, 552); ctx.rotate(-0.2 + sw);
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-10, -40); ctx.lineTo(8, 24); ctx.stroke();
    ctx.fillStyle = "#7ec440"; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.moveTo(8, 20); ctx.lineTo(-6, 44); ctx.lineTo(22, 42); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Bean #2 sweeping with small hand broom
    D.drawPea(ctx, 308, 548, 21, { armR: 0.55 - sw });
    ctx.save();
    ctx.translate(342, 568); ctx.rotate(0.2 - sw);
    ctx.fillStyle = "#e8c45e"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(-6, -12); ctx.lineTo(-12, 16); ctx.lineTo(12, 16); ctx.lineTo(6, -12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Bean #3 holding white-and-blue dustpan
    D.drawPea(ctx, 452, 548, 21, { dir: -1, armL: 0.5 });
    ctx.save();
    ctx.translate(415, 578);
    ctx.fillStyle = "#d8eaf8"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.moveTo(-16, 12); ctx.lineTo(14, 12); ctx.lineTo(10, -6); ctx.lineTo(-12, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Bean #4 lifting tall green curly-pronged rake (+ yellow-handled orange rake on ground!)
    D.drawPea(ctx, 608, 545, 21, { armL: -0.7, armR: -0.5 });
    ctx.save();
    ctx.translate(642, 530); ctx.rotate(0.18 + Math.sin(t * 4) * 0.1);
    ctx.strokeStyle = "#4d9030"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(0, 56); ctx.lineTo(0, -34); ctx.stroke();
    for (const dx of [-14, -5, 5, 14]) {
      ctx.beginPath(); ctx.moveTo(0, -24); ctx.quadraticCurveTo(dx, -34, dx, -48); ctx.stroke();
    }
    ctx.restore();
    // Orange rake lying on ground
    ctx.save();
    ctx.strokeStyle = "#e89838"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(525, 602); ctx.lineTo(590, 598); ctx.stroke();
    ctx.strokeStyle = "#e26830";
    ctx.beginPath(); ctx.moveTo(590, 590); ctx.lineTo(590, 606); ctx.stroke();
    ctx.restore();

    // Bean #5 standing on yellow wooden box lifting trash bag into ribbed blue trash can with open lid!
    ctx.save();
    // Yellow box
    ctx.fillStyle = "#f2cf46"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, 745, 558, 54, 42, 4); ctx.fill(); ctx.stroke();
    // Tied trash bag on ground
    ctx.fillStyle = "#f4f6fa";
    ctx.beginPath(); ctx.ellipse(718, 586, 18, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(714, 570); ctx.lineTo(718, 560); ctx.lineTo(724, 570); ctx.stroke();
    // Ribbed blue trash can with open lid
    ctx.fillStyle = "#5c8ed4";
    D.roundRect(ctx, 828, 522, 62, 78, 6); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(42,58,74,0.4)"; ctx.lineWidth = 1.6;
    for (let rx = 842; rx <= 876; rx += 11) {
      ctx.beginPath(); ctx.moveTo(rx, 528); ctx.lineTo(rx, 594); ctx.stroke();
    }
    // Open lid
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.fillStyle = "#4874b8";
    ctx.save(); ctx.translate(890, 522); ctx.rotate(0.85);
    D.roundRect(ctx, -64, -10, 66, 10, 4); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.restore();
    // Bean #5 on box
    const lift = Math.sin(t * 4.2) * 5;
    D.drawPea(ctx, 772, 522, 21, { armL: -0.9, armR: -0.9 });
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.ellipse(812, 498 - lift, 18, 15, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    D.drawCaption(ctx, text, W);
  };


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
// p06: 吃饱饭，上学校。
  SCENES.p06 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f8fafd", "#e0ecfa");

    // Soft sky-blue watercolor wash across top
    const topW = ctx.createLinearGradient(0, 0, 0, 185);
    topW.addColorStop(0, "rgba(135, 178, 234, 0.42)");
    topW.addColorStop(1, "rgba(135, 178, 234, 0)");
    ctx.fillStyle = topW;
    ctx.fillRect(0, 0, W, 185);

    // Curving light-blue garden path from bottom-left to upper-right lined with blue-purple stepping circles
    ctx.save();
    ctx.fillStyle = "rgba(162, 198, 240, 0.32)";
    ctx.beginPath();
    ctx.moveTo(0, 620);
    ctx.quadraticCurveTo(480, 600, 1000, 340);
    ctx.lineTo(1000, 520);
    ctx.quadraticCurveTo(540, 720, 0, 720);
    ctx.closePath();
    ctx.fill();
    // Blue-purple stepping circles along border
    ctx.fillStyle = "#8aa6dc"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    for (let i = 0; i < 14; i++) {
      const f = i / 13;
      const sx = 60 + f * 910;
      const sy = 640 - f * f * 240;
      ctx.beginPath(); ctx.ellipse(sx, sy, 14, 7, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // Ornate curly blue-purple iron garden fence at top-left
    ctx.save();
    ctx.strokeStyle = "#5c76b4"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(0, 142); ctx.lineTo(395, 142); ctx.moveTo(0, 232); ctx.lineTo(395, 232); ctx.stroke();
    for (let fx = 28; fx <= 380; fx += 58) {
      ctx.beginPath(); ctx.moveTo(fx, 130); ctx.lineTo(fx, 242); ctx.stroke();
      ctx.beginPath(); ctx.arc(fx + 29, 174, 16, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(fx + 29, 206, 11, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();

    // Mom Bean holding Baby Bean + 2 green grasshoppers hopping along dotted trails
    D.drawMom(ctx, 215, 345, 1.15, {
      dir: 1, apron: true, headscarf: true,
      armL: 0.25, armR: -0.95 + Math.sin(t * 5.5) * 0.28
    });
    D.drawBaby(ctx, 198, 336 + Math.sin(t * 4) * 2, 0.98, {});
    for (let g = 0; g < 2; g++) {
      const gx = 278 + g * 56 + Math.sin(t * 5 + g) * 5;
      const gy = 408 + g * 24 - Math.abs(Math.sin(t * 6 + g)) * 8;
      ctx.save();
      ctx.strokeStyle = "rgba(84,126,184,0.5)"; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(gx - 28, gy + 12); ctx.quadraticCurveTo(gx - 14, gy - 6, gx, gy); ctx.stroke();
      ctx.restore();
      ctx.fillStyle = "#7ec43c"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(gx, gy, 10, 5, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(gx + 8, gy - 4, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Bottom-left: ornate curly green plant stand with 3 blooming white/blue flower pots!
    ctx.save();
    ctx.translate(122, 565);
    ctx.strokeStyle = "#4d9034"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, 68); ctx.lineTo(0, -68);
    ctx.moveTo(-26, 68); ctx.quadraticCurveTo(0, 44, 26, 68);
    ctx.moveTo(0, -48); ctx.bezierCurveTo(-48, -68, -62, -26, -38, -14);
    ctx.moveTo(0, -20); ctx.bezierCurveTo(46, -42, 60, 0, 38, 12);
    ctx.stroke();
    // 3 flower pots with white/blue blooms
    for (const [px, py] of [[0, -76], [-42, -8], [40, 18]]) {
      ctx.fillStyle = "#d89c52"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(px - 14, py); ctx.lineTo(px - 10, py + 18); ctx.lineTo(px + 10, py + 18); ctx.lineTo(px + 14, py); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#88c644";
      ctx.beginPath(); ctx.ellipse(px - 8, py - 5, 8, 4, -0.4, 0, Math.PI * 2); ctx.ellipse(px + 8, py - 5, 8, 4, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e8f4ff";
      ctx.beginPath(); ctx.arc(px, py - 12, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#6c9ee0";
      ctx.beginPath(); ctx.arc(px, py - 12, 2.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // Center: ornate green-and-blue leafy street lamp with curly finial
    ctx.save();
    ctx.translate(425, 420);
    ctx.strokeStyle = "#488c34"; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.moveTo(0, 118); ctx.lineTo(0, -88); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-18, 118); ctx.quadraticCurveTo(0, 96, 18, 118); ctx.stroke();
    // Decorative leaves
    ctx.fillStyle = "#7ec440"; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.ellipse(-14, -22, 14, 6, -0.5, 0, Math.PI * 2); ctx.ellipse(14, -46, 14, 6, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Glowing blue-white lantern globe
    ctx.fillStyle = "#e4f2ff";
    ctx.beginPath(); ctx.arc(0, -104, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#5a96d8";
    ctx.beginPath(); ctx.moveTo(-22, -114); ctx.quadraticCurveTo(0, -138, 22, -114); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Dad Bean (glasses, brown briefcase, waving goodbye!) heading toward upper-right
    const dx = 700 + p * 75;
    D.drawDad(ctx, dx, 232, 1.12, {
      dir: -1, walk: t * 4.8, briefcase: true,
      armL: -1.15 + Math.sin(t * 6.2) * 0.3
    });

    // ALL 5 little green beans in blue caps & blue satchels trotting & waving goodbye!
    const peaStarts = [[495, 468], [595, 488], [692, 465], [785, 422], [855, 355]];
    for (let i = 0; i < 5; i++) {
      const px = peaStarts[i][0] + p * 52;
      const py = peaStarts[i][1] - p * 16 - Math.abs(Math.sin(t * 6.5 + i * 0.8)) * 9;
      D.drawPea(ctx, px, py, 21, {
        cap: true, capColor: "#5488c4",
        bag: true, bagColor: "#5488c4",
        legL: Math.sin(t * 6.5 + i) * 0.55,
        legR: -Math.sin(t * 6.5 + i) * 0.55,
        armL: -0.95 + Math.sin(t * 6.5 + i) * 0.35,
        armR: -0.55 - Math.sin(t * 6.5 + i) * 0.35
      });
    }

    D.drawCaption(ctx, text, W);
  };


// Shared helper: splashing blue-and-white fountain (p07, p08)
  function drawFountain(ctx, x, y, scale, t) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale || 1, scale || 1);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    // Basin
    ctx.fillStyle = "#e8f4fe";
    ctx.beginPath(); ctx.ellipse(0, 14, 46, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#88c2f4";
    ctx.beginPath(); ctx.ellipse(0, 12, 36, 12, 0, 0, Math.PI * 2); ctx.fill();
    // Center spout
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.moveTo(-10, 12); ctx.lineTo(-6, -12); ctx.lineTo(6, -12); ctx.lineTo(10, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Animated water arcs
    ctx.strokeStyle = "#5aa4ec"; ctx.lineWidth = 2.2;
    const sp = Math.sin(t * 6) * 3;
    for (const dir of [-1, 1]) {
      ctx.beginPath(); ctx.moveTo(0, -12); ctx.quadraticCurveTo(dir * 16, -34 + sp, dir * 28, 8); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -12); ctx.quadraticCurveTo(dir * 8, -26 - sp, dir * 15, 10); ctx.stroke();
    }
    ctx.restore();
  }

  // p07: 过马路，要小心，
  SCENES.p07 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f8fafd", "#e0ecfa");

    // Diagonal light-blue main road (lower-left to upper-right)
    ctx.save();
    ctx.fillStyle = "#cde0f6";
    ctx.beginPath();
    ctx.moveTo(0, 380); ctx.lineTo(1000, 95); ctx.lineTo(1000, 325); ctx.lineTo(0, 610); ctx.closePath();
    ctx.fill();
    // Dashed center lane
    ctx.strokeStyle = "rgba(255,255,255,0.85)"; ctx.lineWidth = 3; ctx.setLineDash([16, 14]);
    ctx.beginPath(); ctx.moveTo(0, 495); ctx.lineTo(1000, 210); ctx.stroke();
    ctx.setLineDash([]);
    // White scalloped sidewalk along bottom of road
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, 610); ctx.lineTo(1000, 325); ctx.lineTo(1000, 378); ctx.lineTo(0, 663); ctx.closePath();
    ctx.fill(); ctx.stroke();
    for (let i = 0; i < 20; i++) {
      const f = i / 19;
      const sx = f * 980 + 10, sy = 636 - f * 285;
      ctx.beginPath(); ctx.arc(sx, sy, 14, 0, Math.PI); ctx.stroke();
    }
    ctx.restore();

    // Top-left: white elevated track with white pea-pod bus carrying Dad Bean (glasses, waving) + green arrow sign!
    ctx.save();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 175); ctx.lineTo(360, 118); ctx.lineTo(360, 152); ctx.lineTo(0, 209); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Support pillars
    ctx.fillStyle = "#dce8f6";
    ctx.fillRect(68, 198, 18, 86); ctx.strokeRect(68, 198, 18, 86);
    ctx.fillRect(245, 170, 18, 80); ctx.strokeRect(245, 170, 18, 80);
    // White pea-pod bus with Dad waving
    const bx = 115 + p * 105, by = 138 - p * 16;
    ctx.save();
    ctx.translate(bx, by); ctx.rotate(-0.155);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, 56, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#dceeff";
    D.roundRect(ctx, -38, -14, 76, 16, 6); ctx.fill(); ctx.stroke();
    // Tiny Dad waving in window
    ctx.fillStyle = "#84c442";
    ctx.beginPath(); ctx.arc(6, -6, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(3, -7, 3, 0, Math.PI * 2); ctx.arc(9, -7, 3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#485868";
    ctx.beginPath(); ctx.arc(-30, 18, 8, 0, Math.PI * 2); ctx.arc(30, 18, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Green arrow sign
    ctx.fillStyle = "#7ec440"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(318, 108); ctx.lineTo(356, 102); ctx.lineTo(352, 92); ctx.lineTo(378, 106); ctx.lineTo(356, 124); ctx.lineTo(358, 114); ctx.lineTo(318, 120); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Vehicles on main diagonal road
    const carShift = p * 55;
    // 1. Green pea-pod car (left-mid)
    ctx.save(); ctx.translate(160 + carShift, 412 - carShift * 0.28); ctx.rotate(-0.27);
    drawPeaCar(ctx, 0, 0, 0.9, 1);
    ctx.restore();

    // 2. Blue-and-white car with green wheels
    ctx.save(); ctx.translate(340 + carShift * 0.8, 362 - carShift * 0.23); ctx.rotate(-0.27);
    ctx.fillStyle = "#6ca4e2"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, -38, -16, 76, 26, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(0, -14, 22, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#7ec440";
    ctx.beginPath(); ctx.arc(-22, 12, 9, 0, Math.PI * 2); ctx.arc(22, 12, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // 3. Yellow bean in green cap riding green leafy scooter
    ctx.save(); ctx.translate(478 + carShift * 0.7, 326 - carShift * 0.2); ctx.rotate(-0.27);
    ctx.fillStyle = "#7ec440"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(0, 8, 22, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(14, 6); ctx.lineTo(18, -14); ctx.stroke();
    ctx.fillStyle = "#485868";
    ctx.beginPath(); ctx.arc(-14, 15, 6, 0, Math.PI * 2); ctx.arc(14, 15, 6, 0, Math.PI * 2); ctx.fill();
    D.drawPea(ctx, -2, -10, 12, { color: "#f6d84e", cap: true, capColor: "#62aa36", noShadow: true, noLegs: true });
    ctx.restore();

    // 4. Yellow car on upper-right road
    ctx.save(); ctx.translate(825 - carShift * 0.6, 212 + carShift * 0.17); ctx.rotate(-0.27);
    ctx.fillStyle = "#f4cf46"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, -36, -14, 72, 24, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e8f4fe";
    ctx.beginPath(); ctx.arc(0, -12, 18, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#485868";
    ctx.beginPath(); ctx.arc(-20, 12, 8, 0, Math.PI * 2); ctx.arc(20, 12, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Tall green pod-shaped traffic police booth (two-eyed clock top + Bean Traffic Policeman!)
    ctx.save();
    ctx.translate(642, 232);
    ctx.fillStyle = "#78be3e"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    // Tall curved pod booth
    ctx.beginPath();
    ctx.moveTo(-28, 72); ctx.lineTo(-24, -46); ctx.quadraticCurveTo(0, -78, 24, -46); ctx.lineTo(28, 72); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Two-eyed clock top
    D.drawClock(ctx, -11, -50, 9, 0.5, -1.2, { face: "#ffffff" });
    D.drawClock(ctx, 11, -50, 9, 0.5, -1.2, { face: "#ffffff" });
    // Booth window + Bean Policeman (white peaked cap, blue/white striped shirt, waving white gloved hand!)
    ctx.fillStyle = "#eaf5ff";
    D.roundRect(ctx, -20, -28, 40, 44, 6); ctx.fill(); ctx.stroke();
    D.drawPea(ctx, 0, -6, 13, { noLegs: true, noShadow: true, cap: true, capColor: "#ffffff", armL: -1.1 + Math.sin(t * 5) * 0.25, armR: -0.3 });
    ctx.fillStyle = "#4874c4"; ctx.fillRect(-10, 6, 20, 10);
    ctx.restore();

    // On the white scalloped sidewalk: ALL 5 little green beans in blue caps & bags marching neatly in single file!
    for (let i = 0; i < 5; i++) {
      const f = 0.2 + i * 0.1 + p * 0.06;
      const px = f * 920;
      const py = 618 - f * 265 - Math.abs(Math.sin(t * 6.5 + i * 0.7)) * 6;
      D.drawPea(ctx, px, py, 16, {
        cap: true, capColor: "#5488c4", bag: true, bagColor: "#5488c4",
        legL: Math.sin(t * 6.5 + i) * 0.5, legR: -Math.sin(t * 6.5 + i) * 0.5
      });
    }
    // Tall purple eggplant pedestrian in blue pants on sidewalk
    ctx.save();
    ctx.translate(778, 370);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.fillStyle = "#5484c8";
    ctx.fillRect(-10, 10, 8, 22); ctx.strokeRect(-10, 10, 8, 22);
    ctx.fillRect(2, 10, 8, 22); ctx.strokeRect(2, 10, 8, 22);
    ctx.fillStyle = "#7b52a4";
    ctx.beginPath(); ctx.ellipse(0, -14, 16, 28, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#62aa36";
    ctx.beginPath(); ctx.moveTo(-12, -38); ctx.quadraticCurveTo(0, -52, 12, -38); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(-5, -20, 3, 0, Math.PI * 2); ctx.arc(5, -20, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-5, -20, 1.5, 0, Math.PI * 2); ctx.arc(5, -20, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // === BOTTOM FOREGROUND PLAZA ===
    // 1. White onion pedestrian with briefcase (bottom-left)
    ctx.save();
    ctx.translate(105, 625);
    ctx.fillStyle = "#f8f4e8"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.arc(0, 0, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#7ec440";
    ctx.beginPath(); ctx.moveTo(-4, -18); ctx.lineTo(-8, -32); ctx.moveTo(4, -18); ctx.lineTo(8, -32); ctx.stroke();
    ctx.fillStyle = "#485260"; ctx.fillRect(16, 2, 18, 13); ctx.strokeRect(16, 2, 18, 13);
    ctx.restore();

    // 2. Yellow bean sitting on green leafy bench reading newspaper + tiny green bug on leash!
    ctx.save();
    ctx.translate(270, 622);
    ctx.fillStyle = "#7ec440"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    D.roundRect(ctx, -46, 0, 92, 16, 6); ctx.fill(); ctx.stroke();
    D.roundRect(ctx, -42, -20, 84, 14, 5); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-36, 16); ctx.lineTo(-36, 30); ctx.moveTo(36, 16); ctx.lineTo(36, 30); ctx.stroke();
    D.drawPea(ctx, -8, -8, 15, { color: "#f6d84e", noShadow: true, noLegs: true, armL: 0.2, armR: 0.2 });
    // Open newspaper
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.moveTo(-22, -6); ctx.lineTo(-8, -12); ctx.lineTo(6, -6); ctx.lineTo(6, 10); ctx.lineTo(-8, 6); ctx.lineTo(-22, 10); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Little green bug on leash
    ctx.strokeStyle = INK; ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.moveTo(14, 8); ctx.quadraticCurveTo(34, 24, 52, 22); ctx.stroke();
    ctx.fillStyle = "#7ec43c";
    ctx.beginPath(); ctx.ellipse(58, 22, 8, 4, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // 3. Ornate green leafy bronze statue on pedestal surrounded by green-orb chain fence
    ctx.save();
    ctx.translate(485, 588);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    // Pedestal
    ctx.fillStyle = "#d8e4ec";
    D.roundRect(ctx, -28, 6, 56, 34, 4); ctx.fill(); ctx.stroke();
    // Leafy bronze statue
    ctx.fillStyle = "#5a9a48";
    ctx.beginPath(); ctx.ellipse(0, -18, 18, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-18, -24, 10, 5, -0.5, 0, Math.PI * 2); ctx.ellipse(18, -24, 10, 5, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Green-orb chain fence around pedestal
    ctx.strokeStyle = "#488636"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-48, 36); ctx.quadraticCurveTo(0, 48, 48, 36); ctx.stroke();
    ctx.fillStyle = "#7ec440";
    for (const fx of [-48, -16, 16, 48]) {
      ctx.beginPath(); ctx.arc(fx, 36, 5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // 4. Green lady bean in yellow sunhat & skirt with purse
    ctx.save();
    ctx.translate(652, 595);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    ctx.fillStyle = "#f4d24a";
    ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-22, 34); ctx.lineTo(22, 34); ctx.lineTo(14, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    D.drawPea(ctx, 0, -10, 15, { noLegs: true, noShadow: true });
    // Yellow sunhat
    ctx.fillStyle = "#f4d24a";
    ctx.beginPath(); ctx.ellipse(0, -24, 24, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -26, 11, Math.PI, 0); ctx.fill(); ctx.stroke();
    // Pink purse
    ctx.fillStyle = "#e8788c"; D.roundRect(ctx, 18, 6, 14, 12, 3); ctx.fill(); ctx.stroke();
    ctx.restore();

    // 5. White strawberry-dotted bean with green leaf umbrella & pink camera
    ctx.save();
    ctx.translate(760, 565);
    D.drawPea(ctx, 0, 18, 16, { color: "#fff8f0", noShadow: true });
    ctx.fillStyle = "#e85c6c";
    for (const [dx, dy] of [[-6, 14], [5, 16], [0, 24]]) {
      ctx.beginPath(); ctx.arc(dx, dy, 2, 0, Math.PI * 2); ctx.fill();
    }
    // Green leaf umbrella
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(14, 14); ctx.lineTo(14, -22); ctx.stroke();
    ctx.fillStyle = "#7cc440";
    ctx.beginPath(); ctx.arc(14, -22, 26, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Pink camera
    ctx.fillStyle = "#f28ca4"; D.roundRect(ctx, -20, 16, 14, 10, 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // 6. Splashing blue-and-white fountain at bottom-right
    drawFountain(ctx, 892, 608, 1.05, t);

    D.drawCaption(ctx, text, W);
  };

  // p08: 幼儿园，我来啦。
  SCENES.p08 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f8fafd", "#dfeafa");

    // Bird's-eye diagonal intersection (soft sky-blue roads)
    ctx.save();
    ctx.fillStyle = "#c8def6";
    // Main diagonal road (lower-left to upper-right)
    ctx.beginPath();
    ctx.moveTo(0, 260); ctx.lineTo(680, 0); ctx.lineTo(1000, 0); ctx.lineTo(1000, 160);
    ctx.lineTo(260, 720); ctx.lineTo(0, 720); ctx.closePath();
    ctx.fill();
    // Cross road (upper-left to lower-right)
    ctx.beginPath();
    ctx.moveTo(0, 120); ctx.lineTo(1000, 560); ctx.lineTo(1000, 720); ctx.lineTo(620, 720);
    ctx.lineTo(0, 320); ctx.closePath();
    ctx.fill();

    // Zebra crosswalk leading toward Kindergarten gate (top-right)
    ctx.fillStyle = "#ffffff";
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.translate(455 + i * 22, 315 + i * 16);
      ctx.rotate(-0.58);
      ctx.fillRect(-18, -5, 36, 10);
      ctx.restore();
    }
    ctx.restore();

    // Top-right: ORNATE KINDERGARTEN ENTRANCE (white arched building, curly blue-purple iron fence, green leafy vine archway gate, teacher welcoming!)
    ctx.save();
    // White kindergarten building
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, 735, 30, 245, 195, 10); ctx.fill(); ctx.stroke();
    // Colorful roof trim
    ctx.fillStyle = "#7ec440";
    ctx.beginPath(); ctx.moveTo(725, 42); ctx.lineTo(858, 8); ctx.lineTo(990, 42); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Arched windows
    ctx.fillStyle = "#dceeff";
    for (const wx of [770, 840, 910]) {
      ctx.beginPath(); ctx.arc(wx + 18, 95, 18, Math.PI, 0); ctx.lineTo(wx + 36, 138); ctx.lineTo(wx, 138); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    // Curly blue-purple iron fence around kindergarten
    ctx.strokeStyle = "#5c76b4"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(645, 225); ctx.lineTo(990, 365); ctx.moveTo(645, 265); ctx.lineTo(990, 405); ctx.stroke();
    for (let i = 0; i < 7; i++) {
      const fx = 665 + i * 48, fy = 232 + i * 19.5;
      ctx.beginPath(); ctx.moveTo(fx, fy - 6); ctx.lineTo(fx, fy + 44); ctx.stroke();
      ctx.beginPath(); ctx.arc(fx + 24, fy + 22, 11, 0, Math.PI * 2); ctx.stroke();
    }
    // Green leafy vine archway gate
    ctx.strokeStyle = "#4d9632"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(652, 265); ctx.lineTo(652, 172); ctx.arc(715, 172, 63, Math.PI, 0); ctx.lineTo(778, 265); ctx.stroke();
    // Colorful kindergarten sign on arch
    ctx.fillStyle = "#f4d24a"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    D.roundRect(ctx, 672, 112, 86, 26, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.font = "bold 14px 'PingFang SC', sans-serif"; ctx.textAlign = "center";
    ctx.fillText("幼儿园", 715, 130);
    // Welcoming yellow-green teacher at gate!
    D.drawTeacher(ctx, 738, 212, 0.72, { color: "#c8dc5e", dir: -1, armL: -0.9 + Math.sin(t * 5) * 0.25 });
    ctx.restore();

    // Tall green pea-pod traffic light pole (mid-left)
    ctx.save();
    ctx.translate(232, 290);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.fillStyle = "#7cc440";
    ctx.beginPath(); ctx.moveTo(-6, 75); ctx.lineTo(-5, -35); ctx.lineTo(5, -35); ctx.lineTo(6, 75); ctx.closePath(); ctx.fill(); ctx.stroke();
    D.roundRect(ctx, -16, -92, 32, 62, 14); ctx.fill(); ctx.stroke();
    const lightIdx = Math.floor(t) % 3;
    const cols = ["#e8584a", "#f4cf44", "#58c448"];
    for (let k = 0; k < 3; k++) {
      ctx.fillStyle = cols[k];
      ctx.globalAlpha = k === lightIdx ? 1 : 0.45;
      ctx.beginPath(); ctx.arc(0, -76 + k * 18, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    // Whimsical vegetable/bean vehicles on the diagonal roads!
    const mv = p * 42;
    // 1. White bubble car (top-left)
    ctx.save(); ctx.translate(155 + mv, 198 - mv * 0.4); ctx.rotate(-0.36);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, 36, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    D.drawPea(ctx, 0, -4, 10, { color: "#f6d84e", cap: true, capColor: "#62aa36", noLegs: true, noShadow: true });
    ctx.fillStyle = "#485868"; ctx.beginPath(); ctx.arc(-20, 16, 7, 0, Math.PI * 2); ctx.arc(20, 16, 7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // 2. Round green pumpkin car with yellow flower on roof
    ctx.save(); ctx.translate(385 + mv * 0.8, 132 - mv * 0.3); ctx.rotate(-0.36);
    ctx.fillStyle = "#78be3e"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 2, 34, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f4cf46"; ctx.beginPath(); ctx.arc(0, -22, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#485868"; ctx.beginPath(); ctx.arc(-18, 20, 7, 0, Math.PI * 2); ctx.arc(18, 20, 7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // 3. Long bumpy green pea-pod bus
    ctx.save(); ctx.translate(335 + mv * 0.7, 452 - mv * 0.45); ctx.rotate(-0.55);
    ctx.fillStyle = "#88cc44"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.ellipse(0, 0, 68, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e4f4ff";
    for (const wx of [-36, -12, 12, 36]) {
      ctx.beginPath(); ctx.arc(wx, -4, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = "#485868";
    ctx.beginPath(); ctx.arc(-40, 18, 8, 0, Math.PI * 2); ctx.arc(40, 18, 8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // 4. White-and-green cabbage bus (lower-center-right)
    ctx.save(); ctx.translate(648 - mv * 0.7, 502 - mv * 0.3); ctx.rotate(0.42);
    ctx.fillStyle = "#eef8e6"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, -46, -22, 92, 36, 14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#84c442";
    ctx.beginPath(); ctx.arc(-28, -22, 14, Math.PI, 0); ctx.arc(0, -22, 16, Math.PI, 0); ctx.arc(28, -22, 14, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#485868"; ctx.beginPath(); ctx.arc(-28, 16, 8, 0, Math.PI * 2); ctx.arc(28, 16, 8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // 5. Green motorcycle with helmeted bean rider
    ctx.save(); ctx.translate(540 + mv, 598 + mv * 0.3); ctx.rotate(0.35);
    ctx.fillStyle = "#6cb23c"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    D.roundRect(ctx, -20, -4, 40, 14, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#485868"; ctx.beginPath(); ctx.arc(-16, 12, 7, 0, Math.PI * 2); ctx.arc(16, 12, 7, 0, Math.PI * 2); ctx.fill();
    D.drawPea(ctx, -2, -16, 11, { cap: true, capColor: "#ffffff", noLegs: true, noShadow: true });
    ctx.restore();

    // 6. White mushroom/bell car (bottom-right)
    ctx.save(); ctx.translate(855 - mv * 0.6, 612 - mv * 0.25); ctx.rotate(0.4);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, -6, 28, Math.PI, 0); ctx.lineTo(28, 12); ctx.lineTo(-28, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f28ca4"; ctx.beginPath(); ctx.arc(-10, -16, 4, 0, Math.PI * 2); ctx.arc(8, -18, 4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#485868"; ctx.beginPath(); ctx.arc(-16, 15, 7, 0, Math.PI * 2); ctx.arc(16, 15, 7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Bottom-left splashing fountain
    drawFountain(ctx, 118, 612, 1.0, t);

    // Pedestrians & 5 little green beans + multicolored classmates in blue caps crossing toward Kindergarten!
    const crossingBeans = [
      [488, 342, "#89cc44"], [526, 315, "#89cc44"], [562, 290, "#89cc44"],
      [598, 268, "#89cc44"], [632, 248, "#89cc44"],
      [448, 372, "#f6d84e"], [568, 348, "#a8744c"], [612, 326, "#f6f2e8"]
    ];
    for (let i = 0; i < crossingBeans.length; i++) {
      const [bx, by, col] = crossingBeans[i];
      const step = Math.abs(Math.sin(t * 6.5 + i)) * 6;
      D.drawPea(ctx, bx + p * 26, by - p * 18 - step, 14, {
        color: col, cap: true, capColor: "#5488c4", bag: i < 5, bagColor: "#5488c4",
        legL: Math.sin(t * 6.5 + i) * 0.5, legR: -Math.sin(t * 6.5 + i) * 0.5
      });
    }
    // Grandpa bean with cane & blue hat (left sidewalk)
    D.drawPea(ctx, 162, 468, 16, { color: "#e8e4d8", cap: true, capColor: "#5484c4" });
    ctx.strokeStyle = "#8a5c32"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(182, 468); ctx.lineTo(186, 495); ctx.stroke();

    D.drawCaption(ctx, text, W);
  };

  // p09: 幼儿园里朋友多，
  SCENES.p09 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f8fafc", "#fef6d6");

    // Warm yellow top wall with TWO arched alcoves (green & red dotted trim)
    ctx.fillStyle = "#fce478";
    ctx.fillRect(0, 0, W, 248);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 248); ctx.lineTo(W, 248); ctx.stroke();

    for (const [ax, isLeft] of [[250, true], [750, false]]) {
      ctx.save();
      ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(ax - 175, 248); ctx.lineTo(ax - 175, 165); ctx.arc(ax, 165, 175, Math.PI, 0); ctx.lineTo(ax + 175, 248); ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Green & red dotted arch trim
      for (let d = 0; d < 15; d++) {
        const ang = Math.PI + (d / 14) * Math.PI;
        ctx.fillStyle = d % 2 === 0 ? "#6ec040" : "#e86452";
        ctx.beginPath(); ctx.arc(ax + Math.cos(ang) * 184, 165 + Math.sin(ang) * 184, 4, 0, Math.PI * 2); ctx.fill();
      }
      if (isLeft) {
        // Curved row of white/orange cubby lockers with blue kindergarten caps neatly on top!
        for (let k = 0; k < 6; k++) {
          const lx = ax - 148 + k * 49;
          ctx.fillStyle = k % 2 === 0 ? "#ffffff" : "#f8c672";
          D.roundRect(ctx, lx, 168, 44, 76, 4); ctx.fill(); ctx.stroke();
          // Blue cap sitting on top
          ctx.fillStyle = "#5488c4";
          ctx.beginPath(); ctx.arc(lx + 22, 166, 12, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
        }
      } else {
        // Curved row of white miniature sinks / cubbies
        for (let k = 0; k < 6; k++) {
          const lx = ax - 148 + k * 49;
          ctx.fillStyle = "#eef6fc";
          D.roundRect(ctx, lx, 184, 44, 60, 4); ctx.fill(); ctx.stroke();
          ctx.fillStyle = "#ffffff";
          ctx.beginPath(); ctx.ellipse(lx + 22, 186, 16, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      }
      ctx.restore();
    }

    // Geometric circular/checkered floor (big yellow ring, soft blue rings, white & light-green wedges!)
    ctx.save();
    const cx = 500, cy = 485;
    ctx.beginPath(); ctx.rect(0, 248, W, H - 248); ctx.clip();
    ctx.fillStyle = "#dcebf8"; ctx.fillRect(0, 248, W, H - 248);
    // Light-green & white floor wedges
    for (let w = 0; w < 12; w++) {
      ctx.fillStyle = w % 2 === 0 ? "rgba(255,255,255,0.65)" : "rgba(182,226,152,0.35)";
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.arc(cx, cy, 480, (w / 12) * Math.PI * 2, ((w + 1) / 12) * Math.PI * 2);
      ctx.closePath(); ctx.fill();
    }
    // Big warm-yellow circle-dance ring
    ctx.fillStyle = "#fce478"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(cx, cy, 225, 138, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e6f2fc";
    ctx.beginPath(); ctx.ellipse(cx, cy, 132, 78, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Left: tiered circular green-and-yellow reading table with tall green two-eyed clock on top!
    ctx.save();
    ctx.translate(148, 392);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.fillStyle = "#88ca44";
    ctx.beginPath(); ctx.ellipse(0, 32, 74, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fce26a";
    ctx.beginPath(); ctx.ellipse(0, 6, 48, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Tall green two-eyed clock on top
    ctx.fillStyle = "#78be3e";
    D.roundRect(ctx, -18, -56, 36, 62, 14); ctx.fill(); ctx.stroke();
    D.drawClock(ctx, -8, -36, 9, 1.0, -0.8, { face: "#ffffff" });
    D.drawClock(ctx, 8, -36, 9, 1.0, -0.8, { face: "#ffffff" });
    ctx.restore();

    // Bottom-left: green flower-shaped table with little chairs!
    ctx.save();
    ctx.translate(155, 598);
    ctx.fillStyle = "#88ca44"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    for (let k = 0; k < 6; k++) {
      const a = (k / 6) * Math.PI * 2;
      ctx.beginPath(); ctx.arc(Math.cos(a) * 32, Math.sin(a) * 18, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = "#fce26a";
    ctx.beginPath(); ctx.ellipse(0, 0, 22, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Bottom-right: curved yellow-and-orange scalloped bookshelves packed with colorful books + little green bean reading on floor!
    ctx.save();
    ctx.translate(845, 565);
    ctx.fillStyle = "#f4b848"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, -95, -52, 190, 108, 18); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fff8dc";
    D.roundRect(ctx, -82, -38, 164, 34, 6); ctx.fill(); ctx.stroke();
    D.roundRect(ctx, -82, 8, 164, 34, 6); ctx.fill(); ctx.stroke();
    const bCols = ["#e85c52", "#5488c4", "#7cc440", "#f4cf44", "#a86cc4", "#f08c44"];
    for (let r = 0; r < 2; r++) {
      for (let b = 0; b < 11; b++) {
        ctx.fillStyle = bCols[(b + r * 3) % bCols.length];
        ctx.fillRect(-76 + b * 14, -34 + r * 46, 11, 28);
        ctx.strokeRect(-76 + b * 14, -34 + r * 46, 11, 28);
      }
    }
    ctx.restore();
    // Little green bean sitting on floor reading an open book
    D.drawPea(ctx, 732, 620, 17, { noLegs: true, armL: 0.4, armR: 0.4 });
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.moveTo(712, 636); ctx.lineTo(732, 630); ctx.lineTo(752, 636); ctx.lineTo(748, 650); ctx.lineTo(732, 644); ctx.lineTo(716, 650); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Center: Hand-in-hand circle dance on the yellow ring (tall yellow-green teacher + 11 multicolored beans!)
    const ringColors = [
      "#89cc44", "#f6d84e", "#89cc44", "#f5f2e8", "#e86858", "#89cc44",
      "#a8744c", "#484e58", "#89cc44", "#f6d84e", "#89cc44"
    ];
    const items = [{ type: "teacher", ang: -Math.PI * 0.5 + t * 0.42 }];
    for (let i = 0; i < 11; i++) {
      items.push({ type: "pea", color: ringColors[i], idx: i, ang: -Math.PI * 0.5 + ((i + 1) / 12) * Math.PI * 2 + t * 0.42 });
    }
    items.sort((a, b) => Math.sin(a.ang) - Math.sin(b.ang));
    for (const it of items) {
      const ix = cx + Math.cos(it.ang) * 185;
      const iy = cy + Math.sin(it.ang) * 108 - Math.abs(Math.sin(t * 5.2 + it.ang)) * 7;
      if (it.type === "teacher") {
        D.drawTeacher(ctx, ix, iy - 24, 0.85, { color: "#c8dc5e", walk: t * 5, armL: -0.25, armR: 0.25 });
      } else {
        D.drawPea(ctx, ix, iy, 17, {
          color: it.color,
          armL: -0.2, armR: -0.2,
          legL: Math.sin(t * 5.5 + it.idx) * 0.45,
          legR: -Math.sin(t * 5.5 + it.idx) * 0.45
        });
      }
    }

    D.drawCaption(ctx, text, W);
  };

  // p10: 老师漂亮又可爱。
  SCENES.p10 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f8fafc", "#fef6d6");

    // Warm yellow top wall + 2 arched windows showing outdoor trees/sky
    ctx.fillStyle = "#fce478";
    ctx.fillRect(0, 0, W, 240);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 240); ctx.lineTo(W, 240); ctx.stroke();

    for (const wx of [185, 455]) {
      ctx.save();
      ctx.fillStyle = "#cfe8fc"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(wx - 95, 215); ctx.lineTo(wx - 95, 130); ctx.arc(wx, 130, 95, Math.PI, 0); ctx.lineTo(wx + 95, 215); ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Outdoor trees visible through window
      ctx.fillStyle = "#7ec440";
      ctx.beginPath(); ctx.arc(wx - 35, 178, 28, 0, Math.PI * 2); ctx.arc(wx + 32, 184, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Dotted trim
      for (let d = 0; d < 11; d++) {
        const ang = Math.PI + (d / 10) * Math.PI;
        ctx.fillStyle = d % 2 === 0 ? "#6ec040" : "#e86452";
        ctx.beginPath(); ctx.arc(wx + Math.cos(ang) * 104, 130 + Math.sin(ang) * 104, 3.5, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    // Curly purple iron railing below windows
    ctx.strokeStyle = "#7a5ca8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(40, 222); ctx.lineTo(575, 222); ctx.stroke();
    for (let rx = 60; rx <= 560; rx += 36) {
      ctx.beginPath(); ctx.arc(rx, 232, 8, 0, Math.PI * 2); ctx.stroke();
    }

    // Geometric floor
    ctx.fillStyle = "#dcebf8"; ctx.fillRect(0, 240, W, H - 240);
    // Warm yellow/white rug at bottom-left for storytelling
    ctx.fillStyle = "#fff4c2"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(265, 525, 225, 135, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Blue semicircle audience mat at upper-right
    ctx.fillStyle = "#b8d6f4";
    ctx.beginPath(); ctx.ellipse(735, 365, 215, 105, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Upper-right: GRAND DOTTED-ARCH PUPPET STAGE with yellow-tan teacher & 2 hand puppets + scalloped curtain skirt!
    ctx.save();
    ctx.translate(745, 205);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(-155, 85); ctx.lineTo(-155, -25); ctx.arc(0, -25, 155, Math.PI, 0); ctx.lineTo(155, 85); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Dotted arch trim
    for (let d = 0; d < 15; d++) {
      const ang = Math.PI + (d / 14) * Math.PI;
      ctx.fillStyle = d % 2 === 0 ? "#6ec040" : "#e86452";
      ctx.beginPath(); ctx.arc(Math.cos(ang) * 164, -25 + Math.sin(ang) * 164, 4, 0, Math.PI * 2); ctx.fill();
    }
    // Stage interior backdrop
    ctx.fillStyle = "#e8f4fe";
    D.roundRect(ctx, -118, -86, 236, 118, 12); ctx.fill(); ctx.stroke();
    // Yellow-tan teacher performing with TWO colorful hand puppets!
    D.drawTeacher(ctx, 0, -14, 0.72, { color: "#e8d268", armL: -1.1 + Math.sin(t * 6) * 0.25, armR: -1.1 - Math.sin(t * 6) * 0.25 });
    // Left red puppet & right green puppet with cute faces!
    const pyL = -46 + Math.sin(t * 7) * 5, pyR = -46 - Math.sin(t * 7) * 5;
    D.drawPea(ctx, -44, pyL, 13, { color: "#e85c52", noLegs: true, noArms: true, noShadow: true });
    D.drawPea(ctx, 44, pyR, 13, { color: "#7cc440", noLegs: true, noArms: true, noShadow: true });
    // White-and-green scalloped curtain skirt with pinned drawings below stage!
    ctx.fillStyle = "#88ca44";
    D.roundRect(ctx, -145, 28, 290, 56, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    for (let k = 0; k < 5; k++) {
      ctx.fillRect(-124 + k * 54, 38, 36, 32); ctx.strokeRect(-124 + k * 54, 38, 36, 32);
    }
    ctx.restore();

    // 11 multicolored beans sitting on the blue semicircle clapping!
    const audCols = ["#89cc44", "#f6d84e", "#e86858", "#f5f2e8", "#89cc44", "#a8744c", "#484e58", "#89cc44", "#f6d84e", "#89cc44", "#e86858"];
    for (let i = 0; i < 11; i++) {
      const row = i < 6 ? 0 : 1;
      const col = row === 0 ? i : i - 6;
      const ax = 595 + col * 52 + row * 26;
      const ay = 342 + row * 48 - Math.abs(Math.sin(t * 6 + i)) * 5;
      D.drawPea(ctx, ax, ay, 15, { color: audCols[i], noLegs: true, armL: -0.7 + Math.sin(t * 8 + i) * 0.2, armR: -0.7 + Math.sin(t * 8 + i) * 0.2 });
    }

    // Bottom-left: Green leafy-haired teacher with kamishibai picture-story easel + 8 multicolored beans!
    D.drawTeacher(ctx, 132, 468, 0.92, { color: "#88c440", dir: 1, armR: -0.5 + Math.sin(t * 3) * 0.15 });
    // Wooden story easel
    ctx.save();
    ctx.translate(222, 472);
    ctx.strokeStyle = "#8a5a30"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-26, 48); ctx.lineTo(0, -45); ctx.lineTo(26, 48); ctx.stroke();
    ctx.fillStyle = "#d89c4e"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, -44, -36, 88, 66, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    D.roundRect(ctx, -35, -27, 70, 48, 3); ctx.fill(); ctx.stroke();
    // Little picture on story card (sun + green hill + bean)
    ctx.fillStyle = "#f4cf44"; ctx.beginPath(); ctx.arc(18, -14, 7, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#88ca44"; ctx.beginPath(); ctx.arc(-6, 18, 22, Math.PI, 0); ctx.fill();
    ctx.restore();

    const stCols = ["#89cc44", "#f6d84e", "#f5f2e8", "#a8744c", "#89cc44", "#e86858", "#484e58", "#89cc44"];
    for (let i = 0; i < 8; i++) {
      const r = i < 4 ? 0 : 1;
      const c = i % 4;
      D.drawPea(ctx, 295 + c * 48 - r * 20, 520 + r * 54, 15, { color: stCols[i], dir: -1, noLegs: true });
    }

    // Bottom-right: RICH TOY CORNER (blocks box, stacking rings, mini basketball hoop, stuffed tiger, striped ball, flags!)
    ctx.save();
    ctx.translate(765, 572);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    // Wooden blocks box
    ctx.fillStyle = "#e6b462"; D.roundRect(ctx, -110, 12, 76, 46, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e85c52"; ctx.fillRect(-100, -4, 18, 18); ctx.strokeRect(-100, -4, 18, 18);
    ctx.fillStyle = "#5488c4"; ctx.fillRect(-78, -8, 18, 22); ctx.strokeRect(-78, -8, 18, 22);
    ctx.fillStyle = "#7cc440"; ctx.fillRect(-56, -2, 16, 16); ctx.strokeRect(-56, -2, 16, 16);
    // Colorful stacking rings
    const rCols = ["#e85c52", "#f4cf44", "#7cc440", "#5488c4"];
    for (let k = 0; k < 4; k++) {
      ctx.fillStyle = rCols[k];
      ctx.beginPath(); ctx.ellipse(-2, 48 - k * 10, 20 - k * 3.5, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Striped beach ball
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(62, 42, 18, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e85c52"; ctx.beginPath(); ctx.arc(62, 42, 18, -0.5, 0.8); ctx.lineTo(62, 42); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#5488c4"; ctx.beginPath(); ctx.arc(62, 42, 18, 2.2, 3.5); ctx.lineTo(62, 42); ctx.closePath(); ctx.fill();
    // Stuffed yellow tiger
    ctx.fillStyle = "#f4b444";
    ctx.beginPath(); ctx.ellipse(122, 36, 18, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(122, 16, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Mini basketball hoop
    ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(165, 62); ctx.lineTo(165, -45); ctx.stroke();
    ctx.fillStyle = "#ffffff"; D.roundRect(ctx, 140, -68, 48, 34, 4); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#e85c52"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(164, -36, 14, 5, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p11: 高高兴兴吃午饭，
  SCENES.p11 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f8fafd", "#e4eef9");

    // Sweeping blue-and-purple curved rainbow band across top!
    ctx.save();
    const bands = [
      ["#7ca4e2", 145], ["#9c8ad8", 122], ["#b8d8f6", 102]
    ];
    for (const [col, h] of bands) {
      ctx.fillStyle = col; ctx.globalAlpha = 0.35;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(W, 0); ctx.lineTo(W, h); ctx.quadraticCurveTo(W * 0.5, h + 58, 0, h); ctx.closePath(); ctx.fill();
    }
    ctx.restore();

    // 5 bright yellow peanut/donut tables with round center holes + ~22 multicolored beans!
    const tables = [
      [225, 255, 0.92], [535, 240, 0.92],
      [205, 455, 0.98], [525, 445, 0.98],
      [355, 605, 0.95]
    ];
    const seatCols = ["#89cc44", "#f6d84e", "#e86858", "#f5f2e8", "#a8744c", "#484e58"];
    for (let ti = 0; ti < tables.length; ti++) {
      const [tx, ty, ts] = tables[ti];
      // Back beans
      for (let b = 0; b < 5; b++) {
        const ang = -Math.PI * 0.88 + (b / 4) * Math.PI * 1.76;
        if (Math.sin(ang) < 0) {
          D.drawPea(ctx, tx + Math.cos(ang) * 96 * ts, ty + Math.sin(ang) * 52 * ts - 8, 14, {
            color: seatCols[(ti * 3 + b) % seatCols.length], noLegs: true, noShadow: true,
            armL: -0.3 + Math.sin(t * 6 + b) * 0.2, armR: -0.3
          });
        }
      }
      // Yellow donut table
      ctx.save();
      ctx.translate(tx, ty); ctx.scale(ts, ts);
      ctx.fillStyle = "#fce058"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
      ctx.beginPath(); ctx.ellipse(0, 0, 96, 48, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Center hole
      ctx.fillStyle = "#edf3fa";
      ctx.beginPath(); ctx.ellipse(0, 0, 26, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Plates around table
      ctx.fillStyle = "#ffffff";
      for (let b = 0; b < 5; b++) {
        const ang = -Math.PI * 0.88 + (b / 4) * Math.PI * 1.76;
        ctx.beginPath(); ctx.ellipse(Math.cos(ang) * 62, Math.sin(ang) * 30, 12, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.restore();
      // Front beans
      for (let b = 0; b < 5; b++) {
        const ang = -Math.PI * 0.88 + (b / 4) * Math.PI * 1.76;
        if (Math.sin(ang) >= 0) {
          D.drawPea(ctx, tx + Math.cos(ang) * 96 * ts, ty + Math.sin(ang) * 52 * ts + 4, 14, {
            color: seatCols[(ti * 3 + b) % seatCols.length], noLegs: true,
            armL: -0.3 + Math.sin(t * 6 + b) * 0.2, armR: -0.3
          });
        }
      }
    }

    // 3 teachers serving!
    // 1. Left yellow teacher carrying bowl of golden buns
    D.drawTeacher(ctx, 76, 335, 0.85, { color: "#e8d268", dir: 1, armR: -0.3 });
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.arc(108, 336, 18, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f4c248";
    ctx.beginPath(); ctx.arc(100, 334, 6, 0, Math.PI * 2); ctx.arc(112, 332, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // 2. Upper-right yellow teacher carrying green soup pot
    D.drawTeacher(ctx, 765, 245, 0.85, { color: "#c8dc5e", dir: -1, armL: -0.3 });
    ctx.fillStyle = "#78be3e"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    D.roundRect(ctx, 706, 232, 36, 24, 6); ctx.fill(); ctx.stroke();
    D.drawSteam(ctx, 724, 228, t, 3);

    // 3. Lower-right green teacher pushing ornate wire serving cart with steaming white soup tureen & ladle!
    const cartX = 768 - p * 22;
    D.drawTeacher(ctx, cartX + 72, 412, 0.88, { color: "#88c440", dir: -1, walk: t * 3.5, armL: 0.2 });
    ctx.save();
    ctx.translate(cartX, 435);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.fillStyle = "#ffffff";
    D.roundRect(ctx, -46, -12, 92, 12, 4); ctx.fill(); ctx.stroke();
    D.roundRect(ctx, -42, 22, 84, 10, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-40, 40); ctx.moveTo(40, 0); ctx.lineTo(40, 40); ctx.stroke();
    ctx.fillStyle = "#485868"; ctx.beginPath(); ctx.arc(-36, 44, 7, 0, Math.PI * 2); ctx.arc(36, 44, 7, 0, Math.PI * 2); ctx.fill();
    // Steaming white soup tureen & ladle
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.ellipse(0, -24, 26, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, -34); ctx.lineTo(28, -54); ctx.stroke();
    D.drawSteam(ctx, 0, -44, t, 3);
    ctx.restore();

    // Bottom-right foreground: yellow serving table with white teapot (leafy green lid) + cluster of white milk cups!
    ctx.save();
    ctx.translate(822, 608);
    ctx.fillStyle = "#fce058"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.ellipse(0, 12, 118, 46, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // White teapot with green leafy lid
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.ellipse(-42, -8, 24, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-66, -8); ctx.quadraticCurveTo(-82, -16, -78, -28); ctx.stroke(); // spout
    ctx.beginPath(); ctx.arc(-18, -8, 12, -Math.PI * 0.5, Math.PI * 0.5); ctx.stroke(); // handle
    ctx.fillStyle = "#7cc440";
    ctx.beginPath(); ctx.ellipse(-42, -28, 12, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Cluster of white milk cups
    ctx.fillStyle = "#ffffff";
    for (const [cx, cy] of [[12, -10], [38, -6], [62, -12], [24, 12], [52, 14], [78, 8]]) {
      D.roundRect(ctx, cx - 9, cy - 12, 18, 20, 3); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p12: 安安静静睡午觉。
  SCENES.p12 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#d8e2f6", "#c4d2f0");

    // Sweeping green/blue/purple wavy rainbow stripes along bottom & top-left!
    ctx.save();
    const waveCols = ["#82c464", "#7caee8", "#9a82d2"];
    for (let w = 0; w < 3; w++) {
      ctx.fillStyle = waveCols[w]; ctx.globalAlpha = 0.42;
      ctx.beginPath();
      ctx.moveTo(0, 625 + w * 26);
      ctx.bezierCurveTo(280, 585 + w * 26, 620, 675 + w * 22, W, 610 + w * 24);
      ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Left wall: pleated green-and-white patterned curtains with scalloped bottom + green pedestal clock + white wall sink!
    ctx.save();
    ctx.fillStyle = "#eef8e8"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(155, 0); ctx.lineTo(145, 345);
    for (let sx = 145; sx >= 0; sx -= 24) ctx.quadraticCurveTo(sx - 12, 362, sx - 24, 345);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#78be42"; ctx.lineWidth = 3;
    for (let px = 22; px < 145; px += 24) {
      ctx.beginPath(); ctx.moveTo(px, 0); ctx.lineTo(px - 4, 342); ctx.stroke();
    }
    // Cute green pedestal clock on curly stand
    ctx.strokeStyle = INK; ctx.lineWidth = 2; ctx.fillStyle = "#84c442";
    ctx.beginPath(); ctx.moveTo(108, 455); ctx.lineTo(108, 520); ctx.moveTo(86, 520); ctx.quadraticCurveTo(108, 502, 130, 520); ctx.stroke();
    D.drawClock(ctx, 108, 430, 24, 0.35, -Math.PI * 0.5, { face: "#ffffff", rim: "#7cc440" });
    // White wall sink below-left
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.moveTo(26, 558); ctx.lineTo(86, 558); ctx.quadraticCurveTo(80, 588, 56, 590); ctx.quadraticCurveTo(32, 588, 26, 558); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // 13 multicolored little beans sleeping cozily on yellow mats under varied white/green patterned quilts!
    const sleepers = [
      [275, 225, "#89cc44", "dots"], [415, 215, "#f6d84e", "stripes"], [555, 220, "#f5f2e8", "waves"], [695, 225, "#89cc44", "dots"], [835, 232, "#e86858", "stripes"],
      [248, 355, "#a8744c", "waves"], [388, 348, "#89cc44", "dots"], [528, 352, "#484e58", "stripes"], [668, 355, "#89cc44", "waves"], [808, 362, "#f6d84e", "dots"],
      [285, 495, "#89cc44", "stripes"], [435, 488, "#f5f2e8", "dots"], [585, 495, "#89cc44", "waves"]
    ];
    for (let i = 0; i < sleepers.length; i++) {
      const [sx, sy, col, pat] = sleepers[i];
      const breathe = Math.sin(t * 2.2 + i) * 1.8;
      ctx.save();
      ctx.translate(sx, sy);
      // Yellow sleeping mat
      ctx.fillStyle = "#fce268"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
      D.roundRect(ctx, -44, -22, 88, 48, 8); ctx.fill(); ctx.stroke();
      // White pillow
      ctx.fillStyle = "#ffffff";
      D.roundRect(ctx, -36, -15, 26, 32, 6); ctx.fill(); ctx.stroke();
      // Sleeping bean head
      D.drawPea(ctx, -20, 0, 14, { color: col, sleep: true, noLegs: true, noArms: true, noShadow: true });
      // Varied white/green patterned quilt
      ctx.fillStyle = "#f4fbf0";
      D.roundRect(ctx, -10, -16 - breathe * 0.5, 50, 36 + breathe, 8); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#7cc440"; ctx.fillStyle = "#7cc440"; ctx.lineWidth = 1.5;
      if (pat === "dots") {
        for (const [dx, dy] of [[4, -6], [22, -6], [13, 6], [30, 8]]) {
          ctx.beginPath(); ctx.arc(dx, dy, 2.5, 0, Math.PI * 2); ctx.fill();
        }
      } else if (pat === "stripes") {
        for (let lx = 2; lx <= 32; lx += 10) {
          ctx.beginPath(); ctx.moveTo(lx, -14); ctx.lineTo(lx, 18); ctx.stroke();
        }
      } else {
        ctx.beginPath(); ctx.moveTo(-4, -4); ctx.quadraticCurveTo(10, -10, 22, -4); ctx.quadraticCurveTo(32, 2, 38, -4); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(-4, 8); ctx.quadraticCurveTo(10, 2, 22, 8); ctx.quadraticCurveTo(32, 14, 38, 8); ctx.stroke();
      }
      ctx.restore();
    }
    D.drawZzz(ctx, 455, 195, t);
    D.drawZzz(ctx, 685, 335, t + 1.2);

    // Tiny white toy elephant near top-center
    ctx.save();
    ctx.translate(486, 152);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(0, 4, 14, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-12, 0, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-18, 2); ctx.quadraticCurveTo(-24, 12, -16, 14); ctx.stroke();
    ctx.restore();

    // TWO teachers gently tucking blankets (sage-green upper-left, bright-green lower-right)!
    D.drawTeacher(ctx, 198, 248, 0.78, { color: "#a8c872", dir: 1, armR: 0.45 + Math.sin(t * 2) * 0.1 });
    D.drawTeacher(ctx, 718, 492, 0.82, { color: "#84c442", dir: -1, armL: 0.45 - Math.sin(t * 2) * 0.1 });

    // Bottom-right foreground: low green wavy table with stacked white plates, green jar, cup of spoons & red-spotted mushroom nightlight!
    ctx.save();
    ctx.translate(838, 608);
    ctx.fillStyle = "#88ca44"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, -108, 0, 216, 46, 14); ctx.fill(); ctx.stroke();
    // Stacked white plates
    ctx.fillStyle = "#ffffff";
    for (let k = 0; k < 3; k++) {
      ctx.beginPath(); ctx.ellipse(-68, -2 - k * 6, 22, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Green jar + cup of spoons
    ctx.fillStyle = "#78be3e"; D.roundRect(ctx, -32, -26, 22, 26, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff"; D.roundRect(ctx, 2, -22, 18, 22, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(7, -22); ctx.lineTo(5, -36); ctx.moveTo(14, -22); ctx.lineTo(17, -36); ctx.stroke();
    // Red-spotted mushroom nightlight with soft warm glow!
    const glow = ctx.createRadialGradient(62, -28, 4, 62, -28, 46);
    glow.addColorStop(0, "rgba(255, 232, 140, 0.55)");
    glow.addColorStop(1, "rgba(255, 232, 140, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(62, -28, 46, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#fff8dc"; D.roundRect(ctx, 54, -20, 16, 22, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e8584a";
    ctx.beginPath(); ctx.arc(62, -20, 24, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    for (const [mx, my] of [[52, -30], [64, -36], [74, -28]]) {
      ctx.beginPath(); ctx.arc(mx, my, 3.8, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

})();
