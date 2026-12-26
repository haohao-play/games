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

  // Draw Bean Dad (tall green bean with round white glasses)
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
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.4;
    ctx.lineCap = "round";

    // Shadow
    if (!o.noShadow) {
      ctx.fillStyle = "rgba(42,58,74,0.13)";
      ctx.beginPath();
      ctx.ellipse(0, 62, 24, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // Pants / legs
    if (!o.noLegs) {
      const l1 = Math.sin(walk) * 9;
      const l2 = -Math.sin(walk) * 9;
      if (o.pajamas) {
        // Blue-white striped pajama pants
        ctx.fillStyle = "#ffffff";
        roundRect(ctx, -18, 22, 16, 36, 4);
        ctx.fill(); ctx.stroke();
        roundRect(ctx, 2, 22, 16, 36, 4);
        ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#4c78c8";
        ctx.lineWidth = 3;
        for (let sx = -14; sx <= -5; sx += 5) {
          ctx.beginPath(); ctx.moveTo(sx, 24); ctx.lineTo(sx, 56); ctx.stroke();
        }
        for (let sx = 6; sx <= 15; sx += 5) {
          ctx.beginPath(); ctx.moveTo(sx, 24); ctx.lineTo(sx, 56); ctx.stroke();
        }
        ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
      } else if (o.trackPants) {
        ctx.fillStyle = "#3464b8";
        roundRect(ctx, -18, 22, 15, 36, 4);
        ctx.fill(); ctx.stroke();
        roundRect(ctx, 3, 22, 15, 36, 4);
        ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(-14, 24); ctx.lineTo(-14, 56); ctx.moveTo(14, 24); ctx.lineTo(14, 56); ctx.stroke();
        ctx.strokeStyle = INK; ctx.lineWidth = 2.4;
      } else {
        ctx.beginPath();
        ctx.moveTo(-10, 28); ctx.lineTo(-12 + l1, 58); ctx.lineTo(-12 + l1 + dir * 8, 58);
        ctx.moveTo(10, 28); ctx.lineTo(12 + l2, 58); ctx.lineTo(12 + l2 + dir * 8, 58);
        ctx.stroke();
      }
    }

    // Arms
    ctx.beginPath();
    ctx.moveTo(-22, -4);
    ctx.lineTo(-22 - Math.cos(armL) * 26, -4 + Math.sin(armL) * 26);
    ctx.moveTo(22, -4);
    ctx.lineTo(22 + Math.cos(armR) * 26, -4 + Math.sin(armR) * 26);
    ctx.stroke();

    // Briefcase if carrying
    if (o.briefcase) {
      const bx = dir > 0 ? 34 : -54;
      ctx.fillStyle = "#3b4252";
      roundRect(ctx, bx, 12, 24, 18, 3);
      ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.arc(bx + 12, 12, 5, Math.PI, 0);
      ctx.stroke();
    }

    // Tall peanut/kidney green bean body
    ctx.fillStyle = "#7ec43c";
    ctx.beginPath();
    ctx.moveTo(0, -48);
    ctx.bezierCurveTo(26, -48, 28, -14, 22, 0);
    ctx.bezierCurveTo(28, 16, 24, 34, 0, 34);
    ctx.bezierCurveTo(-24, 34, -28, 16, -22, 0);
    ctx.bezierCurveTo(-28, -14, -26, -48, 0, -48);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Signature round white glasses!
    const gx = dir * 4;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(gx - 9, -24, 8.5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.arc(gx + 9, -24, 8.5, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Bridge
    ctx.beginPath();
    ctx.moveTo(gx - 0.5, -24); ctx.lineTo(gx + 0.5, -24);
    ctx.stroke();
    // Pupils
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(gx - 9 + dir * 2, -24, 2.3, 0, Math.PI * 2);
    ctx.arc(gx + 9 + dir * 2, -24, 2.3, 0, Math.PI * 2);
    ctx.fill();
    // Smile
    ctx.beginPath();
    ctx.arc(gx, -8, 7, 0.15, Math.PI - 0.15);
    ctx.stroke();

    ctx.restore();
  }

  // Draw Bean Mom (green dress with wavy hem, white triangular headscarf with dotted trim, white striped waist apron)
  function drawMom(ctx, x, y, scale, opts) {
    const o = opts || {};
    const s = scale || 1;
    const dir = o.dir || 1;
    const f = dir >= 0 ? 1 : -1;
    const walk = o.walk || 0;
    const armL = o.armL !== undefined ? o.armL : 0.4;
    const armR = o.armR !== undefined ? o.armR : -0.2;
    const showApron = o.apron !== false;
    const showScarf = o.scarf !== false && o.headscarf !== false;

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
      ctx.ellipse(0, 58, 25, 6.5, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    function drawArm(side, angle) {
      if (o.noArms) return;
      const sx = side < 0 ? -12 : 12;
      const sy = -1;
      const ex = sx + side * Math.cos(angle) * 21;
      const ey = sy + Math.sin(angle) * 21;
      ctx.strokeStyle = INK;
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + side * Math.cos(angle) * 10, sy + Math.sin(angle) * 10 + 3, ex, ey);
      ctx.stroke();
      ctx.fillStyle = PEA_GREEN;
      ctx.beginPath();
      ctx.arc(ex, ey, 4.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Back arm (behind dress)
    const backSide = -f;
    drawArm(backSide, backSide < 0 ? armL : armR);

    // Mirrored body/head/apron/scarf (local +x is facing direction)
    ctx.save();
    ctx.scale(f, 1);

    // Little feet peeking neatly under dress hem
    const l1 = Math.sin(walk) * 6;
    ctx.fillStyle = "#73be3a";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.0;
    ctx.beginPath();
    ctx.ellipse(-11 + l1, 54, 8.5, 4.4, -0.08, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(10 - l1, 54, 8.5, 4.4, 0.08, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // Flowing green dress (flared A-line silhouette matching Kako Satoshi's book)
    ctx.fillStyle = "#7ec342";
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-12, -12);
    ctx.lineTo(12, -12);
    ctx.bezierCurveTo(13, 4, 13, 18, 20, 49);
    ctx.quadraticCurveTo(0, 56, -26, 49);
    ctx.bezierCurveTo(-18, 26, -15, 6, -12, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Wavy green decorative stripe along lower dress hem
    ctx.save();
    ctx.strokeStyle = "#51962a";
    ctx.lineWidth = 1.9;
    ctx.beginPath();
    ctx.moveTo(-22, 43);
    for (let wx = -22; wx < 17; wx += 8) {
      ctx.quadraticCurveTo(wx + 2, 40.5, wx + 4, 43);
      ctx.quadraticCurveTo(wx + 6, 45.5, wx + 8, 43);
    }
    ctx.stroke();
    ctx.restore();

    // White striped waist apron tied neatly at the waist
    if (showApron) {
      // Cute tie bow at the back waist
      ctx.fillStyle = "#f8fbf7";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-14, 10);
      ctx.quadraticCurveTo(-22, 5, -23, 11);
      ctx.quadraticCurveTo(-21, 15, -14, 12);
      ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-15, 12);
      ctx.quadraticCurveTo(-21, 17, -19, 22);
      ctx.stroke();

      // Half-apron skirt draping naturally over front of dress
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(-5, 12);
      ctx.quadraticCurveTo(4, 14, 13.5, 12);
      ctx.bezierCurveTo(15, 23, 18, 32, 21.5, 37.5);
      ctx.quadraticCurveTo(9, 43, -2, 37.5);
      ctx.bezierCurveTo(-5.5, 30, -6.5, 20, -5, 12);
      ctx.closePath();
      ctx.fillStyle = "#f9fcf8";
      ctx.fill();

      // Soft light-green vertical stripes clipped inside apron
      ctx.save();
      ctx.clip();
      ctx.strokeStyle = "#9ec49d";
      ctx.lineWidth = 1.7;
      for (let i = 0; i < 5; i++) {
        const sx = -2.5 + i * 3.6;
        ctx.beginPath();
        ctx.moveTo(sx, 11);
        ctx.quadraticCurveTo(sx + 1.8 + i * 0.6, 25, sx + 3.4 + i * 1.1, 41);
        ctx.stroke();
      }
      ctx.restore();

      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.9;
      ctx.stroke();
      ctx.restore();

      // Clean waistband wrapping around the waist from back to front
      ctx.fillStyle = "#ffffff";
      ctx.strokeStyle = INK;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-15, 9.5);
      ctx.quadraticCurveTo(0, 12.5, 14, 10);
      ctx.lineTo(14.3, 13.5);
      ctx.quadraticCurveTo(0, 16, -15.3, 13);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Head (warm pea green with cute little double-bump forehead crest)
    ctx.fillStyle = PEA_GREEN;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-11, -12);
    if (showScarf) {
      ctx.bezierCurveTo(-16, -24, -14, -44, 0, -46);
    } else {
      // Soft green wavy hair contour at back of head when not wearing headscarf
      ctx.bezierCurveTo(-18, -18, -21, -30, -15, -39);
      ctx.bezierCurveTo(-13, -45, -6, -47, 0, -46);
    }
    ctx.bezierCurveTo(6, -48, 12.5, -46, 13.5, -41);
    ctx.bezierCurveTo(19, -34, 19, -20, 11.5, -12);
    ctx.quadraticCurveTo(0, -9, -11, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Gentle face (clear & unobstructed on front of head)
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(6.5, -29, 1.9, 0, Math.PI * 2);
    ctx.arc(13.5, -29, 1.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(240,125,115,0.34)";
    ctx.beginPath();
    ctx.arc(8.8, -23.5, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 1.7;
    ctx.beginPath();
    ctx.arc(10.5, -23, 3.8, 0.15 * Math.PI, 0.85 * Math.PI);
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

  // Draw Kindergarten Teacher (tall yellow-green bean with leaf cap)
  function drawTeacher(ctx, x, y, scale, opts) {
    const o = opts || {};
    const s = scale || 1;
    const armL = o.armL !== undefined ? o.armL : -0.3;
    const armR = o.armR !== undefined ? o.armR : 0.3;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2.2;
    ctx.lineCap = "round";

    // Legs
    ctx.beginPath();
    ctx.moveTo(-8, 30); ctx.lineTo(-10, 56); ctx.lineTo(-3, 56);
    ctx.moveTo(8, 30); ctx.lineTo(10, 56); ctx.lineTo(17, 56);
    ctx.stroke();

    // Arms
    ctx.beginPath();
    ctx.moveTo(-18, 0); ctx.lineTo(-18 - Math.cos(armL) * 24, Math.sin(armL) * 24);
    ctx.moveTo(18, 0); ctx.lineTo(18 + Math.cos(armR) * 24, Math.sin(armR) * 24);
    ctx.stroke();

    // Tall yellow-green bean body
    ctx.fillStyle = o.color || "#c2d85a";
    ctx.beginPath();
    ctx.ellipse(0, 0, 19, 34, 0, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // Cute leaf hat on top
    ctx.fillStyle = "#76bf3c";
    ctx.beginPath();
    ctx.ellipse(-6, -34, 14, 6, -0.3, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();

    // Face
    ctx.fillStyle = INK;
    ctx.beginPath();
    ctx.arc(-6, -12, 2.2, 0, Math.PI * 2);
    ctx.arc(6, -12, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(240,120,110,0.35)";
    ctx.beginPath();
    ctx.arc(-11, -6, 3.5, 0, Math.PI * 2);
    ctx.arc(11, -6, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -4, 6, 0.2, Math.PI - 0.2);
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
