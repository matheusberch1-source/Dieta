/* ---------- Zeca v66 · 4 Rigs Independentes Estilo Duolingo 2.5D ----------
 * Cada animal possui silhueta, anatomia, rosto, orelhas, cauda, acessórios,
 * efeitos de smear e cenário de palco próprios (Macaco, Kung Fu Panda, Rei Leão e Coala).
 * Zero contornos pretos grossos: formas vetoriais limpas com cel-shading suave e brilho gloss. */
(() => {
  const PI = Math.PI, TAU = PI * 2, S = Math.sin, C = Math.cos;

  function pill(ctx, x, y, w, h, rot = 0, col = "rgba(255,255,255,.42)") {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(0, 0, w * 0.5, h * 0.5, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }

  /* 2-bone arm with smooth tapered cel-shading */
  function drawArm2(ctx, sx, sy, ex, ey, wx, wy, thick, cMain, cDark, cLight, muscle = 0) {
    ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.strokeStyle = cDark; ctx.lineWidth = thick + 3;
    ctx.beginPath(); ctx.moveTo(sx, sy + 2); ctx.quadraticCurveTo(ex, ey + 2, wx, wy + 2); ctx.stroke();
    ctx.strokeStyle = cMain; ctx.lineWidth = thick;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(ex, ey, wx, wy); ctx.stroke();
    if (muscle > 0.3) {
      const mx = (sx + ex) * 0.5, my = (sy + ey) * 0.5 - 3;
      ctx.fillStyle = cMain;
      ctx.beginPath(); ctx.ellipse(mx, my, thick * (0.48 + muscle * 0.25), thick * (0.36 + muscle * 0.2), Math.atan2(ey - sy, ex - sx), 0, TAU); ctx.fill();
      pill(ctx, mx - 2, my - 3, thick * 0.55, thick * 0.24, Math.atan2(ey - sy, ex - sx), "rgba(255,255,255,.32)");
    } else if (cLight) {
      ctx.strokeStyle = cLight; ctx.lineWidth = Math.max(2.5, thick * 0.24); ctx.globalAlpha = 0.45;
      ctx.beginPath(); ctx.moveTo(sx, sy - thick * 0.22); ctx.quadraticCurveTo(ex, ey - thick * 0.22, wx, wy - thick * 0.15); ctx.stroke();
    }
    ctx.restore();
  }

  /* Expressive paw / hand (zero ball-hands!) */
  function drawPaw(ctx, x, y, ang, sz, cMain, cDark, cPad, mode = "open", flip = 1, kind = "monkey") {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(flip, 1);
    if (kind === "panda" || kind === "lion" || kind === "koala") {
      // Sculpted rounded animal paw with distinct thumb + soft toe-beans
      ctx.fillStyle = cDark;
      ctx.beginPath(); ctx.ellipse(0, 1.5, sz * 1.05, sz * 0.92, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = cMain;
      ctx.beginPath(); ctx.ellipse(0, 0, sz * 1.0, sz * 0.88, 0, 0, TAU); ctx.fill();
      // Distinct fingers / toes silhouette
      if (mode === "open") {
        for (let i = -1; i <= 1; i++) {
          ctx.beginPath(); ctx.ellipse(i * sz * 0.46, -sz * 0.72 + Math.abs(i) * 2.5, sz * 0.34, sz * 0.48, i * 0.22, 0, TAU); ctx.fill();
        }
        ctx.beginPath(); ctx.ellipse(-sz * 0.88, 0, sz * 0.38, sz * 0.3, -0.4, 0, TAU); ctx.fill();
        if (cPad) {
          ctx.fillStyle = cPad;
          ctx.beginPath(); ctx.ellipse(0, sz * 0.12, sz * 0.48, sz * 0.36, 0, 0, TAU); ctx.fill();
          for (let i = -1; i <= 1; i++) {
            ctx.beginPath(); ctx.arc(i * sz * 0.42, -sz * 0.42 + Math.abs(i) * 1.5, sz * 0.16, 0, TAU); ctx.fill();
          }
        }
      } else {
        // Clenched paw fist with knuckle creases
        ctx.strokeStyle = cDark; ctx.lineWidth = 2.2; ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(-sz * 0.3, -sz * 0.45); ctx.lineTo(-sz * 0.3, sz * 0.1);
        ctx.moveTo(sz * 0.15, -sz * 0.48); ctx.lineTo(sz * 0.15, sz * 0.1);
        ctx.stroke();
      }
      pill(ctx, -sz * 0.2, -sz * 0.2, sz * 0.45, sz * 0.22, -0.3, "rgba(255,255,255,.28)");
    } else {
      // Articulated monkey hand with 4 fingers + thumb
      ctx.fillStyle = cDark;
      ctx.beginPath(); ctx.ellipse(0, 1.5, sz * 0.92, sz * 0.82, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = cMain;
      ctx.beginPath(); ctx.ellipse(0, 0, sz * 0.86, sz * 0.76, 0, 0, TAU); ctx.fill();
      if (mode === "open") {
        for (let i = 0; i < 4; i++) {
          const fa = -0.58 + i * 0.36;
          ctx.save(); ctx.rotate(fa);
          ctx.beginPath(); ctx.roundRect(-sz * 0.21, -sz * 1.38, sz * 0.42, sz * 0.86, sz * 0.21); ctx.fill();
          ctx.restore();
        }
        ctx.save(); ctx.translate(-sz * 0.74, sz * 0.08); ctx.rotate(-0.85);
        ctx.beginPath(); ctx.roundRect(-sz * 0.2, -sz * 0.7, sz * 0.4, sz * 0.72, sz * 0.2); ctx.fill();
        ctx.restore();
      } else {
        ctx.strokeStyle = cDark; ctx.lineWidth = 2.2; ctx.lineCap = "round";
        for (let i = -1; i <= 1; i++) {
          ctx.beginPath(); ctx.moveTo(i * sz * 0.35, -sz * 0.5); ctx.lineTo(i * sz * 0.35, sz * 0.05); ctx.stroke();
        }
      }
      pill(ctx, -sz * 0.16, -sz * 0.18, sz * 0.5, sz * 0.24, -0.35, "rgba(255,255,255,.4)");
    }
    ctx.restore();
  }

  /* Expressive Duolingo Eyes (shared crisp vector quality, species-tuned colors/shapes) */
  function drawDuolingoEyes(ctx, cx, cy, sep, rx, ry, lookX, lookY, blink, eyeMode, browMode, irisCol, browCol, lidCol, happyCol, isPanda = false) {
    for (const side of [-1, 1]) {
      const ex = cx + side * sep, ey = cy;
      if (eyeMode === "happy" || eyeMode === "closed") {
        ctx.strokeStyle = happyCol; ctx.lineWidth = 5.4; ctx.lineCap = "round";
        ctx.beginPath();
        if (eyeMode === "closed") ctx.arc(ex, ey - 2, rx * 0.72, PI * 0.16, PI * 0.84);
        else ctx.arc(ex, ey + 5, rx * 0.76, PI * 1.14, PI * 1.86);
        ctx.stroke();
      } else if (eyeMode === "wink" && side === 1) {
        ctx.strokeStyle = happyCol; ctx.lineWidth = 5.2; ctx.lineCap = "round";
        ctx.beginPath(); ctx.arc(ex, ey + 5, rx * 0.74, PI * 1.15, PI * 1.85); ctx.stroke();
      } else if (eyeMode === "heart") {
        ctx.save(); ctx.translate(ex, ey + 2);
        ctx.fillStyle = "#FF4D79";
        ctx.beginPath();
        ctx.moveTo(0, 10);
        ctx.bezierCurveTo(-16, -2, -14, -15, 0, -6);
        ctx.bezierCurveTo(14, -15, 16, -2, 0, 10);
        ctx.fill();
        pill(ctx, -4, -4, 5, 3, -0.5, "rgba(255,255,255,.7)");
        ctx.restore();
      } else {
        const scEye = eyeMode === "wide" ? 1.14 : 1;
        ctx.save();
        ctx.beginPath(); ctx.ellipse(ex, ey, rx * scEye, ry * scEye, 0, 0, TAU); ctx.clip();
        ctx.fillStyle = "#FFFFFF"; ctx.fillRect(ex - rx * 1.5, ey - ry * 1.5, rx * 3, ry * 3);
        const px = ex + lookX * 5.2 - side * 1.1, py = ey + lookY * 4.2 + 0.8;
        ctx.fillStyle = irisCol;
        ctx.beginPath(); ctx.ellipse(px, py, rx * 0.68, ry * 0.68, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = "#141418";
        ctx.beginPath(); ctx.ellipse(px, py + 0.5, rx * 0.42, ry * 0.44, 0, 0, TAU); ctx.fill();
        // Sparkling catchlights
        if (eyeMode === "star") {
          ctx.fillStyle = "#FDE047";
          ctx.save(); ctx.translate(px + 2, py - 2);
          ctx.beginPath();
          for (let i = 0; i < 8; i++) {
            const r = i % 2 === 0 ? 7.5 : 3.0, a = i * PI / 4;
            i === 0 ? ctx.moveTo(C(a) * r, S(a) * r) : ctx.lineTo(C(a) * r, S(a) * r);
          }
          ctx.closePath(); ctx.fill(); ctx.restore();
        } else {
          ctx.fillStyle = "#FFFFFF";
          ctx.beginPath(); ctx.arc(px + rx * 0.25, py - ry * 0.24, rx * 0.24, 0, TAU); ctx.fill();
          ctx.beginPath(); ctx.arc(px - rx * 0.2, py + ry * 0.24, rx * 0.12, 0, TAU); ctx.fill();
        }
        // Attitude / blink eyelids
        const coolLid = eyeMode === "cool" ? (side === -1 ? 0.42 : 0.26)
          : (eyeMode === "sleepy" ? 0.46 : (browMode === "determined" ? 0.22 : 0));
        const drop = Math.max(coolLid, blink);
        if (drop > 0.01) {
          ctx.fillStyle = lidCol;
          const ly = ey - ry * 1.1 + drop * (ry * 2.2);
          ctx.fillRect(ex - rx * 1.4, ey - ry * 1.4, rx * 2.8, drop * ry * 2.4);
          ctx.strokeStyle = isPanda ? "#0F172A" : "#3E2110"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(ex - rx * 1.2, ly); ctx.lineTo(ex + rx * 1.2, ly); ctx.stroke();
        }
        ctx.restore();
      }
      // Sculpted Duolingo eyebrows
      if (!isPanda || browMode === "determined") {
        ctx.strokeStyle = browCol; ctx.lineWidth = 4.6; ctx.lineCap = "round";
        ctx.beginPath();
        if (browMode === "determined") {
          ctx.moveTo(ex - side * 12, ey - ry - 3);
          ctx.lineTo(ex + side * 11, ey - ry - 10);
        } else if (browMode === "curious" && side === 1) {
          ctx.moveTo(ex - 10, ey - ry - 9);
          ctx.quadraticCurveTo(ex, ey - ry - 16, ex + 11, ey - ry - 8);
        } else {
          ctx.moveTo(ex - 10, ey - ry - 5);
          ctx.quadraticCurveTo(ex, ey - ry - 11, ex + 10, ey - ry - 5);
        }
        ctx.stroke();
      }
    }
  }

  /* Motion smear / VFX overlay (Duolingo / Pixar action trails) */
  function drawActionVFX(ctx, smear, t, especie) {
    if (!smear) return;
    ctx.save();
    if (smear === "chi" || smear === "dragon") {
      // Golden Kung Fu Dragon Chi energy arcs!
      ctx.strokeStyle = "rgba(250,204,21,.75)"; ctx.lineWidth = 8; ctx.lineCap = "round";
      ctx.beginPath(); ctx.arc(160, 195, 92, t * 7, t * 7 + 1.8); ctx.stroke();
      ctx.strokeStyle = "rgba(254,240,138,.9)"; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(160, 195, 108, -t * 6, -t * 6 + 1.5); ctx.stroke();
    } else if (smear === "roar") {
      // Lion King concentric roar shockwave rings!
      for (let i = 0; i < 3; i++) {
        const ph = (t * 2.2 + i * 0.33) % 1;
        ctx.strokeStyle = `rgba(251,191,36,${(1 - ph) * 0.72})`;
        ctx.lineWidth = 6 * (1 - ph) + 1.5;
        ctx.beginPath(); ctx.arc(160, 148, 36 + ph * 118, 0, TAU); ctx.stroke();
      }
    } else if (smear === "claw") {
      // Lion golden triple claw-slash arcs!
      ctx.strokeStyle = "rgba(254,240,138,.88)"; ctx.lineCap = "round";
      for (let i = -1; i <= 1; i++) {
        ctx.lineWidth = 6 - Math.abs(i) * 1.4;
        ctx.beginPath();
        ctx.arc(178 + i * 12, 188 + i * 10, 68, -1.0, 0.75);
        ctx.stroke();
      }
    } else if (smear === "wind") {
      // Monkey acrobatic emerald wind trail
      ctx.strokeStyle = "rgba(137,226,25,.62)"; ctx.lineWidth = 7; ctx.lineCap = "round";
      ctx.beginPath(); ctx.arc(160, 185, 86, t * 9, t * 9 + 2.1); ctx.stroke();
    } else if (smear === "zen") {
      // Koala floating tranquil mint rings
      for (let i = 0; i < 2; i++) {
        const ph = (t * 0.9 + i * 0.5) % 1;
        ctx.strokeStyle = `rgba(110,231,183,${(1 - ph) * 0.55})`;
        ctx.lineWidth = 4;
        ctx.beginPath(); ctx.ellipse(160, 294 - ph * 30, 56 + ph * 44, 14 + ph * 10, 0, 0, TAU); ctx.stroke();
      }
    }
    ctx.restore();
  }

  /* =========================================================================
   * ANIMATED WORLD BACKDROPS (for Onboarding Character Trailer Showcase!)
   * ========================================================================= */
  function drawSceneBg(ctx, sp, t) {
    ctx.save();
    if (sp === "panda") {
      // Golden Kung Fu Dojo + swaying bamboo + falling pink sakura petals!
      const g = ctx.createLinearGradient(0, 0, 0, 340);
      g.addColorStop(0, "#451A03"); g.addColorStop(0.5, "#78350F"); g.addColorStop(1, "#291103");
      ctx.fillStyle = g; ctx.fillRect(0, 0, 320, 340);
      // Warm glowing dojo sun disc
      const sun = ctx.createRadialGradient(160, 145, 10, 160, 145, 130);
      sun.addColorStop(0, "rgba(253,224,71,.48)"); sun.addColorStop(1, "rgba(253,224,71,0)");
      ctx.fillStyle = sun; ctx.fillRect(0, 0, 320, 340);
      // Shoji lattice lines
      ctx.strokeStyle = "rgba(254,243,199,.1)"; ctx.lineWidth = 2;
      for (let x = 32; x < 320; x += 48) { ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, 340); ctx.stroke(); }
      for (let y = 36; y < 340; y += 48) { ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(320, y); ctx.stroke(); }
      // Swaying bamboo stalks on left & right
      for (const [bx, dir] of [[24, 1], [48, 1], [292, -1], [268, -1]]) {
        const sw = S(t * 1.6 + bx) * 6;
        ctx.strokeStyle = "rgba(34,197,94,.42)"; ctx.lineWidth = 10; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(bx, 340); ctx.quadraticCurveTo(bx + sw, 170, bx + sw * 1.8, 0); ctx.stroke();
        ctx.fillStyle = "rgba(74,222,128,.45)";
        ctx.beginPath(); ctx.ellipse(bx + dir * 14 + sw, 110, 16, 6, dir * -0.4, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.ellipse(bx + dir * 12 + sw * 0.5, 210, 14, 5, dir * 0.3, 0, TAU); ctx.fill();
      }
      // Drifting sakura cherry blossom petals
      ctx.fillStyle = "#FDA4AF";
      for (let i = 0; i < 9; i++) {
        const px = ((i * 47 + t * 28 + S(t * 2 + i) * 18) % 340) - 10;
        const py = ((i * 53 + t * 38) % 350) - 10;
        ctx.save(); ctx.translate(px, py); ctx.rotate(t * 1.5 + i);
        ctx.beginPath(); ctx.ellipse(0, 0, 6, 3.2, 0, 0, TAU); ctx.fill();
        ctx.restore();
      }
    } else if (sp === "leao") {
      // Iconic Lion King African Savanna Sunrise + Pride Rock!
      const g = ctx.createLinearGradient(0, 0, 0, 340);
      g.addColorStop(0, "#7C2D12"); g.addColorStop(0.45, "#EA580C"); g.addColorStop(0.8, "#F59E0B"); g.addColorStop(1, "#451A03");
      ctx.fillStyle = g; ctx.fillRect(0, 0, 320, 340);
      // Huge rising golden savanna sun + rotating rays
      ctx.save(); ctx.translate(160, 195);
      ctx.fillStyle = "rgba(254,240,138,.14)";
      for (let i = 0; i < 10; i++) {
        ctx.save(); ctx.rotate(t * 0.12 + i * (TAU / 10));
        ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-22, -210); ctx.lineTo(22, -210); ctx.closePath(); ctx.fill();
        ctx.restore();
      }
      ctx.fillStyle = "#FEF08A"; ctx.globalAlpha = 0.72;
      ctx.beginPath(); ctx.arc(0, 0, 74, 0, TAU); ctx.fill();
      ctx.restore();
      // Distant acacia trees + Pride Rock ridge
      ctx.fillStyle = "#451A03";
      ctx.beginPath(); ctx.moveTo(0, 295); ctx.quadraticCurveTo(95, 274, 160, 290); ctx.quadraticCurveTo(240, 270, 320, 286); ctx.lineTo(320, 340); ctx.lineTo(0, 340); ctx.closePath(); ctx.fill();
      // Organic Lion King savanna acacia silhouettes
      for (const [ax, ay, scA] of [[44, 286, 1], [274, 284, 0.9]]) {
        ctx.save(); ctx.translate(ax, ay); ctx.scale(scA, scA);
        ctx.strokeStyle = "#451A03"; ctx.lineWidth = 5; ctx.lineCap = "round";
        ctx.beginPath(); ctx.moveTo(0, 6); ctx.quadraticCurveTo(-4, -18, 2, -40); ctx.stroke();
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-1, -24); ctx.lineTo(-16, -36); ctx.moveTo(1, -26); ctx.lineTo(15, -38); ctx.stroke();
        ctx.fillStyle = "#451A03";
        ctx.beginPath(); ctx.ellipse(0, -42, 26, 7, 0, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.ellipse(-18, -36, 16, 5, -0.1, 0, TAU); ctx.fill();
        ctx.beginPath(); ctx.ellipse(17, -37, 15, 5, 0.1, 0, TAU); ctx.fill();
        ctx.restore();
      }
      // Rising warm golden dust motes
      ctx.fillStyle = "rgba(254,240,138,.65)";
      for (let i = 0; i < 8; i++) {
        const px = 30 + ((i * 43 + S(t + i) * 14) % 260);
        const py = 330 - ((t * 26 + i * 48) % 300);
        ctx.beginPath(); ctx.arc(px, py, 2.5, 0, TAU); ctx.fill();
      }
    } else if (sp === "coala") {
      // Sunlit Pastel Eucalyptus Forest + drifting puffy clouds!
      const g = ctx.createLinearGradient(0, 0, 0, 340);
      g.addColorStop(0, "#0E3A4A"); g.addColorStop(0.55, "#155E75"); g.addColorStop(1, "#0B2930");
      ctx.fillStyle = g; ctx.fillRect(0, 0, 320, 340);
      // Soft glowing clouds drifting slowly
      ctx.fillStyle = "rgba(224,242,254,.18)";
      for (let i = 0; i < 3; i++) {
        const cx = ((i * 125 + t * 14) % 380) - 30;
        const cy = 58 + i * 38;
        ctx.beginPath(); ctx.arc(cx, cy, 24, 0, TAU); ctx.arc(cx + 22, cy - 6, 20, 0, TAU); ctx.arc(cx + 42, cy, 18, 0, TAU); ctx.fill();
      }
      // Swaying eucalyptus canopy frames
      ctx.fillStyle = "rgba(52,211,153,.24)";
      ctx.beginPath(); ctx.arc(22, 240, 62, 0, TAU); ctx.arc(298, 248, 66, 0, TAU); ctx.fill();
      // Drifting mint eucalyptus leaves
      ctx.fillStyle = "rgba(110,231,183,.6)";
      for (let i = 0; i < 7; i++) {
        const px = ((i * 52 + t * 18) % 340) - 10;
        const py = ((i * 61 + t * 24) % 340);
        ctx.save(); ctx.translate(px, py); ctx.rotate(S(t * 2 + i) * 0.6);
        ctx.beginPath(); ctx.ellipse(0, 0, 7, 3.5, 0, 0, TAU); ctx.fill();
        ctx.restore();
      }
    } else {
      // Lush Emerald Jungle Canopy + swaying vines!
      const g = ctx.createLinearGradient(0, 0, 0, 340);
      g.addColorStop(0, "#0A2E14"); g.addColorStop(0.5, "#14532D"); g.addColorStop(1, "#071E0F");
      ctx.fillStyle = g; ctx.fillRect(0, 0, 320, 340);
      const glow = ctx.createRadialGradient(160, 150, 12, 160, 150, 138);
      glow.addColorStop(0, "rgba(137,226,25,.35)"); glow.addColorStop(1, "rgba(88,204,2,0)");
      ctx.fillStyle = glow; ctx.fillRect(0, 0, 320, 340);
      // Swaying jungle vines
      ctx.strokeStyle = "rgba(88,204,2,.45)"; ctx.lineWidth = 4; ctx.lineCap = "round";
      for (const vx of [42, 278]) {
        const sw = S(t * 2.1 + vx) * 14;
        ctx.beginPath(); ctx.moveTo(vx, 0); ctx.quadraticCurveTo(vx + sw, 110, vx + sw * 0.5, 220); ctx.stroke();
      }
      ctx.fillStyle = "rgba(163,230,53,.55)";
      for (let i = 0; i < 8; i++) {
        const px = 20 + ((i * 41 + S(t * 1.8 + i) * 18) % 280);
        const py = ((i * 49 + t * 26) % 330);
        ctx.beginPath(); ctx.arc(px, py, 2.8, 0, TAU); ctx.fill();
      }
    }
    ctx.restore();
  }

  /* =========================================================================
   * 1. 🐼 KUNG FU PANDA RIG (100% dedicado, combinando com card_kungfu_panda)
   * ========================================================================= */
  function drawPandaRig(ctx, P) {
    const { t, st, ap, modo, muscle, chubby, excited, now, cfg } = P;
    const tx = (st.lookX || 0) * 10 + (ap?.turnX || 0) * 12;
    const ty = (st.lookY || 0) * 6 + (ap?.turnY || 0) * 8;
    const breath = S(t * 3.0);
    const knee = ap?.kneeBend || 0;
    const legKick = ap?.legKick || 0;
    const furW = "#FFFFFF", furWShade = "#E2E8F0", black = "#222933", blackDark = "#12161C", blackHi = "#3A4556", pad = "#64748B";

    // Cute round black pompom panda tail peeking behind
    ctx.fillStyle = blackDark;
    ctx.beginPath(); ctx.arc(110 - chubby * 8 - tx * 0.4, 258 + S(t * 4) * 2, 13, 0, TAU); ctx.fill();

    // Wide Kung Fu horse-stance bear legs!
    const legSpread = 32 + knee * 12 + muscle * 6 + chubby * 6;
    const legW = 28 + muscle * 5 + chubby * 5;
    const lLift = Math.max(0, legKick) * 32;
    const rLift = Math.max(0, -legKick) * 32;
    for (const [side, lift] of [[-1, lLift], [1, rLift]]) {
      const lx = 160 + side * legSpread + (lift > 5 ? side * 14 : 0);
      const ly = 252 + knee * 8 - lift;
      ctx.fillStyle = blackDark;
      ctx.beginPath(); ctx.roundRect(lx - legW * 0.5, ly, legW, 48 - knee * 8, 14); ctx.fill();
      ctx.fillStyle = black;
      ctx.beginPath(); ctx.roundRect(lx - legW * 0.5, ly - 2, legW - 2, 46 - knee * 8, 14); ctx.fill();
      // Bear foot with soft paw pad when raised in Kung Fu kick!
      ctx.save(); ctx.translate(lx + side * 4, ly + 46 - knee * 8); ctx.rotate(lift > 5 ? side * -0.45 : 0);
      ctx.fillStyle = blackDark; ctx.beginPath(); ctx.ellipse(0, 2, 22, 11, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = black; ctx.beginPath(); ctx.ellipse(0, 0, 21, 10, 0, 0, TAU); ctx.fill();
      if (lift > 8) {
        ctx.fillStyle = pad; ctx.beginPath(); ctx.ellipse(0, 0, 10, 6, 0, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }

    // Chubby pear-shaped Kung Fu Panda torso (white big plush belly + black shoulder mantle!)
    const torsoW = 54 + chubby * 18 + muscle * 12;
    const torsoTopW = 46 + muscle * 14 + chubby * 8;
    const torsoY = 178;
    const bGrad = ctx.createRadialGradient(148, 220, 16, 160, 236, torsoW * 1.4);
    bGrad.addColorStop(0, furW); bGrad.addColorStop(0.75, "#F4F7FA"); bGrad.addColorStop(1, furWShade);
    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.moveTo(160 - torsoTopW, torsoY + 18);
    ctx.bezierCurveTo(160 - torsoW * 1.18, torsoY + 48, 160 - torsoW * 1.1, torsoY + 104, 160, torsoY + 106);
    ctx.bezierCurveTo(160 + torsoW * 1.1, torsoY + 104, 160 + torsoW * 1.18, torsoY + 48, 160 + torsoTopW, torsoY + 18);
    ctx.quadraticCurveTo(160, torsoY - 4, 160 - torsoTopW, torsoY + 18);
    ctx.fill();

    // Seamless iconic black shoulder/upper-chest panda mantle!
    ctx.fillStyle = black;
    ctx.beginPath();
    ctx.moveTo(160 - torsoTopW - 3, torsoY + 20);
    ctx.quadraticCurveTo(160, torsoY - 4, 160 + torsoTopW + 3, torsoY + 20);
    ctx.quadraticCurveTo(160 + torsoW * 0.96, torsoY + 46, 160 + torsoW * 0.86, torsoY + 50);
    ctx.quadraticCurveTo(160, torsoY + 34, 160 - torsoW * 0.86, torsoY + 50);
    ctx.quadraticCurveTo(160 - torsoW * 0.96, torsoY + 46, 160 - torsoTopW - 3, torsoY + 20);
    ctx.fill();
    pill(ctx, 146, torsoY + 58, 24, 11, -0.25, "rgba(255,255,255,.85)");

    // Kung Fu Red & Gold Waist Sash with fluttering tails!
    const sashY = 240 + chubby * 4;
    const sashWave = S(t * 5.5) * 10;
    ctx.save();
    ctx.translate(160 + torsoW * 0.82, sashY + 6);
    ctx.fillStyle = "#C62828";
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(26, 8 + sashWave * 0.5, 44, 24 + sashWave); ctx.lineTo(36, 33 + sashWave); ctx.quadraticCurveTo(18, 18 + sashWave * 0.4, -2, 12); ctx.fill();
    ctx.fillStyle = "#E53935";
    ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(28, -2 + sashWave * 0.4, 48, 10 + sashWave * 0.8); ctx.lineTo(42, 20 + sashWave * 0.8); ctx.quadraticCurveTo(22, 10 + sashWave * 0.3, -2, 10); ctx.fill();
    ctx.restore();
    // Main sash band
    ctx.fillStyle = "#FACC15";
    ctx.beginPath(); ctx.roundRect(160 - torsoW * 0.95, sashY - 2, torsoW * 1.9, 22, 10); ctx.fill();
    ctx.fillStyle = "#E53935";
    ctx.beginPath(); ctx.roundRect(160 - torsoW * 0.95, sashY + 1.5, torsoW * 1.9, 15, 7); ctx.fill();
    pill(ctx, 146, sashY + 6, 34, 4, 0, "rgba(255,255,255,.35)");

    // Kung Fu Arms (default martial arts guard OR dynamic action pose!)
    const shL = [160 - torsoTopW + 2, 204], shR = [160 + torsoTopW - 2, 204];
    const armThick = 21 + muscle * 8 + chubby * 4;
    let eL, wL, eR, wR, lH = ap?.lHand || "open", rH = ap?.rHand || "open";
    if (ap && (ap.lArm != null || ap.rArm != null)) {
      const la = ap.lArm ?? -0.6, ra = ap.rArm ?? -0.6;
      const lb = ap.lBend ?? (la < -1.1 ? -0.75 : 0.55), rb = ap.rBend ?? (ra < -1.1 ? -0.75 : 0.55);
      eL = [shL[0] - C(la) * 32, shL[1] + S(la) * 32];
      wL = [eL[0] - C(la + lb) * 28, eL[1] + S(la + lb) * 28];
      eR = [shR[0] + C(ra) * 32, shR[1] + S(ra) * 32];
      wR = [eR[0] + C(ra + rb) * 28, eR[1] + S(ra + rb) * 28];
    } else {
      // Iconic Kung Fu Panda open-palm Dragon Warrior stance + bamboo staff!
      const flow = S(t * 2.8);
      eL = [shL[0] - 26, shL[1] + 22 + flow * 4];
      wL = [shL[0] - 42, shL[1] + 26 - flow * 4];
      eR = [shR[0] + 30, shR[1] + 8 - flow * 5];
      wR = [shR[0] + 48 + flow * 6, shR[1] - 18 + C(t * 2.8) * 6];
    }

    // Bamboo Bo-Staff behind/across Panda (signature Kung Fu Panda prop!)
    const showStaff = !ap?.prop || ap.prop === "bamboo" || ap.prop === "staff";
    if (showStaff) {
      ctx.save();
      if (ap?.prop === "staff") {
        // Spinning bo-staff with speed ring!
        ctx.translate(wR[0], wR[1]); ctx.rotate(t * 14);
        ctx.strokeStyle = "rgba(74,222,128,.35)"; ctx.lineWidth = 10;
        ctx.beginPath(); ctx.arc(0, 0, 56, 0, TAU); ctx.stroke();
        ctx.fillStyle = "#16A34A"; ctx.beginPath(); ctx.roundRect(-64, -6, 128, 12, 6); ctx.fill();
        ctx.fillStyle = "#4ADE80"; ctx.fillRect(-30, -6, 5, 12); ctx.fillRect(0, -6, 5, 12); ctx.fillRect(30, -6, 5, 12);
      } else {
        // Classic diagonal bamboo staff held over shoulder
        ctx.translate(160, 178); ctx.rotate(-0.62 + S(t * 2.5) * 0.05);
        ctx.fillStyle = "#15803D"; ctx.beginPath(); ctx.roundRect(-118, -7, 236, 14, 7); ctx.fill();
        ctx.fillStyle = "#22C55E"; ctx.beginPath(); ctx.roundRect(-116, -5.5, 232, 9, 5); ctx.fill();
        ctx.fillStyle = "#86EFAC";
        for (const nx of [-72, -24, 24, 72]) ctx.fillRect(nx, -7, 4, 14);
      }
      ctx.restore();
    }

    drawArm2(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, black, blackDark, blackHi, muscle);
    drawArm2(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, black, blackDark, blackHi, muscle);
    drawPaw(ctx, wL[0], wL[1], 0.25, 15, black, blackDark, pad, showStaff && !ap?.prop ? "fist" : lH, -1, "panda");
    drawPaw(ctx, wR[0], wR[1], -0.25, 15.5, black, blackDark, pad, rH, 1, "panda");

    // Baozi dumpling prop!
    if (ap?.prop === "baozi") {
      ctx.save(); ctx.translate(wR[0] - 8, wR[1] - 18);
      ctx.fillStyle = "#FEF3C7"; ctx.beginPath(); ctx.ellipse(0, 2, 16, 13, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.ellipse(0, 0, 14, 11, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = "#FDE68A"; ctx.beginPath(); ctx.arc(0, -10, 4, 0, TAU); ctx.fill();
      ctx.restore();
    }

    // ---- HEAD WITH 2.5D PARALLAX ----
    const headTilt = S(t * 2.1) * 0.045 + (ap?.headTilt || 0) + (st.lookX || 0) * 0.06;
    const headBob = breath * 2.2 + (ap?.headBob || 0);
    ctx.save();
    ctx.translate(160, 178 + headBob); ctx.rotate(headTilt); ctx.translate(-160, -178);

    // High round black panda ears (2.5D depth shift!)
    const earWig = S(t * 4.0) * 0.06;
    for (const side of [-1, 1]) {
      const ex = 160 + side * 56 - tx * 0.35;
      const ey = 66 - ty * 0.25;
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(side * earWig);
      ctx.fillStyle = blackDark; ctx.beginPath(); ctx.arc(0, 2, 24, 0, TAU); ctx.fill();
      ctx.fillStyle = black; ctx.beginPath(); ctx.arc(0, 0, 22, 0, TAU); ctx.fill();
      pill(ctx, -side * 5, -7, 11, 5.5, -side * 0.4, "rgba(255,255,255,.22)");
      ctx.restore();
    }

    // Flowing Red Kung Fu Headband tails behind right side of head!
    const hbWave = S(t * 6.5) * 12;
    ctx.save(); ctx.translate(222, 86);
    ctx.fillStyle = "#B71C1C";
    ctx.beginPath(); ctx.moveTo(0, 4); ctx.quadraticCurveTo(28, 12 + hbWave * 0.6, 54, 28 + hbWave); ctx.lineTo(44, 38 + hbWave); ctx.quadraticCurveTo(22, 22 + hbWave * 0.4, -4, 14); ctx.fill();
    ctx.fillStyle = "#E53935";
    ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(32, -8 + hbWave * 0.5, 62, 6 + hbWave * 0.9); ctx.lineTo(54, 17 + hbWave * 0.9); ctx.quadraticCurveTo(26, 4 + hbWave * 0.4, -4, 10); ctx.fill();
    ctx.restore();

    // Plush chubby panda head (wider lower cheeks!)
    const hGrad = ctx.createRadialGradient(142, 88, 16, 160, 120, 82);
    hGrad.addColorStop(0, "#FFFFFF"); hGrad.addColorStop(0.75, "#F8FAFC"); hGrad.addColorStop(1, "#DCE3EC");
    ctx.fillStyle = hGrad;
    ctx.beginPath();
    ctx.moveTo(160, 56);
    ctx.bezierCurveTo(214, 56, 236, 94, 234, 126);
    ctx.bezierCurveTo(234, 164, 202, 180, 160, 180);
    ctx.bezierCurveTo(118, 180, 86, 164, 86, 126);
    ctx.bezierCurveTo(84, 94, 106, 56, 160, 56);
    ctx.fill();
    // Cute little white fur tuft on top
    ctx.fillStyle = "#FFFFFF";
    ctx.beginPath(); ctx.moveTo(150, 58); ctx.quadraticCurveTo(156, 44, 164, 54); ctx.quadraticCurveTo(170, 46, 173, 59); ctx.fill();

    // Red Kung Fu Headband across forehead!
    ctx.save();
    ctx.beginPath(); ctx.ellipse(160, 118, 75, 64, 0, 0, TAU); ctx.clip();
    ctx.fillStyle = "#E53935";
    ctx.beginPath(); ctx.moveTo(82, 86 + ty * 0.4); ctx.quadraticCurveTo(160 + tx * 0.5, 72 + ty * 0.4, 238, 86 + ty * 0.4);
    ctx.lineTo(238, 102 + ty * 0.4); ctx.quadraticCurveTo(160 + tx * 0.5, 88 + ty * 0.4, 82, 102 + ty * 0.4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = "#FF6F60";
    ctx.beginPath(); ctx.moveTo(92, 89 + ty * 0.4); ctx.quadraticCurveTo(160 + tx * 0.5, 77 + ty * 0.4, 228, 89 + ty * 0.4);
    ctx.lineTo(228, 93 + ty * 0.4); ctx.quadraticCurveTo(160 + tx * 0.5, 81 + ty * 0.4, 92, 93 + ty * 0.4); ctx.closePath(); ctx.fill();
    ctx.restore();

    // ---- 2.5D SHIFTED FACE FEATURES ----
    const fx = 160 + tx, fy = 122 + ty;
    // Iconic angled charcoal teardrop eye patches!
    for (const side of [-1, 1]) {
      ctx.save(); ctx.translate(fx + side * 29, fy); ctx.rotate(side * -0.28);
      ctx.fillStyle = black; ctx.beginPath(); ctx.ellipse(0, 2, 23, 27, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
    // Rosy cheeks
    ctx.fillStyle = "#FDA4AF"; ctx.globalAlpha = 0.55;
    ctx.beginPath(); ctx.ellipse(fx - 46, fy + 22, 11, 7, 0, 0, TAU); ctx.ellipse(fx + 46, fy + 22, 11, 7, 0, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;

    // Big expressive eyes inside the patches!
    const bCycle = (t + (st.seed || 0)) % 3.6;
    const blink = bCycle > 3.44 ? S(((bCycle - 3.44) / 0.16) * PI) : 0;
    const eyeMode = ap?.eye || (excited > 0.25 || st.petting > now ? "happy" : "normal");
    drawDuolingoEyes(ctx, fx, fy, 27, 15.5, 17, st.lookX || 0, st.lookY || 0, blink, eyeMode, ap?.brow || "normal", "#2D1E16", black, black, "#FFFFFF", true);

    // Wide glossy black panda nose
    ctx.fillStyle = blackDark;
    ctx.beginPath(); ctx.ellipse(fx, fy + 16, 13, 8.5, 0, 0, TAU); ctx.fill();
    pill(ctx, fx - 3, fy + 13.5, 6, 3, -0.2, "rgba(255,255,255,.4)");

    // Cute bear ω mouth + joyful open mouth!
    const mMode = ap?.mouth || (excited > 0.2 ? "grin" : "smile");
    if (mMode === "o" || mMode === "grin" || mMode === "effort") {
      const openH = mMode === "o" ? 20 : 15;
      ctx.fillStyle = "#6B1D1D";
      ctx.beginPath(); ctx.moveTo(fx - 17, fy + 26); ctx.quadraticCurveTo(fx, fy + 28, fx + 17, fy + 26);
      ctx.quadraticCurveTo(fx + 14, fy + 28 + openH, fx, fy + 28 + openH);
      ctx.quadraticCurveTo(fx - 14, fy + 28 + openH, fx - 17, fy + 26); ctx.fill();
      ctx.fillStyle = "#FB7185"; ctx.beginPath(); ctx.ellipse(fx, fy + 26 + openH * 0.72, 9.5, 5.5, 0, 0, TAU); ctx.fill();
    }
    ctx.strokeStyle = blackDark; ctx.lineWidth = 3.6; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(fx, fy + 22); ctx.lineTo(fx, fy + 26);
    ctx.moveTo(fx - 16, fy + 25); ctx.quadraticCurveTo(fx - 8, fy + 33, fx, fy + 26);
    ctx.quadraticCurveTo(fx + 8, fy + 33, fx + 16, fy + 25);
    ctx.stroke();

    ctx.restore();
    drawActionVFX(ctx, ap?.smear, t, "panda");
  }

  /* =========================================================================
   * 2. 🦁 REI LEÃO RIG (100% dedicado, combinando com card_rei_leao)
   * ========================================================================= */
  function drawLionRig(ctx, P) {
    const { t, st, ap, modo, muscle, chubby, excited, now } = P;
    const tx = (st.lookX || 0) * 10 + (ap?.turnX || 0) * 12;
    const ty = (st.lookY || 0) * 6 + (ap?.turnY || 0) * 8;
    const breath = S(t * 2.9);
    const knee = ap?.kneeBend || 0;
    const legKick = ap?.legKick || 0;
    const gold = "#FBBF24", goldMid = "#F59E0B", goldDark = "#D97706", cream = "#FEF3C7", creamShade = "#FDE68A";
    const maneOut = "#C2410C", maneMid = "#EA580C", maneHi = "#FB923C", noseCol = "#7C2D12";

    // Long golden feline tail with flame-shaped auburn tuft!
    const tf = ap?.tailFreq || 3.6;
    const ta = (ap?.tailAmp || 1) * 16;
    const w1 = S(t * tf) * ta, w2 = S(t * tf - 1.2) * ta * 1.3;
    const gx = 68 + w1 * 0.5, gy = 258 + w1 * 0.3;
    const ux = 50 + w2 * 0.65, uy = 196 + w2 * 0.45;
    const tipX = 72 + w2 * 0.7, tipY = 176 + w2 * 0.5;
    ctx.save(); ctx.lineCap = "round";
    ctx.strokeStyle = goldDark; ctx.lineWidth = 14;
    ctx.beginPath(); ctx.moveTo(128, 254); ctx.bezierCurveTo(gx, gy + 14, ux - 14, uy + 12, tipX, tipY + 2); ctx.stroke();
    ctx.strokeStyle = goldMid; ctx.lineWidth = 11;
    ctx.beginPath(); ctx.moveTo(128, 252); ctx.bezierCurveTo(gx, gy + 12, ux - 14, uy + 10, tipX, tipY); ctx.stroke();
    // Flame-shaped tail tuft
    ctx.save(); ctx.translate(tipX, tipY); ctx.rotate(-0.55 + S(t * tf - 1.8) * 0.25);
    ctx.fillStyle = maneOut;
    ctx.beginPath(); ctx.moveTo(0, 6); ctx.quadraticCurveTo(-12, -8, 0, -24); ctx.quadraticCurveTo(14, -8, 0, 6); ctx.fill();
    ctx.fillStyle = maneHi;
    ctx.beginPath(); ctx.moveTo(0, 2); ctx.quadraticCurveTo(-7, -8, 0, -17); ctx.quadraticCurveTo(8, -8, 0, 2); ctx.fill();
    ctx.restore(); ctx.restore();

    // Athletic Lion Legs
    const legSpread = 24 + knee * 8 + muscle * 8 + chubby * 6;
    const legW = 22 + muscle * 6 + chubby * 5;
    const runL = legKick * 22;
    for (const [side, run] of [[-1, runL], [1, -runL]]) {
      const lx = 160 + side * legSpread + run * 0.35;
      const ly = 256 + knee * 6;
      const lh = 46 - knee * 10 - Math.max(0, run) * 0.6;
      ctx.fillStyle = goldDark; ctx.beginPath(); ctx.roundRect(lx - legW * 0.5, ly, legW, lh, 11); ctx.fill();
      ctx.fillStyle = goldMid; ctx.beginPath(); ctx.roundRect(lx - legW * 0.5, ly - 2, legW - 2, lh, 11); ctx.fill();
      ctx.fillStyle = cream; ctx.beginPath(); ctx.ellipse(lx + side * 4, ly + lh, 18, 9.5, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = goldMid; ctx.beginPath(); ctx.ellipse(lx + side * 4, ly + lh - 2, 16, 7.5, 0, 0, TAU); ctx.fill();
    }

    // Proud Heroic Lion Torso + Scalloped Cream Chest Ruff!
    const torsoW = 46 + muscle * 16 + chubby * 18;
    const torsoTopW = 42 + muscle * 18 + chubby * 8;
    const torsoY = 182;
    const bGrad = ctx.createRadialGradient(148, 206, 12, 160, 230, torsoW * 1.45);
    bGrad.addColorStop(0, gold); bGrad.addColorStop(0.6, goldMid); bGrad.addColorStop(1, goldDark);
    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.moveTo(160 - torsoTopW, torsoY + 14);
    ctx.bezierCurveTo(160 - torsoW * 1.12, torsoY + 46, 160 - torsoW * 1.02, torsoY + 96, 160, torsoY + 98);
    ctx.bezierCurveTo(160 + torsoW * 1.02, torsoY + 96, 160 + torsoW * 1.12, torsoY + 46, 160 + torsoTopW, torsoY + 14);
    ctx.quadraticCurveTo(160, torsoY - 4, 160 - torsoTopW, torsoY + 14);
    ctx.fill();

    // Cream Belly + Fluffy Scalloped Chest Ruff (like card_rei_leao!)
    ctx.fillStyle = cream;
    ctx.beginPath(); ctx.ellipse(160, 238, 28 + muscle * 10 + chubby * 14, 38 + chubby * 6, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = "#FFFBEB";
    ctx.beginPath();
    ctx.moveTo(124, 192);
    ctx.quadraticCurveTo(132, 220, 144, 212);
    ctx.quadraticCurveTo(152, 228, 160, 226);
    ctx.quadraticCurveTo(168, 228, 176, 212);
    ctx.quadraticCurveTo(188, 220, 196, 192);
    ctx.closePath(); ctx.fill();

    // Strong Golden Lion Arms (default proud hands-on-hips Lion King stance!)
    const shL = [160 - torsoTopW + 4, 200], shR = [160 + torsoTopW - 4, 200];
    const armThick = 18 + muscle * 9 + chubby * 4;
    let eL, wL, eR, wR, lH = ap?.lHand || "fist", rH = ap?.rHand || "fist";
    if (ap && (ap.lArm != null || ap.rArm != null)) {
      const la = ap.lArm ?? -0.5, ra = ap.rArm ?? -0.5;
      const lb = ap.lBend ?? (la < -1.1 ? -0.7 : 0.55), rb = ap.rBend ?? (ra < -1.1 ? -0.7 : 0.55);
      eL = [shL[0] - C(la) * 33, shL[1] + S(la) * 33];
      wL = [eL[0] - C(la + lb) * 29, eL[1] + S(la + lb) * 29];
      eR = [shR[0] + C(ra) * 33, shR[1] + S(ra) * 33];
      wR = [eR[0] + C(ra + rb) * 29, eR[1] + S(ra + rb) * 29];
    } else {
      const sw = S(t * 2.5);
      eL = [shL[0] - 32, shL[1] + 18]; wL = [160 - torsoW * 0.78, 238 + sw * 2];
      eR = [shR[0] + 32, shR[1] + 18]; wR = [160 + torsoW * 0.78, 238 - sw * 2];
    }
    drawArm2(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, goldMid, goldDark, gold, Math.max(muscle, 0.35));
    drawArm2(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, goldMid, goldDark, gold, Math.max(muscle, 0.35));
    drawPaw(ctx, wL[0], wL[1], 0.55, 14.5, gold, goldDark, creamShade, lH, -1, "lion");
    drawPaw(ctx, wR[0], wR[1], -0.55, 14.5, gold, goldDark, creamShade, rH, 1, "lion");

    // ---- HEAD + SCULPTED LAYERED FLAME MANE WITH 2.5D PARALLAX ----
    const roarPuff = (ap?.smear === "roar" ? 1.12 : 1) + (ap?.manePulse || 0);
    const headTilt = S(t * 2.0) * 0.04 + (ap?.headTilt || 0) + (st.lookX || 0) * 0.07;
    const headBob = breath * 2.2 + (ap?.headBob || 0);
    ctx.save();
    ctx.translate(160, 178 + headBob); ctx.rotate(headTilt); ctx.translate(-160, -178);

    // Sculpted Flame-Petal Lion Mane (sweeping organic pointed tufts, NOT dots!)
    ctx.save();
    ctx.translate(160 - tx * 0.25, 114 - ty * 0.2);
    ctx.scale(roarPuff, roarPuff);
    ctx.rotate(S(t * 3.0) * 0.03 + (ap?.maneShake ? S(t * 20) * 0.14 : 0));
    const drawManeLayer = (col, rIn, rOut, count, offset) => {
      ctx.fillStyle = col;
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const a0 = (i / count) * TAU + offset;
        const aMid = ((i + 0.52) / count) * TAU + offset;
        const a1 = ((i + 1) / count) * TAU + offset;
        // Tall heroic crown tuft at top (-PI/2) and full beard flare at bottom (+PI/2)
        const boost = (S(aMid) < -0.6 ? 1.18 : (S(aMid) > 0.6 ? 1.08 : 1.0));
        const px0 = C(a0) * rIn, py0 = S(a0) * rIn * 0.94;
        const pmx = C(aMid - 0.12) * rOut * boost, pmy = S(aMid - 0.12) * rOut * 0.96 * boost;
        const px1 = C(a1) * rIn, py1 = S(a1) * rIn * 0.94;
        if (i === 0) ctx.moveTo(px0, py0);
        ctx.quadraticCurveTo(pmx, pmy, px1, py1);
      }
      ctx.closePath(); ctx.fill();
    };
    drawManeLayer(maneOut, 68, 102, 11, -0.2);
    drawManeLayer(maneMid, 62, 92, 11, -0.05);
    drawManeLayer(maneHi, 52, 76, 9, 0.1);
    ctx.restore();

    // Rounded golden feline ears nestled inside upper mane
    const earWig = S(t * 3.8) * 0.06;
    for (const side of [-1, 1]) {
      ctx.save(); ctx.translate(160 + side * 52 - tx * 0.3, 66 - ty * 0.2); ctx.rotate(side * earWig);
      ctx.fillStyle = goldDark; ctx.beginPath(); ctx.arc(0, 2, 19, 0, TAU); ctx.fill();
      ctx.fillStyle = gold; ctx.beginPath(); ctx.arc(0, 0, 17, 0, TAU); ctx.fill();
      ctx.fillStyle = cream; ctx.beginPath(); ctx.arc(0, 1, 9.5, 0, TAU); ctx.fill();
      ctx.restore();
    }

    // Golden Lion Face Sphere
    const hGrad = ctx.createRadialGradient(144, 92, 12, 160, 118, 68);
    hGrad.addColorStop(0, "#FDE047"); hGrad.addColorStop(0.55, gold); hGrad.addColorStop(1, goldMid);
    ctx.fillStyle = hGrad;
    ctx.beginPath(); ctx.ellipse(160, 118, 60, 56, 0, 0, TAU); ctx.fill();
    pill(ctx, 130, 82, 18, 8, -0.5, "rgba(255,255,255,.35)");

    // ---- 2.5D SHIFTED LION FACE ----
    const fx = 160 + tx, fy = 118 + ty;
    // Sculpted fluffy cream feline muzzle & jaw!
    ctx.fillStyle = cream;
    ctx.beginPath();
    ctx.ellipse(fx - 13, fy + 21, 19, 15, -0.15, 0, TAU);
    ctx.ellipse(fx + 13, fy + 21, 19, 15, 0.15, 0, TAU);
    ctx.ellipse(fx, fy + 29, 24, 15, 0, 0, TAU);
    ctx.fill();
    // Feline whiskers
    ctx.strokeStyle = "rgba(146,64,14,.5)"; ctx.lineWidth = 2.4; ctx.lineCap = "round";
    for (const side of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(fx + side * 24, fy + 17); ctx.lineTo(fx + side * 46, fy + 13);
      ctx.moveTo(fx + side * 25, fy + 23); ctx.lineTo(fx + side * 47, fy + 24);
      ctx.stroke();
    }
    // Rosy cheek glow
    ctx.fillStyle = "#FB7185"; ctx.globalAlpha = 0.35;
    ctx.beginPath(); ctx.ellipse(fx - 38, fy + 15, 10, 6.5, 0, 0, TAU); ctx.ellipse(fx + 38, fy + 15, 10, 6.5, 0, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;

    // Charismatic Lion Eyes
    const bCycle = (t + (st.seed || 0)) % 3.7;
    const blink = bCycle > 3.54 ? S(((bCycle - 3.54) / 0.16) * PI) : 0;
    const eyeMode = ap?.eye || (excited > 0.25 || st.petting > now ? "happy" : "normal");
    drawDuolingoEyes(ctx, fx, fy - 4, 22, 14.5, 16.5, st.lookX || 0, st.lookY || 0, blink, eyeMode, ap?.brow || "normal", "#78350F", "#92400E", gold, "#78350F");

    // Wide brown triangular lion nose!
    ctx.fillStyle = noseCol;
    ctx.beginPath();
    ctx.moveTo(fx - 13, fy + 9); ctx.quadraticCurveTo(fx, fy + 6, fx + 13, fy + 9);
    ctx.quadraticCurveTo(fx + 8, fy + 21, fx, fy + 22);
    ctx.quadraticCurveTo(fx - 8, fy + 21, fx - 13, fy + 9); ctx.fill();
    pill(ctx, fx - 3, fy + 10.5, 6, 2.6, -0.2, "rgba(255,255,255,.38)");

    // Feline smile OR Mighty Lion Roar with cute fangs!
    const mMode = ap?.mouth || (excited > 0.2 ? "grin" : "smile");
    if (mMode === "roar" || mMode === "o") {
      const openH = mMode === "roar" ? 26 : 18;
      ctx.fillStyle = "#7F1D1D";
      ctx.beginPath(); ctx.ellipse(fx, fy + 33, 18, openH * 0.55, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = "#FB7185"; ctx.beginPath(); ctx.ellipse(fx, fy + 37, 11, 6, 0, 0, TAU); ctx.fill();
      // Cute white lion fangs!
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath();
      ctx.moveTo(fx - 13, fy + 25); ctx.lineTo(fx - 9, fy + 34); ctx.lineTo(fx - 5, fy + 25);
      ctx.moveTo(fx + 5, fy + 25); ctx.lineTo(fx + 9, fy + 34); ctx.lineTo(fx + 13, fy + 25);
      ctx.fill();
    } else {
      ctx.fillStyle = "#991B1B";
      ctx.beginPath();
      ctx.moveTo(fx - 14, fy + 27); ctx.quadraticCurveTo(fx, fy + 29, fx + 14, fy + 27);
      ctx.quadraticCurveTo(fx + 10, fy + 40, fx, fy + 40);
      ctx.quadraticCurveTo(fx - 10, fy + 40, fx - 14, fy + 27); ctx.fill();
      ctx.fillStyle = "#FB7185"; ctx.beginPath(); ctx.ellipse(fx, fy + 36, 8, 4.2, 0, 0, TAU); ctx.fill();
      ctx.strokeStyle = noseCol; ctx.lineWidth = 3.2; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(fx, fy + 21); ctx.lineTo(fx, fy + 26);
      ctx.moveTo(fx - 15, fy + 25); ctx.quadraticCurveTo(fx - 7, fy + 32, fx, fy + 26);
      ctx.quadraticCurveTo(fx + 7, fy + 32, fx + 15, fy + 25); ctx.stroke();
    }

    // Optional Royal Crown on Lion's head during Crown/Hero moves!
    if (ap?.prop === "crown" || P.cfg?.cabeca === "coroa") {
      ctx.save(); ctx.translate(fx, 44 + ty * 0.4);
      ctx.fillStyle = "#FACC15";
      ctx.beginPath(); ctx.moveTo(-22, 12); ctx.lineTo(-26, -12); ctx.lineTo(-9, 0); ctx.lineTo(0, -18); ctx.lineTo(9, 0); ctx.lineTo(26, -12); ctx.lineTo(22, 12); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.arc(0, 3, 4, 0, TAU); ctx.fill();
      ctx.restore();
    }

    ctx.restore();
    drawActionVFX(ctx, ap?.smear, t, "leao");
  }

  /* =========================================================================
   * 3. 🐨 COALA RIG (100% dedicado, combinando com card_coala_zen)
   * ========================================================================= */
  function drawKoalaRig(ctx, P) {
    const { t, st, ap, modo, muscle, chubby, excited, now } = P;
    const tx = (st.lookX || 0) * 10 + (ap?.turnX || 0) * 12;
    const ty = (st.lookY || 0) * 6 + (ap?.turnY || 0) * 8;
    const breath = S(t * 2.4);
    const knee = ap?.kneeBend || 0;
    const legKick = ap?.legKick || 0;
    const grey = "#A5B0BD", greyHi = "#C5CFD9", greyDark = "#7C8897", cream = "#F7F5F0", noseCol = "#262B33";

    // Optional Cozy Eucalyptus Tree Branch during "Abraço no Galho"!
    if (ap?.prop === "tree") {
      ctx.save();
      ctx.strokeStyle = "#78350F"; ctx.lineWidth = 22; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(86, 326); ctx.quadraticCurveTo(96, 224, 90, 96); ctx.stroke();
      ctx.strokeStyle = "#92400E"; ctx.lineWidth = 9;
      ctx.beginPath(); ctx.moveTo(91, 326); ctx.quadraticCurveTo(100, 224, 94, 96); ctx.stroke();
      ctx.fillStyle = "#22C55E";
      ctx.beginPath(); ctx.ellipse(72, 118, 18, 8, -0.5, 0, TAU); ctx.fill();
      ctx.beginPath(); ctx.ellipse(108, 102, 16, 7, 0.4, 0, TAU); ctx.fill();
      ctx.restore();
    }

    // Chubby inward-turned Koala legs
    const legSpread = 25 + knee * 6 + chubby * 8;
    const legW = 24 + chubby * 5 + muscle * 4;
    for (const [side, run] of [[-1, legKick * 18], [1, -legKick * 18]]) {
      const lx = 160 + side * legSpread;
      const ly = 258 + knee * 6 - Math.max(0, run) * 0.5;
      ctx.fillStyle = greyDark; ctx.beginPath(); ctx.roundRect(lx - legW * 0.5, ly, legW, 42 - knee * 6, 12); ctx.fill();
      ctx.fillStyle = grey; ctx.beginPath(); ctx.roundRect(lx - legW * 0.5, ly - 2, legW - 2, 41 - knee * 6, 12); ctx.fill();
      ctx.fillStyle = greyDark; ctx.beginPath(); ctx.ellipse(lx + side * 2, ly + 40 - knee * 6, 18, 9.5, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = greyHi; ctx.beginPath(); ctx.ellipse(lx + side * 2, ly + 38 - knee * 6, 16, 7.5, 0, 0, TAU); ctx.fill();
    }

    // Plush Pear-Shaped Cozy Marsupial Torso + Fluffy Cream Belly Tuft!
    const torsoW = 50 + chubby * 18 + muscle * 10;
    const torsoTopW = 40 + muscle * 12 + chubby * 8;
    const torsoY = 180;
    const bGrad = ctx.createRadialGradient(148, 212, 14, 160, 236, torsoW * 1.45);
    bGrad.addColorStop(0, greyHi); bGrad.addColorStop(0.55, grey); bGrad.addColorStop(1, greyDark);
    ctx.fillStyle = bGrad;
    ctx.beginPath();
    ctx.moveTo(160 - torsoTopW, torsoY + 18);
    ctx.bezierCurveTo(160 - torsoW * 1.18, torsoY + 52, 160 - torsoW * 1.12, torsoY + 102, 160, torsoY + 104);
    ctx.bezierCurveTo(160 + torsoW * 1.12, torsoY + 102, 160 + torsoW * 1.18, torsoY + 52, 160 + torsoTopW, torsoY + 18);
    ctx.quadraticCurveTo(160, torsoY - 4, 160 - torsoTopW, torsoY + 18);
    ctx.fill();

    // Soft Fuzzy Scalloped Cream Belly Patch (matching card_coala_zen!)
    ctx.fillStyle = cream;
    ctx.beginPath();
    ctx.ellipse(160, 240, 34 + chubby * 12, 38 + chubby * 6, 0, 0, TAU); ctx.fill();
    pill(ctx, 148, 224, 16, 8, -0.3, "rgba(255,255,255,.8)");

    // Cozy Koala Arms + Fresh Green Eucalyptus Branch!
    const shL = [160 - torsoTopW + 2, 204], shR = [160 + torsoTopW - 2, 204];
    const armThick = 19 + chubby * 4 + muscle * 6;
    let eL, wL, eR, wR;
    if (ap && (ap.lArm != null || ap.rArm != null)) {
      const la = ap.lArm ?? -0.5, ra = ap.rArm ?? -0.5;
      const lb = ap.lBend ?? (la < -1.1 ? -0.7 : 0.55), rb = ap.rBend ?? (ra < -1.1 ? -0.7 : 0.55);
      eL = [shL[0] - C(la) * 30, shL[1] + S(la) * 30];
      wL = [eL[0] - C(la + lb) * 26, eL[1] + S(la + lb) * 26];
      eR = [shR[0] + C(ra) * 30, shR[1] + S(ra) * 30];
      wR = [eR[0] + C(ra + rb) * 26, eR[1] + S(ra + rb) * 26];
    } else {
      const sw = S(t * 2.2);
      eL = [shL[0] - 18, shL[1] + 24]; wL = [146, 236 + sw * 3];
      eR = [shR[0] + 18, shR[1] + 22]; wR = [176, 232 - sw * 3];
    }

    // Swaying Eucalyptus Sprig held warmly in paws!
    if (!ap?.prop || ap.prop === "leaf") {
      const sw = S(t * 2.6) * 0.08;
      ctx.save(); ctx.translate((wL[0] + wR[0]) * 0.5, (wL[1] + wR[1]) * 0.5 + 8); ctx.rotate(0.55 + sw);
      ctx.strokeStyle = "#16A34A"; ctx.lineWidth = 5; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(0, 26); ctx.quadraticCurveTo(4, -22, 12, -76); ctx.stroke();
      for (const [ly, dir, ang] of [[-16, -1, -0.7], [-26, 1, 0.65], [-40, -1, -0.6], [-50, 1, 0.55], [-64, -1, -0.5], [-74, 1, 0.25]]) {
        ctx.save(); ctx.translate(6 + dir * 4, ly); ctx.rotate(ang);
        ctx.fillStyle = "#4ADE80"; ctx.beginPath(); ctx.ellipse(dir * 10, 0, 13, 6.5, 0, 0, TAU); ctx.fill();
        ctx.fillStyle = "#22C55E"; ctx.beginPath(); ctx.ellipse(dir * 10, 1.5, 11, 4.5, 0, 0, TAU); ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }

    drawArm2(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, grey, greyDark, greyHi, muscle);
    drawArm2(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, grey, greyDark, greyHi, muscle);
    drawPaw(ctx, wL[0], wL[1], 0.4, 14, grey, greyDark, cream, ap?.lHand || "open", -1, "koala");
    drawPaw(ctx, wR[0], wR[1], -0.4, 14, grey, greyDark, cream, ap?.rHand || "open", 1, "koala");

    // ---- HEAD + MASSIVE FLUFFY NOTCHED KOALA EARS WITH 2.5D PARALLAX ----
    const headTilt = S(t * 1.9) * 0.05 + (ap?.headTilt || 0) + (st.lookX || 0) * 0.07;
    const headBob = breath * 2.0 + (ap?.headBob || 0);
    ctx.save();
    ctx.translate(160, 178 + headBob); ctx.rotate(headTilt); ctx.translate(-160, -178);

    const earFlap = S(t * (ap?.earFlap ? 15 : 3.2)) * (ap?.earFlap ? 0.32 : 0.07);
    for (const side of [-1, 1]) {
      const ex = 160 + side * 70 - tx * 0.35;
      const ey = 96 - ty * 0.25;
      ctx.save(); ctx.translate(ex, ey); ctx.rotate(side * earFlap);
      // Outer sculpted fluffy ear (multi-lobe plush silhouette, NOT plain circle!)
      ctx.fillStyle = greyDark;
      ctx.beginPath(); ctx.arc(0, 3, 39, 0, TAU); ctx.fill();
      ctx.fillStyle = grey;
      ctx.beginPath(); ctx.arc(0, 0, 36.5, 0, TAU); ctx.fill();
      // Fluffy outer fur bumps on ear rim (separate paths = zero artifacts!)
      for (const [bx, by, br] of [[side * 24, -20, 14], [side * 30, 2, 13], [side * 20, 22, 13]]) {
        ctx.beginPath(); ctx.arc(bx, by, br, 0, TAU); ctx.fill();
      }
      // Scalloped creamy-white furry inner ear tufts!
      ctx.fillStyle = cream;
      for (const [ix, iy, ir] of [[-side * 4, 2, 23], [-side * 12, -10, 11], [-side * 12, 12, 11]]) {
        ctx.beginPath(); ctx.arc(ix, iy, ir, 0, TAU); ctx.fill();
      }
      ctx.restore();
    }

    // Wide huggable Koala head + cute 3-tuft cowlick on top!
    const hGrad = ctx.createRadialGradient(142, 88, 16, 160, 120, 80);
    hGrad.addColorStop(0, greyHi); hGrad.addColorStop(0.58, grey); hGrad.addColorStop(1, greyDark);
    ctx.fillStyle = hGrad;
    ctx.beginPath(); ctx.ellipse(160, 120, 70, 62, 0, 0, TAU); ctx.fill();
    // 3-tuft top fur cowlick
    ctx.fillStyle = grey;
    ctx.beginPath();
    ctx.moveTo(148, 60); ctx.quadraticCurveTo(154, 44, 164, 56);
    ctx.quadraticCurveTo(172, 46, 174, 60); ctx.fill();
    pill(ctx, 128, 82, 20, 9, -0.5, "rgba(255,255,255,.38)");

    // ---- 2.5D SHIFTED KOALA FACE ----
    const fx = 160 + tx, fy = 122 + ty;
    // Soft white chin smile area
    ctx.fillStyle = cream;
    ctx.beginPath(); ctx.ellipse(fx, fy + 30, 24, 15, 0, 0, TAU); ctx.fill();
    // Rosy oval pink cheeks
    ctx.fillStyle = "#FDA4AF"; ctx.globalAlpha = 0.72;
    ctx.beginPath(); ctx.ellipse(fx - 44, fy + 16, 13, 8, 0, 0, TAU); ctx.ellipse(fx + 44, fy + 16, 13, 8, 0, 0, TAU); ctx.fill();
    ctx.globalAlpha = 1;

    // Wide-set big soulful dark glossy Koala eyes!
    const bCycle = (t + (st.seed || 0)) % 3.4;
    const blink = bCycle > 3.24 ? S(((bCycle - 3.24) / 0.16) * PI) : 0;
    const eyeMode = ap?.eye || (excited > 0.25 || st.petting > now ? "happy" : "normal");
    drawDuolingoEyes(ctx, fx, fy - 2, 34, 13.5, 15.5, st.lookX || 0, st.lookY || 0, blink, eyeMode, ap?.brow || "normal", "#1E293B", "#475569", grey, "#334155");

    // ICONIC HUGE VELVETY CHARCOAL VERTICAL-OVAL KOALA NOSE!
    ctx.fillStyle = "#181C22";
    ctx.beginPath(); ctx.ellipse(fx, fy + 9, 15.5, 22, 0, 0, TAU); ctx.fill();
    ctx.fillStyle = noseCol;
    ctx.beginPath(); ctx.ellipse(fx, fy + 7.5, 14.5, 20.5, 0, 0, TAU); ctx.fill();
    pill(ctx, fx - 5, fy - 1, 6.5, 13, -0.18, "rgba(255,255,255,.42)");

    // Sweet happy Koala mouth under nose
    const chew = ap?.mouth === "chew" ? S(t * 14) * 3 : 0;
    ctx.fillStyle = "#7F1D1D";
    ctx.beginPath();
    ctx.moveTo(fx - 13, fy + 32); ctx.quadraticCurveTo(fx, fy + 34, fx + 13, fy + 32);
    ctx.quadraticCurveTo(fx + 9, fy + 44 + chew, fx, fy + 44 + chew);
    ctx.quadraticCurveTo(fx - 9, fy + 44 + chew, fx - 13, fy + 32); ctx.fill();
    ctx.fillStyle = "#FB7185"; ctx.beginPath(); ctx.ellipse(fx, fy + 40 + chew * 0.6, 7.5, 4, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = noseCol; ctx.lineWidth = 3.2; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(fx - 15, fy + 30); ctx.quadraticCurveTo(fx - 7, fy + 37, fx, fy + 31);
    ctx.quadraticCurveTo(fx + 7, fy + 37, fx + 15, fy + 30); ctx.stroke();

    // Dreamy translucent sleep bubble when napping!
    if (ap?.prop === "bubble") {
      const br = 12 + S(t * 3.5) * 6;
      ctx.fillStyle = "rgba(186,230,253,.48)"; ctx.strokeStyle = "rgba(255,255,255,.75)"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(fx + 22, fy + 20, br, 0, TAU); ctx.fill(); ctx.stroke();
      pill(ctx, fx + 18, fy + 16, br * 0.5, br * 0.25, -0.5, "rgba(255,255,255,.75)");
    }

    ctx.restore();
    drawActionVFX(ctx, ap?.smear, t, "coala");
  }

  window.ZecaRigs = {
    drawSceneBg,
    drawPandaRig,
    drawLionRig,
    drawKoalaRig,
    drawActionVFX,
    drawDuolingoEyes,
    drawArm2,
    drawPaw,
    pill
  };
})();
