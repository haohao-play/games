// Scenes: p13 .. p24 + ending card (faithful to Kako Satoshi's 《小豆子的一天》)
(function () {
  const D = window.DRAW;
  const INK = D.INK;
  const SCENES = (window.SCENES = window.SCENES || {});

  // Helper: draw curly vine-tendril chain between two points
  function drawCurlyVine(ctx, x1, y1, x2, y2, loops, amp, color) {
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 1;
    const ux = dx / len, uy = dy / len;
    const nx = -uy, ny = ux;
    ctx.save();
    ctx.strokeStyle = color || "#4a6c9e";
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    const steps = loops * 16;
    for (let i = 1; i <= steps; i++) {
      const f = i / steps;
      const ang = f * loops * Math.PI * 2;
      const bx = x1 + dx * f + nx * Math.sin(ang) * amp + ux * Math.cos(ang) * (amp * 0.45);
      const by = y1 + dy * f + ny * Math.sin(ang) * amp + uy * Math.cos(ang) * (amp * 0.45);
      ctx.lineTo(bx, by);
    }
    ctx.stroke();
    ctx.restore();
  }

  // Helper: draw speckled white bean (花豆)
  function drawSpeckledBean(ctx, x, y, r, opts) {
    D.drawPea(ctx, x, y, r, Object.assign({ color: "#f6f4ec" }, opts));
    ctx.save();
    ctx.translate(x, y);
    if (opts && opts.rot) ctx.rotate(opts.rot);
    ctx.fillStyle = "#9c7c56";
    const spots = [[-0.45, -0.35, 0.14], [0.42, -0.3, 0.12], [-0.52, 0.18, 0.13], [0.48, 0.25, 0.14], [0.05, 0.52, 0.12], [-0.18, -0.58, 0.11]];
    for (const [sx, sy, sr] of spots) {
      ctx.beginPath();
      ctx.ellipse(sx * r, sy * r, sr * r, sr * r * 0.7, 0.4, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Helper: draw buzzing bee
  function drawBee(ctx, x, y, t, scale) {
    const s = scale || 1;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    const wing = Math.sin(t * 28) * 0.28;
    ctx.fillStyle = "rgba(255,255,255,0.88)";
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.save(); ctx.rotate(-0.45 + wing);
    ctx.beginPath(); ctx.ellipse(-10, -8, 12, 6, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.save(); ctx.rotate(0.45 - wing);
    ctx.beginPath(); ctx.ellipse(10, -8, 12, 6, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "#d9a45b";
    ctx.beginPath(); ctx.ellipse(0, 2, 12, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#523a24"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-10, -2); ctx.lineTo(10, -2); ctx.moveTo(-11, 5); ctx.lineTo(11, 5); ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(-4, 10, 1.8, 0, Math.PI * 2); ctx.arc(4, 10, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // Helper: draw pink-polka-dot bread bag or yellow-striped bread box/bag (matching p16)
  function drawBakeryPkg(ctx, x, y, kind, scale) {
    const s = scale || 1;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    if (kind === "dots") {
      // White paper bag with pink polka dots
      ctx.fillStyle = "#fff9fa";
      D.roundRect(ctx, -15, -19, 30, 36, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e88da8";
      const pts = [[-7, -10], [4, -11], [-9, 0], [1, -1], [8, 2], [-5, 10], [6, 11]];
      for (const [px, py] of pts) {
        ctx.beginPath(); ctx.arc(px, py, 2.3, 0, Math.PI * 2); ctx.fill();
      }
      ctx.strokeStyle = "#c96a86"; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.moveTo(-15, -13); ctx.lineTo(15, -13); ctx.stroke();
    } else if (kind === "stripes") {
      // Yellow-and-white striped bread box/bag
      ctx.fillStyle = "#fffdf4";
      D.roundRect(ctx, -16, -15, 32, 30, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f4dc64";
      for (let i = 0; i < 4; i++) {
        ctx.fillRect(-15, -12 + i * 7, 30, 3.8);
      }
      ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
      D.roundRect(ctx, -16, -15, 32, 30, 3); ctx.stroke();
    } else if (kind === "bundle") {
      // Tied pink-polka-dot sack
      ctx.fillStyle = "#fff9fa";
      ctx.beginPath();
      ctx.ellipse(0, 4, 15, 16, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      // Tied top ruffle
      ctx.beginPath();
      ctx.moveTo(-5, -10); ctx.lineTo(-9, -20); ctx.lineTo(0, -16); ctx.lineTo(9, -20); ctx.lineTo(5, -10); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e88da8";
      for (const [px, py] of [[-6, 0], [5, -1], [0, 7], [-5, 11], [7, 9]]) {
        ctx.beginPath(); ctx.arc(px, py, 2.2, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      // Brown paper bakery bag (Dad)
      ctx.fillStyle = "#f6ead2";
      D.roundRect(ctx, -15, -18, 30, 34, 3); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#c99b52"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(-15, -11); ctx.lineTo(15, -11); ctx.stroke();
    }
    ctx.restore();
  }

  // p13: 睡醒觉，荡秋千，玩滑水…… (faithful to frame_12.jpg)
  SCENES.p13 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#ebf1fa", "#f5f7fc");

    // 1. TOP-LEFT: Curly blue swing frame with single swing + giant green pea-pod boat swing!
    ctx.save();
    // Footpads
    ctx.fillStyle = "#b88a62"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    for (const [fx, fy] of [[58, 346], [238, 348], [294, 410], [516, 370]]) {
      ctx.beginPath(); ctx.ellipse(fx, fy, 15, 7, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Blue A-frame legs & top bar
    ctx.strokeStyle = "#486ea8"; ctx.lineWidth = 3.2; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(58, 344); ctx.lineTo(148, 170); ctx.lineTo(238, 346);
    ctx.moveTo(294, 408); ctx.lineTo(400, 184); ctx.lineTo(516, 368);
    ctx.moveTo(148, 170); ctx.lineTo(400, 184);
    ctx.stroke();
    // Decorative curly scrolls at tops of posts
    ctx.lineWidth = 2.4;
    for (const [cx, cy] of [[148, 170], [400, 184]]) {
      ctx.beginPath();
      ctx.moveTo(cx, cy); ctx.bezierCurveTo(cx - 18, cy - 34, cx - 54, cy - 28, cx - 44, cy - 8);
      ctx.moveTo(cx, cy); ctx.bezierCurveTo(cx + 18, cy - 34, cx + 54, cy - 28, cx + 44, cy - 8);
      ctx.stroke();
      ctx.fillStyle = "#d95b48"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.arc(cx, cy, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#486ea8"; ctx.lineWidth = 2.4;
    }

    // Left cheering brown bean
    D.drawPea(ctx, 42, 294 - Math.abs(Math.sin(t * 5)) * 4, 16, { color: "#a8784c", armL: -0.9, armR: -0.9 });

    // Left individual swing with green pea swinging on curly vine chains
    const sw1 = Math.sin(t * 2.9) * 0.34;
    const s1x = 162 + Math.sin(sw1) * 125;
    const s1y = 172 + Math.cos(sw1) * 125;
    drawCurlyVine(ctx, 184, 172, s1x - 16, s1y + 6, 7, 4, "#486ea8");
    drawCurlyVine(ctx, 224, 174, s1x + 16, s1y + 6, 7, 4, "#486ea8");
    D.drawPea(ctx, s1x, s1y, 17, { color: "#89cc44", rot: -sw1 * 0.5, noShadow: true, armL: -0.8, armR: -0.8 });

    // Right GIANT GREEN PEA-POD BOAT SWING with red bean + light-brown bean!
    const sw2 = Math.sin(t * 2.4 + 0.7) * 0.24;
    const podCx = 365 + Math.sin(sw2) * 58;
    const podCy = 296 + Math.cos(sw2) * 18;
    drawCurlyVine(ctx, 278, 177, podCx - 92, podCy + 24, 9, 4.5, "#486ea8");
    drawCurlyVine(ctx, 376, 183, podCx + 84, podCy - 52, 8, 4.5, "#486ea8");
    ctx.save();
    ctx.translate(podCx, podCy);
    ctx.rotate(-0.34 + sw2 * 0.45);
    // Curved green pea-pod boat
    ctx.fillStyle = "#98d44e"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-125, 4);
    ctx.bezierCurveTo(-55, 58, 65, 52, 128, -22);
    ctx.quadraticCurveTo(136, -32, 120, -28);
    ctx.bezierCurveTo(60, 24, -48, 28, -112, -6);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Calyx tip on left
    ctx.fillStyle = "#7ec43c";
    ctx.beginPath();
    ctx.moveTo(-118, 2); ctx.lineTo(-142, -6); ctx.lineTo(-128, 8); ctx.lineTo(-140, 18); ctx.lineTo(-112, 12); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Red bean & light-brown bean riding inside pea-pod swing
    D.drawPea(ctx, -48, 4, 18, { color: "#a84448", noLegs: true, noShadow: true, armL: -0.5, armR: 0.4 });
    D.drawPea(ctx, 74, -34, 18, { color: "#d6b888", noLegs: true, noShadow: true, armL: -0.8, armR: -0.6 });
    ctx.restore();

    // Speckled white bean pushing the pea-pod swing from the right!
    drawSpeckledBean(ctx, 540 - Math.sin(t * 2.4 + 0.7) * 8, 324, 19, { dir: -1, armL: -0.2, armR: -0.6 });
    ctx.restore();

    // 2. TOP-RIGHT: Ornate spinning carousel pole (旋转藤蔓飞椅) + purple & green beans + bee!
    ctx.save();
    // Tall carved pale-blue pole on right
    ctx.fillStyle = "#dce6f4"; ctx.strokeStyle = "#526888"; ctx.lineWidth = 2;
    D.roundRect(ctx, 916, 178, 22, 232, 8); ctx.fill(); ctx.stroke();
    // Decorative top finial & base
    ctx.beginPath();
    ctx.arc(927, 170, 16, 0, Math.PI * 2);
    ctx.ellipse(927, 412, 24, 10, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d95b48";
    ctx.beginPath(); ctx.arc(918, 206, 5, 0, Math.PI * 2); ctx.arc(936, 206, 5, 0, Math.PI * 2); ctx.fill();
    // Spinning vine chains flying outward!
    const spin1 = Math.sin(t * 3.1) * 18;
    const spin2 = Math.cos(t * 3.1) * 16;
    const p1x = 735 + spin1, p1y = 266 + spin2 * 0.5;
    const p2x = 842 + spin2, p2y = 358 - spin1 * 0.4;
    drawCurlyVine(ctx, 918, 208, p1x + 20, p1y + 4, 8, 4, "#486ea8");
    drawCurlyVine(ctx, 922, 212, p2x + 12, p2y - 12, 8, 4, "#486ea8");
    // Green leaf cape on purple bean
    ctx.fillStyle = "#7ec43c"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(p1x - 14, p1y - 4);
    ctx.quadraticCurveTo(p1x - 56, p1y - 26 + Math.sin(t * 8) * 6, p1x - 64, p1y - 4);
    ctx.quadraticCurveTo(p1x - 42, p1y + 12, p1x - 14, p1y + 6);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    D.drawPea(ctx, p1x, p1y, 18, { color: "#b6a6cc", rot: 0.4, noShadow: true, armR: -0.2 });
    D.drawPea(ctx, p2x, p2y, 17, { color: "#89cc44", rot: -0.5, noShadow: true, armL: -0.8, armR: -0.8 });
    // Motion arcs
    ctx.strokeStyle = "rgba(72,110,168,0.45)"; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(p2x - 24, p2y - 18, 24, 2.2, 3.2); ctx.stroke();
    // Buzzing bee above
    drawBee(ctx, 668 + Math.sin(t * 3.5) * 18, 168 + Math.cos(t * 5) * 8, t, 1.05);
    ctx.restore();

    // 3. MIDDLE-RIGHT: Veined green leaf kite with red-bow tail!
    ctx.save();
    const kx = 690 + Math.sin(t * 2.0) * 26;
    const ky = 428 + Math.cos(t * 2.6) * 12;
    ctx.strokeStyle = "#486ea8"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(kx + 24, ky + 14); ctx.quadraticCurveTo(840, 490, 995, 535); ctx.stroke();
    // Tail string & tiny red bow
    ctx.beginPath(); ctx.moveTo(kx - 28, ky + 8); ctx.bezierCurveTo(kx - 75, ky + 32, kx - 105, ky + 12, kx - 135, ky + 36); ctx.stroke();
    ctx.fillStyle = "#e05a4f"; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.ellipse(kx - 135, ky + 30, 5, 8, -0.3, 0, Math.PI * 2); ctx.ellipse(kx - 132, ky + 42, 5, 8, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Leaf kite body
    ctx.translate(kx, ky);
    ctx.rotate(-0.18 + Math.sin(t * 3.2) * 0.12);
    ctx.fillStyle = "#7ec43c"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-36, 4); ctx.quadraticCurveTo(-10, -28, 34, -18); ctx.quadraticCurveTo(38, 12, 8, 22); ctx.quadraticCurveTo(-22, 22, -36, 4);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#3c6828"; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-32, 4); ctx.lineTo(28, -14); ctx.moveTo(-8, -4); ctx.lineTo(6, -18); ctx.moveTo(0, -1); ctx.lineTo(14, 12); ctx.stroke();
    ctx.restore();

    // 4. MIDDLE-LEFT: Bean Teacher (with pinwheel ribbon) leading a train of 5 little beans + black bean!
    ctx.save();
    const trShift = Math.sin(t * 1.3) * 28;
    const teachX = 322 + trShift, teachY = 556;
    // Vine rope connecting the train
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(16 + trShift, 496); ctx.quadraticCurveTo(175 + trShift, 558, teachX + 18, teachY + 8); ctx.stroke();
    // 5 beans holding the rope: white, green, brown, green, green
    const trainBeans = [
      { dx: -272, dy: -66, col: "#e8edf5" },
      { dx: -230, dy: -46, col: "#89cc44" },
      { dx: -184, dy: -26, col: "#a8784c" },
      { dx: -136, dy: -8, col: "#72bc3e" },
      { dx: -86, dy: 4, col: "#89cc44" }
    ];
    for (let i = 0; i < trainBeans.length; i++) {
      const tb = trainBeans[i];
      const hop = Math.abs(Math.sin(t * 6.2 + i * 0.7)) * 7;
      D.drawPea(ctx, teachX + tb.dx, teachY + tb.dy - hop, 17, {
        color: tb.col,
        legL: Math.sin(t * 6.2 + i) * 0.5,
        legR: -Math.sin(t * 6.2 + i) * 0.5,
        armL: 0.2, armR: 0.2
      });
    }
    // Teacher with red-white pinwheel bow on top
    D.drawTeacher(ctx, teachX, teachY, 0.92, { color: "#b6cc5a", walk: t * 5, armR: -0.7 });
    ctx.save();
    ctx.translate(teachX - 42, teachY - 38);
    ctx.rotate(t * 2.5);
    ctx.fillStyle = "#e05a4f"; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-10, -10); ctx.lineTo(2, -14); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(10, 10); ctx.lineTo(-2, 14); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Joyful black bean running ahead!
    D.drawPea(ctx, 492 + trShift * 0.6, 530 - Math.abs(Math.sin(t * 7)) * 10, 18, { color: "#383430", armL: -1.0, armR: -1.0, legL: Math.sin(t * 7) * 0.6, legR: -Math.sin(t * 7) * 0.6 });
    // Bottom-left red & green beans playing
    D.drawPea(ctx, 186, 656 - Math.abs(Math.sin(t * 4.5)) * 5, 18, { color: "#a24652", armL: -0.7, armR: 0.5 });
    D.drawPea(ctx, 344, 678 - Math.abs(Math.sin(t * 4.5 + 1)) * 5, 18, { color: "#6cb848", armL: 0.3, armR: -0.3 });
    ctx.restore();

    // 5. BOTTOM-RIGHT: GIANT ARCHED GREEN PEA-POD WATER SLIDE (玩滑水梯！)
    ctx.save();
    // Arched green pea-pod slide body (left climbing arch + right wet sliding chute)
    ctx.fillStyle = "#88cc44"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    // Left climbing curved pod
    ctx.beginPath();
    ctx.moveTo(568, 694);
    ctx.bezierCurveTo(648, 686, 682, 570, 718, 536);
    ctx.bezierCurveTo(754, 514, 786, 526, 786, 566);
    ctx.bezierCurveTo(756, 648, 706, 714, 572, 712);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Right curved water-slide chute
    ctx.fillStyle = "#9ad854";
    ctx.beginPath();
    ctx.moveTo(748, 536);
    ctx.bezierCurveTo(796, 512, 858, 564, 916, 714);
    ctx.lineTo(846, 714);
    ctx.bezierCurveTo(816, 616, 784, 572, 756, 566);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Wet glistening blue-white water stream flowing down the right chute!
    ctx.strokeStyle = "rgba(120, 195, 245, 0.78)"; ctx.lineWidth = 10; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(778, 540);
    ctx.bezierCurveTo(818, 562, 856, 622, 886, 712);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255, 255, 255, 0.85)"; ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const wf = (t * 0.9 + i * 0.25) % 1;
      const wx = 780 + wf * 102;
      const wy = 544 + wf * wf * 165;
      ctx.beginPath(); ctx.moveTo(wx, wy); ctx.lineTo(wx + 8, wy + 16); ctx.stroke();
    }
    // Decorative curly vine tendril near arch base
    ctx.strokeStyle = "#5ca032"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(754, 628); ctx.bezierCurveTo(775, 598, 804, 618, 788, 646);
    ctx.bezierCurveTo(770, 676, 815, 692, 835, 714);
    ctx.stroke();
    // Curly vine-tendril ladder on left side of slide!
    drawCurlyVine(ctx, 575, 696, 706, 546, 10, 6.5, "#4c8634");
    // Yellow bean climbing up the vine ladder!
    const cl = (Math.sin(t * 2.2) + 1) / 2;
    D.drawPea(ctx, 622 + cl * 32, 642 - cl * 46, 18, { color: "#f4d448", armL: -0.9, armR: -0.3 });

    // Speckled white bean sitting at the top crest pouring water from a LITTLE RED WATERING CAN!
    drawSpeckledBean(ctx, 738, 522, 18, { noLegs: true, armR: -0.2 });
    // Little red watering can
    ctx.save();
    ctx.translate(784, 536);
    ctx.rotate(0.45 + Math.sin(t * 5) * 0.1);
    ctx.fillStyle = "#e05248"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    D.roundRect(ctx, -10, -7, 18, 14, 3); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(8, -2); ctx.lineTo(20, -6); ctx.lineTo(20, 2); ctx.lineTo(8, 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Animated sparkling water drops pouring from watering can onto the sliding green bean!
    ctx.fillStyle = "#5aaef0"; ctx.strokeStyle = "#3a78b8"; ctx.lineWidth = 1.2;
    for (let i = 0; i < 6; i++) {
      const dp = (t * 2.2 + i * 0.18) % 1;
      const dx = 804 + dp * 28 + Math.sin(i * 2.1) * 8;
      const dy = 538 + dp * 46;
      ctx.beginPath(); ctx.ellipse(dx, dy, 2.5, 4.5, -0.3, 0, Math.PI * 2); ctx.fill();
    }

    // Green bean & brown bean sliding happily down the wet water slide with splashes!
    const sl1 = (t * 0.42) % 1;
    const s1X = 812 + sl1 * 68;
    const s1Y = 568 + sl1 * 124;
    D.drawPea(ctx, s1X, s1Y, 17, { color: "#6ac042", armL: -1.1, armR: -1.1, rot: 0.35 });
    const sl2 = (t * 0.42 + 0.5) % 1;
    const s2X = 812 + sl2 * 68;
    const s2Y = 568 + sl2 * 124;
    D.drawPea(ctx, s2X, s2Y, 17, { color: "#a8784c", armL: -1.0, armR: -1.0, rot: 0.35 });
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p14: 傍晚到了，该放学啦。 (faithful to frame_13.jpg)
  SCENES.p14 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#e2e7f4", "#edf0f9");

    // 1. TOP-LEFT: Swinging vines with motion arcs + brown & white beans + chunky bee + detailed cream-orange butterfly!
    ctx.save();
    const sw = Math.sin(t * 2.8) * 14;
    // Motion swoosh arcs behind swings
    ctx.strokeStyle = "rgba(86, 108, 146, 0.55)";
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.arc(36 + i * 24, 178, 34 + i * 6, 0.35, 1.35);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.arc(146 + sw, 232, 42, -0.35, 1.45);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(154 + sw, 236, 52, -0.2, 1.25);
    ctx.stroke();

    drawCurlyVine(ctx, -10, 198, 132 + sw, 224, 7, 4.5, "#486ea8");
    drawCurlyVine(ctx, -10, 238, 54 + sw * 0.7, 268, 5, 4, "#486ea8");
    // Brown bean swinging joyfully on upper vine (oval kidney tilt, kicking legs)
    ctx.save();
    ctx.translate(158 + sw, 230);
    ctx.rotate(0.42);
    D.drawPea(ctx, 0, 0, 17, { color: "#a87444", noShadow: true, armL: -0.7, armR: -0.9, legL: 0.7, legR: 1.1 });
    ctx.restore();
    // White bean holding lower vine
    ctx.save();
    ctx.translate(60 + sw * 0.7, 270);
    ctx.rotate(0.28);
    D.drawPea(ctx, 0, 0, 15, { color: "#edf2f8", noShadow: true, armL: -0.8, armR: -0.6, legL: 0.5, legR: 0.9 });
    ctx.restore();

    // Buzzing bumblebee with motion lines
    const beeX = 142 + Math.sin(t * 3) * 12;
    const beeY = 136 + Math.cos(t * 4.5) * 7;
    ctx.strokeStyle = "rgba(86, 108, 146, 0.55)"; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(beeX + 18, beeY + 12, 30, -1.2, 0.35); ctx.stroke();
    ctx.beginPath(); ctx.arc(beeX + 26, beeY + 16, 40, -1.1, 0.3); ctx.stroke();
    drawBee(ctx, beeX, beeY, t, 1.05);

    // Large detailed cream-and-orange veined butterfly facing down-left (faithful to frame_13.jpg!)
    const bx = 344 + Math.sin(t * 1.5) * 24;
    const by = 172 + Math.cos(t * 2.2) * 12;
    const flap = 0.72 + Math.abs(Math.sin(t * 7.2)) * 0.32;
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(-0.22);
    // Upper & lower cream wings extending right-up
    ctx.fillStyle = "#fbf5e4"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    // Upper forewing
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.bezierCurveTo(22 * flap, -58, 72 * flap, -56, 78 * flap, -22);
    ctx.bezierCurveTo(78 * flap, 0, 32 * flap, 10, 2, 2);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Lower hindwing
    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.bezierCurveTo(38 * flap, 0, 62 * flap, 22, 48 * flap, 42);
    ctx.bezierCurveTo(32 * flap, 56, 6 * flap, 36, -2, 14);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Warm orange veins & border spots on wings
    ctx.strokeStyle = "rgba(224, 134, 58, 0.78)"; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(6, -10); ctx.lineTo(62 * flap, -36);
    ctx.moveTo(8, -6); ctx.lineTo(68 * flap, -20);
    ctx.moveTo(8, -2); ctx.lineTo(54 * flap, -4);
    ctx.moveTo(6, 6); ctx.lineTo(46 * flap, 22);
    ctx.moveTo(4, 10); ctx.lineTo(34 * flap, 36);
    ctx.stroke();
    ctx.fillStyle = "rgba(232, 142, 62, 0.72)";
    for (const [wx, wy, wr] of [[58 * flap, -36, 5], [66 * flap, -22, 5.5], [58 * flap, -8, 4.5], [44 * flap, 22, 5], [34 * flap, 35, 4.5]]) {
      ctx.beginPath(); ctx.arc(wx, wy, wr, 0, Math.PI * 2); ctx.fill();
    }
    // Cute fuzzy segmented body
    ctx.fillStyle = "#e8d6b8"; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.ellipse(-4, 6, 8, 22, 0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#8a684c"; ctx.lineWidth = 1.4;
    for (let s = -4; s <= 16; s += 6) {
      ctx.beginPath(); ctx.moveTo(-10, s); ctx.lineTo(2, s + 2); ctx.stroke();
    }
    // Tiny legs underneath
    ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
    for (let lg = 0; lg < 3; lg++) {
      ctx.beginPath();
      ctx.moveTo(-10, 4 + lg * 6); ctx.lineTo(-20, 10 + lg * 6); ctx.lineTo(-16, 16 + lg * 6);
      ctx.stroke();
    }
    // Cute round head with big eyes & long curved antennae
    ctx.fillStyle = "#f2e2c8"; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.arc(-10, -14, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(-14, -15, 4, 0, Math.PI * 2); ctx.arc(-7, -15, 3.6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(-15, -15, 1.8, 0, Math.PI * 2); ctx.arc(-8, -15, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(-14, -23); ctx.quadraticCurveTo(-34, -44, -56, -34);
    ctx.moveTo(-8, -24); ctx.quadraticCurveTo(-18, -50, -34, -56);
    ctx.stroke();
    ctx.restore();
    ctx.restore();

    // 2. TOP-RIGHT: Giant red-and-yellow spotted mushroom pavilion with CLOCK + caterpillar + ladybug + teacher reading story book!
    ctx.save();
    // Round warm-yellow wooden stage with 3D rim
    ctx.fillStyle = "#cbb962"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(910, 304, 114, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e8da84";
    ctx.beginPath(); ctx.ellipse(910, 296, 114, 32, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // White mushroom stem with subtle shading
    ctx.fillStyle = "#f4f6fa";
    ctx.beginPath();
    ctx.moveTo(896, 194); ctx.lineTo(936, 194); ctx.lineTo(948, 290);
    ctx.quadraticCurveTo(916, 298, 884, 290); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "rgba(154, 174, 208, 0.25)";
    ctx.beginPath(); ctx.moveTo(896, 196); ctx.lineTo(910, 196); ctx.lineTo(906, 292); ctx.lineTo(886, 289); ctx.closePath(); ctx.fill();

    // Giant ruffled red-orange mushroom cap (wavy organic silhouette like frame_13.jpg)
    ctx.fillStyle = "#c84c38"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(792, 182);
    ctx.bezierCurveTo(794, 134, 846, 136, 872, 116);
    ctx.bezierCurveTo(896, 96, 944, 96, 968, 120);
    ctx.bezierCurveTo(990, 140, 1022, 146, 1018, 184);
    ctx.bezierCurveTo(990, 210, 826, 210, 792, 182);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Yellow polka dots on cap
    ctx.fillStyle = "#f6dc66";
    for (const [sx, sy, rx, ry] of [[830, 166, 15, 11], [958, 166, 17, 13], [866, 142, 10, 8], [992, 148, 10, 8], [898, 180, 12, 8]]) {
      ctx.beginPath(); ctx.ellipse(sx, sy, rx, ry, 0, 0, Math.PI * 2); ctx.fill();
    }
    // Round yellow clock built into the top of the mushroom cap (showing ~5:00 evening time!)
    D.drawClock(ctx, 914, 134, 21, Math.PI * 0.34, -Math.PI * 0.5, { face: "#f8e276", bg: "#f8e276", lw: 1.8 });
    // Cute green caterpillar crawling on cap front rim
    ctx.fillStyle = "#88c848"; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath(); ctx.arc(854 + i * 9, 182 - i * 2.5 + Math.sin(t * 4 + i) * 1.2, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(852, 181, 1.3, 0, Math.PI * 2); ctx.fill();
    // Cute red ladybug with black spots on right edge of stage
    ctx.fillStyle = "#d94a40"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(964, 306, 15, 11, 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(950, 306); ctx.lineTo(978, 308); ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(952, 304, 3.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(960, 302, 2, 0, Math.PI * 2); ctx.arc(969, 304, 2, 0, Math.PI * 2); ctx.arc(964, 311, 2, 0, Math.PI * 2); ctx.fill();

    // Teacher sitting on yellow stage edge reading an open picture book to the little beans!
    D.drawTeacher(ctx, 824, 260, 0.86, { color: "#b6ce5c", dir: -1, ribbon: true, armL: 0.45, armR: 0.35 });
    // Real open picture book in teacher's hands (two curved cream pages + spine)
    ctx.save();
    ctx.translate(772, 286);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    // Left page
    ctx.beginPath();
    ctx.moveTo(0, -8); ctx.quadraticCurveTo(-20, -14, -34, -2); ctx.lineTo(-22, 18); ctx.quadraticCurveTo(-8, 10, 4, 14); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Right page
    ctx.beginPath();
    ctx.moveTo(0, -8); ctx.quadraticCurveTo(18, -12, 32, -2); ctx.lineTo(24, 16); ctx.quadraticCurveTo(12, 10, 4, 14); ctx.closePath();
    ctx.fill(); ctx.stroke();
    // Tiny illustration scribbles inside book
    ctx.strokeStyle = "#8aa0bc"; ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(-22, 0); ctx.lineTo(-8, -2); ctx.moveTo(-18, 6); ctx.lineTo(-6, 4); ctx.moveTo(8, 0); ctx.lineTo(22, 2); ctx.stroke();
    ctx.restore();

    // Cozy semicircle of 12 diverse little beans sitting neatly on the ground listening to the story!
    const listeners = [
      [626, 274, "#a6d458"], [676, 266, "#6cb848"], [718, 278, "#89cc44"],
      [574, 326, "#7ac044"], [636, 324, "#d4c8b4"], [678, 306, "#e6ecf4"], [708, 330, "#9e4848"],
      [662, 368, "#f2d852"], [724, 382, "#dce6f2"], [782, 384, "#a8784c"], [834, 372, "#5cb444"],
      [742, 354, "#c8d6e4"]
    ];
    for (let i = 0; i < listeners.length; i++) {
      const [lx, ly, col] = listeners[i];
      const bob = Math.sin(t * 2.8 + i * 0.7) * 1.2;
      // Small sitting feet tucked neatly in front toward teacher
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(lx + 8, ly + 12 + bob); ctx.lineTo(lx + 18, ly + 14 + bob);
      ctx.moveTo(lx + 4, ly + 15 + bob); ctx.lineTo(lx + 14, ly + 18 + bob);
      ctx.stroke();
      D.drawPea(ctx, lx, ly + bob, 16, { color: col, dir: 1, noArms: true, noLegs: true, noShadow: true });
    }
    // Extra green bean walking in from far right edge waving
    D.drawPea(ctx, 984, 370, 16, { color: "#68b848", dir: -1, armL: -0.9, armR: -0.5 });
    ctx.restore();

    // 3. MIDDLE-LEFT: Grass-blade sword play, straw-hat water carrier, JUMP-ROPE teacher & yellow bean!
    ctx.save();
    // Far-left brown bean with headband + fluttering tails & curved grass sword
    D.drawPea(ctx, 84, 392, 16, { color: "#a87444", armL: -0.6, armR: -0.4 });
    ctx.strokeStyle = "#483a32"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(70, 384); ctx.quadraticCurveTo(84, 378, 98, 384); ctx.stroke();
    ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.moveTo(70, 384); ctx.quadraticCurveTo(54, 382, 46, 376); ctx.moveTo(70, 386); ctx.quadraticCurveTo(54, 392, 44, 394); ctx.stroke();
    ctx.strokeStyle = "#5c9e38"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.moveTo(106, 392); ctx.quadraticCurveTo(132, 378, 146, 354); ctx.stroke();

    // Center-left light-green bean with little LEAF SPROUT on head, dual-wielding TWO curved grass swords!
    const swY = 398 - Math.abs(Math.sin(t * 5)) * 5;
    D.drawPea(ctx, 256, swY, 18, { color: "#a8d658", armL: -0.35, armR: -0.35 });
    // Little leaf sprout on top of head
    ctx.fillStyle = "#88c848"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(256, swY - 18); ctx.quadraticCurveTo(258, swY - 32, 274, swY - 30); ctx.quadraticCurveTo(268, swY - 20, 256, swY - 18); ctx.fill(); ctx.stroke();
    // Dual curved grass-blade swords
    ctx.strokeStyle = "#5c9e38"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(222, swY + 4); ctx.quadraticCurveTo(186, swY + 2, 162, swY - 22);
    ctx.moveTo(290, swY + 2); ctx.quadraticCurveTo(318, swY - 10, 326, swY - 34);
    ctx.stroke();

    // Green bean below holding grass blade up
    D.drawPea(ctx, 134, 466, 17, { color: "#89cc44", armR: -0.9 });
    ctx.strokeStyle = "#5c9e38"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(154, 456); ctx.quadraticCurveTo(164, 436, 144, 424); ctx.stroke();

    // Beige bean in wide tilted straw sunhat with white bucket & water squirt tube!
    const shX = 432, shY = 456;
    D.drawPea(ctx, shX, shY, 17, { color: "#d8bc84", dir: -1, armL: -0.3, armR: 0.35 });
    // Wide straw sunhat tilted back
    ctx.fillStyle = "#e6be7a"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(shX + 10, shY - 14, 30, 9, 0.42, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(shX + 6, shY - 20, 12, Math.PI, 0); ctx.fill(); ctx.stroke();
    // White bucket with handle
    ctx.fillStyle = "#f4efe6"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    D.roundRect(ctx, shX - 46, shY + 6, 16, 18, 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(shX - 38, shY + 6, 7, Math.PI, 0); ctx.stroke();
    // Water squirt droplets arcing up-left
    ctx.fillStyle = "#7ec4f4"; ctx.strokeStyle = "#4884b8"; ctx.lineWidth = 1.2;
    for (let d = 0; d < 4; d++) {
      const dx = shX - 44 - d * 12;
      const dy = shY - 10 - d * 7 + Math.sin(t * 6 + d) * 3;
      ctx.beginPath(); ctx.ellipse(dx, dy, 4.2, 2.6, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Lower-left Bean Teacher holding a LONG JUMP ROPE + yellow bean running with rattle!
    // Long jump rope stretching from far-left edge through teacher's hand toward yellow bean
    ctx.strokeStyle = "#5c6878"; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, 496);
    ctx.quadraticCurveTo(78, 514 + Math.sin(t * 3.5) * 4, 158, 514);
    ctx.quadraticCurveTo(234, 512 + Math.sin(t * 3.5) * 5, 304, 502);
    ctx.stroke();
    D.drawTeacher(ctx, 146, 548, 0.92, { color: "#a8c658", armL: -0.5, armR: -0.25 });
    // Yellow bean hopping happily holding little white round rattle/paddle
    const ybY = 526 - Math.abs(Math.sin(t * 4.4)) * 6;
    D.drawPea(ctx, 316, ybY, 17, { color: "#f4dc52", dir: -1, armL: -0.8, armR: -0.2 });
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(340, ybY + 2); ctx.lineTo(354, ybY - 8); ctx.stroke();
    ctx.beginPath(); ctx.arc(360, ybY - 12, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // 4. MIDDLE-RIGHT: Bright yellow round play mat with tea-party toys, 6 diverse beans & brown bean waving green hat!
    ctx.save();
    ctx.fillStyle = "#f2e44c"; ctx.strokeStyle = "#8a8a38"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(866, 512, 184, 72, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Play-house tea-party cups, bowls, leaf plate, berries & tiny music notes
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
    for (const [dx, dy] of [[820, 498], [852, 508], [888, 512], [916, 498]]) {
      ctx.beginPath(); ctx.ellipse(dx, dy, 9, 5.5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = "#86c84a";
    ctx.beginPath(); ctx.ellipse(868, 492, 13, 6.5, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#c484c8";
    ctx.beginPath(); ctx.arc(840, 512, 3.2, 0, Math.PI * 2); ctx.arc(898, 504, 3.2, 0, Math.PI * 2); ctx.fill();
    // Tiny musical note floating near singing black bean
    ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(840, 482, 3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(843, 482); ctx.lineTo(843, 468); ctx.lineTo(852, 471); ctx.stroke();

    // 6 diverse beans playing on the yellow mat
    D.drawPea(ctx, 756, 466, 17, { color: "#e6eef6", armL: -0.4, armR: 0.3 });
    D.drawPea(ctx, 746, 516, 17, { color: "#dfc08c", armL: 0.4, armR: -0.3 });
    // Singing black bean at top-back with arms raised high
    D.drawPea(ctx, 880, 434 - Math.abs(Math.sin(t * 5)) * 6, 18, { color: "#32363a", armL: -1.1, armR: -0.9 });
    // Pale blue-white sitting bean in front
    D.drawPea(ctx, 834, 536, 17, { color: "#dce4f0", noLegs: true, armL: -0.3, armR: 0.2 });
    // Speckled pinto bean on right front
    drawSpeckledBean(ctx, 942, 536, 18, { armL: -0.3, armR: 0.3 });
    // Green bean sitting on right edge
    D.drawPea(ctx, 966, 488, 16, { color: "#98d44e", noLegs: true });

    // Brown bean just left of the mat waving a green leafy cap high!
    D.drawPea(ctx, 612, 496, 18, { color: "#9c6e44", armL: -0.95, armR: -0.75 });
    ctx.fillStyle = "#7ec43c"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(584, 468, 16, Math.PI * 0.85, Math.PI * 2.15); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // 5. BOTTOM: Curved pale-blue tiled wading pool with splashing, dual fishing, tiered daisy waterfall, sailboat, squirt gun & teacher comforting CRYING bean!
    ctx.save();
    // Pool rim with subtle radial tile seams
    ctx.fillStyle = "#dce8f8"; ctx.strokeStyle = "#5278a8"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.ellipse(420, 744, 462, 156, 0, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(82, 120, 168, 0.38)"; ctx.lineWidth = 1.3;
    for (let a = Math.PI + 0.12; a < Math.PI * 2 - 0.12; a += 0.18) {
      ctx.beginPath();
      ctx.moveTo(420 + Math.cos(a) * 438, 748 + Math.sin(a) * 134);
      ctx.lineTo(420 + Math.cos(a) * 462, 744 + Math.sin(a) * 156);
      ctx.stroke();
    }
    // Sky-blue pool water
    ctx.fillStyle = "#85b7e6"; ctx.strokeStyle = "#5278a8"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(420, 748, 438, 134, 0, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Gentle animated water ripples
    ctx.strokeStyle = "rgba(255,255,255,0.78)"; ctx.lineWidth = 1.9;
    for (let i = 0; i < 4; i++) {
      const rp = (t * 0.52 + i * 0.25) % 1;
      ctx.globalAlpha = 1 - rp;
      ctx.beginPath(); ctx.ellipse(310 + i * 90, 678 + (i % 2) * 16, 16 + rp * 44, 5 + rp * 14, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.globalAlpha = 1;

    // Far-left lily pad + green bean splashing wildly with big white frothy splash!
    ctx.fillStyle = "#88c848"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(10, 674, 30, 14, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    D.drawPea(ctx, 96, 668 - Math.abs(Math.sin(t * 6)) * 7, 18, { color: "#89cc44", noLegs: true, armL: -1.15, armR: -1.15 });
    // Expressive frothy white splash plumes
    ctx.fillStyle = "rgba(255,255,255,0.85)"; ctx.strokeStyle = "#6a98c8"; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(74, 704);
    ctx.quadraticCurveTo(96, 682, 118, 694);
    ctx.quadraticCurveTo(138, 656, 168, 672);
    ctx.quadraticCurveTo(188, 650, 198, 688);
    ctx.quadraticCurveTo(176, 698, 152, 704);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Dual fishing beans on pool rim: red-brown bean catches pink toy fish; green bean dips line into white toy boat/bowl!
    D.drawPea(ctx, 342, 594, 17, { color: "#9e4648", dir: -1, armL: -0.35 });
    D.drawPea(ctx, 402, 596, 17, { color: "#68b848", dir: -1, armL: -0.25 });
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    // Rod 1 & wavy line to pink toy fish
    ctx.beginPath(); ctx.moveTo(324, 592); ctx.lineTo(254, 566); ctx.stroke();
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(254, 566); ctx.bezierCurveTo(258, 608, 278, 636, 294, 668); ctx.stroke();
    ctx.fillStyle = "#f29688"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(306, 674, 14, 8.5, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(319, 674); ctx.lineTo(331, 666); ctx.lineTo(331, 682); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(298, 672, 1.6, 0, Math.PI * 2); ctx.fill();
    // Rod 2 & line to floating white bowl with red bobber
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(384, 596); ctx.bezierCurveTo(366, 622, 392, 646, 380, 674); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.arc(380, 676, 14, 0, Math.PI); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e05a4f";
    ctx.beginPath(); ctx.arc(380, 673, 4.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Tiered Daisy Waterfall + white bean pouring water from green leaf pitcher!
    // 3-tier stone/shell waterfall steps
    ctx.fillStyle = "#d2e4f8"; ctx.strokeStyle = "#5278a8"; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.ellipse(560, 608, 36, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(534, 626, 40, 11, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(504, 648, 34, 11, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Flowing water ribbons cascading down the tiers
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(526, 594); ctx.quadraticCurveTo(514, 616, 492, 658);
    ctx.moveTo(532, 598); ctx.quadraticCurveTo(520, 622, 500, 666);
    ctx.stroke();
    // White bean standing on top tier tipping green watering pitcher
    D.drawPea(ctx, 574, 578, 16, { color: "#edf2f8", dir: -1, armL: -0.3 });
    ctx.fillStyle = "#7ec43c"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(538, 590, 14, 8, -0.45, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Pretty white daisy with yellow center & green stem tucked on the waterfall!
    ctx.strokeStyle = "#5c9e38"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(506, 636); ctx.lineTo(488, 662); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.2;
    for (let a = 0; a < 7; a++) {
      const ang = (a / 7) * Math.PI * 2;
      ctx.beginPath(); ctx.ellipse(508 + Math.cos(ang) * 10, 632 + Math.sin(ang) * 10, 6, 3.6, ang, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = "#f6d854"; ctx.beginPath(); ctx.arc(508, 632, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Cute sailboat bobbing in the pool (green hull, white & orange-red sails)
    const boatX = 568 + Math.sin(t * 1.4) * 14, boatY = 696 + Math.sin(t * 3.5) * 3;
    ctx.fillStyle = "#88cc44"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(boatX - 24, boatY); ctx.lineTo(boatX + 24, boatY); ctx.lineTo(boatX + 15, boatY + 11); ctx.lineTo(boatX - 15, boatY + 11); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.moveTo(boatX, boatY); ctx.lineTo(boatX, boatY - 34); ctx.lineTo(boatX - 19, boatY - 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e0644c";
    ctx.beginPath(); ctx.moveTo(boatX + 2, boatY); ctx.lineTo(boatX + 2, boatY - 30); ctx.lineTo(boatX + 18, boatY - 3); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Water-squirting yellow-green bean running right with bamboo squirt tube & animated droplets!
    D.drawPea(ctx, 704, 608, 16, { color: "#bedc64", dir: 1, armR: 0.15 });
    ctx.fillStyle = "#d8c484"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(722, 608); ctx.lineTo(746, 616); ctx.lineTo(744, 621); ctx.lineTo(720, 613); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#7ec4f4"; ctx.strokeStyle = "#4884b8"; ctx.lineWidth = 1.2;
    for (let d = 0; d < 4; d++) {
      const prog = ((t * 2.2 + d * 0.25) % 1);
      const dx = 750 + prog * 46;
      const dy = 618 + prog * 18 + Math.sin(d * 2.1) * 4;
      ctx.beginPath(); ctx.ellipse(dx, dy, 4.5, 2.3, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // BOTTOM-RIGHT CORNER: Kind Bean Teacher bending gently to comfort a tiny CRYING green bean (with tears!)
    D.drawTeacher(ctx, 932, 628, 0.92, { color: "#88c440", dir: -1, armL: 0.55, armR: 0.35 });
    // Tiny crying green bean (drawn custom so it has sad crying expression & teardrops!)
    ctx.save();
    ctx.translate(866, 650);
    // Legs
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-4, 12); ctx.lineTo(-5, 21); ctx.lineTo(-2, 21);
    ctx.moveTo(4, 12); ctx.lineTo(5, 21); ctx.lineTo(8, 21);
    // Arms reaching out to teacher
    ctx.moveTo(-12, 1); ctx.lineTo(-20, -4);
    ctx.moveTo(12, 1); ctx.lineTo(24, -4);
    ctx.stroke();
    // Body
    ctx.fillStyle = "#a8d854";
    ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Crying face: squeezed eyes + sad open mouth + blue teardrops!
    ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-6, -3); ctx.lineTo(-2, -1); ctx.lineTo(-6, 1);
    ctx.moveTo(6, -3); ctx.lineTo(2, -1); ctx.lineTo(6, 1);
    ctx.stroke();
    ctx.fillStyle = "#e06c64";
    ctx.beginPath(); ctx.arc(0, 6, 3.2, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Sparkling teardrops
    ctx.fillStyle = "#68b8f8";
    ctx.beginPath(); ctx.ellipse(-7, 4 + Math.sin(t * 6) * 1.5, 2.2, 3.5, 0.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(7, 4 + Math.cos(t * 6) * 1.5, 2.2, 3.5, -0.2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p15: 爸爸来接小豆子们，路上要买好吃的， (faithful to frame_14.jpg)
// Shared helper: Ornate blue-and-white domed pavilion ("豆子银行" Bean Bank, p15 & p16)
  function drawBeanBank(ctx, x, y, scale, showBanker) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale || 1, scale || 1);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    // Scalloped blue-and-white dome
    ctx.fillStyle = "#7caae2";
    ctx.beginPath(); ctx.arc(0, -42, 72, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // White dome ribs
    ctx.fillStyle = "#ffffff";
    for (const rx of [-36, 0, 36]) {
      ctx.beginPath(); ctx.ellipse(rx, -74, 14, 34, rx * 0.008, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Finial on top
    ctx.fillStyle = "#f4cf44";
    ctx.beginPath(); ctx.arc(0, -120, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Cornice band + sign
    ctx.fillStyle = "#ffffff";
    D.roundRect(ctx, -82, -46, 164, 24, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.font = "bold 14px 'PingFang SC', sans-serif"; ctx.textAlign = "center";
    ctx.fillText("豆子银行", 0, -29);
    // Fluted columns & arched entrance
    ctx.fillStyle = "#e8f2fc";
    ctx.fillRect(-74, -22, 148, 72); ctx.strokeRect(-74, -22, 148, 72);
    ctx.fillStyle = "#ffffff";
    for (const cx of [-66, -42, 42, 66]) {
      ctx.fillRect(cx - 6, -22, 12, 72); ctx.strokeRect(cx - 6, -22, 12, 72);
    }
    // Arched door
    ctx.fillStyle = "#5c88c4";
    ctx.beginPath(); ctx.arc(0, 14, 22, Math.PI, 0); ctx.lineTo(22, 50); ctx.lineTo(-22, 50); ctx.closePath(); ctx.fill(); ctx.stroke();
    if (showBanker) {
      // Yellow bean banker in top hat walking out
      D.drawPea(ctx, 18, 44, 13, { color: "#f6d84e", noShadow: true });
      ctx.fillStyle = "#3a4452";
      ctx.fillRect(10, 22, 16, 10); ctx.fillRect(6, 30, 24, 3);
    }
    ctx.restore();
  }

  // p15: 爸爸来接小豆子们，路上要买好吃的，
  SCENES.p15 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#fdf9f2", "#f6ede0");

    // Soft warm evening street wash
    ctx.fillStyle = "rgba(232, 210, 186, 0.25)";
    ctx.fillRect(0, 295, W, 175);

    // === TOP-LEFT: Yellow flower-shaped pharmacy / health shop ===
    ctx.save();
    ctx.translate(225, 168);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    // Yellow shop frame
    ctx.fillStyle = "#fce478";
    D.roundRect(ctx, -185, -96, 370, 182, 16); ctx.fill(); ctx.stroke();
    // Bottle shelves inside
    ctx.fillStyle = "#fffaf0";
    D.roundRect(ctx, -168, -76, 195, 86, 6); ctx.fill(); ctx.stroke();
    const botCols = ["#7cc440", "#e86858", "#5488c4", "#f4cf44", "#a86cc4"];
    for (let r = 0; r < 2; r++) {
      for (let b = 0; b < 8; b++) {
        ctx.fillStyle = botCols[(b + r * 2) % botCols.length];
        D.roundRect(ctx, -158 + b * 22, -68 + r * 40, 14, 28, 3); ctx.fill(); ctx.stroke();
      }
    }
    // Ant-lifting-strawberries poster on right wall
    ctx.fillStyle = "#ffffff";
    D.roundRect(ctx, 46, -74, 118, 72, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e85858";
    ctx.beginPath(); ctx.arc(92, -48, 10, 0, Math.PI * 2); ctx.arc(118, -48, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#484e58";
    ctx.beginPath(); ctx.ellipse(105, -24, 14, 6, 0, 0, Math.PI * 2); ctx.fill();
    // Counter + white garlic shopkeeper + cucumber mom & purple eggplant customer
    ctx.fillStyle = "#f2b84a";
    D.roundRect(ctx, -168, 22, 336, 48, 8); ctx.fill(); ctx.stroke();
    D.drawPea(ctx, -65, 6, 16, { color: "#f8f4e8", noLegs: true, noShadow: true }); // garlic shopkeeper
    D.drawPea(ctx, 45, 36, 15, { color: "#7cc440", noShadow: true }); // cucumber customer
    D.drawPea(ctx, 115, 34, 16, { color: "#7b52a4", noShadow: true }); // eggplant customer
    ctx.restore();

    // === TOP-RIGHT: Warm pink-peach bakery with chef-hat baker & Dad + 4 beans buying bread! ===
    ctx.save();
    ctx.translate(748, 168);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.fillStyle = "#fad4c8";
    D.roundRect(ctx, -210, -96, 420, 182, 16); ctx.fill(); ctx.stroke();
    // Scalloped pink awning top
    ctx.fillStyle = "#f29488";
    for (let sx = -195; sx <= 165; sx += 45) {
      ctx.beginPath(); ctx.arc(sx + 22, -96, 22, 0, Math.PI); ctx.fill(); ctx.stroke();
    }
    // Baker in white chef hat holding 2 polka-dot bread bags!
    D.drawPea(ctx, -95, -24, 18, { color: "#f6e6c8", noLegs: true, noShadow: true });
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(-95, -48, 14, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Polka-dot bakery bags
    for (const bx of [-128, -62]) {
      ctx.fillStyle = "#ffe6ec"; D.roundRect(ctx, bx - 10, -28, 20, 24, 3); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e85c78"; ctx.beginPath(); ctx.arc(bx - 3, -18, 2, 0, Math.PI * 2); ctx.arc(bx + 4, -12, 2, 0, Math.PI * 2); ctx.fill();
    }
    // Scalloped pastry display counter full of cupcakes, tarts, loaves
    ctx.fillStyle = "#fff8ee";
    D.roundRect(ctx, -185, 8, 370, 56, 8); ctx.fill(); ctx.stroke();
    const pCols = ["#e89844", "#f4cf58", "#d4783c", "#f298a8", "#e8a852"];
    for (let k = 0; k < 10; k++) {
      ctx.fillStyle = pCols[k % pCols.length];
      ctx.beginPath(); ctx.ellipse(-155 + k * 34, 24, 12, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Dad (seen from side) & 4 little beans at bakery counter
    D.drawDad(ctx, 138, 24, 0.72, { dir: -1, briefcase: true });
    for (let i = 0; i < 4; i++) {
      D.drawPea(ctx, -20 + i * 36, 48, 13, { cap: true, capColor: "#5488c4" });
    }
    ctx.restore();

    // === CENTER STREET: Festive balloon banner (left) + Dad & ALL 5 little green beans walking hand-in-hand! ===
    // Festive vertical banner with colorful balloons on far left
    ctx.save();
    ctx.translate(66, 365);
    ctx.fillStyle = "#fce478"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    D.roundRect(ctx, -22, -62, 44, 118, 6); ctx.fill(); ctx.stroke();
    const balCols = ["#e85c52", "#5488c4", "#7cc440", "#f4cf44"];
    for (let b = 0; b < 4; b++) {
      const bx = -24 + b * 16, by = -84 - (b % 2) * 14 + Math.sin(t * 3 + b) * 4;
      ctx.beginPath(); ctx.moveTo(bx, by + 12); ctx.lineTo(0, -62); ctx.stroke();
      ctx.fillStyle = balCols[b];
      ctx.beginPath(); ctx.ellipse(bx, by, 10, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // Dad Bean (glasses) + ALL 5 little green beans walking hand-in-hand across the middle street!
    const walkX = 240 + p * 85;
    D.drawDad(ctx, walkX, 368, 1.0, { dir: 1, walk: t * 4.8, armR: 0.25 });
    for (let i = 0; i < 5; i++) {
      const px = walkX + 76 + i * 66;
      const py = 392 - Math.abs(Math.sin(t * 6 + i * 0.7)) * 7;
      D.drawPea(ctx, px, py, 19, {
        cap: true, capColor: "#5488c4",
        legL: Math.sin(t * 6 + i) * 0.5, legR: -Math.sin(t * 6 + i) * 0.5,
        armL: -0.25, armR: -0.25
      });
      // Last bean proudly carrying Dad's black briefcase!
      if (i === 4) {
        ctx.fillStyle = "#3a4452"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
        D.roundRect(ctx, px + 18, py + 4, 24, 18, 3); ctx.fill(); ctx.stroke();
      }
    }

    // === BOTTOM-LEFT: Blue-and-white striped awning music shop / street band! ===
    ctx.save();
    ctx.translate(255, 578);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.fillStyle = "#e8f2fc";
    D.roundRect(ctx, -210, -76, 420, 146, 12); ctx.fill(); ctx.stroke();
    // Blue-and-white striped awning
    for (let k = 0; k < 10; k++) {
      ctx.fillStyle = k % 2 === 0 ? "#5c8ed4" : "#ffffff";
      ctx.fillRect(-210 + k * 42, -76, 42, 26); ctx.strokeRect(-210 + k * 42, -76, 42, 26);
    }
    // Street band: Drum, Lemon playing trombone, Carrot playing saxophone, Purple flower singing!
    // Big bass drum
    ctx.fillStyle = "#f4cf44"; ctx.beginPath(); ctx.arc(-138, 12, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(-138, 12, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Yellow lemon playing trombone
    D.drawPea(ctx, -52, 16, 17, { color: "#f6d84e", noShadow: true });
    ctx.strokeStyle = "#d89c28"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(-36, 12); ctx.lineTo(14, 4); ctx.stroke();
    // Orange carrot playing saxophone
    ctx.fillStyle = "#f08a38"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    ctx.beginPath(); ctx.ellipse(48, 14, 14, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#d89c28"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(62, 12); ctx.quadraticCurveTo(84, 34, 96, 18); ctx.stroke();
    // Purple flower singing + musical notes!
    D.drawPea(ctx, 144, 16, 16, { color: "#9c6ec4", noShadow: true, mouth: "open" });
    // Vector musical notes (no font tofu!)
    ctx.fillStyle = "#4c72a8"; ctx.strokeStyle = "#4c72a8"; ctx.lineWidth = 2;
    const n1y = -18 - Math.sin(t * 5) * 5, n2y = -24 - Math.cos(t * 5) * 5;
    ctx.beginPath(); ctx.ellipse(104, n1y, 5, 3.5, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(108, n1y); ctx.lineTo(108, n1y - 16); ctx.lineTo(116, n1y - 12); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(154, n2y, 5, 3.5, -0.3, 0, Math.PI * 2); ctx.ellipse(168, n2y - 3, 5, 3.5, -0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(158, n2y); ctx.lineTo(158, n2y - 16); ctx.lineTo(172, n2y - 19); ctx.lineTo(172, n2y - 3); ctx.stroke();
    ctx.restore();

    // === BOTTOM-RIGHT: Ornate blue-and-white domed pavilion ("豆子银行") ===
    drawBeanBank(ctx, 795, 598, 1.0, false);

    D.drawCaption(ctx, text, W);
  };

  // p16: 早餐面包样式多，你拿一袋，我拿一盒。
  SCENES.p16 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#fdf9f2", "#f6ede0");

    // === TOP-LEFT: Seafood stall ("一尾", "鲜鱼") ===
    ctx.save();
    ctx.translate(235, 168);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.fillStyle = "#e6f2fc";
    D.roundRect(ctx, -195, -96, 390, 182, 14); ctx.fill(); ctx.stroke();
    // Hanging signs ("鲜鱼", "一尾")
    ctx.fillStyle = "#ffffff";
    D.roundRect(ctx, -172, -84, 62, 26, 4); ctx.fill(); ctx.stroke();
    D.roundRect(ctx, -98, -84, 62, 26, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.font = "bold 14px 'PingFang SC', sans-serif"; ctx.textAlign = "center";
    ctx.fillText("鲜鱼", -141, -66); ctx.fillText("一尾", -67, -66);
    // Green bell-pepper fishmonger (headband, blue apron)
    D.drawPea(ctx, -10, -24, 18, { color: "#6ec040", noLegs: true, noShadow: true });
    ctx.fillStyle = "#ffffff"; ctx.fillRect(-26, -38, 32, 6); ctx.strokeRect(-26, -38, 32, 6);
    ctx.fillStyle = "#5488c4"; ctx.fillRect(-20, -10, 20, 20); ctx.strokeRect(-20, -10, 20, 20);
    // Wavy ice counter with fish, crabs, clams
    ctx.fillStyle = "#c8e4fc";
    D.roundRect(ctx, -180, 10, 360, 56, 8); ctx.fill(); ctx.stroke();
    // Fish & red crab
    ctx.fillStyle = "#78a4d4";
    for (const fx of [-135, -75, -15]) {
      ctx.beginPath(); ctx.ellipse(fx, 34, 18, 8, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = "#e85c4a";
    ctx.beginPath(); ctx.ellipse(65, 36, 14, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Green apple lady shopping
    D.drawPea(ctx, 142, 48, 16, { color: "#88cc44", dir: -1 });
    ctx.restore();

    // === TOP-RIGHT: Warm ochre/gold pottery & basketry shop ===
    ctx.save();
    ctx.translate(745, 168);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.fillStyle = "#f4d284";
    D.roundRect(ctx, -210, -96, 420, 182, 14); ctx.fill(); ctx.stroke();
    // Shelves of pottery jugs, bowls & woven baskets
    ctx.fillStyle = "#fff6de";
    D.roundRect(ctx, -190, -76, 380, 86, 6); ctx.fill(); ctx.stroke();
    for (let k = 0; k < 7; k++) {
      ctx.fillStyle = k % 2 === 0 ? "#c88848" : "#d8a858";
      ctx.beginPath(); ctx.ellipse(-155 + k * 52, -46, 14, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e2b868";
      D.roundRect(ctx, -168 + k * 52, -16, 26, 20, 4); ctx.fill(); ctx.stroke();
    }
    // Corn shopkeeper + banana shopper + white radish lady with green-and-white striped parasol!
    D.drawPea(ctx, -78, 42, 16, { color: "#f6d84e" });
    D.drawPea(ctx, 18, 46, 15, { color: "#f4c842" });
    D.drawPea(ctx, 132, 46, 16, { color: "#f8f4ec" });
    // Green-and-white striped parasol
    ctx.beginPath(); ctx.moveTo(148, 42); ctx.lineTo(148, 6); ctx.stroke();
    ctx.fillStyle = "#7cc440";
    ctx.beginPath(); ctx.arc(148, 6, 28, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(148, 6, 28, Math.PI * 1.35, Math.PI * 1.65); ctx.lineTo(148, 6); ctx.closePath(); ctx.fill();
    ctx.restore();

    // === MIDDLE-LEFT: Tall celery/scallion character walking a tiny green caterpillar on a leash! ===
    ctx.save();
    ctx.translate(185, 345);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.fillStyle = "#88cc44";
    D.roundRect(ctx, -10, -34, 20, 56, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-4, -18, 2, 0, Math.PI * 2); ctx.arc(4, -18, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(10, -2); ctx.quadraticCurveTo(38, 18, 62, 18); ctx.stroke();
    // Tiny green caterpillar
    ctx.fillStyle = "#7ec440";
    for (let c = 0; c < 4; c++) {
      ctx.beginPath(); ctx.arc(68 + c * 9, 18 - Math.sin(t * 6 + c) * 2, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // === BOTTOM-LEFT: Ornate blue-and-white domed "豆子银行" (Bean Bank) with yellow top-hat banker! ===
    drawBeanBank(ctx, 185, 592, 1.02, true);

    // === BOTTOM-CENTER-RIGHT (WELL INSIDE FRAME!): Dad & ALL 5 little green beans carrying polka-dot bread bags & striped bread boxes! ===
    const baseX = 390 + p * 55;
    D.drawDad(ctx, baseX, 535, 1.02, { dir: 1, walk: t * 4.5, briefcase: true, armR: 0.35 });
    // Tan shopping bag & brown bread bag in Dad's right hand
    ctx.fillStyle = "#e8c488"; ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    D.roundRect(ctx, baseX + 26, 542, 24, 28, 4); ctx.fill(); ctx.stroke();

    // ALL 5 little green beans in blue caps walking home with pink polka-dot bags ("你拿一袋") & yellow striped boxes ("我拿一盒")!
    const offsets = [[82, 562], [162, 546], [242, 566], [322, 548], [402, 564]];
    for (let i = 0; i < 5; i++) {
      const px = baseX + offsets[i][0];
      const py = offsets[i][1] - Math.abs(Math.sin(t * 6 + i * 0.8)) * 7;
      D.drawPea(ctx, px, py, 19, {
        cap: true, capColor: "#5488c4",
        legL: Math.sin(t * 6 + i) * 0.5, legR: -Math.sin(t * 6 + i) * 0.5,
        armL: 0.2, armR: -0.3
      });
      if (i % 2 === 0) {
        // Pink polka-dot bread bag ("你拿一袋")
        ctx.fillStyle = "#ffe4ec"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
        D.roundRect(ctx, px + 18, py - 8, 22, 26, 4); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#e85c78";
        for (const [dx, dy] of [[24, 0], [34, 2], [29, 10]]) {
          ctx.beginPath(); ctx.arc(px + dx, py + dy, 2.2, 0, Math.PI * 2); ctx.fill();
        }
      } else {
        // Yellow-and-white striped bread box ("我拿一盒")
        ctx.fillStyle = "#fce058"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
        D.roundRect(ctx, px + 16, py - 4, 28, 20, 3); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ffffff"; ctx.fillRect(px + 22, py - 3, 6, 18); ctx.fillRect(px + 34, py - 3, 6, 18);
      }
    }

    D.drawCaption(ctx, text, W);
  };

  // p17: 回到家，先洗澡，
  SCENES.p17 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f8fafd", "#e4eef8");

    // === LEFT BATHROOM AREA: Green-and-white checkered tile floor + purple diamond night window + light-blue arched window ===
    ctx.save();
    // Bathroom wall
    ctx.fillStyle = "#eaf4fc"; ctx.fillRect(0, 0, 565, 215);
    // Purple diamond-latticed night window with glowing star (clipped cleanly!)
    ctx.save();
    D.roundRect(ctx, 48, 42, 138, 128, 8); ctx.fillStyle = "#5c4c96"; ctx.fill(); ctx.clip();
    ctx.strokeStyle = "rgba(255,255,255,0.45)"; ctx.lineWidth = 1.4;
    for (let k = -3; k <= 5; k++) {
      ctx.beginPath(); ctx.moveTo(48 + k * 30, 42); ctx.lineTo(48 + k * 30 + 128, 170); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(48 + k * 30 + 128, 42); ctx.lineTo(48 + k * 30, 170); ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = INK; ctx.lineWidth = 2; D.roundRect(ctx, 48, 42, 138, 128, 8); ctx.stroke();
    ctx.fillStyle = "#fce468";
    ctx.beginPath(); ctx.arc(138, 82, 7, 0, Math.PI * 2); ctx.fill();
    // Light-blue arched window
    ctx.fillStyle = "#b8daf6"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(222, 170); ctx.lineTo(222, 102); ctx.arc(285, 102, 63, Math.PI, 0); ctx.lineTo(348, 170); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Green-and-white checkered tile floor (y=215..525)
    for (let row = 0; row < 8; row++) {
      for (let col = 0; col < 14; col++) {
        ctx.fillStyle = (row + col) % 2 === 0 ? "#ffffff" : "#cde8b4";
        ctx.fillRect(col * 40.5, 215 + row * 39, 40.5, 39);
      }
    }
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.strokeRect(0, 215, 565, 312);
    ctx.restore();

    // Soap-suds bean washing hair (upper-left) + yellow rubber duck!
    D.drawPea(ctx, 118, 286, 19, { armL: -1.1, armR: -1.1 });
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    for (const [sx, sy, sr] of [[106, 264, 9], [118, 258, 11], [132, 264, 9]]) {
      ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Yellow rubber duck
    ctx.fillStyle = "#fce048"; ctx.beginPath(); ctx.ellipse(178, 306, 11, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(172, 298, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Flower-shaped showerhead spraying a bean scrubbing its back with towel!
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(418, 175); ctx.lineTo(418, 206); ctx.stroke();
    ctx.fillStyle = "#f4cf44";
    ctx.beginPath(); ctx.arc(418, 214, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#68b4f4"; ctx.lineWidth = 1.8; ctx.setLineDash([5, 5]);
    for (const dx of [-16, -6, 6, 16]) {
      ctx.beginPath(); ctx.moveTo(418 + dx * 0.4, 226); ctx.lineTo(418 + dx, 290); ctx.stroke();
    }
    ctx.setLineDash([]);
    ctx.restore();
    D.drawPea(ctx, 418, 298, 19, { armL: -0.6, armR: 0.5 });

    // Bean carrying washbasin in center-right of bathroom
    D.drawPea(ctx, 505, 425, 18, { armL: 0.4, armR: 0.4 });
    ctx.fillStyle = "#fce058"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(475, 442, 16, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // White oval bathtub with Dad Bean bathing splashing little green bean + blue spouting whale + 2 sailboats + bean by tub edge!
    ctx.save();
    ctx.translate(245, 428);
    // Dad kneeling behind tub
    D.drawDad(ctx, -85, -18, 0.92, { dir: 1, armR: 0.35 + Math.sin(t * 7) * 0.15 });
    // Bathtub body
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.ellipse(0, 12, 118, 46, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#a8daf8";
    ctx.beginPath(); ctx.ellipse(0, 8, 102, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Splashing little bean inside tub
    D.drawPea(ctx, -28, -4 + Math.sin(t * 6) * 3, 17, { noLegs: true, noShadow: true, armL: -0.9, armR: -0.9 });
    // Blue spouting whale toy!
    ctx.fillStyle = "#548cd4";
    ctx.beginPath(); ctx.ellipse(42, 8, 22, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#68b4f4"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(42, -5); ctx.quadraticCurveTo(34, -22, 26, -12); ctx.moveTo(42, -5); ctx.quadraticCurveTo(50, -22, 58, -12); ctx.stroke();
    // 2 tiny toy sailboats
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    for (const [bx, by] of [[-70, 16], [10, 24]]) {
      ctx.beginPath(); ctx.moveTo(bx - 10, by); ctx.lineTo(bx + 10, by); ctx.lineTo(bx + 6, by + 6); ctx.lineTo(bx - 6, by + 6); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bx, by); ctx.lineTo(bx, by - 14); ctx.lineTo(bx + 9, by - 3); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
    // Bean standing by tub edge playing with boat
    D.drawPea(ctx, 385, 445, 18, { dir: -1, armL: 0.3 });

    // === TOP-RIGHT CHANGING AREA: Yellow-and-white vertical striped walls, scale, growth chart, Mom drying Baby Bean, white bassinet! ===
    ctx.save();
    for (let sx = 565; sx < W; sx += 26) {
      ctx.fillStyle = ((sx - 565) / 26) % 2 === 0 ? "#fff8d6" : "#ffffff";
      ctx.fillRect(sx, 0, 26, 285);
    }
    ctx.fillStyle = "#fce274"; ctx.fillRect(565, 285, W - 565, 242);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.strokeRect(565, 0, W - 565, 527);
    // Growth chart with red pencil on wall
    ctx.fillStyle = "#ffffff"; ctx.fillRect(685, 115, 22, 168); ctx.strokeRect(685, 115, 22, 168);
    ctx.fillStyle = "#e8584a"; ctx.fillRect(712, 188, 22, 6);
    // Blue standing scale
    ctx.fillStyle = "#6ca4e2";
    D.roundRect(ctx, 608, 335, 44, 34, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(630, 352, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Mom kneeling drying Baby Bean with white towel
    D.drawMom(ctx, 738, 392, 0.95, { dir: 1, apron: true, headscarf: true, armR: 0.35 });
    D.drawBaby(ctx, 804, 418, 1.0, {});
    // White baby bassinet on far right
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.ellipse(915, 398, 52, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(875, 416); ctx.lineTo(870, 456); ctx.moveTo(955, 416); ctx.lineTo(960, 456); ctx.stroke();
    ctx.restore();

    // === BOTTOM FOREGROUND: Scalloped white-and-brown kitchen counter with hanging utensils, pots, kettles & clock! ===
    ctx.save();
    ctx.fillStyle = "#e8c494"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.fillRect(0, 527, W, H - 527);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 527, W, 38); ctx.strokeRect(0, 527, W, 38);
    // Hanging utensils (ladles, spatulas, whisk)
    ctx.strokeStyle = "#485868"; ctx.lineWidth = 2.2;
    for (let u = 0; u < 6; u++) {
      const ux = 115 + u * 58;
      ctx.beginPath(); ctx.moveTo(ux, 565); ctx.lineTo(ux, 616); ctx.stroke();
      ctx.fillStyle = "#b8c8d8";
      ctx.beginPath(); ctx.arc(ux, 624, 9, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Pots, yellow kettle & spice jars on counter
    ctx.fillStyle = "#f4cf44"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(545, 514, 24, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d8e4f0"; D.roundRect(ctx, 610, 496, 48, 32, 5); ctx.fill(); ctx.stroke();
    for (let j = 0; j < 4; j++) {
      ctx.fillStyle = j % 2 === 0 ? "#e86858" : "#7cc440";
      D.roundRect(ctx, 695 + j * 30, 502, 20, 26, 4); ctx.fill(); ctx.stroke();
    }
    // Wall clock on column
    D.drawClock(ctx, 565, 595, 22, -Math.PI * 0.15, Math.PI * 0.5, { face: "#ffffff" });
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };


  SCENES.p18 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f3f6fb", "#f7f8f4");

    function crown(cx, cy, s) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(s || 1, s || 1);
      ctx.fillStyle = "#3d6cb3";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(-28, 22);
      ctx.lineTo(-36, -52);
      ctx.lineTo(-14, -26);
      ctx.lineTo(0, -58);
      ctx.lineTo(14, -26);
      ctx.lineTo(36, -52);
      ctx.lineTo(28, 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }
    function plate(x, y, rx, ry, rot) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot || 0);
      ctx.fillStyle = "#f8fbff";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#8aa0b8";
      ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.ellipse(0, 0, rx * 0.62, ry * 0.58, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    function spoon(x, y, rot) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot || 0);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-16, 0); ctx.lineTo(8, 0); ctx.stroke();
      ctx.fillStyle = "#eef3f8";
      ctx.beginPath(); ctx.ellipse(13, 0, 7, 4.2, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    function fork(x, y, rot) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(rot || 0);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(6, 0); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(6, -5); ctx.lineTo(16, -5);
      ctx.moveTo(6, 0); ctx.lineTo(17, 0);
      ctx.moveTo(6, 5); ctx.lineTo(16, 5);
      ctx.moveTo(6, -5); ctx.lineTo(6, 5);
      ctx.stroke();
      ctx.restore();
    }
    function tumbler(x, y, s) {
      ctx.save();
      ctx.translate(x, y); ctx.scale(s || 1, s || 1);
      ctx.fillStyle = "#f4f8fc"; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(-8, -16); ctx.lineTo(8, -16); ctx.lineTo(7, 12); ctx.lineTo(-7, 12); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -16, 8, 3, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    function goblet(x, y, s) {
      ctx.save();
      ctx.translate(x, y); ctx.scale(s || 1, s || 1);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.7; ctx.fillStyle = "#f7fbff";
      ctx.beginPath();
      ctx.moveTo(-11, -22);
      ctx.quadraticCurveTo(-12, -4, 0, -2);
      ctx.quadraticCurveTo(12, -4, 11, -22);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -22, 11, 3.4, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(0, 12); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 13, 9, 3, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    function shaker(x, y, s) {
      ctx.save();
      ctx.translate(x, y); ctx.scale(s || 1, s || 1);
      ctx.fillStyle = "#f7f4ea"; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
      ctx.beginPath();
      ctx.moveTo(-11, 12); ctx.quadraticCurveTo(-13, -6, -7, -12); ctx.lineTo(7, -12);
      ctx.quadraticCurveTo(13, -6, 11, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, -13, 7, 4, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#d9a24a";
      for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.arc(i * 4, -2, 1.3, 0, Math.PI * 2); ctx.fill(); }
      ctx.strokeStyle = "#c9b27a"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.moveTo(-10, 4); ctx.lineTo(10, 4); ctx.stroke();
      ctx.restore();
    }
    function scallops(x1, y1, x2, y2, n) {
      ctx.save();
      ctx.strokeStyle = "#7f9fbe"; ctx.lineWidth = 1.5;
      for (let i = 0; i <= n; i++) {
        const f = i / n;
        const x = x1 + (x2 - x1) * f;
        const y = y1 + (y2 - y1) * f;
        ctx.beginPath(); ctx.arc(x, y, 6, 0.15, Math.PI - 0.15); ctx.stroke();
      }
      ctx.restore();
    }

    // Left kitchen: yellow striped wall + mixer + hanging utensils
    ctx.fillStyle = "#f6e27a";
    ctx.fillRect(0, 78, 168, 250);
    ctx.strokeStyle = "rgba(214, 176, 60, 0.85)"; ctx.lineWidth = 3;
    for (let x = 10; x < 168; x += 16) {
      ctx.beginPath(); ctx.moveTo(x, 78); ctx.lineTo(x, 250); ctx.stroke();
    }
    // stand mixer
    ctx.save();
    ctx.translate(78, 168);
    ctx.fillStyle = "#f4f7fb"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, 28, 28, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    D.roundRect(ctx, -16, -6, 30, 34, 6); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-2, -16, 26, 16, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#8aa0b4"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(-2, -16, 9, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.beginPath(); ctx.moveTo(18, -8); ctx.quadraticCurveTo(42, -2, 36, 16); ctx.stroke();
    ctx.restore();

    // scalloped shelf edge
    ctx.fillStyle = "#fffdf6"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 300);
    ctx.quadraticCurveTo(40, 286, 70, 312);
    ctx.quadraticCurveTo(110, 292, 150, 322);
    ctx.quadraticCurveTo(200, 300, 236, 338);
    ctx.lineTo(236, 470);
    ctx.lineTo(0, 500);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // brown cabinet base
    ctx.fillStyle = "#b98555";
    ctx.beginPath();
    ctx.moveTo(0, 455); ctx.lineTo(210, 430); ctx.lineTo(230, 500); ctx.lineTo(0, 530);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // counter items
    ctx.fillStyle = "#f3d36a"; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
    D.roundRect(ctx, 18, 392, 16, 46, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#7fbf55";
    D.roundRect(ctx, 42, 378, 28, 40, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.ellipse(56, 378, 14, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // jar
    ctx.fillStyle = "#e7d3b0";
    D.roundRect(ctx, 78, 392, 26, 34, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3d6ea8";
    ctx.beginPath(); ctx.ellipse(91, 392, 13, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // green basket
    ctx.fillStyle = "#8fbf62";
    ctx.beginPath(); ctx.ellipse(48, 448, 26, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#4e7d32"; ctx.lineWidth = 1.3;
    for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(48 + i * 8, 436); ctx.lineTo(48 + i * 8, 460); ctx.stroke(); }
    // teapot
    ctx.fillStyle = "#f7fbff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(168, 392, 28, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(168, 376, 16, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e0a24a";
    ctx.beginPath(); ctx.arc(168, 368, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = INK;
    ctx.beginPath(); ctx.moveTo(194, 386); ctx.quadraticCurveTo(214, 392, 196, 404); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(142, 386); ctx.lineTo(128, 378); ctx.stroke();
    // cups
    const cups = [[118, 418], [140, 424], [162, 420], [184, 426], [150, 440], [176, 444]];
    for (const [cx, cy] of cups) {
      ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.ellipse(cx, cy, 9, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f0c56a";
      ctx.beginPath(); ctx.ellipse(cx, cy - 1, 5, 2.6, 0, 0, Math.PI * 2); ctx.fill();
    }

    // Green wavy curtain
    ctx.fillStyle = "#f7fbf4"; ctx.strokeStyle = "#8fbf78"; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(250, 78);
    ctx.lineTo(470, 78);
    ctx.lineTo(470, 250);
    ctx.quadraticCurveTo(430, 292, 392, 268);
    ctx.quadraticCurveTo(350, 318, 312, 286);
    ctx.quadraticCurveTo(276, 330, 250, 300);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#7db85a"; ctx.lineWidth = 3;
    for (let i = 0; i < 5; i++) {
      const x = 276 + i * 38;
      ctx.beginPath();
      ctx.moveTo(x, 92);
      for (let y = 92; y < 270; y += 18) {
        ctx.quadraticCurveTo(x + ((y / 18) % 2 ? 10 : -10), y + 9, x, y + 18);
      }
      ctx.stroke();
    }

    // Yellow dotted dining wall
    ctx.fillStyle = "#f3df55";
    ctx.fillRect(500, 86, 500, 150);
    ctx.fillStyle = "#d08a3a";
    for (let x = 524; x < 990; x += 42) {
      ctx.beginPath(); ctx.arc(x, 118, 4.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f7e7a0";
      ctx.beginPath(); ctx.arc(x, 118, 1.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#d08a3a";
    }

    // Small pedestal lamp table
    ctx.save();
    ctx.translate(545, 250);
    ctx.fillStyle = "#e7c15a"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(0, -28, 42, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f4f7fb";
    ctx.beginPath(); ctx.moveTo(-8, -16); ctx.lineTo(8, -16); ctx.lineTo(12, 28); ctx.lineTo(-12, 28); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 30, 20, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // little plant on lamp table
    ctx.strokeStyle = "#5a9a3a"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, -30); ctx.quadraticCurveTo(-8, -52, 2, -64); ctx.stroke();
    ctx.fillStyle = "#8dcc55";
    ctx.beginPath(); ctx.ellipse(6, -58, 8, 4, 0.6, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Far crown chair at the head of the table
    crown(930, 250, 1.15);

    // Two little peas peeking over the left edge, in crown chairs
    crown(640, 360, 1.05);
    crown(600, 470, 1.08);
    const bob1 = Math.sin(t * 3.2) * 3;
    const bob2 = Math.sin(t * 3.2 + 1.2) * 3;
    D.drawPea(ctx, 655, 348 + bob1, 28, { noLegs: true, dir: 1, armL: 0.7, armR: -0.2, openMouth: true });
    D.drawPea(ctx, 612, 458 + bob2, 30, { noLegs: true, dir: 1, armL: 0.8, armR: -0.15, openMouth: Math.sin(t * 4) > 0 });


    // Dinner table top (perspective)
    ctx.save();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(700, 268);
    ctx.lineTo(1000, 250);
    ctx.lineTo(980, 690);
    ctx.lineTo(560, 640);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // pale blue skirt
    ctx.fillStyle = "#d5e6f6";
    ctx.beginPath();
    ctx.moveTo(560, 640);
    ctx.lineTo(980, 690);
    ctx.lineTo(968, 760);
    ctx.lineTo(548, 712);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
    scallops(575, 628, 690, 292, 14);
    scallops(700, 292, 980, 278, 10);
    scallops(590, 652, 950, 694, 12);

    // Place settings along the left long side
    plate(760, 330, 46, 26, -0.08);
    goblet(868, 318, 1.05);
    fork(742, 372, 0.15);
    spoon(790, 378, 0.1);
    plate(722, 430, 50, 28, -0.1);
    fork(700, 478, 0.2);
    spoon(748, 484, 0.12);
    tumbler(800, 455, 1.05);
    plate(676, 545, 52, 30, -0.12);
    fork(652, 590, 0.25);
    spoon(700, 598, 0.15);

    // Shakers and covered serving dishes on the right half
    shaker(900, 400, 1.15);
    shaker(868, 470, 1.25);
    tumbler(930, 455, 1.0);
    // big covered tureen
    ctx.save();
    ctx.translate(930, 575);
    ctx.fillStyle = "#f4f8fc"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.ellipse(0, 28, 62, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.ellipse(0, 8, 52, 28, 0, Math.PI, 0); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 8, 52, 12, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#7fbf55";
    for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.arc(i * 12, 16, 2.1, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = INK;
    ctx.beginPath(); ctx.ellipse(-58, 6, 10, 7, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(58, 6, 10, 7, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#e7eef6";
    ctx.beginPath(); ctx.arc(0, -16, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    // partial second covered dish at the right edge
    ctx.save();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(1005, 500, 36, 22, 0, Math.PI * 0.7, Math.PI * 1.6); ctx.stroke();
    ctx.restore();
    plate(955, 300, 40, 22, 0.05);
    spoon(900, 292, -0.2);

    // Baby high chair at the near end
    ctx.save();
    ctx.strokeStyle = "#4a5d78"; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(690, 640); ctx.lineTo(678, 730);
    ctx.moveTo(742, 646); ctx.lineTo(754, 734);
    ctx.moveTo(684, 700); ctx.lineTo(748, 706);
    ctx.stroke();
    ctx.fillStyle = "#3d6cb3"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(716, 636, 34, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // blue crown-like back of high chair
    ctx.beginPath();
    ctx.moveTo(688, 632); ctx.lineTo(680, 590); ctx.lineTo(704, 608); ctx.lineTo(716, 578); ctx.lineTo(730, 608); ctx.lineTo(752, 590); ctx.lineTo(744, 632);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // baby pea in blue
    ctx.save();
    ctx.fillStyle = "#3f78c4"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(716, 612, 18, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    D.drawPea(ctx, 716, 596 + Math.sin(t * 4) * 2, 16, { noLegs: true, noArms: true });
    // baby arms holding a fork up
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(702, 604); ctx.lineTo(688, 586); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(730, 604); ctx.lineTo(746, 584); ctx.stroke();
    ctx.fillStyle = "#82c243";
    ctx.beginPath(); ctx.arc(686, 584, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(748, 582, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    fork(688, 568, -1.35);
    plate(716, 648, 28, 12, 0);

    // Bean Mom walking toward the table with a steaming lidded tureen
    const mx = 300 + Math.sin(t * 1.3) * 18 + p * 40;
    const my = 545 + Math.abs(Math.sin(t * 4.4)) * -6;
    D.drawMom(ctx, mx, my, 1.28, { dir: 1, walk: t * 4.4, armL: 0.15, armR: -0.35 });
    ctx.save();
    ctx.translate(mx + 78, my - 8);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.ellipse(0, 22, 40, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 4, 36, 24, 0, 0, Math.PI); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 4, 36, 10, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = "#e39a45";
    ctx.beginPath(); ctx.arc(0, -22, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e08a3c";
    for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.arc(i * 8, -6, 2, 0, Math.PI * 2); ctx.fill(); }
    ctx.strokeStyle = INK;
    ctx.beginPath(); ctx.ellipse(-40, 2, 8, 6, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(40, 2, 8, 6, 0, 0, Math.PI * 2); ctx.stroke();
    // ladle
    ctx.strokeStyle = "#8a6238"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(16, -16); ctx.lineTo(48, -34); ctx.stroke();
    D.drawSteam(ctx, -8, -30, t, 3);
    ctx.restore();

    // Foreground: candle, tulips, jars along the bottom edge
    ctx.save();
    ctx.fillStyle = "#f6e7a8"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(620, 700); ctx.lineTo(640, 700); ctx.lineTo(638, 760); ctx.lineTo(622, 760); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f0a03a";
    ctx.beginPath(); ctx.ellipse(630, 692, 6, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(790, 735);
    ctx.fillStyle = "#eef4fb"; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
    ctx.beginPath(); ctx.moveTo(-12, -8); ctx.lineTo(12, -8); ctx.lineTo(9, 28); ctx.lineTo(-9, 28); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#4e8d38"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-4, -8); ctx.quadraticCurveTo(-16, -40, -8, -62); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(4, -8); ctx.quadraticCurveTo(14, -36, 10, -58); ctx.stroke();
    ctx.fillStyle = "#f3e7a0";
    ctx.beginPath(); ctx.ellipse(-8, -66, 8, 12, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(10, -62, 8, 12, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p19: 晚饭真好吃，饭后聊聊天， (faithful to the picture-book page)
  SCENES.p19 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f4f6fb", "#f7f8f3");

    function crown(cx, cy, s) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(s || 1, s || 1);
      ctx.fillStyle = "#3d6cb3";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.1;
      ctx.beginPath();
      ctx.moveTo(-28, 20);
      ctx.lineTo(-36, -54);
      ctx.lineTo(-14, -26);
      ctx.lineTo(0, -60);
      ctx.lineTo(14, -26);
      ctx.lineTo(36, -54);
      ctx.lineTo(28, 20);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    function plate(x, y, rx, ry, rot) {
      ctx.save();
      ctx.translate(x, y); ctx.rotate(rot || 0);
      ctx.fillStyle = "#fbfdff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#93a8be"; ctx.lineWidth = 1.2;
      ctx.beginPath(); ctx.ellipse(0, 0, rx * 0.66, ry * 0.62, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.restore();
    }
    function foodBits(x, y, n, spread) {
      const cols = ["#f0a23a", "#f6d15a", "#e36b3a", "#8fbf4a", "#f2c14e"];
      for (let i = 0; i < n; i++) {
        ctx.fillStyle = cols[i % cols.length];
        ctx.beginPath();
        ctx.ellipse(x + ((i % 4) - 1.5) * spread, y + (Math.floor(i / 4) - 0.4) * spread * 0.7, 6, 4.2, 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    function fork(x, y, rot) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(6, 0); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(6, -4); ctx.lineTo(15, -4);
      ctx.moveTo(6, 0); ctx.lineTo(16, 0);
      ctx.moveTo(6, 4); ctx.lineTo(15, 4);
      ctx.moveTo(6, -4); ctx.lineTo(6, 4);
      ctx.stroke();
      ctx.restore();
    }
    function spoon(x, y, rot) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(rot || 0);
      ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(-12, 0); ctx.lineTo(6, 0); ctx.stroke();
      ctx.fillStyle = "#eef3f8";
      ctx.beginPath(); ctx.ellipse(11, 0, 6, 3.6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    function stool(cx, cy, s) {
      ctx.save();
      ctx.translate(cx, cy); ctx.scale(s || 1, s || 1);
      ctx.strokeStyle = "#4a5d78"; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-16, 8); ctx.lineTo(-22, 78);
      ctx.moveTo(16, 8); ctx.lineTo(24, 78);
      ctx.moveTo(-2, 10); ctx.lineTo(-2, 80);
      ctx.stroke();
      ctx.beginPath(); ctx.ellipse(0, 52, 22, 7, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = "#3d6cb3"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.ellipse(0, 6, 28, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#3d6cb3";
      ctx.beginPath();
      ctx.moveTo(-24, 4); ctx.lineTo(-30, -40); ctx.lineTo(-10, -18); ctx.lineTo(0, -46); ctx.lineTo(12, -18); ctx.lineTo(30, -40); ctx.lineTo(24, 4);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // Yellow dotted wall
    ctx.fillStyle = "#f3df55";
    ctx.fillRect(0, 78, W, 145);
    ctx.fillStyle = "#d08a3a";
    for (let x = 28; x < W; x += 46) {
      ctx.beginPath(); ctx.arc(x, 112, 4.4, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#f8e9a4";
      ctx.beginPath(); ctx.arc(x, 112, 1.7, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#d08a3a";
    }
    // patterned curtain at far left
    ctx.fillStyle = "#efe6f6"; ctx.strokeStyle = "#b7a3c8"; ctx.lineWidth = 1.6;
    ctx.fillRect(0, 78, 46, 250);
    ctx.stroke();
    for (let y = 100; y < 310; y += 28) {
      ctx.beginPath(); ctx.arc(18, y, 6, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.arc(34, y + 12, 5, 0, Math.PI * 2); ctx.stroke();
    }

    // Retro TV on the right
    ctx.save();
    ctx.translate(860, 250);
    ctx.fillStyle = "#e7eef6"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-62, 70);
    ctx.quadraticCurveTo(-78, 10, -58, -40);
    ctx.quadraticCurveTo(-40, -92, 0, -96);
    ctx.quadraticCurveTo(46, -92, 62, -36);
    ctx.quadraticCurveTo(78, 16, 58, 72);
    ctx.quadraticCurveTo(0, 92, -62, 70);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d5e2ee";
    ctx.beginPath(); ctx.ellipse(0, -28, 46, 40, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#b7dc96";
    ctx.beginPath(); ctx.ellipse(0, -28, 36, 30, 0, 0, Math.PI * 2); ctx.fill();
    // two faces on screen
    ctx.fillStyle = "#8fbf62";
    ctx.beginPath(); ctx.arc(-12, -30, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(14, -26, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(-15, -32, 1.5, 0, Math.PI * 2); ctx.arc(-8, -32, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(11, -28, 1.5, 0, Math.PI * 2); ctx.arc(18, -28, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    [[-28, 48], [0, 54], [28, 48]].forEach(([bx, by]) => {
      ctx.beginPath(); ctx.arc(bx, by, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    });
    ctx.restore();

    // Chairs behind the far side
    crown(250, 250, 1.15);
    crown(455, 245, 1.05);

    // Table
    ctx.save();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(150, 300);
    ctx.lineTo(700, 286);
    ctx.lineTo(640, 640);
    ctx.lineTo(70, 655);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d4e6f6";
    ctx.beginPath();
    ctx.moveTo(70, 655);
    ctx.lineTo(640, 640);
    ctx.lineTo(628, 710);
    ctx.lineTo(58, 724);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.restore();
    // scalloped trim
    ctx.strokeStyle = "#86a4c0"; ctx.lineWidth = 1.5;
    for (let i = 0; i < 16; i++) {
      const f = i / 15;
      ctx.beginPath(); ctx.arc(160 + f * 520, 312 + f * -8, 6, 0.2, Math.PI - 0.1); ctx.stroke();
    }
    for (let i = 0; i < 12; i++) {
      const f = i / 11;
      ctx.beginPath(); ctx.arc(690 - f * 40, 310 + f * 310, 6, 0, Math.PI); ctx.stroke();
    }
    for (let i = 0; i < 14; i++) {
      const f = i / 13;
      ctx.beginPath(); ctx.arc(90 + f * 530, 648 - f * 8, 6, 0, Math.PI); ctx.stroke();
    }

    // Dad and pea at the far side
    D.drawDad(ctx, 255, 248 + Math.sin(t * 2.6) * 2.5, 1.12, { noLegs: true, dir: 1, armR: 0.35 });
    D.drawPea(ctx, 458, 242 + Math.sin(t * 3.1) * 2.5, 30, { noLegs: true, armL: 0.6, armR: -0.5, openMouth: Math.sin(t * 4) > 0.2 });

    // Wine glass at far left
    ctx.save();
    ctx.translate(145, 330);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.7; ctx.fillStyle = "#f7fbff";
    ctx.beginPath();
    ctx.moveTo(-12, -28); ctx.quadraticCurveTo(-13, -6, 0, -2); ctx.quadraticCurveTo(13, -6, 12, -28); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f0d36a";
    ctx.beginPath(); ctx.ellipse(0, -16, 8, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.moveTo(0, -2); ctx.lineTo(0, 16); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 18, 10, 3.2, 0, 0, Math.PI * 2); ctx.fillStyle = "#f7fbff"; ctx.fill(); ctx.stroke();
    ctx.restore();

    // Plates in front of dad and back pea
    plate(250, 345, 48, 26, 0);
    foodBits(246, 344, 6, 12);
    fork(214, 372, 0.4);
    spoon(286, 374, -0.2);
    plate(470, 338, 50, 26, 0);
    foodBits(468, 336, 5, 12);
    // tumbler
    ctx.fillStyle = "#f4f8fc"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(548, 318); ctx.lineTo(568, 316); ctx.lineTo(566, 352); ctx.lineTo(550, 354); ctx.closePath(); ctx.fill(); ctx.stroke();

    // Gravy boat
    ctx.save();
    ctx.translate(330, 400);
    ctx.fillStyle = "#f8fbff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-28, -6);
    ctx.quadraticCurveTo(-36, 16, -8, 20);
    ctx.quadraticCurveTo(24, 22, 34, 4);
    ctx.quadraticCurveTo(18, -8, -8, -10);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(-30, -2, 8, 6, 0.4, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = "#8a6238"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(4, -4); ctx.lineTo(22, -22); ctx.stroke();
    ctx.restore();
    // cup and saucer
    ctx.fillStyle = "#f7fbff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(430, 418, 28, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(428, 404, 16, 12, 0, 0, Math.PI); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(428, 396, 16, 5, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(446, 404, 6, -1.2, 1.2); ctx.stroke();
    spoon(430, 414, 0.3);

    // Flower vase on left of table
    ctx.save();
    ctx.translate(175, 500);
    ctx.fillStyle = "#f4f8fc"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-12, -8); ctx.quadraticCurveTo(-18, 28, -10, 42); ctx.lineTo(12, 42);
    ctx.quadraticCurveTo(18, 26, 12, -8); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 44, 22, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#4f8d36"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(0, -8); ctx.quadraticCurveTo(-6, -50, 2, -92); ctx.stroke();
    ctx.fillStyle = "#7fbf55";
    for (let i = 0; i < 5; i++) {
      ctx.beginPath(); ctx.ellipse(-10, -28 - i * 12, 10, 4, -0.6, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(12, -34 - i * 11, 10, 4, 0.6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = "#d7c6ef";
    for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.arc(2 + (i % 2) * 6, -96 + i * 5, 4, 0, Math.PI * 2); ctx.fill(); }
    ctx.restore();

    // Big central platter
    ctx.save();
    ctx.translate(360, 500);
    ctx.rotate(-0.08);
    ctx.fillStyle = "#fbfdff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.ellipse(0, 0, 108, 52, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const cols = ["#ef9a3c", "#f6d15a", "#e36a38", "#86b84a", "#f2c14e", "#e8883a"];
    for (let i = 0; i < 18; i++) {
      const a = (i / 18) * Math.PI * 2;
      ctx.fillStyle = cols[i % cols.length];
      ctx.beginPath();
      ctx.ellipse(Math.cos(a) * 62, Math.sin(a) * 26, 11, 7, a, 0, Math.PI * 2);
      ctx.fill();
    }
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = cols[(i + 2) % cols.length];
      ctx.beginPath(); ctx.ellipse(-28 + i * 8, -6 + (i % 3) * 6, 9, 6, 0.4, 0, Math.PI * 2); ctx.fill();
    }
    // serving spoon with wooden handle
    ctx.fillStyle = "#c9a36a"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(78, -8, 28, 10, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e8eef4";
    ctx.beginPath(); ctx.ellipse(52, 6, 14, 9, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Mom at near left, eating
    crown(175, 620, 1.05);
    D.drawMom(ctx, 168, 575 + Math.sin(t * 2.4) * 2, 1.05, { dir: 1, headscarf: false, noLegs: true, armL: 0.2, armR: -0.55 });
    plate(250, 575, 46, 24, 0.1);
    foodBits(248, 574, 6, 11);
    spoon(292, 590, 0.2);

    // Two peas on the right in high stools
    stool(690, 455, 1.05);
    stool(620, 575, 1.08);
    D.drawPea(ctx, 688, 430 + Math.sin(t * 3.4) * 2, 28, { noLegs: true, dir: -1, armL: 0.4, armR: -0.7, sleep: true });
    D.drawPea(ctx, 612, 548 + Math.sin(t * 3.1 + 1) * 2, 28, { noLegs: true, dir: -1, armL: 0.5, armR: -0.6 });
    plate(640, 455, 42, 22, 0.1);
    foodBits(636, 454, 5, 10);
    fork(600, 430, -0.5);
    plate(545, 575, 44, 22, 0.05);
    foodBits(542, 574, 5, 10);
    // tipped cup
    ctx.save();
    ctx.translate(575, 545);
    ctx.rotate(-0.9);
    ctx.fillStyle = "#f7fbff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-8, -12); ctx.lineTo(8, -12); ctx.lineTo(7, 12); ctx.lineTo(-7, 12); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "rgba(180, 210, 235, 0.7)";
    ctx.beginPath(); ctx.ellipse(555, 558, 16, 6, 0.2, 0, Math.PI * 2); ctx.fill();

    // Small round side table with bottle and glass
    ctx.save();
    ctx.translate(700, 690);
    ctx.fillStyle = "#c9a06a"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(0, 0, 48, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#6d7f96"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-16, 8); ctx.lineTo(-20, 40); ctx.moveTo(16, 8); ctx.lineTo(22, 40); ctx.stroke();
    ctx.fillStyle = "#f4f8f2"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(-8, -6); ctx.lineTo(8, -6); ctx.lineTo(10, -48); ctx.lineTo(4, -58); ctx.lineTo(4, -70); ctx.lineTo(-4, -70); ctx.lineTo(-4, -58); ctx.lineTo(-10, -48); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#b7d86a";
    ctx.beginPath(); ctx.ellipse(0, -28, 7, 10, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#f7fbff";
    ctx.beginPath(); ctx.moveTo(22, -8); ctx.lineTo(34, -8); ctx.lineTo(32, -28); ctx.lineTo(24, -28); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Dessert sideboard
    ctx.save();
    ctx.fillStyle = "#e7f0fa"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    ctx.beginPath();
    ctx.moveTo(760, 560);
    ctx.lineTo(980, 530);
    ctx.lineTo(1000, 700);
    ctx.lineTo(770, 730);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d5e4f4";
    ctx.beginPath();
    ctx.moveTo(770, 730); ctx.lineTo(1000, 700); ctx.lineTo(1004, 740); ctx.lineTo(772, 768);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    function dessertPlate(x, y, kind) {
      ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
      ctx.beginPath(); ctx.ellipse(x, y, 42, 22, -0.12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (kind === 0) {
        ctx.strokeStyle = "#d98aa0"; ctx.lineWidth = 2;
        for (let i = 0; i < 4; i++) {
          ctx.beginPath(); ctx.arc(x - 12 + i * 9, y - 2 + (i % 2) * 4, 7, 0.2, Math.PI * 1.6); ctx.stroke();
        }
      } else if (kind === 1) {
        for (let i = 0; i < 5; i++) {
          ctx.fillStyle = i % 2 ? "#f0c36a" : "#e8a15a";
          ctx.beginPath(); ctx.ellipse(x - 16 + (i % 3) * 16, y - 4 + Math.floor(i / 3) * 10, 8, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      } else {
        for (let i = 0; i < 4; i++) {
          const dx = x - 14 + (i % 2) * 26;
          const dy = y - 6 + Math.floor(i / 2) * 12;
          ctx.fillStyle = "#f6e2a8"; ctx.fillRect(dx - 8, dy - 5, 16, 10); ctx.strokeRect(dx - 8, dy - 5, 16, 10);
          ctx.fillStyle = "#e7a0b0"; ctx.fillRect(dx - 8, dy - 2, 16, 3);
        }
      }
    }
    dessertPlate(875, 575, 0);
    dessertPlate(885, 630, 1);
    dessertPlate(895, 688, 2);
    ctx.restore();

    // Green rotary phone and candle, bottom left
    ctx.save();
    ctx.translate(150, 700);
    ctx.fillStyle = "#8fbf55"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    D.roundRect(ctx, -36, -8, 78, 28, 8); ctx.fill(); ctx.stroke();
    D.roundRect(ctx, -42, -22, 90, 16, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(4, 6, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = "#f4e2a0"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.fillRect(78, 668, 8, 36); ctx.strokeRect(78, 668, 8, 36);
    ctx.fillStyle = "#ef9a3a";
    ctx.beginPath(); ctx.ellipse(82, 660, 4, 8, 0, 0, Math.PI * 2); ctx.fill();

    D.drawCaption(ctx, text, W);
  };

  // p20: 开开心心玩一会儿……
  SCENES.p20 = function (ctx, t, p, W, H, text) {
    const ink = "#3a4d60";
    ctx.save();
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    // Floor: warm soft sage-grey
    ctx.fillStyle = "#cdd4cb";
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = "rgba(255,255,255,0.05)";
    for (let i = 0; i < 40; i++) {
      const x = (i * 97) % W;
      const y = 280 + (i * 53) % 420;
      ctx.beginPath(); ctx.ellipse(x, y, 18, 6, 0.3, 0, Math.PI * 2); ctx.fill();
    }

    // Upper curtain: purple-blue diamond lattice with dots
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(W, 0);
    ctx.lineTo(W, 292);
    for (let x = W; x >= 0; x -= 36) {
      ctx.quadraticCurveTo(x - 18, 314, x - 36, 292);
    }
    ctx.closePath();
    ctx.fillStyle = "#7d84c4";
    ctx.fill();

    ctx.save();
    ctx.clip();
    const step = 46;
    ctx.strokeStyle = "#4d5698";
    ctx.lineWidth = 1.6;
    for (let k = -8; k <= 30; k++) {
      ctx.beginPath(); ctx.moveTo(k * step, 0); ctx.lineTo(k * step + 340, 340); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(k * step + 340, 0); ctx.lineTo(k * step, 340); ctx.stroke();
    }
    // dots inside diamonds: diamond centers are offset
    ctx.fillStyle = "#5c66aa";
    for (let row = 0; row < 9; row++) {
      for (let col = -2; col < 26; col++) {
        const x = col * step + (row % 2) * (step / 2) + 8;
        const y = row * (step / 2) + 16;
        ctx.beginPath(); ctx.arc(x, y, 2.3, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
    // scalloped hem outline
    ctx.strokeStyle = "#4a548f";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, 292);
    for (let x = 0; x < W; x += 36) {
      ctx.quadraticCurveTo(x + 18, 314, x + 36, 292);
    }
    ctx.stroke();

    // two white/silver hanging curtain tassel cords, far upper-left
    function tassel(x, sway) {
      ctx.strokeStyle = "#f4f7fb";
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.quadraticCurveTo(x + 4 + sway, 90, x - 2 + sway, 168);
      ctx.stroke();
      ctx.strokeStyle = "#d5dde6";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x + 1, 0);
      ctx.quadraticCurveTo(x + 5 + sway, 90, x - 1 + sway, 168);
      ctx.stroke();
      // tassel head
      ctx.fillStyle = "#f7f9fc";
      ctx.strokeStyle = "#c5d0da";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(x - 2 + sway, 176, 5, 8, 0, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.strokeStyle = "#eef2f6";
      ctx.lineWidth = 1.1;
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath();
        ctx.moveTo(x - 2 + sway, 182);
        ctx.lineTo(x - 2 + sway + i * 2.2, 198);
        ctx.stroke();
      }
    }
    const sw = Math.sin(t * 1.6) * 2;
    tassel(46, sw);
    tassel(68, sw * 0.7);
    ctx.restore();

    // ===== Cobalt grand piano =====
    ctx.save();
    ctx.translate(250, 300);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;

    // raised curved lid
    ctx.fillStyle = "#1f78c8";
    ctx.beginPath();
    ctx.moveTo(-158, -22);
    ctx.lineTo(-118, -168);
    ctx.quadraticCurveTo(-70, -186, -18, -150);
    ctx.quadraticCurveTo(28, -118, 46, -62);
    ctx.quadraticCurveTo(20, -36, -30, -22);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#1568b4";
    ctx.beginPath();
    ctx.moveTo(-140, -30);
    ctx.lineTo(-108, -150);
    ctx.quadraticCurveTo(-62, -162, -28, -132);
    ctx.quadraticCurveTo(8, -100, 18, -58);
    ctx.quadraticCurveTo(-20, -36, -70, -28);
    ctx.closePath();
    ctx.fill();

    // body
    ctx.fillStyle = "#1e7ccc";
    ctx.beginPath();
    ctx.moveTo(-168, 18);
    ctx.lineTo(-168, -18);
    ctx.bezierCurveTo(-160, -48, -90, -58, -20, -46);
    ctx.bezierCurveTo(40, -36, 120, -28, 168, -8);
    ctx.quadraticCurveTo(186, 6, 170, 22);
    ctx.lineTo(-150, 28);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // cheek scroll arms
    ctx.fillStyle = "#1a72c0";
    ctx.beginPath();
    ctx.moveTo(-168, -8);
    ctx.quadraticCurveTo(-196, -16, -188, 8);
    ctx.quadraticCurveTo(-182, 22, -166, 14);
    ctx.quadraticCurveTo(-176, 4, -168, -2);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.arc(-184, 2, 8, 0.4, Math.PI * 1.6);
    ctx.stroke();

    // keyboard
    ctx.fillStyle = "#f8fafc";
    ctx.fillRect(-150, 8, 300, 22);
    ctx.strokeRect(-150, 8, 300, 22);
    ctx.fillStyle = "#1c2834";
    for (let k = -140; k < 140; k += 16) {
      if (((k + 140) / 16) % 7 === 2 || ((k + 140) / 16) % 7 === 6) continue;
      ctx.fillRect(k, 8, 6, 13);
    }

    // scrolled legs
    function scrollLeg(x, dir) {
      ctx.fillStyle = "#1b74c2";
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x - 8, 30);
      ctx.bezierCurveTo(x - 10 * dir, 62, x - 34 * dir, 70, x - 36 * dir, 92);
      ctx.bezierCurveTo(x - 38 * dir, 112, x - 10 * dir, 116, x - 4 * dir, 100);
      ctx.bezierCurveTo(x + 2 * dir, 86, x - 16 * dir, 82, x - 14 * dir, 96);
      ctx.bezierCurveTo(x + 8 * dir, 78, x + 10, 52, x + 8, 30);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
    }
    scrollLeg(-132, 1);
    scrollLeg(138, -1);

    // center fluted pedal column
    ctx.fillStyle = "#1a70bc";
    ctx.beginPath();
    ctx.moveTo(-16, 30);
    ctx.lineTo(-14, 86);
    ctx.quadraticCurveTo(0, 96, 14, 86);
    ctx.lineTo(16, 30);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#0f5a9e";
    ctx.lineWidth = 1.2;
    for (const fx of [-8, -3, 3, 8]) {
      ctx.beginPath(); ctx.moveTo(fx, 34); ctx.lineTo(fx * 0.85, 84); ctx.stroke();
    }
    // pedals
    ctx.fillStyle = "#d7b24a";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.3;
    ctx.beginPath(); ctx.ellipse(-8, 90, 6, 3, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(8, 90, 6, 3, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // sheet music
    ctx.fillStyle = "#fbfcfe";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-62, -18);
    ctx.quadraticCurveTo(-34, -30, -2, -18);
    ctx.lineTo(-2, 16);
    ctx.quadraticCurveTo(-34, 6, -62, 16);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-2, -18);
    ctx.quadraticCurveTo(30, -30, 62, -18);
    ctx.lineTo(62, 16);
    ctx.quadraticCurveTo(30, 6, -2, 16);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#8aa0b0";
    ctx.lineWidth = 1;
    for (let r = 0; r < 5; r++) {
      ctx.beginPath(); ctx.moveTo(-54, -12 + r * 4.2); ctx.lineTo(-10, -8 + r * 4.2); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(8, -8 + r * 4.2); ctx.lineTo(54, -12 + r * 4.2); ctx.stroke();
    }
    // green treble clef
    ctx.strokeStyle = "#5ea33a";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-42, 6);
    ctx.bezierCurveTo(-50, -2, -46, -16, -38, -12);
    ctx.bezierCurveTo(-30, -8, -36, 4, -44, 2);
    ctx.bezierCurveTo(-52, 0, -40, -18, -36, -16);
    ctx.stroke();
    // green bass clef
    ctx.beginPath();
    ctx.arc(28, -6, 6, -0.6, Math.PI * 1.2);
    ctx.stroke();
    ctx.fillStyle = "#5ea33a";
    ctx.beginPath(); ctx.arc(38, -8, 1.5, 0, Math.PI * 2); ctx.arc(38, -2, 1.5, 0, Math.PI * 2); ctx.fill();

    // stools and beans from behind
    function stool(sx) {
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      ctx.fillStyle = "#f7f9fb";
      ctx.beginPath(); ctx.ellipse(sx, 108, 16, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(sx - 3, 62);
      ctx.lineTo(sx - 2.5, 104);
      ctx.lineTo(sx + 2.5, 104);
      ctx.lineTo(sx + 3, 62);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(sx, 60, 20, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    function backBean(sx, phase) {
      const tap = Math.sin(t * 8 + phase) * 2;
      ctx.save();
      ctx.translate(sx, 28);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.6;
      // arms reaching forward to keys (up in screen, away from viewer)
      ctx.strokeStyle = "#6aaa34";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-16, 8);
      ctx.quadraticCurveTo(-22, -6 + tap, -14, -16 + tap);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(16, 8);
      ctx.quadraticCurveTo(22, -6 - tap, 12, -16 - tap);
      ctx.stroke();
      ctx.fillStyle = "#8fca45";
      ctx.beginPath(); ctx.arc(-14, -17 + tap, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(12, -17 - tap, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // round back of head/body, no face
      ctx.fillStyle = "#8fca45";
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.ellipse(0, 6, 22, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,0.18)";
      ctx.beginPath(); ctx.ellipse(-6, -2, 7, 5, -0.4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }
    stool(-52);
    stool(48);
    backBean(-52, 0);
    backBean(48, 1.3);
    ctx.restore();

    // ===== floor lamp =====
    ctx.save();
    ctx.translate(640, 250);
    // warm light cone
    const cone = ctx.createLinearGradient(0, -20, -40, 220);
    cone.addColorStop(0, "rgba(255, 244, 200, 0.42)");
    cone.addColorStop(1, "rgba(255, 244, 200, 0)");
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.moveTo(-28, -8);
    ctx.lineTo(8, 6);
    ctx.lineTo(70, 250);
    ctx.lineTo(-150, 250);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "#eef1f6";
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(6, 210);
    ctx.bezierCurveTo(2, 140, 10, 80, 4, 20);
    ctx.stroke();
    ctx.strokeStyle = "#c9c3de";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(6, 210);
    ctx.bezierCurveTo(2, 140, 10, 80, 4, 20);
    ctx.stroke();
    // spiral vine loops along stem
    ctx.strokeStyle = "#f7f8fc";
    ctx.lineWidth = 2.2;
    for (let i = 0; i < 5; i++) {
      const y = 40 + i * 30;
      ctx.beginPath();
      ctx.arc(6 + (i % 2 ? 8 : -8), y, 9, 0.2, Math.PI * 1.7);
      ctx.stroke();
    }
    ctx.strokeStyle = "#d5d0e6";
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 5; i++) {
      const y = 40 + i * 30;
      ctx.beginPath();
      ctx.arc(6 + (i % 2 ? 8 : -8), y, 9, 0.2, Math.PI * 1.7);
      ctx.stroke();
    }
    // ornate curled top branches
    ctx.strokeStyle = "#f4f6fb";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(4, 18);
    ctx.bezierCurveTo(18, -10, 48, -6, 42, 16);
    ctx.bezierCurveTo(38, 30, 22, 24, 28, 12);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(8, 8);
    ctx.bezierCurveTo(30, -28, 62, -8, 50, 18);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.bezierCurveTo(-16, -16, -8, -36, 10, -28);
    ctx.stroke();

    // drooping tulip shade angled left
    ctx.save();
    ctx.translate(-36, -18);
    ctx.rotate(-0.7);
    ctx.fillStyle = "#f7f8fc";
    ctx.strokeStyle = "#b7b3d0";
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(-6, -36);
    ctx.quadraticCurveTo(-48, -18, -42, 22);
    ctx.quadraticCurveTo(-10, 42, 28, 18);
    ctx.quadraticCurveTo(36, -16, 10, -38);
    ctx.quadraticCurveTo(2, -46, -6, -36);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // pink blush interior
    ctx.fillStyle = "#f4b7c8";
    ctx.beginPath();
    ctx.moveTo(-38, 16);
    ctx.quadraticCurveTo(-8, 40, 24, 14);
    ctx.quadraticCurveTo(-6, 26, -38, 16);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
    // base
    ctx.strokeStyle = "#d5d0e4";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-10, 212);
    ctx.quadraticCurveTo(6, 202, 22, 212);
    ctx.stroke();
    ctx.restore();

    // ===== pineapple pedestal far right =====
    ctx.save();
    ctx.translate(900, 300);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    // flared bowl
    ctx.fillStyle = "#f7faf8";
    ctx.beginPath();
    ctx.moveTo(-36, -8);
    ctx.quadraticCurveTo(-40, 16, -16, 22);
    ctx.lineTo(16, 22);
    ctx.quadraticCurveTo(40, 16, 36, -8);
    ctx.quadraticCurveTo(0, 4, -36, -8);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, -8, 36, 10, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#eef4f2";
    ctx.fill(); ctx.stroke();
    // stem with chevron
    ctx.fillStyle = "#f8fbf9";
    ctx.beginPath();
    ctx.moveTo(-12, 22);
    ctx.lineTo(-10, 118);
    ctx.lineTo(10, 118);
    ctx.lineTo(12, 22);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#7fb56a";
    ctx.lineWidth = 1.5;
    for (let y = 32; y < 112; y += 14) {
      ctx.beginPath();
      ctx.moveTo(-9, y);
      ctx.lineTo(0, y + 7);
      ctx.lineTo(9, y);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-9, y + 6);
      ctx.lineTo(0, y + 13);
      ctx.lineTo(9, y + 6);
      ctx.stroke();
    }
    // green base
    ctx.fillStyle = "#8fca62";
    ctx.strokeStyle = ink;
    ctx.beginPath();
    ctx.ellipse(0, 122, 16, 6, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // pineapple fruit
    ctx.fillStyle = "#d2b07a";
    ctx.beginPath();
    ctx.ellipse(0, -36, 24, 30, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#a88858";
    ctx.lineWidth = 1.1;
    for (let i = -3; i <= 3; i++) {
      ctx.beginPath();
      ctx.moveTo(i * 7 - 16, -58);
      ctx.lineTo(i * 7 + 16, -14);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(i * 7 + 16, -58);
      ctx.lineTo(i * 7 - 16, -14);
      ctx.stroke();
    }
    // dark teal spiky crown
    ctx.fillStyle = "#2f7d78";
    ctx.strokeStyle = "#245e5c";
    ctx.lineWidth = 1.3;
    const spikes = [-1.15, -0.8, -0.45, -0.15, 0.15, 0.45, 0.8, 1.15, -0.6, 0.55];
    for (let i = 0; i < spikes.length; i++) {
      const a = spikes[i];
      const len = 34 + (i % 3) * 8;
      ctx.save();
      ctx.translate(0, -62);
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(-4, 0);
      ctx.quadraticCurveTo(-2, -len * 0.6, 0, -len);
      ctx.quadraticCurveTo(3, -len * 0.55, 4, 0);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    ctx.restore();

    // ===== angled striped purple couch =====
    ctx.save();
    ctx.translate(735, 455);
    ctx.rotate(0.58);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.8;
    // body
    ctx.fillStyle = "#b7a6d6";
    ctx.beginPath();
    ctx.moveTo(-78, -36);
    ctx.quadraticCurveTo(-96, -8, -86, 28);
    ctx.quadraticCurveTo(-70, 52, -20, 48);
    ctx.quadraticCurveTo(40, 56, 86, 34);
    ctx.quadraticCurveTo(104, 8, 88, -22);
    ctx.quadraticCurveTo(60, -52, 10, -46);
    ctx.quadraticCurveTo(-40, -54, -78, -36);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // rib stripes
    ctx.save();
    ctx.clip();
    ctx.strokeStyle = "#9584be";
    ctx.lineWidth = 1.3;
    for (let i = -90; i <= 100; i += 7) {
      ctx.beginPath();
      ctx.moveTo(i, -60);
      ctx.quadraticCurveTo(i + 8, 0, i - 4, 64);
      ctx.stroke();
    }
    ctx.restore();
    // scalloped bolsters
    ctx.strokeStyle = "#8d7cb6";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-70, -28);
    ctx.quadraticCurveTo(-30, -46, 16, -36);
    ctx.quadraticCurveTo(52, -28, 78, -16);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-74, 24);
    ctx.quadraticCurveTo(-20, 46, 40, 38);
    ctx.quadraticCurveTo(70, 32, 84, 18);
    ctx.stroke();

    function loungeBean(x, y, rot, ph) {
      const br = Math.sin(t * 2.4 + ph) * 1.5;
      ctx.save();
      ctx.translate(x, y + br);
      ctx.rotate(rot);
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.5;
      ctx.fillStyle = "#8fca45";
      ctx.beginPath(); ctx.ellipse(0, 0, 22, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // relaxed arms and legs
      ctx.strokeStyle = "#6aaa34";
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(-16, 4); ctx.quadraticCurveTo(-28, 8, -30, 0); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(14, 6); ctx.quadraticCurveTo(26, 12, 30, 4); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(-8, 14); ctx.lineTo(-14, 24); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(8, 14); ctx.lineTo(16, 24); ctx.stroke();
      ctx.fillStyle = "#8fca45";
      ctx.beginPath(); ctx.arc(-31, -1, 3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(31, 3, 3, 0, Math.PI * 2); ctx.fill();
      // smile, eyes closed-ish happy
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.4;
      ctx.beginPath(); ctx.arc(-6, -2, 3.2, 0.2, Math.PI - 0.2); ctx.stroke();
      ctx.beginPath(); ctx.arc(6, -2, 3.2, 0.2, Math.PI - 0.2); ctx.stroke();
      ctx.beginPath(); ctx.arc(0, 4, 4, 0.2, Math.PI - 0.2); ctx.stroke();
      ctx.restore();
    }
    loungeBean(-18, -16, -0.15, 0);
    loungeBean(28, 16, 0.1, 1.4);
    ctx.restore();

    // ===== bottom-left sofa from behind =====
    ctx.save();
    // mom and dad behind sofa, drawn first so sofa covers lower bodies
    // Mom left, wavy top
    ctx.save();
    ctx.translate(118, 548);
    const mw = Math.sin(t * 4.2) * 0.25;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.7;
    ctx.fillStyle = "#86c448";
    ctx.beginPath();
    ctx.moveTo(-22, 28);
    ctx.bezierCurveTo(-28, -6, -18, -28, -8, -22);
    ctx.quadraticCurveTo(-2, -40, 8, -24);
    ctx.quadraticCurveTo(18, -38, 22, -16);
    ctx.quadraticCurveTo(28, 4, 20, 30);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // waving right arm
    ctx.strokeStyle = "#6aaa34";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(18, -2);
    ctx.quadraticCurveTo(34, -16, 30, -34 + mw * 10);
    ctx.stroke();
    ctx.fillStyle = "#8fca45";
    ctx.beginPath(); ctx.arc(30, -36 + mw * 10, 4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Dad right, taller, notched top, glasses peeking left
    ctx.save();
    ctx.translate(214, 530);
    const dw = Math.sin(t * 4.2 + 1) * 0.25;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.7;
    ctx.fillStyle = "#7fbe42";
    ctx.beginPath();
    ctx.moveTo(-26, 46);
    ctx.lineTo(-28, -28);
    ctx.quadraticCurveTo(-26, -48, -10, -46);
    ctx.quadraticCurveTo(-2, -40, 2, -48);
    ctx.quadraticCurveTo(16, -54, 26, -36);
    ctx.quadraticCurveTo(32, -10, 26, 46);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // glasses peeking on left side
    ctx.strokeStyle = "#2c3e4e";
    ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(-30, -18, 6, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-24, -18); ctx.lineTo(-20, -16); ctx.stroke();
    // waving right arm
    ctx.strokeStyle = "#6aaa34";
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(24, -6);
    ctx.quadraticCurveTo(42, -22, 40, -44 + dw * 10);
    ctx.stroke();
    ctx.fillStyle = "#86c448";
    ctx.beginPath(); ctx.arc(40, -46 + dw * 10, 4.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // tufted sofa back
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2;
    ctx.fillStyle = "#8d78be";
    ctx.beginPath();
    ctx.moveTo(0, 590);
    ctx.lineTo(0, 700);
    ctx.lineTo(360, 700);
    ctx.lineTo(368, 640);
    ctx.quadraticCurveTo(372, 600, 340, 592);
    ctx.quadraticCurveTo(300, 578, 250, 586);
    ctx.quadraticCurveTo(160, 572, 70, 586);
    ctx.quadraticCurveTo(20, 590, 0, 590);
    ctx.closePath();
    ctx.fill(); ctx.stroke();
    // rounded right armrest
    ctx.fillStyle = "#9a86c8";
    ctx.beginPath();
    ctx.ellipse(348, 628, 22, 34, 0.15, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // tuft buttons
    ctx.fillStyle = "#7462a6";
    ctx.strokeStyle = "#5e508c";
    ctx.lineWidth = 1.2;
    for (let row = 0; row < 3; row++) {
      for (let col = 0; col < 6; col++) {
        const x = 36 + col * 50 + (row % 2) * 18;
        const y = 612 + row * 28;
        if (x > 330) continue;
        ctx.beginPath(); ctx.arc(x, y, 3.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "rgba(90, 74, 140, 0.55)";
        ctx.beginPath();
        ctx.moveTo(x - 16, y - 10); ctx.lineTo(x, y); ctx.lineTo(x + 16, y - 10);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x - 16, y + 10); ctx.lineTo(x, y); ctx.lineTo(x + 16, y + 10);
        ctx.stroke();
        ctx.strokeStyle = "#5e508c";
      }
    }
    ctx.restore();

    // ===== baby + toy + 5th bean =====
    // baby
    ctx.save();
    ctx.translate(500, 628);
    const bw = Math.sin(t * 5) * 3;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.fillStyle = "#d5dc62";
    ctx.beginPath(); ctx.ellipse(0, 0, 16, 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // curly sprout
    ctx.strokeStyle = "#8aaa3a";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(0, -16);
    ctx.bezierCurveTo(2, -26, 12, -28, 10, -20);
    ctx.bezierCurveTo(8, -14, 2, -18, 6, -22);
    ctx.stroke();
    // face
    ctx.fillStyle = ink;
    ctx.beginPath(); ctx.arc(-5, -2, 1.5, 0, Math.PI * 2); ctx.arc(5, -2, 1.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = ink;
    ctx.beginPath(); ctx.arc(0, 3, 3.4, 0.2, Math.PI - 0.2); ctx.stroke();
    // waving little hands
    ctx.strokeStyle = "#b7c24e";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-12, 2); ctx.lineTo(-22, -6 + bw); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(12, 2); ctx.lineTo(22, -4 - bw); ctx.stroke();
    ctx.fillStyle = "#d5dc62";
    ctx.beginPath(); ctx.arc(-23, -7 + bw, 2.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(23, -5 - bw, 2.8, 0, Math.PI * 2); ctx.fill();
    // sitting feet
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.moveTo(-6, 14); ctx.lineTo(-12, 22); ctx.moveTo(6, 14); ctx.lineTo(12, 22); ctx.stroke();
    ctx.restore();

    // beaded caterpillar below baby
    const beads = ["#6aa4d8", "#8fca55", "#f7f8f4", "#f2d24e", "#f0a0b8", "#8fca55"];
    for (let i = 0; i < beads.length; i++) {
      ctx.fillStyle = beads[i];
      ctx.strokeStyle = ink;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(468 + i * 13, 678 + Math.sin(i * 0.9) * 3, 6, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
    }

    // wheeled toy
    ctx.save();
    ctx.translate(575, 640);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.fillStyle = "#f7fafc";
    ctx.beginPath();
    ctx.ellipse(0, 0, 16, 14, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d6e6f4";
    ctx.beginPath(); ctx.ellipse(0, 2, 10, 8, 0, 0, Math.PI * 2); ctx.fill();
    // pink cap
    ctx.fillStyle = "#f0a0b8";
    ctx.beginPath();
    ctx.ellipse(0, -14, 12, 6, 0, Math.PI, 0);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-12, -14); ctx.quadraticCurveTo(0, -10, 13, -14); ctx.stroke();
    // blue-rimmed wheels
    for (const wx of [-10, 10]) {
      ctx.fillStyle = "#f4f8fb";
      ctx.strokeStyle = "#4e86c4";
      ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(wx, 14, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#8eb6dc";
      ctx.beginPath(); ctx.arc(wx, 14, 2.2, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // 5th little bean sitting facing left
    ctx.save();
    ctx.translate(655, 632);
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.6;
    ctx.fillStyle = "#86c448";
    ctx.beginPath(); ctx.ellipse(0, 0, 20, 19, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // face toward left
    ctx.fillStyle = ink;
    ctx.beginPath(); ctx.arc(-8, -3, 1.6, 0, Math.PI * 2); ctx.arc(1, -3, 1.6, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath();
    ctx.arc(-4, 4, 4.2, 0.15, Math.PI - 0.1);
    ctx.fillStyle = "#e07a7a";
    ctx.fill();
    // reaching hand toward toy
    const rh = Math.sin(t * 4.5) * 2;
    ctx.strokeStyle = "#6aaa34";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-16, 4);
    ctx.quadraticCurveTo(-30, 6 + rh, -40, 2 + rh);
    ctx.stroke();
    ctx.fillStyle = "#8fca45";
    ctx.beginPath(); ctx.arc(-42, 1 + rh, 3.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = ink;
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(14, 6); ctx.lineTo(24, 12); ctx.stroke();
    // sitting legs
    ctx.beginPath(); ctx.moveTo(-6, 16); ctx.lineTo(-14, 26); ctx.moveTo(8, 16); ctx.lineTo(16, 26); ctx.stroke();
    ctx.restore();

    D.drawCaption(ctx, text, W);
    ctx.restore();
  };


  // p21: 时间到了，该上床睡觉啦。
  SCENES.p21 = function (ctx, t, p, W, H, text) {
    // Deep royal-blue night wall & slate-blue-grey floor!
    D.fillPaper(ctx, W, H, "#283a6e", "#1e2e5c");
    ctx.fillStyle = "#4a5a78";
    ctx.fillRect(0, 445, W, H - 445);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 445); ctx.lineTo(W, 445); ctx.stroke();

    // === LEFT WALL: Carved brown filigree wooden cabinet + orange vase with blue leaves + tall arched mantel clock (9:00)! ===
    ctx.save();
    ctx.translate(152, 378);
    ctx.fillStyle = "#8a5a36"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    D.roundRect(ctx, -92, -32, 184, 118, 8); ctx.fill(); ctx.stroke();
    // Carved filigree panels
    ctx.strokeStyle = "#b88454"; ctx.lineWidth = 1.8;
    D.roundRect(ctx, -78, -18, 68, 86, 6); ctx.stroke();
    D.roundRect(ctx, 10, -18, 68, 86, 6); ctx.stroke();
    // Orange vase with blue leaves
    ctx.strokeStyle = INK; ctx.lineWidth = 1.9;
    ctx.fillStyle = "#6ca4e2";
    for (const ang of [-0.5, 0, 0.5]) {
      ctx.save(); ctx.translate(-46, -68); ctx.rotate(ang);
      ctx.beginPath(); ctx.ellipse(0, -16, 6, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = "#e87838";
    ctx.beginPath(); ctx.ellipse(-46, -48, 16, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Tall arched mantel clock showing 9:00!
    ctx.fillStyle = "#c89854";
    ctx.beginPath(); ctx.moveTo(14, -32); ctx.lineTo(14, -92); ctx.arc(46, -92, 32, Math.PI, 0); ctx.lineTo(78, -32); ctx.closePath(); ctx.fill(); ctx.stroke();
    D.drawClock(ctx, 46, -86, 21, Math.PI, -Math.PI * 0.5, { face: "#ffffff" });
    ctx.restore();

    // === LEFT-CENTER: Ornate white flower-shaped floor lamp casting warm light cone downward & beam upward! ===
    ctx.save();
    ctx.translate(345, 345);
    const beam = ctx.createRadialGradient(0, -64, 8, 0, 20, 185);
    beam.addColorStop(0, "rgba(255, 242, 180, 0.55)");
    beam.addColorStop(1, "rgba(255, 242, 180, 0)");
    ctx.fillStyle = beam;
    ctx.beginPath(); ctx.arc(0, -24, 185, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(0, 128); ctx.lineTo(0, -64); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-26, -54); ctx.quadraticCurveTo(0, -102, 26, -54); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 128, 22, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // === RIGHT WALL: Gold-framed painting of a little green pea-pod bean skiing down a snowy mountain with pine trees! ===
    ctx.save();
    ctx.translate(725, 215);
    ctx.fillStyle = "#d8a842"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    D.roundRect(ctx, -138, -88, 276, 176, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#cfe8fc";
    D.roundRect(ctx, -122, -72, 244, 144, 4); ctx.fill(); ctx.stroke();
    // Snowy mountain slope
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.moveTo(-122, -18); ctx.quadraticCurveTo(-18, 12, 122, 54); ctx.lineTo(122, 72); ctx.lineTo(-122, 72); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Pine trees
    ctx.fillStyle = "#488e42";
    for (const [tx, ty] of [[-86, -12], [-44, -2], [82, 26]]) {
      ctx.beginPath(); ctx.moveTo(tx, ty - 28); ctx.lineTo(tx - 14, ty + 8); ctx.lineTo(tx + 14, ty + 8); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    // Skiing green bean!
    ctx.strokeStyle = "#8a5a30"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(-18, 26); ctx.lineTo(34, 40); ctx.stroke();
    D.drawPea(ctx, 8, 12, 13, { rot: 0.25, cap: true, capColor: "#e8584a", noShadow: true });
    ctx.restore();

    // === CENTER-RIGHT: Mom carrying Baby Bean in white blanket + Dad leading 1 little green bean by the hand! ===
    const gx = 525 + p * 65;
    D.drawMom(ctx, gx, 435, 1.05, { dir: 1, walk: t * 3.8, headscarf: true, apron: false, armL: 0.2, armR: 0.2 });
    D.drawBaby(ctx, gx + 22, 424, 0.98, { sleep: true });
    D.drawDad(ctx, gx + 128, 428, 1.05, { dir: 1, walk: t * 3.8, armR: 0.45 });
    D.drawPea(ctx, gx + 206, 468 - Math.abs(Math.sin(t * 5)) * 5, 19, {
      legL: Math.sin(t * 5) * 0.45, legR: -Math.sin(t * 5) * 0.45, armL: -0.5, armR: 0.3
    });

    // === BOTTOM FOREGROUND: Gramophone, record boxes, books (left) & bucket, paintbrushes, watercolor box, easel (right)! ===
    ctx.save();
    // White-clothed low table at bottom-left
    ctx.fillStyle = "#eef4fa"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, 42, 578, 375, 118, 10); ctx.fill(); ctx.stroke();
    // Stack of blue record boxes
    for (let k = 0; k < 3; k++) {
      ctx.fillStyle = k % 2 === 0 ? "#5484c4" : "#7ca8dc";
      D.roundRect(ctx, 64, 590 - k * 14, 66, 14, 2); ctx.fill(); ctx.stroke();
    }
    // Vintage wooden gramophone with curved brass horn
    ctx.fillStyle = "#9c6838"; D.roundRect(ctx, 158, 572, 68, 46, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3a4452"; ctx.beginPath(); ctx.ellipse(192, 572, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#e8b848";
    ctx.beginPath(); ctx.moveTo(212, 570); ctx.quadraticCurveTo(234, 534, 256, 522); ctx.lineTo(266, 552); ctx.quadraticCurveTo(232, 556, 212, 570); ctx.closePath(); ctx.fill(); ctx.stroke();
    // 3 colorful books standing with bookend
    const bkCols = ["#e85c52", "#7cc440", "#f4cf44"];
    for (let b = 0; b < 3; b++) {
      ctx.fillStyle = bkCols[b];
      ctx.fillRect(305 + b * 20, 548, 18, 48); ctx.strokeRect(305 + b * 20, 548, 18, 48);
    }

    // Bottom-right: wooden bucket, jar of paintbrushes, open watercolor paint box, tabletop easel!
    ctx.fillStyle = "#b8844c"; D.roundRect(ctx, 565, 588, 52, 54, 6); ctx.fill(); ctx.stroke();
    // Jar of paintbrushes
    ctx.fillStyle = "#d8eaf8"; D.roundRect(ctx, 645, 596, 32, 42, 4); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#8a5a30"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(654, 596); ctx.lineTo(646, 564); ctx.moveTo(662, 596); ctx.lineTo(664, 560); ctx.moveTo(670, 596); ctx.lineTo(678, 566); ctx.stroke();
    // Open watercolor paint box
    ctx.strokeStyle = INK; ctx.lineWidth = 1.9; ctx.fillStyle = "#ffffff";
    D.roundRect(ctx, 704, 608, 76, 34, 4); ctx.fill(); ctx.stroke();
    const wcCols = ["#e85c52", "#f4cf44", "#7cc440", "#5488c4"];
    for (let k = 0; k < 4; k++) {
      ctx.fillStyle = wcCols[k]; ctx.fillRect(712 + k * 16, 616, 12, 16);
    }
    // Small tabletop easel
    ctx.strokeStyle = "#9c6838"; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(835, 652); ctx.lineTo(868, 565); ctx.lineTo(902, 652); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    D.roundRect(ctx, 842, 582, 52, 42, 3); ctx.fill(); ctx.stroke();
    ctx.restore();

    D.drawCaption(ctx, text, W, { dark: true });
  };

  // p22: 爸爸妈妈，晚安！
  SCENES.p22 = function (ctx, t, p, W, H, text) {
    // Deep royal-blue night wall & slate-blue-grey floor!
    D.fillPaper(ctx, W, H, "#283a6e", "#1e2e5c");
    ctx.fillStyle = "#4a5a78";
    ctx.fillRect(0, 445, W, H - 445);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(0, 445); ctx.lineTo(W, 445); ctx.stroke();

    // === UPPER-LEFT WALL: Gold-framed portrait of bearded white-haired Grandpa Bean in brown jacket & red bow tie! ===
    ctx.save();
    ctx.translate(185, 225);
    ctx.fillStyle = "#d8a842"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    D.roundRect(ctx, -78, -98, 156, 196, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e4eef6";
    D.roundRect(ctx, -64, -84, 128, 168, 4); ctx.fill(); ctx.stroke();
    // Brown jacket shoulders
    ctx.fillStyle = "#7a5236";
    ctx.beginPath(); ctx.arc(0, 84, 52, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Grandpa bean head + white hair + white beard + red bow tie!
    ctx.fillStyle = "#88c248";
    ctx.beginPath(); ctx.ellipse(0, -12, 30, 38, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.arc(-26, -24, 12, 0, Math.PI * 2); ctx.arc(26, -24, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-24, 6); ctx.quadraticCurveTo(0, 42, 24, 6); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-10, -16, 3, 0, Math.PI * 2); ctx.arc(10, -16, 3, 0, Math.PI * 2); ctx.fill();
    // Red bow tie
    ctx.fillStyle = "#e85048";
    ctx.beginPath(); ctx.moveTo(0, 36); ctx.lineTo(-16, 28); ctx.lineTo(-16, 44); ctx.closePath(); ctx.moveTo(0, 36); ctx.lineTo(16, 28); ctx.lineTo(16, 44); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();

    // === UPPER-CENTER WALL: Framed painting of 4 green trees reflected in water! ===
    ctx.save();
    ctx.translate(465, 225);
    ctx.fillStyle = "#d8a842"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    D.roundRect(ctx, -118, -76, 236, 152, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d8eefc"; ctx.fillRect(-104, -62, 208, 66);
    ctx.fillStyle = "#98c4e8"; ctx.fillRect(-104, 4, 208, 58);
    ctx.strokeRect(-104, -62, 208, 124);
    for (let k = 0; k < 4; k++) {
      const tx = -72 + k * 48;
      // Tree above
      ctx.fillStyle = "#5aa440";
      ctx.beginPath(); ctx.ellipse(tx, -24, 14, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Soft reflection below
      ctx.fillStyle = "rgba(90, 164, 64, 0.45)";
      ctx.beginPath(); ctx.ellipse(tx, 34, 12, 20, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();

    // === UPPER-RIGHT WALL: Pleated green patterned curtain on white rod with rings & pom-pom hem! ===
    ctx.save();
    ctx.translate(778, 86);
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, -115, 0, 230, 10, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#62aa44";
    ctx.fillRect(-102, 12, 204, 286); ctx.strokeRect(-102, 12, 204, 286);
    ctx.strokeStyle = "#488830"; ctx.lineWidth = 2.5;
    for (let px = -78; px <= 78; px += 26) {
      ctx.beginPath(); ctx.moveTo(px, 12); ctx.lineTo(px, 298); ctx.stroke();
    }
    // Pom-pom hem
    ctx.fillStyle = "#f4cf44"; ctx.strokeStyle = INK; ctx.lineWidth = 1.4;
    for (let px = -92; px <= 92; px += 23) {
      ctx.beginPath(); ctx.arc(px, 304, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // === FAR BOTTOM-RIGHT: White-railed wooden staircase (dark treads, white risers)! ===
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    for (let s = 0; s < 5; s++) {
      const sx = 815 + s * 36, sy = 568 - s * 28;
      ctx.fillStyle = "#3a4452"; ctx.fillRect(sx, sy, 42, 10); ctx.strokeRect(sx, sy, 42, 10);
      ctx.fillStyle = "#ffffff"; ctx.fillRect(sx, sy + 10, 42, 20); ctx.strokeRect(sx, sy + 10, 42, 20);
    }
    // White handrail
    ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(815, 512); ctx.lineTo(985, 385); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(815, 512); ctx.lineTo(985, 385); ctx.stroke();
    ctx.restore();

    // === CENTER: 4 little green beans walking in a line toward the stairs, waving goodnight back to the left! ===
    for (let i = 0; i < 4; i++) {
      const bx = 285 + i * 145 + p * 45;
      const by = 485 - Math.abs(Math.sin(t * 5.2 + i * 0.8)) * 8;
      D.drawPea(ctx, bx, by, 21, {
        dir: -1,
        legL: Math.sin(t * 5.2 + i) * 0.5, legR: -Math.sin(t * 5.2 + i) * 0.5,
        armL: -1.05 + Math.sin(t * 6.5 + i) * 0.3, armR: 0.3
      });
    }

    // === BOTTOM FOREGROUND: Artist's easel (far left), archery target + toy basket, wooden rocking dog (center), soccer ball + skis (right)! ===
    ctx.save();
    // Wooden artist's easel (far left)
    ctx.strokeStyle = "#b8844c"; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(52, 685); ctx.lineTo(86, 558); ctx.lineTo(122, 685); ctx.stroke();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    D.roundRect(ctx, 56, 578, 62, 54, 4); ctx.fill(); ctx.stroke();

    // Archery target + toy basket
    ctx.translate(225, 628);
    for (const [r, c] of [[32, "#ffffff"], [24, "#5488c4"], [16, "#e85c52"], [8, "#f4cf44"]]) {
      ctx.fillStyle = c; ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // Cute wooden rocking dog/horse with curly tail (center)
    ctx.save();
    ctx.translate(485, 628);
    ctx.rotate(Math.sin(t * 2.5) * 0.08);
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    // Rocker arc
    ctx.strokeStyle = "#c88e48"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(-58, 28); ctx.quadraticCurveTo(0, 48, 58, 28); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.fillStyle = "#d89c52";
    // Body + legs + head + floppy ear + curly tail
    ctx.fillRect(-32, 4, 12, 28); ctx.strokeRect(-32, 4, 12, 28);
    ctx.fillRect(20, 4, 12, 28); ctx.strokeRect(20, 4, 12, 28);
    D.roundRect(ctx, -40, -18, 76, 28, 12); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(-40, -24, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#9c6838"; ctx.beginPath(); ctx.ellipse(-32, -22, 6, 12, 0.3, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(42, -16, 8, 0, Math.PI * 1.5); ctx.stroke();
    ctx.restore();

    // Soccer ball + pair of skis & ski poles by the stairs (right)
    ctx.save();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.arc(682, 638, 20, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3a4452";
    ctx.beginPath(); ctx.arc(682, 638, 6, 0, Math.PI * 2); ctx.arc(670, 628, 4, 0, Math.PI * 2); ctx.arc(694, 628, 4, 0, Math.PI * 2); ctx.fill();
    // Pair of skis leaning against stairs
    ctx.strokeStyle = "#e85c52"; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(745, 658); ctx.lineTo(768, 562); ctx.moveTo(762, 658); ctx.lineTo(785, 562); ctx.stroke();
    ctx.restore();

    D.drawCaption(ctx, text, W, { dark: true });
  };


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
    
    // Cute tiny jester/clown mobile doll (red-and-white striped hat & outfit) hanging from curly green tendril!
    ctx.save();
    const jSway = Math.sin(t * 2.1) * 0.08;
    ctx.translate(485, 92);
    ctx.rotate(jSway);
    ctx.strokeStyle = "#62aa36"; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    for (let k = 0; k < 5; k++) ctx.bezierCurveTo(-10, 14 + k * 14, 10, 20 + k * 14, 0, 26 + k * 14);
    ctx.stroke();
    // Jester doll
    ctx.translate(0, 96);
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    // Red-and-white striped body
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.moveTo(-14, 0); ctx.lineTo(-18, 28); ctx.lineTo(18, 28); ctx.lineTo(14, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e85048"; ctx.fillRect(-14, 6, 28, 6); ctx.fillRect(-16, 18, 32, 6);
    // Cute head
    ctx.fillStyle = "#fff4e0"; ctx.beginPath(); ctx.arc(0, -10, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(-4, -11, 1.8, 0, Math.PI * 2); ctx.arc(4, -11, 1.8, 0, Math.PI * 2); ctx.fill();
    // Red-and-white striped pointed jester hat
    ctx.fillStyle = "#e85048";
    ctx.beginPath(); ctx.moveTo(-12, -18); ctx.quadraticCurveTo(0, -44, 16, -24); ctx.lineTo(12, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f4cf44"; ctx.beginPath(); ctx.arc(16, -24, 3.5, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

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
