// Scenes: p13 .. p24 + ending card (faithful to Kako Satoshi's 《小豆子的一天》)
(function () {
  const D = window.DRAW;
  const INK = D.INK;
  const SCENES = (window.SCENES = window.SCENES || {});

  // p13: 睡醒觉，荡秋千，玩滑水……
  SCENES.p13 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#ebf2f9", "#f4f8fc");

    // 1. Pea-pod swing frame on top-left swinging high!
    ctx.save();
    ctx.strokeStyle = "#48689c"; ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(95, 360); ctx.lineTo(145, 165); ctx.lineTo(195, 360);
    ctx.moveTo(355, 360); ctx.lineTo(405, 165); ctx.lineTo(455, 360);
    ctx.moveTo(145, 165); ctx.lineTo(405, 165);
    ctx.stroke();

    const swingAngle = Math.sin(t * 2.8) * 0.42;
    const pivotX = 275, pivotY = 165;
    const sx = pivotX + Math.sin(swingAngle) * 140;
    const sy = pivotY + Math.cos(swingAngle) * 140;
    // Ropes
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(215, 165); ctx.lineTo(sx - 55, sy); ctx.moveTo(335, 165); ctx.lineTo(sx + 55, sy); ctx.stroke();
    // Green pea-pod boat swing
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(-swingAngle * 0.5);
    ctx.fillStyle = "#89cc44"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-78, -8); ctx.quadraticCurveTo(0, 44, 78, -8); ctx.quadraticCurveTo(0, 12, -78, -8); ctx.closePath();
    ctx.fill(); ctx.stroke();
    D.drawPea(ctx, -32, -8, 15, { color: "#89cc44", noLegs: true, noShadow: true });
    D.drawPea(ctx, 2, -6, 15, { color: "#c84c4c", noLegs: true, noShadow: true });
    D.drawPea(ctx, 36, -8, 15, { color: "#e6b84c", noLegs: true, noShadow: true });
    ctx.restore();
    ctx.restore();

    // 2. Zip-line gliding on top-right!
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(575, 200); ctx.quadraticCurveTo(750, 265, 920, 185); ctx.stroke();
    const zipP = (Math.sin(t * 1.9) + 1) / 2;
    const zx = 605 + zipP * 270;
    const zy = 212 + Math.sin(zipP * Math.PI) * 35;
    D.drawPea(ctx, zx, zy + 24, 16, { color: "#89cc44", armL: -1.2, armR: -1.2, noShadow: true });
    ctx.restore();

    // 3. Green leaf kite fluttering in sky!
    ctx.save();
    const kx = 700 + Math.sin(t * 2.2) * 32;
    const ky = 395 + Math.cos(t * 3) * 14;
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(560, 520); ctx.quadraticCurveTo(630, 470, kx, ky); ctx.stroke();
    ctx.translate(kx, ky);
    ctx.rotate(Math.sin(t * 4) * 0.25);
    ctx.fillStyle = "#7ec43c"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 0, 32, 18, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // 4. Curved green pea-pod slide on bottom-right with kids sliding down!
    ctx.save();
    ctx.fillStyle = "#89cc44"; ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(645, 650);
    ctx.quadraticCurveTo(765, 445, 835, 465);
    ctx.quadraticCurveTo(890, 480, 920, 655);
    ctx.lineTo(860, 655);
    ctx.quadraticCurveTo(830, 525, 810, 520);
    ctx.quadraticCurveTo(770, 525, 695, 650);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Sliding kid cycling smoothly down the slide
    const slP = (t * 0.45) % 1;
    const slX = 825 - slP * 145;
    const slY = 482 + slP * slP * 165;
    D.drawPea(ctx, slX, slY, 17, { color: "#f6c945", armL: -0.9, armR: -0.9 });
    D.drawPea(ctx, 855, 515 + Math.sin(t * 4) * 4, 17, { color: "#89cc44" });
    ctx.restore();

    // 5. Teacher & little peas running happily on bottom-left
    const trainX = 115 + (t * 28) % 240;
    D.drawTeacher(ctx, trainX + 165, 555, 0.85, { armL: -0.4, armR: -0.8 });
    for (let i = 0; i < 4; i++) {
      D.drawPea(ctx, trainX + i * 38, 575 - Math.abs(Math.sin(t * 6 + i)) * 9, 15, { color: i % 2 === 0 ? "#89cc44" : "#2f333a" });
    }

    D.drawCaption(ctx, text, W);
  };

  // p14: 傍晚到了，该放学啦。
  SCENES.p14 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f3ebd8", "#f7e8cc");

    // Warm golden afternoon glow
    const sunGrad = ctx.createRadialGradient(840, 140, 20, 840, 140, 380);
    sunGrad.addColorStop(0, "rgba(255, 224, 128, 0.42)");
    sunGrad.addColorStop(1, "rgba(255, 224, 128, 0)");
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, W, H);

    // Red-spotted mushroom umbrella story corner on right (faithful to book!)
    ctx.save();
    ctx.translate(825, 265);
    ctx.fillStyle = "#f2e8d2"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    ctx.fillRect(-16, 0, 32, 130); ctx.strokeRect(-16, 0, 32, 130);
    ctx.fillStyle = "#d9564c";
    ctx.beginPath(); ctx.arc(0, 8, 92, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(-45, -24, 14, 0, Math.PI * 2);
    ctx.arc(5, -48, 16, 0, Math.PI * 2);
    ctx.arc(52, -20, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    // Teacher reading under mushroom to colorful bean kids
    D.drawTeacher(ctx, 775, 365, 0.85, { color: "#c2d85a" });
    const storyColors = ["#89cc44", "#2f333a", "#c84c4c", "#f5f4ee", "#e6b84c"];
    for (let i = 0; i < 5; i++) {
      D.drawPea(ctx, 645 + i * 32, 415 + (i % 2) * 18, 15, { color: storyColors[i], noLegs: true });
    }

    // Sparkling blue pond on bottom-left with kids fishing & splashing!
    ctx.save();
    ctx.fillStyle = "#9cc8ec"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(270, 625, 225, 85, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Ripples
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2;
    const rp = (t * 0.8) % 1;
    ctx.globalAlpha = 1 - rp;
    ctx.beginPath(); ctx.ellipse(260, 625, 24 + rp * 50, 9 + rp * 18, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
    D.drawPea(ctx, 145, 565, 18, { color: "#89cc44", armR: -0.3 });
    D.drawPea(ctx, 235, 550, 18, { color: "#c84c4c", armR: -0.5 });
    D.drawPea(ctx, 355, 558, 18, { color: "#89cc44", armL: -0.4 });
    // Fishing rod
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(165, 555); ctx.lineTo(245, 515); ctx.lineTo(255, 615); ctx.stroke();

    // Fluttering butterfly!
    ctx.save();
    const bx = 380 + Math.sin(t * 1.6) * 80;
    const by = 240 + Math.cos(t * 2.4) * 35;
    const wing = Math.abs(Math.sin(t * 10)) * 16 + 6;
    ctx.translate(bx, by);
    ctx.fillStyle = "#f9d66b"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(-10, -4, wing, 14, -0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(10, -4, wing, 14, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Parents arriving on bottom-right to pick up kids
    D.drawDad(ctx, 880 - p * 90, 585, 0.98, { dir: -1, walk: t * 4.5, briefcase: true });
    D.drawPea(ctx, 730 - p * 30, 610 - Math.abs(Math.sin(t * 6)) * 10, 18, { color: "#89cc44", armR: -0.9 });

    D.drawCaption(ctx, text, W);
  };

  // p15: 爸爸来接小豆子们，路上要买好吃的，
  SCENES.p15 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f4f2eb", "#f8f4e6");

    // Brightly lit golden bakery & pastry shop windows in background!
    ctx.save();
    ctx.fillStyle = "#fff8dc"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    D.roundRect(ctx, 75, 130, 850, 255, 16); ctx.fill(); ctx.stroke();
    // Striped shop awning
    for (let i = 0; i < 14; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#6c98d4" : "#ffffff";
      ctx.fillRect(75 + i * 60.7, 130, 60.7, 42);
      ctx.strokeRect(75 + i * 60.7, 130, 60.7, 42);
    }
    // Glowing cake & pastry display shelves
    ctx.fillStyle = "#f9e378";
    ctx.beginPath(); ctx.arc(325, 290, 68, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(500, 235, 360, 115); ctx.strokeRect(500, 235, 360, 115);
    // Cute cakes & pastries in window
    const cakeColors = ["#f4a8b8", "#f6d468", "#d98c54", "#98cf58", "#f4a8b8"];
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = cakeColors[i];
      D.roundRect(ctx, 525 + i * 66, 296, 44, 34, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e65c4f";
      ctx.beginPath(); ctx.arc(547 + i * 66, 292, 6, 0, Math.PI * 2); ctx.fill();
    }
    // Smiling baker chef waving inside window
    ctx.fillStyle = "#d9a86c";
    ctx.beginPath(); ctx.arc(680, 230, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(680, 206, 18, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Sidewalk foreground
    ctx.fillStyle = "#e4eaf2";
    ctx.fillRect(0, 440, W, 280);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 440); ctx.lineTo(1000, 440); ctx.stroke();

    // Spectacled Bean Dad with briefcase walking hand-in-hand with 5 little peas!
    const baseX = 240 + p * 230;
    D.drawDad(ctx, baseX + 165, 540, 1.15, { dir: 1, walk: t * 5, briefcase: true, armL: 0.4, armR: 0.4 });
    // 2 peas in front, 3 peas behind holding hands
    const offsets = [-140, -90, -40, 60, 108];
    for (let i = 0; i < 5; i++) {
      const bounce = Math.abs(Math.sin(t * 5.8 + i * 0.7)) * 9;
      D.drawPea(ctx, baseX + 165 + offsets[i], 575 - bounce, 20, {
        cap: true,
        legL: Math.sin(t * 5.8 + i) * 0.5,
        legR: -Math.sin(t * 5.8 + i) * 0.5,
        armL: 0.2, armR: 0.2
      });
    }

    D.drawCaption(ctx, text, W);
  };

  // p16: 早餐面包样式多，你拿一袋，我拿一盒。
  SCENES.p16 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f4f1e6", "#f8f5ea");

    // Bustling bakery market shelves in background
    ctx.save();
    ctx.fillStyle = "#fff9e6"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    D.roundRect(ctx, 60, 128, 880, 260, 14); ctx.fill(); ctx.stroke();
    // 3 rows of assorted breads, croissants, loaves, buns
    for (let row = 0; row < 2; row++) {
      const ry = 215 + row * 95;
      ctx.strokeStyle = "#b88a54"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(85, ry + 26); ctx.lineTo(915, ry + 26); ctx.stroke();
      ctx.strokeStyle = INK; ctx.lineWidth = 2;
      for (let col = 0; col < 10; col++) {
        const bx = 125 + col * 82;
        ctx.fillStyle = (col + row) % 2 === 0 ? "#e6b464" : "#d99648";
        ctx.beginPath(); ctx.ellipse(bx, ry + 6, 26, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }
    ctx.restore();

    // Bean Dad & 5 little peas walking out happily, EACH carrying a paper bread bag or pastry box!
    const walkX = 160 + p * 230;
    D.drawDad(ctx, walkX + 265, 550, 1.15, { dir: 1, walk: t * 5, armL: 0.5, armR: 0.5 });
    // Dad's big bakery bag
    ctx.fillStyle = "#f2d8a8"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, walkX + 298, 555, 32, 42, 4); ctx.fill(); ctx.stroke();

    for (let i = 0; i < 5; i++) {
      const px = walkX + i * 95 - (i > 2 ? -65 : 0);
      const py = 588 - Math.abs(Math.sin(t * 5.6 + i)) * 9;
      D.drawPea(ctx, px, py, 20, {
        legL: Math.sin(t * 5.6 + i) * 0.5,
        legR: -Math.sin(t * 5.6 + i) * 0.5
      });
      // Alternate paper bag & ribbon pastry box
      ctx.save();
      ctx.translate(px + 24, py + 4);
      if (i % 2 === 0) {
        ctx.fillStyle = "#e8c488"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
        D.roundRect(ctx, -10, -14, 22, 28, 3); ctx.fill(); ctx.stroke();
        // Baguette peeking out
        ctx.fillStyle = "#d48c3c";
        ctx.beginPath(); ctx.ellipse(2, -16, 6, 12, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else {
        ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
        D.roundRect(ctx, -12, -10, 26, 20, 3); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#e65c4f"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(1, -10); ctx.lineTo(1, 10); ctx.moveTo(-12, 0); ctx.lineTo(14, 0); ctx.stroke();
      }
      ctx.restore();
    }

    D.drawCaption(ctx, text, W);
  };

  // p17: 回到家，先洗澡，
  SCENES.p17 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#e4eef8", "#edf4fc");

    // Blue-white tiled bathroom floor!
    ctx.save();
    ctx.strokeStyle = "rgba(110, 152, 204, 0.35)"; ctx.lineWidth = 1.5;
    for (let x = 0; x < W; x += 48) {
      ctx.beginPath(); ctx.moveTo(x, 340); ctx.lineTo(x - 120, H); ctx.stroke();
    }
    for (let y = 340; y < H; y += 42) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }
    ctx.restore();

    // Yellow changing counter + blue baby scale on top-right (faithful to book!)
    ctx.fillStyle = "#f2e266"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    D.roundRect(ctx, 645, 225, 310, 150, 12); ctx.fill(); ctx.stroke();
    // Blue scale
    ctx.fillStyle = "#48689c";
    ctx.beginPath(); ctx.arc(715, 205, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(715, 205, 20, 0, Math.PI * 2); ctx.fill();
    // Bean Mom drying Baby Pea with soft white towel!
    D.drawMom(ctx, 845, 295, 0.95, { dir: -1, armL: 0.4 + Math.sin(t * 6) * 0.2 });
    D.drawBaby(ctx, 770, 315 + Math.sin(t * 5) * 3, 1.0, {});

    // Round white bathtub on bottom-left with Bean Dad & little peas splashing!
    ctx.save();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.ellipse(295, 535, 215, 118, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#96c8f0";
    ctx.beginPath(); ctx.ellipse(295, 525, 188, 92, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Dad in tub
    D.drawDad(ctx, 240, 495 + Math.sin(t * 3) * 4, 1.0, { noLegs: true, noShadow: true, armL: -0.4, armR: -0.6 });
    // 3 peas splashing in tub
    D.drawPea(ctx, 165, 530 + Math.sin(t * 5) * 6, 18, { noLegs: true, noShadow: true });
    D.drawPea(ctx, 325, 505 + Math.cos(t * 5.5) * 6, 18, { noLegs: true, noShadow: true });
    D.drawPea(ctx, 395, 545 + Math.sin(t * 4.8 + 1) * 6, 18, { noLegs: true, noShadow: true });
    ctx.restore();

    // Shower head spraying over one happy pea in center!
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(560, 120); ctx.lineTo(560, 220); ctx.stroke();
    ctx.fillStyle = "#d8e6f4";
    ctx.beginPath(); ctx.moveTo(542, 220); ctx.lineTo(578, 220); ctx.lineTo(588, 240); ctx.lineTo(532, 240); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Spray lines
    ctx.strokeStyle = "#5aa9e6"; ctx.lineWidth = 2;
    for (let i = -3; i <= 3; i++) {
      const off = (t * 60 + i * 10) % 24;
      ctx.beginPath(); ctx.moveTo(560 + i * 7, 245 + off); ctx.lineTo(560 + i * 10, 265 + off); ctx.stroke();
    }
    D.drawPea(ctx, 560, 385 + Math.sin(t * 6) * 4, 21, { armL: -0.9, armR: -0.9 });
    ctx.restore();

    // Rising iridescent soap bubbles!
    for (let i = 0; i < 14; i++) {
      const bp = (t * 0.35 + i * 0.17) % 1;
      const bx = 140 + ((i * 67) % 460) + Math.sin(t * 2 + i) * 16;
      const by = 560 - bp * 420;
      const br = 8 + (i % 4) * 4;
      ctx.save();
      ctx.globalAlpha = Math.sin(bp * Math.PI) * 0.85;
      ctx.fillStyle = "rgba(210, 238, 255, 0.55)";
      ctx.strokeStyle = "#5aa9e6"; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.arc(bx, by, br, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(bx - br * 0.3, by - br * 0.3, br * 0.25, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    D.drawCaption(ctx, text, W);
  };

  // p18: 洗干净，吃晚饭——
  SCENES.p18 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f4f4ec", "#f8f6ea");

    // Yellow dotted dining wall accent (faithful to book!)
    ctx.fillStyle = "#f4df58";
    ctx.fillRect(0, 100, W, 115);
    ctx.fillStyle = "#d99638";
    for (let x = 25; x < W; x += 44) {
      ctx.beginPath(); ctx.arc(x, 158, 4.5, 0, Math.PI * 2); ctx.fill();
    }

    // Long dining table on right
    ctx.save();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(560, 290); ctx.lineTo(960, 290); ctx.lineTo(920, 640); ctx.lineTo(480, 640);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Plates & glasses neatly set
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = "#f2f6fc";
      ctx.beginPath(); ctx.ellipse(620 + i * 20, 355 + i * 68, 28, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // Clean little peas sitting in iconic blue-backed chairs cheering with hands raised!
    const chairPos = [[535, 365], [515, 455], [495, 545], [755, 295], [860, 295]];
    for (let i = 0; i < chairPos.length; i++) {
      const [cx, cy] = chairPos[i];
      // Iconic blue crown-shaped chair back
      ctx.fillStyle = "#4874b8"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 24, cy + 16); ctx.lineTo(cx - 28, cy - 32); ctx.lineTo(cx, cy - 16); ctx.lineTo(cx + 28, cy - 32); ctx.lineTo(cx + 24, cy + 16);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      const cheer = Math.sin(t * 7 + i) * 0.25;
      D.drawPea(ctx, cx, cy - Math.abs(Math.sin(t * 5 + i)) * 5, 21, {
        noLegs: true,
        armL: -1.1 + cheer,
        armR: -1.1 - cheer,
        openMouth: true
      });
    }

    // Bean Mom walking toward table carrying steaming soup pot!
    const mx = 165 + p * 175;
    D.drawMom(ctx, mx, 520, 1.25, { dir: 1, walk: t * 4.8, armR: -0.2 });
    // Steaming soup pot
    ctx.save();
    ctx.translate(mx + 62, 525);
    ctx.fillStyle = "#f2a452"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.arc(0, 8, 28, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.ellipse(0, 8, 28, 9, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    D.drawSteam(ctx, 0, -4, t, 3);
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p19: 晚饭真好吃，饭后聊聊天，
  SCENES.p19 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f3f4ee", "#f8f6eb");

    // Yellow dotted dining wall + retro TV/radio on right (faithful to book!)
    ctx.fillStyle = "#f4df58";
    ctx.fillRect(0, 96, W, 118);
    ctx.fillStyle = "#d99638";
    for (let x = 25; x < W; x += 44) {
      ctx.beginPath(); ctx.arc(x, 155, 4.5, 0, Math.PI * 2); ctx.fill();
    }
    // Retro TV on right
    ctx.save();
    ctx.fillStyle = "#dce6f2"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    D.roundRect(ctx, 815, 165, 120, 115, 22); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#b8e096";
    D.roundRect(ctx, 832, 182, 86, 64, 14); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Long festive dinner table
    ctx.save();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    D.roundRect(ctx, 180, 290, 560, 325, 14); ctx.fill(); ctx.stroke();
    // Festive platter dishes in center
    ctx.fillStyle = "#fff8dc";
    ctx.beginPath(); ctx.ellipse(460, 445, 92, 46, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const garnish = ["#e65c4f", "#f6c945", "#89cc44", "#e68a44", "#f6c945", "#89cc44"];
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = garnish[i];
      ctx.beginPath(); ctx.arc(410 + i * 20, 440 + (i % 2) * 12, 9, 0, Math.PI * 2); ctx.fill();
    }
    D.drawSteam(ctx, 460, 405, t, 3);
    ctx.restore();

    // Bean Dad, Bean Mom, and 5 little peas eating & chatting warmly!
    D.drawDad(ctx, 295, 268 + Math.sin(t * 3) * 3, 1.0, { noLegs: true, dir: 1 });
    D.drawMom(ctx, 175, 555 + Math.sin(t * 2.5) * 3, 1.05, { dir: 1 });
    const diners = [[475, 268], [645, 275], [755, 395], [745, 535], [465, 608]];
    for (let i = 0; i < diners.length; i++) {
      const talk = Math.sin(t * 6 + i * 1.3) > 0.1;
      D.drawPea(ctx, diners[i][0], diners[i][1] + Math.sin(t * 4 + i) * 3, 22, {
        noLegs: true,
        openMouth: talk,
        armL: 0.3, armR: -0.3
      });
    }

    D.drawCaption(ctx, text, W);
  };

  // p20: 开开心心玩一会儿……
  SCENES.p20 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f3eee3", "#f6ebd6");

    // Warm cozy evening lamp glow
    const lamp = ctx.createRadialGradient(500, 320, 40, 500, 380, 460);
    lamp.addColorStop(0, "rgba(255, 232, 168, 0.38)");
    lamp.addColorStop(1, "rgba(255, 232, 168, 0)");
    ctx.fillStyle = lamp;
    ctx.fillRect(0, 0, W, H);

    // Soft round play rug
    ctx.fillStyle = "#e6ecd8"; ctx.strokeStyle = "#89cc44"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(500, 520, 360, 130, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Parents smiling warmly on sofa in background
    ctx.fillStyle = "#869ec4"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    D.roundRect(ctx, 290, 230, 420, 130, 24); ctx.fill(); ctx.stroke();
    D.drawDad(ctx, 415, 285, 0.95, { noLegs: true, dir: 1 });
    D.drawMom(ctx, 565, 290, 0.95, { dir: -1 });
    D.drawBaby(ctx, 525, 298 + Math.sin(t * 3) * 2, 0.95, {});

    // 1. Wooden blocks tower + 2 peas stacking
    const blockColors = ["#e66a5c", "#f6c945", "#5aa9e6", "#89cc44"];
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = blockColors[i]; ctx.strokeStyle = INK; ctx.lineWidth = 2;
      ctx.fillRect(240, 540 - i * 28, 46, 28); ctx.strokeRect(240, 540 - i * 28, 46, 28);
    }
    D.drawPea(ctx, 195, 530, 21, { armR: -0.6 + Math.sin(t * 4) * 0.25 });
    D.drawPea(ctx, 325, 535, 21, { armL: -0.5 });

    // 2. Rocking horse with pea riding!
    ctx.save();
    ctx.translate(525, 515);
    ctx.rotate(Math.sin(t * 3.6) * 0.16);
    ctx.strokeStyle = "#8a5a36"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, 8, 56, 0.35, Math.PI - 0.35); ctx.stroke();
    ctx.fillStyle = "#c88652"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, -36, -18, 72, 30, 12); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-34, -30, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    D.drawPea(ctx, 0, -28, 19, { noLegs: true, armL: -0.4, armR: -0.4 });
    ctx.restore();

    // 3. Picture book & rolling colorful ball on right
    const ballX = 685 + Math.sin(t * 2.8) * 58;
    ctx.save();
    ctx.translate(ballX, 555);
    ctx.rotate(ballX * 0.05);
    ctx.fillStyle = "#e66a5c"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f6c945";
    ctx.beginPath(); ctx.arc(0, 0, 20, 0, Math.PI / 2); ctx.lineTo(0, 0); ctx.closePath(); ctx.fill();
    ctx.restore();
    D.drawPea(ctx, 640, 525, 20, { dir: 1, armR: 0.4 });
    D.drawPea(ctx, 810, 525, 20, { dir: -1, armL: 0.4 });

    D.drawCaption(ctx, text, W);
  };

  // p21: 时间到了，该上床睡觉啦。
  SCENES.p21 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#273878", "#1f2e66");

    // Cozy floor band
    ctx.fillStyle = "#3f518f";
    ctx.fillRect(0, 515, W, 205);

    // Wall clock showing bedtime (8:30) + wooden cabinet on left
    ctx.fillStyle = "#5c4a38"; ctx.strokeStyle = "#182040"; ctx.lineWidth = 2.2;
    D.roundRect(ctx, 85, 315, 118, 200, 6); ctx.fill(); ctx.stroke();
    D.drawClock(ctx, 144, 245, 30, Math.PI * 0.85, Math.PI / 2);

    // Glowing white floor lamp casting soft cone of light (faithful to book!)
    ctx.save();
    const cone = ctx.createRadialGradient(340, 320, 10, 340, 420, 220);
    cone.addColorStop(0, "rgba(255, 252, 232, 0.72)");
    cone.addColorStop(1, "rgba(255, 252, 232, 0)");
    ctx.fillStyle = cone;
    ctx.beginPath(); ctx.moveTo(340, 260); ctx.lineTo(190, 560); ctx.lineTo(490, 560); ctx.closePath(); ctx.fill();
    // Lamp stand & white pleated shade
    ctx.strokeStyle = "#dce6f8"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(340, 315); ctx.lineTo(340, 540); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(312, 245); ctx.lineTo(368, 245); ctx.lineTo(405, 335); ctx.lineTo(275, 335); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Gramophone at bottom-left
    ctx.fillStyle = "#8a623c"; ctx.strokeStyle = "#182040"; ctx.lineWidth = 2;
    D.roundRect(ctx, 90, 585, 86, 52, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#c8d4e8";
    ctx.beginPath(); ctx.moveTo(132, 585); ctx.lineTo(165, 530); ctx.lineTo(188, 558); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Framed picture on wall
    ctx.fillStyle = "#dce8f8"; ctx.strokeStyle = "#c8a858"; ctx.lineWidth = 6;
    ctx.fillRect(670, 170, 215, 130); ctx.strokeRect(670, 170, 215, 130);

    // Bean Mom cradling Baby Pea + Bean Dad gently guiding little peas!
    D.drawMom(ctx, 515, 495 + Math.sin(t * 2) * 3, 1.15, { dir: 1, armL: 0.4, armR: 0.4 });
    D.drawBaby(ctx, 540, 488, 1.0, { sleep: true });
    D.drawDad(ctx, 685, 492, 1.15, { dir: 1, armR: 0.4 });
    for (let i = 0; i < 3; i++) {
      D.drawPea(ctx, 785 + i * 54, 548 - Math.abs(Math.sin(t * 3.5 + i)) * 6, 19, { color: "#89cc44" });
    }

    D.drawCaption(ctx, text, W, { dark: true });
  };

  // p22: 爸爸妈妈，晚安！
  SCENES.p22 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#273878", "#1f2e66");

    ctx.fillStyle = "#3f518f";
    ctx.fillRect(0, 520, W, 200);

    // Wooden stairs rising on the right!
    ctx.save();
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#4e619e" : "#5e72b2";
      ctx.strokeStyle = "#182040"; ctx.lineWidth = 2;
      ctx.fillRect(670 + i * 52, 540 - i * 56, 330, 56);
      ctx.strokeRect(670 + i * 52, 540 - i * 56, 330, 56);
    }
    ctx.restore();

    // Soft glowing floor lamp on left
    const cone = ctx.createRadialGradient(230, 320, 10, 230, 420, 200);
    cone.addColorStop(0, "rgba(255, 252, 232, 0.55)");
    cone.addColorStop(1, "rgba(255, 252, 232, 0)");
    ctx.fillStyle = cone;
    ctx.beginPath(); ctx.arc(230, 360, 200, 0, Math.PI * 2); ctx.fill();

    // Mom & Dad waving goodnight warmly!
    D.drawMom(ctx, 355, 505, 1.15, { dir: 1, armR: -1.0 + Math.sin(t * 6) * 0.3 });
    D.drawBaby(ctx, 380, 498, 0.95, { sleep: true });
    D.drawDad(ctx, 515, 500, 1.15, { dir: 1, armR: -1.0 + Math.cos(t * 6) * 0.3 });

    // 5 little peas waving goodnight & marching cheerfully up the stairs!
    for (let i = 0; i < 5; i++) {
      const stepP = Math.min(5, i * 0.85 + p * 1.4);
      const px = 660 + stepP * 52;
      const py = 545 - stepP * 56 - Math.abs(Math.sin(t * 5 + i)) * 8;
      D.drawPea(ctx, px, py, 20, {
        dir: -1,
        armL: -1.0 + Math.sin(t * 7 + i) * 0.35,
        armR: 0.3
      });
    }

    D.drawCaption(ctx, text, W, { dark: true });
  };

  // p23: 很快，小豆子们睡着了。 (Iconic Kako Satoshi starry indigo pea-pod spread!)
  SCENES.p23 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#233375", "#1c2a63");

    // Soft twinkling stars in deep indigo sky
    for (let i = 0; i < 36; i++) {
      const sx = ((Math.sin(i * 12.9898 + 1.3) * 43758.5453) % 1 + 1) % 1 * W;
      const sy = ((Math.sin(i * 78.233 + 2.7) * 43758.5453) % 1 + 1) % 1 * (H - 60);
      const tw = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.6 + i * 0.9));
      ctx.fillStyle = "rgba(245, 248, 255, " + (tw * 0.65) + ")";
      ctx.beginPath(); ctx.arc(sx, sy, (i % 3) * 0.9 + 1.1, 0, Math.PI * 2); ctx.fill();
    }

    // Gentle lullaby sway for the hanging green pea pod!
    const sway = Math.sin(t * 1.4) * 0.035;
    ctx.save();
    ctx.translate(555, 300);
    ctx.rotate(sway);

    // Curly green vine stem
    ctx.strokeStyle = "#89cc44"; ctx.lineWidth = 7; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-95, -45);
    ctx.bezierCurveTo(-130, -90, -170, -45, -145, -15);
    ctx.bezierCurveTo(-125, 8, -165, 25, -195, -10);
    ctx.stroke();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2;
    ctx.stroke();

    // Dangling cute little red doll charm on the left vine (faithful to book!)
    ctx.save();
    ctx.translate(-175, 45 + Math.sin(t * 2) * 3);
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, -45); ctx.lineTo(0, -12); ctx.stroke();
    ctx.fillStyle = "#d95656";
    ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(0, -4, 7, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Big curved green pea pod with iconic crisp white sticker outline!
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-115, 20);
    ctx.bezierCurveTo(-80, 195, 130, 235, 245, 125);
    ctx.bezierCurveTo(165, 165, -20, 135, -75, -10);
    ctx.closePath();
    ctx.lineWidth = 12;
    ctx.strokeStyle = "#ffffff";
    ctx.lineJoin = "round";
    ctx.stroke();
    ctx.fillStyle = "#9ad848";
    ctx.fill();
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = INK;
    ctx.stroke();

    // 5 little peas tucked snugly in a row sleeping peacefully!
    const podPeas = [[-45, 68], [8, 108], [68, 132], [128, 140], [182, 132]];
    for (let i = 0; i < 5; i++) {
      const breath = Math.sin(t * 1.8 + i * 0.4) * 2;
      D.drawPea(ctx, podPeas[i][0], podPeas[i][1] + breath, 24, {
        color: "#b4e664",
        sleep: true,
        noLegs: true,
        noArms: true,
        noShadow: true
      });
    }
    ctx.restore();
    ctx.restore();

    // Baby Pea sleeping in its own tiny mini pea pod on bottom-left!
    ctx.save();
    ctx.translate(235, 535 + Math.sin(t * 1.6) * 4);
    ctx.rotate(-0.18 + Math.sin(t * 1.6) * 0.04);
    ctx.beginPath();
    ctx.moveTo(-62, -12);
    ctx.quadraticCurveTo(0, 62, 68, -14);
    ctx.quadraticCurveTo(0, 18, -62, -12);
    ctx.closePath();
    ctx.lineWidth = 9; ctx.strokeStyle = "#ffffff"; ctx.stroke();
    ctx.fillStyle = "#9ad848"; ctx.fill();
    ctx.lineWidth = 2; ctx.strokeStyle = INK; ctx.stroke();
    D.drawBaby(ctx, 2, 4, 1.15, { sleep: true });
    ctx.restore();

    D.drawZzz(ctx, 620, 355, t);
    D.drawCaption(ctx, text, W, { dark: true });
  };

  // p24: 呼——呼——呼——呼—— (fading smoothly into closing card 小豆子们 晚安)
  SCENES.p24 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#202f6d", "#182458");

    // Soft twinkling night sky stars
    for (let i = 0; i < 42; i++) {
      const sx = ((Math.sin(i * 19.13 + 0.7) * 43758.5453) % 1 + 1) % 1 * W;
      const sy = ((Math.sin(i * 63.71 + 4.1) * 43758.5453) % 1 + 1) % 1 * H;
      const tw = 0.25 + 0.75 * Math.abs(Math.sin(t * 1.4 + i));
      ctx.fillStyle = "rgba(255, 250, 224, " + (tw * 0.6) + ")";
      ctx.beginPath(); ctx.arc(sx, sy, (i % 3) * 0.8 + 1, 0, Math.PI * 2); ctx.fill();
    }

    // Tall arched night window on right (fades out gently as ending card fades in)
    const cardMix = Math.max(0, Math.min(1, (p - 0.58) / 0.32));
    if (cardMix < 0.98) {
      ctx.save();
      ctx.globalAlpha = 1 - cardMix;
      ctx.fillStyle = "#3a4d94"; ctx.strokeStyle = "#7c90d4"; ctx.lineWidth = 2.6;
      ctx.beginPath();
      ctx.arc(745, 280, 74, Math.PI, 0);
      ctx.lineTo(819, 535); ctx.lineTo(671, 535); ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Window muntins
      ctx.beginPath();
      ctx.moveTo(745, 206); ctx.lineTo(745, 535);
      ctx.moveTo(671, 315); ctx.lineTo(819, 315);
      ctx.moveTo(671, 425); ctx.lineTo(819, 425);
      ctx.stroke();
      // Twinkling stars inside window
      const winStars = [[708, 365], [782, 345], [712, 465], [776, 485]];
      ctx.fillStyle = "#fff9d6";
      for (let i = 0; i < winStars.length; i++) {
        const s = 3 + Math.sin(t * 2.5 + i) * 1.5;
        ctx.beginPath(); ctx.arc(winStars[i][0], winStars[i][1], s, 0, Math.PI * 2); ctx.fill();
      }
      D.drawCaption(ctx, text, W, { dark: true });
      ctx.restore();
    }

    // Closing card: 小豆子们 晚安 with soft glowing crescent moon!
    if (cardMix > 0.02) {
      ctx.save();
      ctx.globalAlpha = cardMix;
      // Soft glowing moon
      const moonX = 335, moonY = 300;
      const glow = ctx.createRadialGradient(moonX, moonY, 15, moonX, moonY, 110);
      glow.addColorStop(0, "rgba(255, 236, 152, 0.45)");
      glow.addColorStop(1, "rgba(255, 236, 152, 0)");
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(moonX, moonY, 110, 0, Math.PI * 2); ctx.fill();

      ctx.fillStyle = "#fae078";
      ctx.beginPath(); ctx.arc(moonX, moonY, 46, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#202f6d";
      ctx.beginPath(); ctx.arc(moonX + 18, moonY - 8, 38, 0, Math.PI * 2); ctx.fill();

      // Gentle closing title
      ctx.fillStyle = "#f2f6ff";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.font = '600 66px "STKaiti", "KaiTi", "PingFang SC", "Microsoft YaHei", serif';
      ctx.fillText("小豆子们", 565, 285);
      ctx.fillText("晚安", 595, 378);

      ctx.font = '400 22px "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillStyle = "rgba(232, 240, 255, 0.72)";
      ctx.fillText("— 完 —", W / 2, 465);
      ctx.restore();
    }
  };
})();
