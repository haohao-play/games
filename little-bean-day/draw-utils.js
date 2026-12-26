// Shared Kako Satoshi (加古里子) hand-drawn picture-book rendering helpers
(function () {
  const INK = "#2a3a4a";
  const PEA_GREEN = "#89cc44";
  const PEA_LIGHT = "#a8e063";
  const PEA_DARK = "#5da032";
  const PAPER_DAY = "#edf2f9";
  const PAPER_WARM = "#f5f4ec";
  const NIGHT_BLUE = "#243474";

  // Subtle paper grain canvas
  let grainPattern = null;
  function getGrain(ctx) {
    if (grainPattern) return grainPattern;
    const c = document.createElement("canvas");
    c.width = 128;
    c.height = 128;
    const g = c.getContext("2d");
    for (let i = 0; i < 620; i++) {
      const x = (i * 73) % 128;
      const y = (i * 41 + Math.floor(i / 3) * 19) % 128;
      const alpha = (i % 5) * 0.008 + 0.006;
      g.fillStyle = i % 2 === 0 ? "rgba(42,58,74," + alpha + ")" : "rgba(255,255,255," + alpha + ")";
      g.fillRect(x, y, 2, 2);
    }
    grainPattern = ctx.createPattern(c, "repeat");
    return grainPattern;
  }

  function fillPaper(ctx, W, H, color, tintTop) {
    const grad = ctx.createLinearGradient(0, 0, 0, H);
    grad.addColorStop(0, tintTop || color || PAPER_DAY);
    grad.addColorStop(1, color || PAPER_DAY);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = getGrain(ctx);
    ctx.fillRect(0, 0, W, H);
  }

  function drawCaption(ctx, text, W, opts) {
    if (!text) return;
    const o = opts || {};
    const dark = !!o.dark;
    const y = o.y || 52;
    ctx.save();
    ctx.font = '600 28px "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif';
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    // Soft paper halo for readability
    if (!o.noPill) {
      const m = ctx.measureText(text);
      const pw = Math.min(W - 44, m.width + 44);
      const ph = 46;
      ctx.fillStyle = dark ? "rgba(22, 33, 78, 0.55)" : "rgba(255, 255, 255, 0.68)";
      roundRect(ctx, W / 2 - pw / 2, y - ph / 2, pw, ph, 23);
      ctx.fill();
    }
    ctx.fillStyle = dark ? "#eef3ff" : "#223142";
    ctx.fillText(text, W / 2, y + 1);
    ctx.restore();
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawClock(ctx, x, y, r, hourAngle, minAngle, opts) {
    const o = opts || {};
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = o.face || "#ffffff";
    ctx.strokeStyle = INK;
    ctx.lineWidth = o.lw || 2.4;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // ticks
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * (r * 0.78), Math.sin(a) * (r * 0.78));
      ctx.lineTo(Math.cos(a) * (r * 0.9), Math.sin(a) * (r * 0.9));
      ctx.lineWidth = i % 3 === 0 ? 1.8 : 1;
      ctx.stroke();
    }
    // hour hand
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(hourAngle) * r * 0.48, Math.sin(hourAngle) * r * 0.48);
    ctx.stroke();
    // minute hand
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(minAngle) * r * 0.7, Math.sin(minAngle) * r * 0.7);
    ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(0, 0, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Draw one plump little green pea (or colored bean friend)
  function drawPea(ctx, x, y, r, opts) {
    const o = opts || {};
    const color = o.color || PEA_GREEN;
    const armL = o.armL !== undefined ? o.armL : -0.4;
    const armR = o.armR !== undefined ? o.armR : 0.4;
    const legL = o.legL !== undefined ? o.legL : 0.15;
    const legR = o.legR !== undefined ? o.legR : -0.15;
    const sleep = !!o.sleep;
    const faceDir = o.dir || 1;

    ctx.save();
    ctx.translate(x, y);
    if (o.rot) ctx.rotate(o.rot);

    // Shadow
    if (!o.noShadow) {
      ctx.fillStyle = "rgba(42,58,74,0.12)";
      ctx.beginPath();
      ctx.ellipse(0, r * 1.48, r * 0.85, r * 0.24, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = INK;
    ctx.lineWidth = Math.max(1.8, r * 0.11);
    ctx.lineCap = "round";

    // Legs
    if (!o.noLegs) {
      ctx.beginPath();
      ctx.moveTo(-r * 0.3, r * 0.85);
      ctx.lineTo(-r * 0.35 + Math.sin(legL) * r * 0.5, r * 1.42);
      ctx.lineTo(-r * 0.35 + Math.sin(legL) * r * 0.5 + faceDir * r * 0.22, r * 1.42);
      ctx.moveTo(r * 0.3, r * 0.85);
      ctx.lineTo(r * 0.35 + Math.sin(legR) * r * 0.5, r * 1.42);
      ctx.lineTo(r * 0.35 + Math.sin(legR) * r * 0.5 + faceDir * r * 0.22, r * 1.42);
      ctx.stroke();
    }

    // Arms
    if (!o.noArms) {
      ctx.beginPath();
      ctx.moveTo(-r * 0.88, r * 0.05);
      ctx.lineTo(-r * 0.88 - Math.cos(armL) * r * 0.72, r * 0.05 + Math.sin(armL) * r * 0.72);
      ctx.moveTo(r * 0.88, r * 0.05);
      ctx.lineTo(r * 0.88 + Math.cos(armR) * r * 0.72, r * 0.05 + Math.sin(armR) * r * 0.72);
      ctx.stroke();
    }

    // Body
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Soft highlight
    ctx.fillStyle = "rgba(255,255,255,0.28)";
    ctx.beginPath();
    ctx.ellipse(-r * 0.32, -r * 0.34, r * 0.28, r * 0.16, -0.5, 0, Math.PI * 2);
    ctx.fill();

    // Optional school cap
    if (o.cap) {
      ctx.fillStyle = o.capColor || "#f4c842";
      ctx.beginPath();
      ctx.arc(0, -r * 0.55, r * 0.75, Math.PI, 0);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-r * 0.85, -r * 0.55);
      ctx.lineTo(r * 0.95, -r * 0.55);
      ctx.stroke();
    }

    // Optional satchel
    if (o.bag) {
      ctx.fillStyle = o.bagColor || "#e67e55";
      roundRect(ctx, -r * 0.45, r * 0.05, r * 0.75, r * 0.62, 3);
      ctx.fill();
      ctx.stroke();
    }

    // Face
    const ex = faceDir * r * 0.15;
    if (sleep) {
      ctx.lineWidth = Math.max(1.5, r * 0.09);
      ctx.beginPath();
      ctx.arc(ex - r * 0.25, -r * 0.06, r * 0.16, 0.2, Math.PI - 0.2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ex + r * 0.25, -r * 0.06, r * 0.16, 0.2, Math.PI - 0.2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(ex, r * 0.26, r * 0.11, 0, Math.PI * 2);
      ctx.fillStyle = "#d96c6c";
      ctx.fill();
    } else {
      ctx.fillStyle = color === "#2f333a" ? "#ffffff" : INK;
      ctx.beginPath();
      ctx.arc(ex - r * 0.26, -r * 0.12, Math.max(1.8, r * 0.11), 0, Math.PI * 2);
      ctx.arc(ex + r * 0.26, -r * 0.12, Math.max(1.8, r * 0.11), 0, Math.PI * 2);
      ctx.fill();
      // Rosy cheeks
      ctx.fillStyle = "rgba(240, 120, 110, 0.36)";
      ctx.beginPath();
      ctx.arc(ex - r * 0.46, r * 0.1, r * 0.16, 0, Math.PI * 2);
      ctx.arc(ex + r * 0.46, r * 0.1, r * 0.16, 0, Math.PI * 2);
      ctx.fill();
      // Smile
      ctx.strokeStyle = color === "#2f333a" ? "#ffffff" : INK;
      ctx.lineWidth = Math.max(1.4, r * 0.08);
      ctx.beginPath();
      if (o.openMouth) {
        ctx.arc(ex, r * 0.2, r * 0.18, 0, Math.PI);
        ctx.fillStyle = "#e06d6d";
        ctx.fill();
      } else {
        ctx.arc(ex, r * 0.12, r * 0.22, 0.2, Math.PI - 0.2);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw Bean Dad (tall double-lobed broad-bean green dad with round white glasses, oval green feet & round hands)
  function drawDad(ctx, x, y, scale, opts) {
    const o = opts || {};
    const s = scale || 1;
    const dir = o.dir || 1;
    const armL = o.armL !== undefined ? o.armL : 0.3;
    const armR = o.armR !== undefined ? o.armR : -0.3;
    const walk = o.walk || 0;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    if (o.tilt) ctx.rotate(o.tilt);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // Shadow
    if (!o.noShadow) {
      ctx.fillStyle = "rgba(42,58,74,0.13)";
      ctx.beginPath();
      ctx.ellipse(0, 62, 24, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Pants / legs + green oval feet (faithful to book!)
    if (!o.noLegs) {
      const l1 = Math.sin(walk) * 9;
      const l2 = -Math.sin(walk) * 9;
      if (o.pajamas) {
        // Blue-white vertical striped pajama pants (frame_03)
        ctx.save();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.moveTo(-20, 20);
        ctx.lineTo(-22 + l1 * 0.4, 54);
        ctx.lineTo(-3 + l1 * 0.4, 54);
        ctx.lineTo(0, 34);
        ctx.lineTo(3 + l2 * 0.4, 54);
        ctx.lineTo(22 + l2 * 0.4, 54);
        ctx.lineTo(20, 20);
        ctx.closePath();
        ctx.fill();
        ctx.clip();
        ctx.strokeStyle = "#4874c4";
        ctx.lineWidth = 3.2;
        for (let sx = -20; sx <= 20; sx += 6.5) {
          ctx.beginPath(); ctx.moveTo(sx, 18); ctx.lineTo(sx, 58); ctx.stroke();
        }
        ctx.restore();
        ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
        ctx.beginPath();
        ctx.moveTo(-20, 20);
        ctx.lineTo(-22 + l1 * 0.4, 54);
        ctx.lineTo(-3 + l1 * 0.4, 54);
        ctx.lineTo(0, 34);
        ctx.lineTo(3 + l2 * 0.4, 54);
        ctx.lineTo(22 + l2 * 0.4, 54);
        ctx.lineTo(20, 20);
        ctx.closePath();
        ctx.stroke();
        // Green oval feet peeking under pajama pants
        ctx.fillStyle = "#84c245";
        ctx.beginPath();
        ctx.ellipse(-13 + l1 * 0.4 + dir * 2, 57, 9, 4.5, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(13 + l2 * 0.4 + dir * 2, 57, 9, 4.5, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      } else if (o.trackPants) {
        // Blue athletic pants with white side stripes (frame_04, frame_05)
        ctx.fillStyle = "#3464b8";
        ctx.beginPath();
        ctx.moveTo(-20, 20);
        ctx.lineTo(-21 + l1 * 0.4, 54);
        ctx.lineTo(-3 + l1 * 0.4, 54);
        ctx.lineTo(0, 34);
        ctx.lineTo(3 + l2 * 0.4, 54);
        ctx.lineTo(21 + l2 * 0.4, 54);
        ctx.lineTo(20, 20);
        ctx.closePath();
        ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(-17, 23); ctx.lineTo(-18 + l1 * 0.4, 52);
        ctx.moveTo(17, 23); ctx.lineTo(18 + l2 * 0.4, 52);
        ctx.stroke();
        ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
        ctx.fillStyle = "#84c245";
        ctx.beginPath();
        ctx.ellipse(-12 + l1 * 0.4 + dir * 2, 57, 9, 4.5, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(12 + l2 * 0.4 + dir * 2, 57, 9, 4.5, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      } else {
        ctx.beginPath();
        ctx.moveTo(-11, 28); ctx.lineTo(-13 + l1, 56);
        ctx.moveTo(11, 28); ctx.lineTo(13 + l2, 56);
        ctx.stroke();
        ctx.fillStyle = "#84c245";
        ctx.beginPath();
        ctx.ellipse(-13 + l1 + dir * 3, 58, 9.5, 4.8, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(13 + l2 + dir * 3, 58, 9.5, 4.8, 0, 0, Math.PI * 2);
        ctx.fill(); ctx.stroke();
      }
    }

    // Arms with round green pea-hands
    const lx2 = -22 - Math.cos(armL) * 24;
    const ly2 = -2 + Math.sin(armL) * 24;
    const rx2 = 22 + Math.cos(armR) * 24;
    const ry2 = -2 + Math.sin(armR) * 24;
    if (!o.noArms) {
      ctx.strokeStyle = INK; ctx.lineWidth = 2.3;
      ctx.beginPath();
      ctx.moveTo(-21, -2); ctx.lineTo(lx2, ly2);
      ctx.moveTo(21, -2); ctx.lineTo(rx2, ry2);
      ctx.stroke();
      ctx.fillStyle = "#84c245";
      ctx.beginPath(); ctx.arc(lx2, ly2, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(rx2, ry2, 5.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Briefcase if carrying
    if (o.briefcase) {
      const bx = dir > 0 ? rx2 - 6 : lx2 - 18;
      const by = (dir > 0 ? ry2 : ly2) + 4;
      ctx.fillStyle = "#2d353b";
      roundRect(ctx, bx, by, 26, 19, 3);
      ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.arc(bx + 13, by, 5, Math.PI, 0);
      ctx.stroke();
    }

    // Tall broad-bean body with Dad's signature double-lobed indented top!
    ctx.fillStyle = "#84c245";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(0, -45);
    ctx.bezierCurveTo(6, -55, 23, -53, 22, -33);
    ctx.bezierCurveTo(26, -15, 29, 12, 23, 27);
    ctx.bezierCurveTo(17, 36, -17, 36, -23, 27);
    ctx.bezierCurveTo(-29, 12, -26, -15, -22, -33);
    ctx.bezierCurveTo(-23, -53, -6, -55, 0, -45);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Subtle highlight
    ctx.fillStyle = "rgba(255,255,255,0.22)";
    ctx.beginPath();
    ctx.ellipse(-11, -24, 5, 11, -0.15, 0, Math.PI * 2);
    ctx.fill();

    // Signature big round white glasses!
    const gx = dir * 5;
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.arc(gx - 8.5, -23, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(gx + 8.5, -23, 8.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Small dot pupils
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(gx - 8 + dir * 1.5, -23, 2.0, 0, Math.PI * 2);
    ctx.arc(gx + 9 + dir * 1.5, -23, 2.0, 0, Math.PI * 2);
    ctx.fill();

    // Cheerful little white smile / warm grin under glasses
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.moveTo(gx - 5.5, -10);
    ctx.lineTo(gx + 5.5, -10);
    ctx.arc(gx, -10, 5.5, 0, Math.PI, false);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  // Draw Bean Mom (faithful to book: unified green pea-woman in long green dress with wavy hem,
  // white dotted headscarf when doing chores/going out, green hair bun when headscarf is off,
  // green-white striped half-apron ONLY when opts.apron is true, round green hands & oval feet)
  function drawMom(ctx, x, y, scale, opts) {
    const o = opts || {};
    const s = scale || 1;
    const dir = o.dir || 1;
    const f = dir >= 0 ? 1 : -1;
    const walk = o.walk || 0;
    const armL = o.armL !== undefined ? o.armL : 0.4;
    const armR = o.armR !== undefined ? o.armR : -0.2;
    const headscarf = o.headscarf !== false;
    const apron = !!o.apron;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    if (o.tilt) ctx.rotate(o.tilt);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    if (!o.noShadow) {
      ctx.fillStyle = "rgba(42,58,74,0.13)";
      ctx.beginPath();
      ctx.ellipse(0, 59, 25, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Little rounded green pea-feet peeking under dress
    const l1 = Math.sin(walk) * 6;
    ctx.fillStyle = "#82c243";
    ctx.beginPath();
    ctx.ellipse(-10 + l1 + dir * 2, 55, 9, 4.5, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(10 - l1 + dir * 2, 55, 9, 4.5, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // Arms with rounded green pea-hands
    const lx2 = -17 - Math.cos(armL) * 22;
    const ly2 = 2 + Math.sin(armL) * 22;
    const rx2 = 17 + Math.cos(armR) * 22;
    const ry2 = 2 + Math.sin(armR) * 22;
    if (!o.noArms) {
      ctx.strokeStyle = INK; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(-15, 0); ctx.lineTo(lx2, ly2);
      ctx.moveTo(15, 0); ctx.lineTo(rx2, ry2);
      ctx.stroke();
      ctx.fillStyle = "#82c243";
      ctx.beginPath(); ctx.arc(lx2, ly2, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(rx2, ry2, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Unified pea-woman head + long flowing green A-line dress
    ctx.fillStyle = "#82c243";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    // Double-bump crown + cute back hair bun when headscarf is off
    if (!headscarf) {
      if (dir >= 0) {
        ctx.moveTo(0, -45);
        ctx.bezierCurveTo(6, -50, 16, -46, 17, -33);
        ctx.bezierCurveTo(18, -21, 15, -12, 15, -6);
        ctx.bezierCurveTo(19, 14, 24, 38, 28, 50);
        ctx.quadraticCurveTo(0, 56, -28, 50);
        ctx.bezierCurveTo(-22, 34, -18, 12, -16, -8);
        // Cute green hair bun sticking out the back-left!
        ctx.bezierCurveTo(-20, -14, -27, -20, -25, -28);
        ctx.bezierCurveTo(-23, -34, -17, -34, -15, -38);
        ctx.bezierCurveTo(-13, -47, -4, -49, 0, -45);
      } else {
        ctx.moveTo(0, -45);
        ctx.bezierCurveTo(-6, -50, -16, -46, -17, -33);
        ctx.bezierCurveTo(-18, -21, -15, -12, -15, -6);
        ctx.bezierCurveTo(-19, 14, -24, 38, -28, 50);
        ctx.quadraticCurveTo(0, 56, 28, 50);
        ctx.bezierCurveTo(22, 34, 18, 12, 16, -8);
        // Cute green hair bun sticking out the back-right!
        ctx.bezierCurveTo(20, -14, 27, -20, 25, -28);
        ctx.bezierCurveTo(23, -34, 17, -34, 15, -38);
        ctx.bezierCurveTo(13, -47, 4, -49, 0, -45);
      }
    } else {
      ctx.moveTo(0, -45);
      ctx.bezierCurveTo(7, -50, 17, -45, 17, -31);
      ctx.bezierCurveTo(17, -18, 15, -10, 15, -4);
      ctx.bezierCurveTo(19, 15, 24, 38, 28, 50);
      ctx.quadraticCurveTo(0, 56, -28, 50);
      ctx.bezierCurveTo(-24, 38, -19, 15, -15, -4);
      ctx.bezierCurveTo(-15, -10, -17, -18, -17, -31);
      ctx.bezierCurveTo(-17, -45, -7, -50, 0, -45);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Subtle dress waistline & signature wavy darker-green hem trim (frame_02, frame_18, frame_21)
    ctx.strokeStyle = "rgba(46,96,34,0.48)";
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(-17, 10);
    ctx.quadraticCurveTo(0, 14, 17, 10);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-25, 44);
    for (let dx = -25; dx < 23; dx += 8) {
      ctx.quadraticCurveTo(dx + 4, 48, dx + 8, 44);
    }
    ctx.stroke();

    // Optional green-and-white vertical striped half-apron at waist (frame_02 wake up, frame_17 bath)
    if (apron) {
      ctx.save();
      ctx.beginPath();
      if (dir >= 0) {
        ctx.moveTo(-6, 10);
        ctx.lineTo(17, 10);
        ctx.quadraticCurveTo(23, 28, 20, 41);
        ctx.quadraticCurveTo(4, 45, -8, 38);
        ctx.quadraticCurveTo(-10, 24, -6, 10);
      } else {
        ctx.moveTo(6, 10);
        ctx.lineTo(-17, 10);
        ctx.quadraticCurveTo(-23, 28, -20, 41);
        ctx.quadraticCurveTo(-4, 45, 8, 38);
        ctx.quadraticCurveTo(10, 24, 6, 10);
      }
      ctx.closePath();
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = "#8bc852";
      ctx.lineWidth = 2.1;
      for (let ax = -20; ax <= 22; ax += 5.5) {
        ctx.beginPath(); ctx.moveTo(ax, 8); ctx.lineTo(ax + dir * 2, 46); ctx.stroke();
      }
      ctx.restore();
      ctx.strokeStyle = INK; ctx.lineWidth = 1.8;
      ctx.stroke();
      ctx.restore();
    }

    // Signature white triangular headscarf draped over back of head with dotted green trim!
    if (headscarf) {
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      if (dir >= 0) {
        ctx.moveTo(5, -46);
        ctx.bezierCurveTo(-14, -49, -24, -32, -28, -6);
        ctx.quadraticCurveTo(-12, -2, 6, -12);
        ctx.bezierCurveTo(-4, -22, -4, -37, 5, -46);
      } else {
        ctx.moveTo(-5, -46);
        ctx.bezierCurveTo(14, -49, 24, -32, 28, -6);
        ctx.quadraticCurveTo(12, -2, -6, -12);
        ctx.bezierCurveTo(4, -22, 4, -37, -5, -46);
      }
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Dotted green trim along headscarf bottom hem
      ctx.fillStyle = "#76b83c";
      for (let i = 0; i < 6; i++) {
        const tDot = i / 5;
        const dx = dir >= 0 ? (-23 + tDot * 24) : (23 - tDot * 24);
        const dy = -8 - tDot * 4 + Math.sin(tDot * Math.PI) * 3;
        ctx.beginPath();
        ctx.arc(dx, dy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Gentle face (simple dot eyes + warm smile, matching book ink style)
    const fx = dir * 7;
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(fx - 2.5, -31, 1.9, 0, Math.PI * 2);
    ctx.arc(fx + 5.5, -31, 1.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.arc(fx + 1.5, -24, 4.5, 0.15 * Math.PI, 0.85 * Math.PI);
    ctx.stroke();

    // Signature white triangular headscarf draped snugly over crown & back of head
    if (showScarf) {
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(4, -46.5);
      ctx.bezierCurveTo(-11, -48, -21, -35, -25, -20);
      ctx.quadraticCurveTo(-28, -14, -32.5, -11);
      ctx.quadraticCurveTo(-14, -6.5, 9.5, -11);
      ctx.bezierCurveTo(1, -14.5, -1.5, -25, -0.8, -35);
      ctx.quadraticCurveTo(0.2, -42, 4, -46.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Subtle fabric fold line
      ctx.strokeStyle = "rgba(43,58,74,0.22)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(-12, -37);
      ctx.quadraticCurveTo(-17, -25, -22, -15);
      ctx.stroke();

      // Delicate green dotted trim along the bottom border of the headscarf
      ctx.fillStyle = "#6cae46";
      const dots = [
        [-25.5, -11.4], [-20.5, -10.5], [-15.5, -9.9], [-10.5, -9.7],
        [-5.5, -9.8], [-0.5, -10.2], [4.5, -10.9]
      ];
      for (const [dx, dy] of dots) {
        ctx.beginPath();
        ctx.arc(dx, dy, 1.35, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore(); // end mirrored block

    // Front arm (in front of dress/apron)
    const frontSide = f;
    drawArm(frontSide, frontSide < 0 ? armL : armR);

    ctx.restore();
  }

  // Draw Baby Pea in white swaddle
  function drawBaby(ctx, x, y, scale, opts) {
    const o = opts || {};
    const s = scale || 1;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    // White swaddle
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(0, 8, 12, 14, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Tiny pea head
    ctx.fillStyle = PEA_LIGHT;
    ctx.beginPath();
    ctx.arc(0, -6, 10, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Face
    if (o.sleep) {
      ctx.beginPath();
      ctx.arc(-3.5, -6, 2, 0.2, Math.PI - 0.2);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(3.5, -6, 2, 0.2, Math.PI - 0.2);
      ctx.stroke();
    } else {
      ctx.fillStyle = INK;
      ctx.beginPath();
      ctx.arc(-3.5, -7, 1.5, 0, Math.PI * 2);
      ctx.arc(3.5, -7, 1.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(0, -3.5, 3, 0.2, Math.PI - 0.2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw Kindergarten Teacher (faithful to book: pear/broad-bean shaped yellow-green or leaf-green teacher,
  // flowing calyx leafy hair with side-swept leaf tail & optional red ribbon, pointed leaf-shaped shoes, round hands)
  function drawTeacher(ctx, x, y, scale, opts) {
    const o = opts || {};
    const s = scale || 1;
    const dir = o.dir || 1;
    const col = o.color || "#c5d866";
    const hairCol = o.hairColor || (col === "#88c440" || col === "#8fc652" || col === "#98cf58" ? "#6eb035" : "#88be42");
    const armL = o.armL !== undefined ? o.armL : -0.35;
    const armR = o.armR !== undefined ? o.armR : 0.35;
    const walk = o.walk || 0;

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.1;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const lSw = Math.sin(walk) * 7;
    const rSw = -Math.sin(walk) * 7;

    // Legs + signature pointed curved leaf-shaped slippers/feet (frame_09, p_teacher, frame_10, frame_12, frame_13)
    ctx.beginPath();
    ctx.moveTo(-9, 28); ctx.lineTo(-11 + lSw, 52);
    ctx.moveTo(9, 28); ctx.lineTo(11 + rSw, 52);
    ctx.stroke();

    // Left pointed leaf shoe
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(-11 + lSw, 50);
    ctx.quadraticCurveTo(-22 + lSw, 51, -24 + lSw, 55);
    ctx.quadraticCurveTo(-14 + lSw, 59, -6 + lSw, 54);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Right pointed leaf shoe
    ctx.beginPath();
    ctx.moveTo(11 + rSw, 50);
    ctx.quadraticCurveTo(22 + rSw, 51, 24 + rSw, 55);
    ctx.quadraticCurveTo(14 + rSw, 59, 6 + rSw, 54);
    ctx.closePath();
    ctx.fill(); ctx.stroke();

    // Arms with rounded bean hands
    const lx2 = -19 - Math.cos(armL) * 22;
    const ly2 = -2 + Math.sin(armL) * 22;
    const rx2 = 19 + Math.cos(armR) * 22;
    const ry2 = -2 + Math.sin(armR) * 22;
    ctx.beginPath();
    ctx.moveTo(-17, -2); ctx.lineTo(lx2, ly2);
    ctx.moveTo(17, -2); ctx.lineTo(rx2, ry2);
    ctx.stroke();
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.arc(lx2, ly2, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(rx2, ry2, 4.8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Pear / teardrop / broad-bean body (narrower at top, gently fuller at bottom!)
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, -35);
    ctx.bezierCurveTo(16, -35, 20, -14, 22, 4);
    ctx.bezierCurveTo(24, 22, 16, 34, 0, 34);
    ctx.bezierCurveTo(-16, 34, -24, 22, -22, 4);
    ctx.bezierCurveTo(-20, -14, -16, -35, 0, -35);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Signature flowing calyx leafy hair hugging top of head with side-swept leaf tail!
    ctx.fillStyle = hairCol;
    ctx.beginPath();
    if (dir >= 0) {
      ctx.moveTo(-18, -22);
      ctx.bezierCurveTo(-20, -36, -6, -42, 4, -40);
      ctx.quadraticCurveTo(10, -45, 14, -38);
      // Graceful pointed leaf ponytail sweeping out to the right/back
      ctx.bezierCurveTo(22, -36, 30, -32, 34, -24);
      ctx.bezierCurveTo(25, -24, 18, -27, 13, -23);
      // Cute bangs / calyx dips along forehead
      ctx.quadraticCurveTo(6, -30, 1, -22);
      ctx.quadraticCurveTo(-5, -31, -18, -22);
    } else {
      ctx.moveTo(18, -22);
      ctx.bezierCurveTo(20, -36, 6, -42, -4, -40);
      ctx.quadraticCurveTo(-10, -45, -14, -38);
      // Graceful pointed leaf ponytail sweeping out to the left/back
      ctx.bezierCurveTo(-22, -36, -30, -32, -34, -24);
      ctx.bezierCurveTo(-25, -24, -18, -27, -13, -23);
      ctx.quadraticCurveTo(-6, -30, -1, -22);
      ctx.quadraticCurveTo(5, -31, 18, -22);
    }
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Optional cute little red ribbon bow on ponytail (p_teacher stage & frame_13 mushroom pavilion!)
    if (o.ribbon) {
      const rx = dir >= 0 ? 22 : -22;
      const ry = -31;
      ctx.fillStyle = "#e05648";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(rx - 4, ry - 3, 5, 3, -0.4, 0, Math.PI * 2);
      ctx.ellipse(rx + 4, ry + 2, 5, 3, 0.4, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(rx, ry, 2.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.lineWidth = 2.1;
    }

    // Gentle friendly face
    const fx = dir * 3;
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(fx - 6, -12, 2.0, 0, Math.PI * 2);
    ctx.arc(fx + 6, -12, 2.0, 0, Math.PI * 2);
    ctx.fill();
    // Cheerful little white D-smile or warm curve
    ctx.fillStyle = "#ffffff";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(fx - 5, -3);
    ctx.lineTo(fx + 5, -3);
    ctx.arc(fx, -3, 5, 0, Math.PI, false);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    ctx.restore();
  }

  function drawSteam(ctx, x, y, t, count) {
    ctx.save();
    ctx.strokeStyle = "rgba(255,255,255,0.75)";
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";
    for (let i = 0; i < (count || 3); i++) {
      const ox = (i - 1) * 14;
      const phase = (t * 1.4 + i * 0.7) % 1;
      const sy = y - phase * 32;
      ctx.globalAlpha = Math.sin(phase * Math.PI) * 0.85;
      ctx.beginPath();
      ctx.moveTo(x + ox, sy);
      ctx.quadraticCurveTo(x + ox + Math.sin(t * 4 + i) * 6, sy - 10, x + ox, sy - 20);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawZzz(ctx, x, y, t) {
    ctx.save();
    ctx.font = '700 16px "Comic Sans MS", sans-serif';
    ctx.fillStyle = "#5c70a8";
    for (let i = 0; i < 3; i++) {
      const p = (t * 0.45 + i * 0.33) % 1;
      ctx.globalAlpha = Math.sin(p * Math.PI) * 0.85;
      ctx.fillText("z", x + p * 18 + Math.sin(p * 6) * 4, y - p * 34);
    }
    ctx.restore();
  }

  window.DRAW = {
    INK, PEA_GREEN, PEA_LIGHT, PEA_DARK, PAPER_DAY, PAPER_WARM, NIGHT_BLUE,
    fillPaper, drawCaption, roundRect, drawClock, drawPea, drawDad, drawMom,
    drawBaby, drawTeacher, drawSteam, drawZzz
  };
})();
