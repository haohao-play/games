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
  SCENES.p15 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f1f1fa", "#f9f8fc");

    // 1. TOP-LEFT: Bright yellow sunburst jewelry/trinket counter & radish stall
    ctx.save();
    // Yellow scalloped flower halo behind onion shopkeeper
    const jx = 365, jy = 225;
    ctx.fillStyle = "#fff59d"; ctx.strokeStyle = "#8a8c48"; ctx.lineWidth = 1.8;
    for (let a = 0; a < 10; a++) {
      const ang = -Math.PI * 0.95 + (a / 9) * Math.PI * 0.9;
      ctx.beginPath(); ctx.ellipse(jx + Math.cos(ang) * 76, jy + Math.sin(ang) * 68, 22, 16, ang, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = "#fffde8";
    ctx.beginPath(); ctx.ellipse(jx, jy + 10, 62, 54, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Onion-head shopkeeper inside
    ctx.fillStyle = "#fffef4"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(jx + 6, jy - 8, 22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(jx + 2, jy - 30); ctx.quadraticCurveTo(jx + 14, jy - 48, jx + 24, jy - 52); ctx.quadraticCurveTo(jx + 18, jy - 34, jx + 14, jy - 28); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(jx - 2, jy - 10, 2, 0, Math.PI * 2); ctx.arc(jx + 12, jy - 10, 2, 0, Math.PI * 2); ctx.fill();
    // Curved yellow counter
    ctx.fillStyle = "#f4ee98"; ctx.strokeStyle = "#687854"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(jx, jy + 76, 98, 32, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Cute framed ant-lifting-strawberries poster
    ctx.fillStyle = "#fffde0"; ctx.strokeStyle = "#7a8248"; ctx.lineWidth = 1.8;
    D.roundRect(ctx, 206, 114, 96, 56, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#e05a4f";
    ctx.beginPath(); ctx.arc(230, 134, 7, 0, Math.PI * 2); ctx.arc(278, 134, 7, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(230, 134); ctx.lineTo(278, 134); ctx.moveTo(254, 134); ctx.lineTo(254, 156); ctx.stroke();

    // Golden perfume/trinket bottles on counter
    ctx.fillStyle = "#f4dc64"; ctx.strokeStyle = "#7a7c38"; ctx.lineWidth = 1.4;
    for (const [bx, by] of [[318, 272], [344, 266], [392, 268], [422, 274]]) {
      ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillRect(bx - 3, by - 14, 6, 8); ctx.strokeRect(bx - 3, by - 14, 6, 8);
    }
    // Radish shopkeeper on far left with leafy top & smile
    ctx.fillStyle = "#88cc44"; ctx.strokeStyle = INK; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(102, 232, 16, 9, -0.4, 0, Math.PI * 2); ctx.ellipse(116, 232, 14, 8, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f8f9f4"; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(108, 266, 17, 26, 0.12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(104, 260, 1.8, 0, Math.PI * 2); ctx.arc(114, 260, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(109, 265, 4, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    // Cucumber lady with umbrella, face & legs
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(224, 360); ctx.lineTo(220, 386); ctx.moveTo(238, 360); ctx.lineTo(242, 386); ctx.stroke();
    ctx.fillStyle = "#6cb848";
    ctx.beginPath(); ctx.ellipse(230, 320, 15, 42, 0.08, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(227, 304, 1.8, 0, Math.PI * 2); ctx.arc(236, 304, 1.8, 0, Math.PI * 2); ctx.fill();
    // Purple eggplant shopper with face & legs
    ctx.beginPath(); ctx.moveTo(494, 342); ctx.lineTo(490, 364); ctx.moveTo(508, 342); ctx.lineTo(514, 364); ctx.stroke();
    ctx.fillStyle = "#8a689c";
    ctx.beginPath(); ctx.ellipse(502, 312, 19, 31, 0.22, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(496, 306, 1.8, 0, Math.PI * 2); ctx.arc(506, 306, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // 2. TOP-RIGHT: Pink-and-cream Pastry & Bakery Shop with Smiling Bun Chef holding polka-dot bags!
    ctx.save();
    ctx.fillStyle = "#fff8f6"; ctx.strokeStyle = "#c88ea0"; ctx.lineWidth = 2.2;
    D.roundRect(ctx, 515, 108, 445, 224, 18); ctx.fill(); ctx.stroke();
    // Scalloped pink counter edge
    ctx.fillStyle = "#f8dce4";
    for (let i = 0; i < 9; i++) {
      ctx.beginPath(); ctx.arc(545 + i * 48, 304, 24, 0, Math.PI); ctx.fill(); ctx.stroke();
    }
    // Cupcakes & tarts on display
    for (let i = 0; i < 5; i++) {
      const cx = 548 + i * 40;
      const cy = 220 + (i % 2) * 30;
      ctx.fillStyle = "#e6b888"; ctx.strokeStyle = "#8a5a44"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(cx - 12, cy); ctx.lineTo(cx + 12, cy); ctx.lineTo(cx + 8, cy + 14); ctx.lineTo(cx - 8, cy + 14); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(cx, cy - 2, 11, Math.PI, 0); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#e05a4f";
      ctx.beginPath(); ctx.arc(cx, cy - 13, 3.5, 0, Math.PI * 2); ctx.fill();
    }
    // Smiling Bun/Onion Chef in tall white chef hat holding TWO pink-polka-dot bread bags!
    const chX = 724, chY = 196;
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(chX - 10, chY - 52, 14, 0, Math.PI * 2); ctx.arc(chX + 10, chY - 52, 14, 0, Math.PI * 2); ctx.arc(chX, chY - 58, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    D.roundRect(ctx, chX - 16, chY - 46, 32, 22, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#d9ad76";
    ctx.beginPath(); ctx.arc(chX, chY - 6, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fff8ec"; ctx.beginPath(); ctx.arc(chX, chY - 2, 18, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(chX - 6, chY - 6, 2, 0, Math.PI * 2); ctx.arc(chX + 6, chY - 6, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(chX, chY - 1, 5, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    drawBakeryPkg(ctx, chX - 8, chY + 34 + Math.sin(t * 3) * 2, "dots", 0.85);
    drawBakeryPkg(ctx, chX + 34, chY + 32 - Math.sin(t * 3) * 2, "dots", 0.85);

    // Dad & little peas browsing the bakery counter (upper right, matching book's dual-moment narrative!)
    D.drawDad(ctx, 816, 294, 0.85, { dir: -1, armL: -0.6 });
    D.drawPea(ctx, 682, 314, 17, { cap: true, capColor: "#4874a8" });
    D.drawPea(ctx, 694, 376, 17, { cap: true, capColor: "#4874a8" });
    D.drawPea(ctx, 888, 328, 16, { cap: true, capColor: "#4874a8" });
    ctx.restore();

    // 3. MIDDLE FOREGROUND: Spectacled Bean Dad + 5 Little Peas in Blue Caps marching hand-in-hand!
    ctx.save();
    // Colorful balloons on shop pole at far left
    ctx.fillStyle = "#d49a68"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    D.roundRect(ctx, 32, 464, 24, 96, 6); ctx.fill(); ctx.stroke();
    for (const [bx, by, col] of [[38, 430, "#d85a7c"], [92, 444, "#f4dc64"], [20, 514, "#f4dc64"], [78, 500, "#d85a7c"]]) {
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.ellipse(bx, by + Math.sin(t * 3 + bx) * 4, 12, 16, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    const marchX = 120 + p * 170;
    const baseY = 516;
    // 2 peas behind Dad
    D.drawPea(ctx, marchX, baseY - Math.abs(Math.sin(t * 5.8)) * 8, 21, { cap: true, capColor: "#4874a8", legL: Math.sin(t * 5.8) * 0.5, legR: -Math.sin(t * 5.8) * 0.5 });
    D.drawPea(ctx, marchX + 102, baseY + 6 - Math.abs(Math.sin(t * 5.8 + 0.6)) * 8, 21, { cap: true, capColor: "#4874a8", legL: Math.sin(t * 5.8 + 0.6) * 0.5, legR: -Math.sin(t * 5.8 + 0.6) * 0.5 });
    // Dad Bean in center
    D.drawDad(ctx, marchX + 216, baseY - 18, 1.12, { dir: 1, walk: t * 5.5, armL: 0.4, armR: 0.4 });
    // 3rd pea proudly carrying Dad's BLACK BRIEFCASE!
    const bcX = marchX + 314, bcY = baseY + 8 - Math.abs(Math.sin(t * 5.8 + 1.2)) * 8;
    D.drawPea(ctx, bcX, bcY, 21, { cap: true, capColor: "#4874a8", legL: Math.sin(t * 5.8 + 1.2) * 0.5, legR: -Math.sin(t * 5.8 + 1.2) * 0.5 });
    ctx.fillStyle = "#2b323a"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    D.roundRect(ctx, bcX - 10, bcY - 2, 34, 24, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f4d464"; ctx.fillRect(bcX + 4, bcY + 6, 6, 4);
    // 2 peas in front skipping happily
    D.drawPea(ctx, marchX + 412, baseY - 2 - Math.abs(Math.sin(t * 5.8 + 1.8)) * 8, 21, { cap: true, capColor: "#4874a8", legL: Math.sin(t * 5.8 + 1.8) * 0.5, legR: -Math.sin(t * 5.8 + 1.8) * 0.5 });
    D.drawPea(ctx, marchX + 494, baseY - 26 - Math.abs(Math.sin(t * 5.8 + 2.4)) * 9, 21, { cap: true, capColor: "#4874a8", armR: -0.9, legL: Math.sin(t * 5.8 + 2.4) * 0.5, legR: -Math.sin(t * 5.8 + 2.4) * 0.5 });
    ctx.restore();

    // 4. BOTTOM: Piano-key music shop awning + drum/horn + scalloped blue dome on right
    ctx.save();
    // Piano-key awning
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#ffffff" : "#6c98cc";
      ctx.strokeStyle = "#486898"; ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(136 + i * 44, 594);
      ctx.lineTo(180 + i * 44, 594);
      ctx.lineTo(168 + i * 44, 636);
      ctx.lineTo(124 + i * 44, 636);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    // Cute drum & brass trombone below awning
    ctx.fillStyle = "#e8e4c8"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(220, 684, 34, 24, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#d8b44c"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(310, 646); ctx.lineTo(394, 704); ctx.stroke();
    // Ornate scalloped blue dome on bottom-right
    ctx.fillStyle = "#a8c6e8"; ctx.strokeStyle = "#486898"; ctx.lineWidth = 2;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.ellipse(830 + i * 45, 580 + i * 52, 74, 40, -0.35, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(800 + i * 45, 582 + i * 52, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#a8c6e8";
    }
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p16: 早餐面包样式多，你拿一袋，我拿一盒。 (faithful to frame_16.jpg)
  SCENES.p16 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#eef0fa", "#f8f8fc");

    // 1. TOP-LEFT: Watercolor Seafood / Fish Shop (鲜鱼店) with 「一尾」「鲜」 signs & bell-pepper fishmonger!
    ctx.save();
    ctx.fillStyle = "rgba(218, 224, 240, 0.55)";
    ctx.beginPath();
    ctx.moveTo(18, 102); ctx.lineTo(685, 102); ctx.quadraticCurveTo(705, 165, 622, 214);
    ctx.quadraticCurveTo(560, 278, 360, 272); ctx.quadraticCurveTo(180, 294, 18, 266);
    ctx.closePath(); ctx.fill();
    // Wavy sea-blue counter front
    ctx.strokeStyle = "#8aa4c8"; ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      ctx.arc(62 + i * 76, 264, 38, Math.PI, Math.PI * 2);
    }
    ctx.stroke();

    // Hanging shop signs 「一尾」 and 「鲜」
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    D.roundRect(ctx, 42, 118, 46, 28, 3); ctx.fill(); ctx.stroke();
    D.roundRect(ctx, 250, 112, 26, 46, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.font = '600 15px "PingFang SC", sans-serif'; ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("一尾", 65, 132);
    ctx.fillText("鲜", 263, 135);

    // Smiling green bell-pepper/cabbage fishmonger with white headband & knife!
    const fmX = 438, fmY = 148;
    ctx.fillStyle = "#98cc58"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    D.roundRect(ctx, fmX - 28, fmY - 26, 56, 50, 16); ctx.fill(); ctx.stroke();
    // Headband
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(fmX - 28, fmY - 16, 56, 9); ctx.strokeRect(fmX - 28, fmY - 16, 56, 9);
    // Face
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(fmX - 8, fmY, 2, 0, Math.PI * 2); ctx.arc(fmX + 8, fmY, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(fmX, fmY + 5, 5, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    // Little knife in hand
    ctx.fillStyle = "#7c8e9e";
    D.roundRect(ctx, fmX - 48, fmY - 16, 10, 26, 2); ctx.fill(); ctx.stroke();

    // Rows of blue-striped fish with tails/fins, little crabs with legs, and green onions on display
    for (let i = 0; i < 3; i++) {
      const fx = 72 + i * 26, fy = 224 - i * 34;
      ctx.fillStyle = "#b8d2ea"; ctx.strokeStyle = "#48688c"; ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.ellipse(fx, fy, 26, 11, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // Fish tail
      ctx.beginPath(); ctx.moveTo(fx - 24, fy + 4); ctx.lineTo(fx - 36, fy - 4); ctx.lineTo(fx - 35, fy + 12); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Stripes & eye
      ctx.beginPath(); ctx.moveTo(fx - 6, fy - 9); ctx.lineTo(fx - 2, fy + 9); ctx.moveTo(fx + 6, fy - 10); ctx.lineTo(fx + 10, fy + 8); ctx.stroke();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(fx + 16, fy - 3, 1.8, 0, Math.PI * 2); ctx.fill();
    }
    for (const [cx, cy] of [[164, 224], [194, 188], [228, 150]]) {
      ctx.fillStyle = "#d88a68"; ctx.strokeStyle = INK; ctx.lineWidth = 1.3;
      ctx.beginPath(); ctx.ellipse(cx, cy, 11, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(cx - 10, cy); ctx.lineTo(cx - 17, cy - 6); ctx.moveTo(cx + 10, cy); ctx.lineTo(cx + 17, cy - 6);
      ctx.moveTo(cx - 9, cy + 5); ctx.lineTo(cx - 15, cy + 11); ctx.moveTo(cx + 9, cy + 5); ctx.lineTo(cx + 15, cy + 11); ctx.stroke();
    }
    // Tall green apple/pear lady in white dress with collar leaf, handbag & smile shopping at fish counter
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(298, 228); ctx.quadraticCurveTo(284, 286, 262, 318); ctx.lineTo(342, 318); ctx.quadraticCurveTo(324, 284, 314, 228); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Leafy cape collar
    ctx.fillStyle = "#88cc44";
    ctx.beginPath(); ctx.moveTo(284, 232); ctx.lineTo(306, 218); ctx.lineTo(332, 234); ctx.lineTo(308, 244); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Handbag
    ctx.fillStyle = "#dce6f4"; D.roundRect(ctx, 326, 268, 16, 20, 4); ctx.fill(); ctx.stroke();
    // Head + stem
    ctx.fillStyle = "#a4cc58";
    ctx.beginPath(); ctx.arc(306, 198, 23, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(306, 175); ctx.lineTo(308, 162); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(314, 194, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(313, 201, 4, 0.1 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.restore();

    // 2. TOP-RIGHT: Warm golden Basket & Pottery Stall with Corn-Cob Shopkeeper & Banana Ladies!
    ctx.save();
    ctx.fillStyle = "rgba(232, 214, 148, 0.52)";
    ctx.beginPath();
    ctx.moveTo(705, 102); ctx.lineTo(990, 102); ctx.lineTo(990, 442); ctx.lineTo(680, 380);
    ctx.quadraticCurveTo(618, 270, 705, 102);
    ctx.closePath(); ctx.fill();
    // Woven baskets & clay pots on shelves
    ctx.fillStyle = "#d8b878"; ctx.strokeStyle = "#7a623c"; ctx.lineWidth = 1.6;
    for (const [bx, by, rx, ry] of [[730, 272, 24, 18], [860, 216, 22, 16], [928, 368, 32, 22], [954, 424, 30, 24]]) {
      ctx.beginPath(); ctx.ellipse(bx, by, rx, ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Smiling Corn-Cob Shopkeeper (玉米老板)!
    const coX = 832, coY = 304;
    ctx.fillStyle = "#7ec43c"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.ellipse(coX - 16, coY + 12, 12, 28, -0.35, 0, Math.PI * 2); ctx.ellipse(coX + 16, coY + 12, 12, 28, 0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f4dc58";
    ctx.beginPath(); ctx.ellipse(coX, coY - 4, 16, 36, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(coX - 5, coY - 8, 1.8, 0, Math.PI * 2); ctx.arc(coX + 5, coY - 8, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(coX, coY - 2, 4, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    // Corn cob legs & smiling arms
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(coX - 8, coY + 34); ctx.lineTo(coX - 14, coY + 62); ctx.moveTo(coX + 8, coY + 34); ctx.lineTo(coX + 14, coY + 62); ctx.stroke();
    // Two Banana Ladies shopping with faces, legs & bags!
    for (const [baX, baY, dress] of [[578, 314, "#f4d8e4"], [678, 322, "#f6f0d8"]]) {
      ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
      ctx.beginPath(); ctx.moveTo(baX - 5, baY + 32); ctx.lineTo(baX - 10, baY + 56); ctx.moveTo(baX + 6, baY + 32); ctx.lineTo(baX + 12, baY + 56); ctx.stroke();
      ctx.fillStyle = dress;
      D.roundRect(ctx, baX - 11, baY - 12, 22, 44, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f8e468";
      ctx.beginPath(); ctx.ellipse(baX, baY - 26, 21, 13, -0.25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(baX + 6, baY - 26, 1.8, 0, Math.PI * 2); ctx.fill();
      // Little shopping bag
      ctx.fillStyle = "#f6e898"; D.roundRect(ctx, baX - 24, baY + 12, 16, 18, 3); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // 3. MIDDLE STREET: Tall Celery Lady walking a tiny green caterpillar + Onion Shopper + White Radish Lady with Green-Striped Parasol!
    ctx.save();
    // Tall Celery Lady (芹菜阿姨) strolling with tiny green caterpillar on a leash!
    const ceX = 356 - Math.sin(t * 0.9) * 16, ceY = 390;
    ctx.fillStyle = "#b8dc64"; ctx.strokeStyle = INK; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(ceX - 16, ceY + 34); ctx.lineTo(ceX + 16, ceY + 34); ctx.lineTo(ceX + 28, ceY + 62); ctx.lineTo(ceX - 28, ceY + 62); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#f2f8d8";
    ctx.beginPath(); ctx.ellipse(ceX, ceY - 8, 16, 28, 0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Leafy celery crown
    ctx.fillStyle = "#88cc44";
    ctx.beginPath(); ctx.ellipse(ceX + 22, ceY - 46, 26, 12, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(ceX - 5, ceY - 14, 1.8, 0, Math.PI * 2); ctx.arc(ceX + 5, ceY - 14, 1.8, 0, Math.PI * 2); ctx.fill();
    // Leash & tiny green caterpillar!
    ctx.strokeStyle = INK; ctx.lineWidth = 1.3; ctx.setLineDash([3, 3]);
    ctx.beginPath(); ctx.moveTo(ceX + 16, ceY + 34); ctx.quadraticCurveTo(ceX + 62, ceY + 54, ceX + 96, ceY + 34); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = "#88cc44";
    for (let i = 0; i < 4; i++) {
      ctx.beginPath(); ctx.arc(ceX + 96 + i * 11, ceY + 34 - Math.sin(t * 6 + i) * 2, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Celery lady legs & arms
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(ceX - 8, ceY + 62); ctx.lineTo(ceX - 12, ceY + 80); ctx.moveTo(ceX + 8, ceY + 62); ctx.lineTo(ceX + 12, ceY + 80); ctx.stroke();

    // Onion-head shopper with stem, legs & small veggie basket
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(726, 434); ctx.lineTo(722, 462); ctx.moveTo(738, 434); ctx.lineTo(742, 462); ctx.stroke();
    ctx.fillStyle = "#f6f0dc";
    ctx.beginPath(); ctx.ellipse(732, 412, 18, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(732, 390); ctx.lineTo(728, 376); ctx.moveTo(732, 390); ctx.lineTo(740, 378); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(726, 410, 1.8, 0, Math.PI * 2); ctx.arc(736, 410, 1.8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = "#d8c494"; D.roundRect(ctx, 698, 432, 18, 16, 3); ctx.fill(); ctx.stroke();

    // White Radish Lady holding a GREEN-AND-WHITE STRIPED PARASOL + handbag & legs!
    const raX = 858, raY = 474;
    ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(raX - 8, raY + 34); ctx.lineTo(raX - 14, raY + 56); ctx.moveTo(raX + 8, raY + 34); ctx.lineTo(raX + 16, raY + 56); ctx.stroke();
    ctx.fillStyle = "#f8f9fc";
    ctx.beginPath(); ctx.ellipse(raX, raY, 22, 36, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#88cc44";
    ctx.beginPath(); ctx.ellipse(raX + 6, raY - 38, 12, 6, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(raX - 6, raY - 8, 2, 0, Math.PI * 2); ctx.arc(raX + 4, raY - 8, 2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(raX - 1, raY - 2, 4, 0.1 * Math.PI, 0.9 * Math.PI); ctx.stroke();
    ctx.fillStyle = "#88cc44"; ctx.beginPath(); ctx.arc(raX - 14, raY + 24, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Parasol handle & green-white striped canopy
    ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(raX - 38, raY - 6); ctx.lineTo(raX - 32, raY - 76); ctx.stroke();
    ctx.fillStyle = "#68b848";
    ctx.beginPath(); ctx.ellipse(raX - 32, raY - 76, 46, 22, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath(); ctx.ellipse(raX - 32, raY - 76, 18, 20, -0.1, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // 4. BOTTOM-LEFT: Ornate 「豆子银行」 dome building & Top-Hat Potato Gentleman!
    ctx.save();
    // Scalloped pale-blue-and-yellow dome roof
    ctx.fillStyle = "#dce8f8"; ctx.strokeStyle = "#5278a8"; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, 446); ctx.quadraticCurveTo(188, 434, 294, 520);
    ctx.lineTo(272, 720); ctx.lineTo(0, 720); ctx.closePath(); ctx.fill(); ctx.stroke();
    // Yellow dome ribs
    ctx.strokeStyle = "#e6d468"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(16, 448); ctx.quadraticCurveTo(124, 494, 152, 540); ctx.moveTo(16, 448); ctx.quadraticCurveTo(196, 472, 248, 524); ctx.stroke();
    // Arched sign band with clock + 「豆子银行」
    ctx.fillStyle = "#f8fbff"; ctx.strokeStyle = "#5278a8"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(158, 608, 126, 62, -0.12, Math.PI, Math.PI * 2); ctx.fill(); ctx.stroke();
    D.drawClock(ctx, 168, 548, 15, Math.PI * 0.85, Math.PI * 1.7, { bg: "#ffffff" });
    ctx.fillStyle = "#3a5c88"; ctx.font = '700 22px "PingFang SC", sans-serif'; ctx.textAlign = "center";
    ctx.fillText("豆子", 104, 594);
    ctx.fillText("银行", 224, 578);
    // Dapper potato gentleman in blue top hat walking out!
    ctx.fillStyle = "#d8c07c"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(204, 668, 28, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#3c689c";
    D.roundRect(ctx, 188, 604, 34, 36, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(205, 640, 26, 6, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(198, 666, 2, 0, Math.PI * 2); ctx.arc(212, 666, 2, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // 5. FOREGROUND STARS: Spectacled Bean Dad & Little Peas in Blue Caps carrying Pink-Dot Bags & Yellow-Striped Boxes!
    ctx.save();
    const walkX = p * 95;
    // Far-left trailing little pea carrying a yellow-striped bag!
    D.drawPea(ctx, 64 + walkX * 0.4, 316 - Math.abs(Math.sin(t * 5.5)) * 6, 17, { cap: true, capColor: "#4874a8" });
    drawBakeryPkg(ctx, 90 + walkX * 0.4, 314, "stripes", 0.78);

    // Group marching happily to the right!
    const dadX = 638 + walkX, dadY = 578;
    // Pea 1 (back-left) carrying pink-polka-dot bag
    const p1y = 516 - Math.abs(Math.sin(t * 5.6)) * 8;
    D.drawPea(ctx, dadX - 210, p1y, 21, { cap: true, capColor: "#4874a8", legL: Math.sin(t * 5.6) * 0.5, legR: -Math.sin(t * 5.6) * 0.5 });
    drawBakeryPkg(ctx, dadX - 182, p1y - 24, "dots", 0.95);

    // Pea 2 carrying yellow-striped box/bag
    const p2y = 540 - Math.abs(Math.sin(t * 5.6 + 0.7)) * 8;
    D.drawPea(ctx, dadX - 108, p2y, 21, { cap: true, capColor: "#4874a8", legL: Math.sin(t * 5.6 + 0.7) * 0.5, legR: -Math.sin(t * 5.6 + 0.7) * 0.5 });
    drawBakeryPkg(ctx, dadX - 80, p2y - 2, "stripes", 0.95);

    // Bean Dad carrying black briefcase + white shopping bag in left hand & brown bread bag in right hand!
    D.drawDad(ctx, dadX, dadY, 1.15, { dir: 1, walk: t * 5.4, armL: 0.45, armR: 0.35 });
    // Dad's white shopping bag & black briefcase behind
    ctx.fillStyle = "#2b323a"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    D.roundRect(ctx, dadX - 74, dadY + 14, 30, 34, 3); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fffdf6";
    D.roundRect(ctx, dadX - 96, dadY + 16, 36, 40, 3); ctx.fill(); ctx.stroke();
    // Dad's brown paper bread bag in front
    drawBakeryPkg(ctx, dadX + 54, dadY - 4, "dad", 1.0);

    // Pea 3 (bottom-center) carrying pink-polka-dot bag
    const p3y = 668 - Math.abs(Math.sin(t * 5.6 + 1.4)) * 8;
    D.drawPea(ctx, dadX - 24, p3y, 21, { cap: true, capColor: "#4874a8", legL: Math.sin(t * 5.6 + 1.4) * 0.5, legR: -Math.sin(t * 5.6 + 1.4) * 0.5 });
    drawBakeryPkg(ctx, dadX - 52, p3y - 6, "dots", 0.95);

    // Pea 4 (front-right) carrying yellow-striped bag
    const p4y = 626 - Math.abs(Math.sin(t * 5.6 + 2.1)) * 8;
    D.drawPea(ctx, dadX + 104, p4y, 21, { cap: true, capColor: "#4874a8", legL: Math.sin(t * 5.6 + 2.1) * 0.5, legR: -Math.sin(t * 5.6 + 2.1) * 0.5 });
    drawBakeryPkg(ctx, dadX + 136, p4y - 8, "stripes", 0.98);

    // Pea 5 (bottom-right) carrying tied pink-polka-dot bundle!
    const p5y = 682 - Math.abs(Math.sin(t * 5.6 + 2.8)) * 7;
    D.drawPea(ctx, dadX + 196, p5y, 21, { cap: true, capColor: "#4874a8", legL: Math.sin(t * 5.6 + 2.8) * 0.5, legR: -Math.sin(t * 5.6 + 2.8) * 0.5 });
    drawBakeryPkg(ctx, dadX + 226, p5y - 20, "bundle", 1.0);
    ctx.restore();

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
    D.drawMom(ctx, 845, 295, 0.95, { dir: -1, headscarf: false, apron: true, armL: 0.4 + Math.sin(t * 6) * 0.2 });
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

  // p18: 洗干净，吃晚饭—— (Faithful to book: set dinner table with plates/cutlery/glasses/covered dish, blue crown chairs, Mom carrying steaming soup tureen!)
  SCENES.p18 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f4f4ec", "#f8f6ea");

    // Yellow dotted dining wall accent (faithful to book!)
    ctx.fillStyle = "#f4df58";
    ctx.fillRect(0, 100, W, 115);
    ctx.fillStyle = "#d99638";
    for (let x = 25; x < W; x += 44) {
      ctx.beginPath(); ctx.arc(x, 158, 4.5, 0, Math.PI * 2); ctx.fill();
    }

    // Long richly set dining table on right
    ctx.save();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(560, 290); ctx.lineTo(960, 290); ctx.lineTo(920, 640); ctx.lineTo(480, 640);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Full dinner place settings: plates, cutlery, glasses, covered serving dish!
    const settings = [[635, 358], [615, 438], [595, 518], [765, 358], [860, 358]];
    for (const [sx, sy] of settings) {
      ctx.fillStyle = "#f4f8fc"; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.ellipse(sx, sy, 28, 15, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(sx, sy, 18, 9, 0, 0, Math.PI * 2); ctx.stroke();
      // Cutlery & glass
      ctx.beginPath(); ctx.moveTo(sx - 34, sy - 8); ctx.lineTo(sx - 34, sy + 10); ctx.moveTo(sx + 34, sy - 8); ctx.lineTo(sx + 34, sy + 10); ctx.stroke();
      ctx.fillStyle = "#e4f0fc";
      ctx.beginPath(); ctx.arc(sx + 26, sy - 18, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Covered serving tureen in center-right of table
    ctx.fillStyle = "#eef6fd"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(790, 495, 48, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(790, 488, 36, Math.PI, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(790, 449, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Clean little peas sitting in iconic blue crown-backed chairs cheering!
    const chairPos = [[535, 365], [515, 455], [495, 545], [755, 295], [860, 295]];
    for (let i = 0; i < chairPos.length; i++) {
      const [cx, cy] = chairPos[i];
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

  // p19: 晚饭真好吃，饭后聊聊天， (Faithful to original book: richly laden dinner table with individual food plates, central platter, gravy boat, flower vase, retro TV, and dessert side table with 3 pastry platters!)
  SCENES.p19 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#f3f4ee", "#f8f6eb");

    // Yellow dotted dining wall + retro TV on top-right showing 7:30 & dancing sprouts!
    ctx.fillStyle = "#f4df58";
    ctx.fillRect(0, 96, W, 118);
    ctx.fillStyle = "#d99638";
    for (let x = 25; x < W; x += 44) {
      ctx.beginPath(); ctx.arc(x, 155, 4.5, 0, Math.PI * 2); ctx.fill();
    }
    ctx.save();
    ctx.fillStyle = "#dce6f2"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    D.roundRect(ctx, 815, 145, 128, 138, 32); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#b8e096";
    ctx.beginPath(); ctx.ellipse(879, 200, 44, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const sp = Math.sin(t * 5) * 5;
    ctx.strokeStyle = "#488628"; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(862, 220); ctx.lineTo(862 + sp, 192); ctx.moveTo(896, 220); ctx.lineTo(896 - sp, 192); ctx.stroke();
    ctx.fillStyle = "#28362c"; ctx.font = "bold 12px sans-serif"; ctx.textAlign = "center";
    ctx.fillText("7:30", 879, 228);
    ctx.restore();

    // Blue crown chairs behind Dad & back peas
    function drawCrown(cx, cy) {
      ctx.fillStyle = "#4874b8"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx - 24, cy + 16); ctx.lineTo(cx - 28, cy - 32); ctx.lineTo(cx, cy - 16); ctx.lineTo(cx + 28, cy - 32); ctx.lineTo(cx + 24, cy + 16);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    drawCrown(275, 268);
    drawCrown(468, 268);
    drawCrown(620, 272);

    // Bean Dad & back peas
    D.drawDad(ctx, 275, 272 + Math.sin(t * 3) * 3, 1.0, { noLegs: true, dir: 1 });
    D.drawPea(ctx, 468, 272 + Math.sin(t * 4) * 3, 22, { noLegs: true, openMouth: Math.sin(t * 6) > 0.1, armL: 0.3, armR: -0.3 });
    D.drawPea(ctx, 620, 276 + Math.sin(t * 4 + 1) * 3, 22, { noLegs: true, openMouth: Math.sin(t * 6 + 1) > 0.1, armL: 0.3, armR: -0.3 });

    // Long festive white-cloth dinner table
    ctx.save();
    ctx.fillStyle = "#ffffff"; ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    D.roundRect(ctx, 130, 292, 575, 318, 12); ctx.fill(); ctx.stroke();

    // Helper: individual dinner plate with golden food + veggies + glass!
    function drawDinnerPlate(px, py) {
      ctx.fillStyle = "#f7fafe"; ctx.strokeStyle = INK; ctx.lineWidth = 1.7;
      ctx.beginPath(); ctx.ellipse(px, py, 34, 17, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#f4be42";
      ctx.beginPath(); ctx.arc(px - 10, py - 1, 7, 0, Math.PI * 2); ctx.arc(px + 6, py, 7, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#7ec43c";
      ctx.beginPath(); ctx.arc(px + 16, py - 2, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#e6f2fc";
      ctx.fillRect(px + 34, py - 22, 12, 18); ctx.strokeRect(px + 34, py - 22, 12, 18);
    }
    drawDinnerPlate(275, 336);
    drawDinnerPlate(468, 336);
    drawDinnerPlate(608, 396);
    drawDinnerPlate(580, 522);
    drawDinnerPlate(252, 542);

    // Tall flower vase on left of table
    ctx.fillStyle = "#e4f0fc"; ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.ellipse(174, 468, 16, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#5c9e38"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(174, 446); ctx.lineTo(174, 388); ctx.stroke();
    ctx.fillStyle = "#89cc44";
    ctx.beginPath(); ctx.ellipse(160, 418, 12, 6, -0.4, 0, Math.PI * 2); ctx.ellipse(188, 412, 12, 6, 0.4, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Large central festive platter with colorful dinner food & serving spoon!
    ctx.fillStyle = "#fff9e2"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.ellipse(382, 456, 98, 48, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    const items = [[-54, -8, "#e66454"], [-26, -14, "#f4cc48"], [4, -12, "#89cc44"], [36, -8, "#e68a44"], [58, 2, "#f4cc48"], [-38, 14, "#89cc44"], [-4, 16, "#e66454"], [28, 14, "#f4cc48"]];
    for (const [ox, oy, col] of items) {
      ctx.fillStyle = col;
      ctx.beginPath(); ctx.arc(382 + ox, 456 + oy, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    // Gravy boat & condiment bowl above platter
    ctx.fillStyle = "#f2f8fd";
    ctx.beginPath(); ctx.ellipse(332, 386, 20, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(418, 388, 18, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    D.drawSteam(ctx, 382, 408, t, 3);
    ctx.restore();

    // Right-side peas & Mom at bottom-left
    drawCrown(708, 405);
    D.drawPea(ctx, 692, 408 + Math.sin(t * 4 + 2) * 3, 22, { noLegs: true, dir: -1, openMouth: Math.sin(t * 6 + 2) > 0.1 });
    drawCrown(685, 535);
    D.drawPea(ctx, 670, 538 + Math.sin(t * 4 + 3) * 3, 22, { noLegs: true, dir: -1, openMouth: Math.sin(t * 6 + 3) > 0.1 });
    D.drawMom(ctx, 162, 575 + Math.sin(t * 2.5) * 3, 1.05, { dir: 1, headscarf: false });

    // Side dessert table at bottom-right with 3 platters of cupcakes & pastries! (faithful to book!)
    ctx.save();
    ctx.fillStyle = "#f4f8fd"; ctx.strokeStyle = INK; ctx.lineWidth = 2.1;
    ctx.beginPath(); ctx.moveTo(815, 425); ctx.lineTo(955, 425); ctx.lineTo(915, 655); ctx.lineTo(765, 655); ctx.closePath(); ctx.fill(); ctx.stroke();
    const trays = [[882, 472, "#f0a6b4"], [862, 540, "#e69454"], [838, 608, "#f4d258"]];
    for (const [tx, ty, tc] of trays) {
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.ellipse(tx, ty, 44, 22, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = tc;
      for (const [dx, dy] of [[-18, -4], [0, -6], [18, -4], [-10, 8], [10, 8]]) {
        ctx.beginPath(); ctx.arc(tx + dx, ty + dy, 6.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }
    ctx.restore();

    D.drawCaption(ctx, text, W);
  };

  // p20: 开开心心玩一会儿…… (Faithful to original book: blue grand piano with 2 little peas playing on stools on left, purple sofa with 2 little peas lounging + floor lamp & potted plant on right, Mom & Dad watching warmly from bottom-left!)
  SCENES.p20 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#e4ebf4", "#eef2f8");

    // Warm yellow top wall band (faithful to book!)
    ctx.fillStyle = "#f2e45e";
    ctx.fillRect(0, 0, W, 150);

    // Living room floor
    ctx.fillStyle = "#dce3ec";
    ctx.fillRect(0, 150, W, H - 150);

    // Standing lamp with pink/white shade casting warm glow behind purple sofa
    ctx.save();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(745, 455); ctx.lineTo(745, 225); ctx.quadraticCurveTo(745, 192, 710, 200); ctx.stroke();
    ctx.fillStyle = "#f4b8c8";
    ctx.beginPath(); ctx.moveTo(672, 245); ctx.lineTo(748, 245); ctx.lineTo(732, 198); ctx.lineTo(688, 198); ctx.closePath(); ctx.fill(); ctx.stroke();
    const glow = ctx.createRadialGradient(710, 260, 12, 710, 320, 190);
    glow.addColorStop(0, "rgba(255, 232, 200, 0.45)");
    glow.addColorStop(1, "rgba(255, 232, 200, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath(); ctx.arc(710, 310, 190, 0, Math.PI * 2); ctx.fill();
    ctx.restore();

    // Ornate potted pineapple-style plant at far right
    ctx.save();
    ctx.fillStyle = "#e8eff8"; ctx.strokeStyle = INK; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(915, 365, 22, 34, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#76b856";
    ctx.beginPath(); ctx.ellipse(915, 318, 26, 18, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Iconic BLUE GRAND PIANO on the left!
    ctx.save();
    ctx.fillStyle = "#487ec4"; ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(95, 340); ctx.lineTo(205, 165); ctx.quadraticCurveTo(385, 168, 435, 265); ctx.lineTo(435, 340);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#5c92d6";
    D.roundRect(ctx, 82, 336, 375, 58, 10); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(102, 348, 336, 26); ctx.strokeRect(102, 348, 336, 26);
    ctx.fillStyle = "#2b3847";
    for (let kx = 114; kx < 424; kx += 18) {
      ctx.fillRect(kx, 348, 8, 15);
    }
    // Open sheet music stand
    ctx.fillStyle = "#fffef6";
    ctx.beginPath(); ctx.moveTo(212, 336); ctx.lineTo(222, 286); ctx.lineTo(318, 286); ctx.lineTo(328, 336); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(42,58,74,0.45)"; ctx.lineWidth = 1.3;
    for (let ly = 298; ly <= 324; ly += 8) {
      ctx.beginPath(); ctx.moveTo(228, ly); ctx.lineTo(265, ly); ctx.moveTo(275, ly); ctx.lineTo(312, ly); ctx.stroke();
    }
    ctx.fillStyle = "#487ec4"; ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
    ctx.fillRect(112, 394, 14, 92); ctx.strokeRect(112, 394, 14, 92);
    ctx.fillRect(408, 394, 14, 92); ctx.strokeRect(408, 394, 14, 92);
    ctx.restore();

    // Two white round stools + 2 little peas happily playing the blue grand piano together!
    for (let i = 0; i < 2; i++) {
      const sx = 228 + i * 94;
      const playBob = Math.sin(t * 7 + i * 1.4) * 4;
      ctx.save();
      ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(sx, 425); ctx.lineTo(sx, 488); ctx.moveTo(sx - 20, 492); ctx.lineTo(sx + 20, 492); ctx.stroke();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.ellipse(sx, 424, 24, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
      D.drawPea(ctx, sx, 394 + playBob, 24, {
        noLegs: true,
        armL: -0.55 + playBob * 0.05,
        armR: -0.55 - playBob * 0.05
      });
    }

    // Floating musical notes drifting up from the piano!
    const notes = ["♪", "♫", "♩", "♪", "♫"];
    for (let i = 0; i < 5; i++) {
      const np = (t * 0.36 + i * 0.2) % 1;
      const nx = 165 + i * 56 + Math.sin(t * 3 + i) * 14;
      const ny = 305 - np * 170;
      ctx.fillStyle = "rgba(64, 100, 168, " + (1 - np).toFixed(2) + ")";
      ctx.font = "bold 26px sans-serif";
      ctx.fillText(notes[i], nx, ny);
    }

    // Soft PURPLE SOFA on the right with 2 little peas lounging & bouncing happily!
    ctx.save();
    ctx.translate(775, 470);
    ctx.rotate(0.24);
    ctx.fillStyle = "#8a72bc"; ctx.strokeStyle = INK; ctx.lineWidth = 2.3;
    D.roundRect(ctx, -150, -72, 300, 140, 32); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#a28cd4";
    D.roundRect(ctx, -132, -46, 264, 96, 22); ctx.fill(); ctx.stroke();
    ctx.restore();
    D.drawPea(ctx, 738, 438 - Math.abs(Math.sin(t * 4.2)) * 7, 23, { armL: -0.6, armR: -0.6, openMouth: true });
    D.drawPea(ctx, 816, 502 - Math.abs(Math.cos(t * 4.2)) * 7, 23, { armL: -0.5, armR: -0.5 });

    // 5th little pea listening happily on carpet + Bean Dad & Bean Mom watching warmly from bottom-left!
    D.drawPea(ctx, 565, 622 - Math.abs(Math.sin(t * 4.5)) * 6, 21, { armL: -0.6, armR: -0.6 });
    D.drawMom(ctx, 138, 662 + Math.sin(t * 2.5) * 2.5, 1.15, { dir: 1, headscarf: false });
    D.drawDad(ctx, 292, 658 + Math.sin(t * 2.8) * 2.5, 1.15, { dir: 1, noLegs: true });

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
    D.drawMom(ctx, 515, 495 + Math.sin(t * 2) * 3, 1.15, { dir: 1, headscarf: false, armL: 0.4, armR: 0.4 });
    D.drawBaby(ctx, 540, 488, 1.0, { sleep: true });
    D.drawDad(ctx, 685, 492, 1.15, { dir: 1, armR: 0.4 });
    for (let i = 0; i < 3; i++) {
      D.drawPea(ctx, 785 + i * 54, 548 - Math.abs(Math.sin(t * 3.5 + i)) * 6, 19, { color: "#89cc44" });
    }

    D.drawCaption(ctx, text, W, { dark: true });
  };

  // p22: 爸爸妈妈，晚安！ (Faithful to original book: indigo night room with framed portrait & broccoli-tree painting, green curtains, easel & rocking horse, stairs on right, 5 peas saying goodnight!)
  SCENES.p22 = function (ctx, t, p, W, H, text) {
    D.fillPaper(ctx, W, H, "#273878", "#1f2e66");

    ctx.fillStyle = "#3f518f";
    ctx.fillRect(0, 520, W, 200);

    // Framed portrait on left & horizontal framed broccoli-tree painting in center (faithful to book!)
    ctx.save();
    ctx.fillStyle = "#d8e2ee"; ctx.strokeStyle = "#d6c072"; ctx.lineWidth = 4;
    D.roundRect(ctx, 72, 165, 108, 145, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#6c7684";
    ctx.beginPath(); ctx.arc(126, 222, 22, 0, Math.PI * 2); ctx.fill();
    // Horizontal broccoli-tree painting
    ctx.fillStyle = "#d6e6f5"; ctx.strokeStyle = "#f2f6fb"; ctx.lineWidth = 3.5;
    D.roundRect(ctx, 265, 228, 225, 96, 4); ctx.fill(); ctx.stroke();
    for (let k = 0; k < 4; k++) {
      ctx.fillStyle = "#6eb448";
      ctx.beginPath(); ctx.arc(305 + k * 48, 266, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#8a6846";
      ctx.fillRect(302 + k * 48, 280, 6, 26);
    }
    // Green curtains on top-right
    ctx.fillStyle = "#487444"; ctx.strokeStyle = "#182040"; ctx.lineWidth = 2;
    D.roundRect(ctx, 598, 155, 245, 185, 6); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "rgba(24,32,64,0.35)";
    for (let cx = 628; cx < 835; cx += 28) {
      ctx.beginPath(); ctx.moveTo(cx, 155); ctx.lineTo(cx, 340); ctx.stroke();
    }
    ctx.restore();

    // Black-and-white stairs rising on the far right!
    ctx.save();
    for (let i = 0; i < 6; i++) {
      ctx.fillStyle = i % 2 === 0 ? "#e8eef8" : "#222c4a";
      ctx.strokeStyle = "#182040"; ctx.lineWidth = 2;
      ctx.fillRect(720 + i * 48, 545 - i * 52, 280, 52);
      ctx.strokeRect(720 + i * 48, 545 - i * 52, 280, 52);
    }
    ctx.restore();

    // Easel & rocking horse in foreground (faithful to book!)
    ctx.save();
    ctx.strokeStyle = "#c89658"; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(95, 710); ctx.lineTo(135, 535); ctx.lineTo(175, 710); ctx.stroke();
    ctx.fillStyle = "#eef4fb"; ctx.strokeStyle = "#c89658"; ctx.lineWidth = 3;
    ctx.fillRect(92, 578, 86, 68); ctx.strokeRect(92, 578, 86, 68);
    // Cute rocking horse at bottom-center
    ctx.strokeStyle = "#b87c44"; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(468, 668, 42, 0.35, Math.PI - 0.35); ctx.stroke();
    ctx.fillStyle = "#dce4ee"; ctx.strokeStyle = "#182040"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.ellipse(468, 650, 26, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Mom & Dad waving goodnight warmly on left!
    D.drawMom(ctx, 245, 498, 1.1, { dir: 1, headscarf: false, armR: -1.0 + Math.sin(t * 6) * 0.3 });
    D.drawBaby(ctx, 272, 492, 0.9, { sleep: true });
    D.drawDad(ctx, 375, 494, 1.1, { dir: 1, armR: -1.0 + Math.cos(t * 6) * 0.3 });

    // 5 little peas waving goodnight & marching cheerfully up the stairs!
    for (let i = 0; i < 5; i++) {
      const stepP = Math.min(4.8, i * 0.8 + p * 1.3);
      const px = 540 + stepP * 68;
      const py = 528 - Math.max(0, stepP - 2.2) * 52 - Math.abs(Math.sin(t * 5 + i)) * 8;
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
