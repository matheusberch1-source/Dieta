/* ---------- Zeca v61 · ULTRA Rive-Grade Duolingo Engine (60fps) ----------
 * State Machine com 18+ animações vivas (mortal 360°, dança, malabarismo, bater no peito, espreguiçar,
 * olhar em volta, corrida com speed-lines, supino/barra com suor, chef com vapor, água com bolhas,
 * moeda 3D, capa de herói esvoaçante, carinho/cócegas, combo de toques) + partículas nativas em Canvas 60fps! */
(() => {
  const calmo = () => (typeof calm === "function" && calm()) || matchMedia("(prefers-reduced-motion:reduce)").matches;
  const vibra = (ms = 12) => { if (!calmo() && navigator.vibrate) try { navigator.vibrate(ms); } catch {} };

  /* Desliga 100% o motor 3D antigo */
  if (typeof FOGO !== "undefined") { FOGO.abre = () => Promise.resolve(null); FOGO.vivos?.clear?.(); }

  /* ---- 1. PERSONALIZAÇÃO ULTRA, 4 ESPÉCIES & EVOLUÇÃO ---- */
  const KEY_CFG = "zeca_rive_v61";
  const DEF_CFG = { especie: "macaco", nome: "Zeca", corpo: "auto", pele: "duo", cabeca: "topete", roupa: "cachecol", oculos: "nenhum" };
  const SPECIES_META = {
    macaco: { label: "Macaco", emoji: "🐒", defNome: "Zeca", desc: "Ágil, divertido e cheio de energia!" },
    panda:  { label: "Panda",  emoji: "🐼", defNome: "Pipo", desc: "Fofo, forte e mestre do bambu!" },
    coala:  { label: "Coala",  emoji: "🐨", defNome: "Kiko", desc: "Calmo, carinhoso e focado na meta!" },
    leao:   { label: "Leão",   emoji: "🦁", defNome: "Léo",  desc: "Corajoso, vibrante e rei dos treinos!" }
  };
  const loadCfg = () => {
    try {
      const old = localStorage.getItem("zeca_rive_v60");
      const raw = localStorage.getItem(KEY_CFG) || old || "{}";
      const c = Object.assign({}, DEF_CFG, JSON.parse(raw));
      if (c.especie === "lagartixa") c.especie = "leao";
      return c;
    } catch { return { ...DEF_CFG }; }
  };
  const saveCfg = c => { try { localStorage.setItem(KEY_CFG, JSON.stringify(c)); } catch {} };

  const PALETAS = {
    duo:       { fur: "#A9643B", furDark: "#80452A", furLight: "#C98655", rim: "#E3A672", skin: "#FFE6C4", skinShade: "#F2C795", earIn: "#F5BC93", cheek: "#FF8468", tuft: "#BE7647", tuftHi: "#E3A672" },
    verde:     { fur: "#58CC02", furDark: "#3F9E00", furLight: "#82E82A", rim: "#C8FF7A", skin: "#D9FC96", skinShade: "#B2E660", earIn: "#B2E660", cheek: "#FF8585", tuft: "#89E219", tuftHi: "#D4FF7A" },
    chocolate: { fur: "#8B5028", furDark: "#653617", furLight: "#AE6B3D", rim: "#E6A87C", skin: "#FCE5C4", skinShade: "#EBC596", earIn: "#F7CBA4", cheek: "#FF8080", tuft: "#58CC02", tuftHi: "#9BF038" },
    caramelo:  { fur: "#C87D32", furDark: "#9A5B1C", furLight: "#E59D50", rim: "#FFD394", skin: "#FFF0D6", skinShade: "#EED0A3", earIn: "#F7D9B2", cheek: "#FF8585", tuft: "#FF9F1C", tuftHi: "#FFE066" },
    cesar:     { fur: "#3C3836", furDark: "#211E1D", furLight: "#5B5552", rim: "#96908B", skin: "#D9B99B", skinShade: "#BC9877", earIn: "#C7A484", cheek: "#E57373", tuft: "#58CC02", tuftHi: "#9BF038" },
    lendario:  { fur: "#F59E0B", furDark: "#B45309", furLight: "#FDE047", rim: "#FEF9C3", skin: "#FFF7D6", skinShade: "#FDE68A", earIn: "#FDE68A", cheek: "#FB7185", tuft: "#38BDF8", tuftHi: "#BAE6FD" },
    neon:      { fur: "#7C3AED", furDark: "#5B21B6", furLight: "#A78BFA", rim: "#DDD6FE", skin: "#F3E8FF", skinShade: "#D8B4FE", earIn: "#E9D5FF", cheek: "#F472B6", tuft: "#22D3EE", tuftHi: "#A5F3FC" }
  };
  const SPECIES_PAL = {
    panda: { fur: "#FFFFFF", furDark: "#CBD5E1", furLight: "#FFFFFF", rim: "#FFFFFF", skin: "#FFFFFF", skinShade: "#E2E8F0", earIn: "#1E293B", cheek: "#FF8FA3", tuft: "#111827", tuftHi: "#334155", limb: "#111827", limbDark: "#030712" },
    coala: { fur: "#94A3B8", furDark: "#64748B", furLight: "#CBD5E1", rim: "#E2E8F0", skin: "#F1F5F9", skinShade: "#CBD5E1", earIn: "#F8FAFC", cheek: "#FF9EB5", tuft: "#94A3B8", tuftHi: "#E2E8F0" },
    leao:  { fur: "#F59E0B", furDark: "#D97706", furLight: "#FCD34D", rim: "#FEF3C7", skin: "#FEF3C7", skinShade: "#FDE68A", earIn: "#FDE68A", cheek: "#FB7185", tuft: "#B45309", tuftHi: "#EA580C", mane: "#C2410C", maneLight: "#EA580C" }
  };
  function getPal(cfg) {
    const sp = cfg.especie || "macaco";
    if (sp !== "macaco" && (cfg.pele === "duo" || !cfg.pele)) return SPECIES_PAL[sp] || PALETAS.duo;
    return PALETAS[cfg.pele] || SPECIES_PAL[sp] || PALETAS.duo;
  }

  function shapeParams(cfg = loadCfg()) {
    if (cfg.corpo === "magro") return { muscle: 0, chubby: 0 };
    if (cfg.corpo === "atletico") return { muscle: 0.55, chubby: 0 };
    if (cfg.corpo === "musculoso") return { muscle: 1, chubby: 0 };
    if (cfg.corpo === "gordinho") return { muscle: 0, chubby: 1 };
    try {
      if (typeof evoState === "function") {
        const [g, m, f] = evoState();
        return { muscle: Math.max(0, Math.min(1, m * 1.35 + (g > 0.7 ? 0.25 : 0))), chubby: Math.max(0, Math.min(1, f * 1.4)) };
      }
    } catch {}
    return { muscle: 0, chubby: 0 };
  }

  /* ---- 2. PARTÍCULAS NATIVAS NO CANVAS (60fps zero DOM overhead) ---- */
  function spawnP(st, x, y, type, count = 1) {
    if (calmo()) return;
    for (let i = 0; i < count; i++) {
      if (st.parts.length > 48) st.parts.shift();
      const ang = Math.random() * Math.PI * 2;
      const spd = type === "dust" ? 30 + Math.random() * 50
        : type === "confetti" ? 70 + Math.random() * 120
        : type === "steam" ? 12 + Math.random() * 16
        : 45 + Math.random() * 75;
      st.parts.push({
        type, x: x + (Math.random() - .5) * 18, y: y + (Math.random() - .5) * 10,
        vx: type === "steam" || type === "note" || type === "heart" || type === "zzz" ? (Math.random() - .5) * 24 : Math.cos(ang) * spd,
        vy: type === "steam" || type === "note" || type === "heart" || type === "zzz" ? -38 - Math.random() * 34 : (type === "dust" ? -18 - Math.random() * 24 : -50 - Math.random() * 80),
        life: 0, max: type === "confetti" ? 1.15 : type === "steam" ? 1.3 : 0.85,
        sz: type === "dust" ? 8 + Math.random() * 8 : 7 + Math.random() * 6,
        rot: Math.random() * 6.28, vr: (Math.random() - .5) * 8,
        col: type === "confetti" ? ["#58CC02", "#FACC15", "#38BDF8", "#F472B6", "#FB923C"][i % 5]
          : type === "water" ? "#38BDF8"
          : type === "sweat" ? "#BAE6FD"
          : type === "heart" ? "#FF5C8A"
          : "#FDE047"
      });
    }
  }

  function stepAndDrawParticles(ctx, st, dt) {
    for (let i = st.parts.length - 1; i >= 0; i--) {
      const p = st.parts[i];
      p.life += dt;
      if (p.life >= p.max) { st.parts.splice(i, 1); continue; }
      const u = p.life / p.max;
      if (p.type === "confetti" || p.type === "water" || p.type === "sweat") p.vy += 260 * dt;
      p.x += p.vx * dt; p.y += p.vy * dt; p.rot += p.vr * dt;
      const alpha = u < 0.15 ? u / 0.15 : (1 - u);
      ctx.save();
      ctx.globalAlpha = Math.max(0, Math.min(1, alpha));
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      if (p.type === "star") {
        const s = p.sz * (1 - u * 0.4);
        ctx.fillStyle = p.col;
        ctx.beginPath();
        ctx.moveTo(0, -s); ctx.quadraticCurveTo(0, 0, s, 0); ctx.quadraticCurveTo(0, 0, 0, s);
        ctx.quadraticCurveTo(0, 0, -s, 0); ctx.quadraticCurveTo(0, 0, 0, -s); ctx.fill();
      } else if (p.type === "dust") {
        ctx.fillStyle = "rgba(255,255,255,.35)";
        ctx.beginPath(); ctx.arc(0, 0, p.sz * (0.6 + u * 0.9), 0, Math.PI * 2); ctx.fill();
      } else if (p.type === "steam") {
        ctx.fillStyle = "rgba(255,255,255,.45)";
        ctx.beginPath(); ctx.arc(Math.sin(p.life * 5) * 6, 0, p.sz * (0.5 + u * 1.1), 0, Math.PI * 2); ctx.fill();
      } else if (p.type === "water" || p.type === "sweat") {
        ctx.fillStyle = p.col;
        ctx.beginPath(); ctx.ellipse(0, 0, p.sz * 0.42, p.sz * 0.72, 0, 0, Math.PI * 2); ctx.fill();
      } else if (p.type === "confetti") {
        ctx.fillStyle = p.col;
        ctx.fillRect(-p.sz * 0.6, -p.sz * 0.3, p.sz * 1.2, p.sz * 0.6);
      } else if (p.type === "heart") {
        const s = p.sz * 0.75;
        ctx.fillStyle = p.col; ctx.rotate(-p.rot);
        ctx.beginPath();
        ctx.moveTo(0, s * 0.6);
        ctx.bezierCurveTo(-s * 1.2, -s * 0.2, -s * 0.8, -s * 1.2, 0, -s * 0.4);
        ctx.bezierCurveTo(s * 0.8, -s * 1.2, s * 1.2, -s * 0.2, 0, s * 0.6);
        ctx.fill();
      } else if (p.type === "note") {
        ctx.rotate(-p.rot); ctx.fillStyle = "#58CC02"; ctx.font = `900 ${Math.round(p.sz * 1.7)}px sans-serif`;
        ctx.fillText("♪", -5, 5);
      } else if (p.type === "ring") {
        ctx.strokeStyle = p.col; ctx.lineWidth = 4 * (1 - u);
        ctx.beginPath(); ctx.arc(0, 0, 18 + u * 95, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    }
  }

  /* ---- 3. PRIMITIVAS DE ARTE ESTILO DUOLINGO ---- */
  function pill(ctx, x, y, w, h, rot = 0, col = "rgba(255,255,255,.45)") {
    ctx.save(); ctx.translate(x, y); if (rot) ctx.rotate(rot);
    ctx.fillStyle = col; ctx.beginPath(); ctx.ellipse(0, 0, w * 0.5, h * 0.5, 0, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  function drawHand(ctx, x, y, angle, size, pal, mode = "open", flip = 1) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle); ctx.scale(flip, 1);
    if (mode === "fist") {
      ctx.fillStyle = pal.skin;
      ctx.beginPath(); ctx.roundRect(-size * 0.9, -size * 0.75, size * 1.8, size * 1.5, size * 0.55); ctx.fill();
      ctx.fillStyle = pal.skinShade;
      ctx.beginPath(); ctx.roundRect(-size * 0.85, size * 0.15, size * 1.7, size * 0.58, size * 0.35); ctx.fill();
      ctx.strokeStyle = pal.furDark; ctx.globalAlpha = 0.28; ctx.lineWidth = 2.4; ctx.lineCap = "round";
      for (const ox of [-size * 0.32, 0, size * 0.32]) { ctx.beginPath(); ctx.moveTo(ox, -size * 0.65); ctx.lineTo(ox, size * 0.15); ctx.stroke(); }
      ctx.globalAlpha = 1;
      ctx.fillStyle = pal.skin;
      ctx.beginPath(); ctx.roundRect(-size * 0.95, -size * 0.12, size * 1.05, size * 0.52, size * 0.26); ctx.fill();
      pill(ctx, size * 0.25, -size * 0.42, size * 0.55, size * 0.24, -0.2, "rgba(255,255,255,.38)");
    } else {
      ctx.fillStyle = pal.skin;
      const fingers = [
        { dx: -size * 0.52, dy: -size * 0.62, r: -0.34, len: size * 0.95, w: size * 0.38 },
        { dx: 0, dy: -size * 0.78, r: 0, len: size * 1.08, w: size * 0.4 },
        { dx: size * 0.52, dy: -size * 0.58, r: 0.34, len: size * 0.92, w: size * 0.38 }
      ];
      for (const f of fingers) {
        ctx.save(); ctx.translate(f.dx, f.dy); ctx.rotate(f.r);
        ctx.beginPath(); ctx.roundRect(-f.w * 0.5, -f.len * 0.6, f.w, f.len, f.w * 0.5); ctx.fill();
        ctx.restore();
      }
      ctx.save(); ctx.translate(-size * 0.78, size * 0.08); ctx.rotate(-0.85);
      ctx.beginPath(); ctx.roundRect(-size * 0.2, -size * 0.55, size * 0.42, size * 0.9, size * 0.21); ctx.fill();
      ctx.restore();
      ctx.beginPath(); ctx.ellipse(0, 0, size * 0.82, size * 0.72, 0, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.skinShade;
      ctx.beginPath(); ctx.ellipse(0, size * 0.16, size * 0.52, size * 0.36, 0, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  function drawFoot(ctx, x, y, scaleX, pal, rot = 0) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(scaleX, 1);
    ctx.fillStyle = pal.skin; ctx.beginPath(); ctx.ellipse(6, 0, 24, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = pal.skinShade; ctx.beginPath(); ctx.ellipse(6, 5, 22, 6, 0, 0, Math.PI); ctx.fill();
    ctx.strokeStyle = pal.furDark; ctx.globalAlpha = 0.22; ctx.lineWidth = 2.2; ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(15, -3); ctx.lineTo(17, 6); ctx.moveTo(22, -2); ctx.lineTo(24, 5); ctx.stroke();
    ctx.restore();
  }

  function drawArm(ctx, sx, sy, ex, ey, wx, wy, thickness, pal, muscle, flip) {
    ctx.save(); ctx.lineCap = "round"; ctx.lineJoin = "round";
    ctx.strokeStyle = pal.furDark; ctx.lineWidth = thickness + 3;
    ctx.beginPath(); ctx.moveTo(sx, sy + 2); ctx.quadraticCurveTo(ex, ey + 2, wx, wy + 2); ctx.stroke();
    ctx.strokeStyle = pal.fur; ctx.lineWidth = thickness;
    ctx.beginPath(); ctx.moveTo(sx, sy); ctx.quadraticCurveTo(ex, ey, wx, wy); ctx.stroke();
    /* Luz de recorte suave no ombro/braço */
    ctx.strokeStyle = pal.rim; ctx.globalAlpha = 0.24; ctx.lineWidth = Math.max(3, thickness * 0.22);
    ctx.beginPath(); ctx.moveTo(sx, sy - thickness * 0.22); ctx.quadraticCurveTo(ex, ey - thickness * 0.22, wx, wy - thickness * 0.22); ctx.stroke();
    ctx.globalAlpha = 1;
    if (muscle > 0.25) {
      const mx = (sx + ex) * 0.52, my = (sy + ey) * 0.52 - 5 * muscle;
      const ang = Math.atan2(ey - sy, ex - sx);
      ctx.save(); ctx.translate(mx, my); ctx.rotate(ang);
      ctx.fillStyle = pal.fur; ctx.beginPath(); ctx.ellipse(0, -6 * muscle, 22 + 12 * muscle, 14 + 12 * muscle, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = pal.furDark; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(0, -3 * muscle, 16 + 8 * muscle, 0.25, Math.PI - 0.25); ctx.stroke();
      pill(ctx, -4 * flip, -12 * muscle, 16 * muscle, 7.5 * muscle, -0.25 * flip, "rgba(255,255,255,.45)");
      ctx.restore();
    }
    ctx.restore();
  }

  /* ---- 4. STATE MACHINE DE 18+ ANIMAÇÕES VIVAS A 60FPS ---- */
  const AUTO_ACTS = ["wave", "look", "stretch", "flex", "giggle", "juggle", "dance", "chestBeat", "backflip"];
  function triggerAct(st, act, dur = 2.4) {
    const def = self.ZecaAnims?.get?.(act);
    st.act = act; st.actT = 0; st.actDur = def ? (def.dur || dur) : dur;
    if (act === "backflip" || act === "mortal_duplo" || act === "pulo_gecko") { st.vy = 760; st.sq = -0.18; st.flipDir = Math.random() < .5 ? 1 : -1; }
    else if (act === "chestBeat" || act === "bater_peito") { st.vy = 280; }
    else if (act === "dance") { st.actDur = 3.2; }
    else if (act === "juggle") { st.actDur = 3.2; }
  }

  function desenhaAdereco(ctx, P, wL, wR, t, dx = 0) {
        ctx.save();
        if (P === "bamboo") {
          ctx.translate(wR[0], wR[1]); ctx.rotate(-0.4);
          ctx.fillStyle = "#16A34A"; ctx.beginPath(); ctx.roundRect(-5, -36, 10, 56, 4); ctx.fill();
          ctx.fillStyle = "#4ADE80"; ctx.fillRect(-5, -16, 10, 3); ctx.fillRect(-5, 2, 10, 3);
          ctx.fillStyle = "#22C55E"; ctx.beginPath(); ctx.ellipse(10, -24, 11, 5, -0.5, 0, Math.PI * 2); ctx.fill();
        } else if (P === "leaf") {
          ctx.translate(wR[0], wR[1]); ctx.rotate(-0.3 + Math.sin(t * 6) * 0.15);
          ctx.fillStyle = "#10B981"; ctx.beginPath(); ctx.ellipse(4, -14, 14, 8, -0.5, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = "#A7F3D0"; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(-4, -6); ctx.lineTo(10, -20); ctx.stroke();
        } else if (P === "trophy") {
          ctx.translate(160 + dx, 48 + Math.sin(t * 6) * 4);
          ctx.fillStyle = "#F59E0B"; ctx.beginPath(); ctx.roundRect(-18, -16, 36, 26, 8); ctx.fill();
          ctx.fillStyle = "#FDE047"; ctx.beginPath(); ctx.roundRect(-12, -12, 24, 18, 5); ctx.fill();
          ctx.fillStyle = "#B45309"; ctx.fillRect(-6, 10, 12, 8); ctx.fillRect(-14, 18, 28, 6);
        } else if (P === "banana") {
          ctx.translate(wR[0], wR[1] - 6); ctx.rotate(0.4);
          ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 9; ctx.lineCap = "round";
          ctx.beginPath(); ctx.arc(0, 0, 14, 0.3, Math.PI - 0.2); ctx.stroke();
        } else if (P === "apple") {
          ctx.translate(wR[0], wR[1] - 4);
          ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.arc(0, 0, 12, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#22C55E"; ctx.beginPath(); ctx.ellipse(4, -13, 6, 3, -0.5, 0, Math.PI * 2); ctx.fill();
        } else if (P === "bottle") {
          ctx.translate(wR[0], wR[1] - 6); ctx.rotate(-0.4);
          ctx.fillStyle = "#38BDF8"; ctx.beginPath(); ctx.roundRect(-10, -18, 20, 34, 8); ctx.fill();
          ctx.fillStyle = "#0284C7"; ctx.beginPath(); ctx.roundRect(-5, -24, 10, 8, 3); ctx.fill();
        } else if (P === "coin") {
          const sp = Math.max(0.18, Math.abs(Math.cos(t * 10)));
          ctx.translate(wR[0], wR[1] - 28 - Math.abs(Math.sin(t * 5)) * 24); ctx.scale(sp, 1);
          ctx.fillStyle = "#F59E0B"; ctx.beginPath(); ctx.arc(0, 0, 15, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#FDE047"; ctx.beginPath(); ctx.arc(0, 0, 11, 0, Math.PI * 2); ctx.fill();
        } else if (P === "dumbbells") {
          for (const [wx, wy] of [wL, wR]) {
            ctx.fillStyle = "#475569"; ctx.fillRect(wx - 16, wy - 3, 32, 6);
            ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.roundRect(wx - 20, wy - 10, 8, 20, 3); ctx.roundRect(wx + 12, wy - 10, 8, 20, 3); ctx.fill();
          }
        } else if (P === "gloves") {
          ctx.fillStyle = "#EF4444";
          ctx.beginPath(); ctx.arc(wL[0], wL[1], 16, 0, Math.PI * 2); ctx.arc(wR[0], wR[1], 16, 0, Math.PI * 2); ctx.fill();
        } else if (P === "mic") {
          ctx.translate(wR[0], wR[1] - 12); ctx.rotate(-0.3);
          ctx.fillStyle = "#334155"; ctx.fillRect(-3, 0, 6, 18);
          ctx.fillStyle = "#94A3B8"; ctx.beginPath(); ctx.arc(0, -4, 9, 0, Math.PI * 2); ctx.fill();
        } else if (P === "bulb") {
          ctx.translate(160 + dx, 30 + Math.sin(t * 6) * 4);
          ctx.fillStyle = "#FDE047"; ctx.beginPath(); ctx.arc(0, 0, 14, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#94A3B8"; ctx.fillRect(-6, 12, 12, 7);
        } else if (P === "book") {
          ctx.translate(160 + dx, 232);
          ctx.fillStyle = "#3B82F6"; ctx.beginPath(); ctx.roundRect(-26, -16, 52, 32, 6); ctx.fill();
          ctx.fillStyle = "#F8FAFC"; ctx.fillRect(-20, -12, 18, 24); ctx.fillRect(2, -12, 18, 24);
        } else if (P === "guitar") {
          ctx.translate(160 + dx, 232); ctx.rotate(-0.25);
          ctx.fillStyle = "#D97706"; ctx.beginPath(); ctx.ellipse(-8, 4, 22, 16, 0, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#78350F"; ctx.fillRect(10, -2, 34, 7); ctx.beginPath(); ctx.arc(-8, 4, 6, 0, Math.PI * 2); ctx.fill();
        } else if (P === "surf" || P === "skate") {
          ctx.translate(160 + dx, 306);
          ctx.fillStyle = P === "surf" ? "#06B6D4" : "#F59E0B";
          ctx.beginPath(); ctx.ellipse(0, 0, 58, 10, 0, 0, Math.PI * 2); ctx.fill();
        } else if (P === "ball") {
          ctx.translate(160 + dx + Math.sin(t * 10) * 18, 290 - Math.abs(Math.sin(t * 10)) * 22);
          ctx.fillStyle = "#F8FAFC"; ctx.beginPath(); ctx.arc(0, 0, 13, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = "#1E293B"; ctx.beginPath(); ctx.arc(0, 0, 5, 0, Math.PI * 2); ctx.fill();
        }
        ctx.restore();
  }

  /* ---- MACACO: atua pelo motor novo (zeca_motor.js + zeca_cenas.js) e é desenhado em zeca_rigs.js ---- */
  function escolheCena(st, modo, t) {
    const M = self.ZecaMotor, Z = M.CENAS.macaco, ap = M.APELIDO.macaco;
    const nome = st.act ? ap[st.act] || st.act : null;
    if (nome && Z[nome]) return { id: nome, cn: Z[nome], ato: true };
    if (st.act) return { id: "antiga:" + st.act, cn: Z.repouso, ato: true, antiga: self.ZecaAnims?.get?.(st.act)?.pose || M.SOLTAS[st.act] || null };
    if (modo === "festa") { if (!st.festejou) { st.festejou = true; st.act = "comemorar"; st.actT = 0; return { id: "comemorar", cn: Z.comemorar, ato: true }; } }
    else { st.festejou = false; if (Z["modo_" + modo]) return { id: "modo_" + modo, cn: Z["modo_" + modo] }; }
    /* repouso: as variações se revezam, sem repetir a última */
    const rs = M.REPOUSOS.macaco;
    if (!st.rep || (st.ator?.id === st.rep && st.ator.a.t >= Z[st.rep].dur - .05)) { const o = rs.filter(r => r !== st.rep); st.rep = st.rep ? o[Math.floor(st.ator.a.sorte() * o.length)] : rs[0]; }
    return { id: st.rep, cn: Z[st.rep] };
  }

  function pintaMacaco(ctx, W, H, dpr, modo, st, now, cfg, palco) {
    const M = self.ZecaMotor, t = now / 1000, quieto = calmo();
    const dt = Math.min(.1, Math.max(0, (now - (st.lastNow || now)) / 1000));
    st.lastNow = now;
    const at = st.ator ||= { a: M.ator((st.seed || 1) / 3), id: "" }, a = at.a;

    if (st.act) {
      const nome = M.APELIDO.macaco[st.act] || st.act, cn = M.CENAS.macaco[nome];
      if (cn) st.actDur = quieto ? 1.6 : cn.dur;
      st.actT += dt;
      if (st.actT >= st.actDur) { st.act = null; st.actT = 0; st.nextAuto = t + 14 + a.sorte() * 12; }
    } else if (modo === "oi" && !quieto && t > (st.nextAuto || 0)) {
      if (st.nextAuto && st.jaAuto) { const l = M.SORTEIO.macaco; triggerAct(st, l[Math.floor(a.sorte() * l.length)]); }
      st.jaAuto = true; st.nextAuto = t + 14 + a.sorte() * 12;
    }
    const c = escolheCena(st, modo, t);
    if (c.id !== at.id || (c.ato && st.actT < at.actT)) { M.troca(a, c.cn); at.id = c.id; }
    at.actT = c.ato ? st.actT : 0;

    /* pulinho do toque */
    if (st.py > 0 || st.vy > 0) {
      const n = Math.max(1, Math.ceil(dt / .004)), h = dt / n;
      for (let i = 0; i < n; i++) {
        st.py += st.vy * h - 950 * h * h; st.vy -= 1900 * h;
        if (st.py <= 0) { const imp = -st.vy; st.py = 0; st.sqV += imp * .0016; if (imp > 260) spawnP(st, 160, 306, "dust", 3); if (imp > 330) st.vy = imp * .22; else { st.vy = 0; break; } }
      }
    }
    for (let s = dt; s > 0; s -= .004) { const h = Math.min(s, .004); st.sqV += (-st.sq * 260 - st.sqV * 19) * h; st.sq += st.sqV * h; }
    const kO = 1 - Math.exp(-dt * 16);
    st.lookX += ((st.lookTX || 0) - st.lookX) * kO; st.lookY += ((st.lookTY || 0) - st.lookY) * kO;
    const alvoC = st.petting > now ? 1 : 0; st.carinho = (st.carinho || 0) + (alvoC - (st.carinho || 0)) * (1 - Math.exp(-dt * 11));
    if (st.petting > now) { st.fxAcc = (st.fxAcc || 0) + dt; if (st.fxAcc > .3) { st.fxAcc = 0; spawnP(st, 160 + (a.sorte() - .5) * 90, 96, "heart", 1); } }

    const ap = c.antiga ? c.antiga(Math.min(1, st.actT / Math.max(.1, st.actDur)), quieto ? 0 : t, st) : null;
    const p = M.avanca(a, dt, { t, olharX: st.lookX, olharY: st.lookY, pulo: quieto ? 0 : st.py * .34, amassa: quieto ? 0 : st.sq, carinho: st.carinho > .02 ? st.carinho : 0, calmo: quieto, pose: ap && M.daAntiga(ap),
      aoEvento: ev => {
        if (ev.tipo === "sopro") { a.m.topete.v -= 9; a.m.topeteS.v -= 5; }
        else if (ev.tipo === "pouso") { spawnP(st, 104, 306, "dust", 2); spawnP(st, 220, 306, "dust", 2); }
        else if (ev.tipo === "brilho") spawnP(st, 256, 84, "star", 4);
      } });

    const sc = Math.min(W / 320, H / 340) * (palco ? .92 : 1), ox = (W - 320 * sc) * .5, oy = (H - 340 * sc) * .5 + (palco ? 8 * dpr : 0);
    ctx.save();
    if (palco && self.ZecaRigs.drawSceneBg) { const b = Math.max(W / 320, H / 340); ctx.save(); ctx.translate((W - 320 * b) * .5, (H - 340 * b) * .5); ctx.scale(b, b); self.ZecaRigs.drawSceneBg(ctx, "macaco", t); ctx.restore(); }
    ctx.translate(ox, oy); ctx.scale(sc, sc);
    const forma = shapeParams(cfg), alt = Math.max(0, p.raizY), e = Math.max(.5, 1 - alt / 130);
    ctx.fillStyle = `rgba(0,0,0,${(.26 * e).toFixed(3)})`;
    const sw = (56 + forma.chubby * 12 + forma.muscle * 8) * e, sh = 7.5 * e; ctx.beginPath(); ctx.roundRect(160 + p.raizX + p.quadX * .5 - sw, 309 - sh, sw * 2, sh * 2, sh); ctx.fill();
    const ad = ap?.prop || (c.cn.adereco && !c.ato ? c.cn.adereco : null);
    self.ZecaRigs.drawMonkeyRig(ctx, { p, pal: getPal(cfg), cfg, forma, modo, t, prop: ad && ((g, E, D, q) => {
      if (NOVOS[ad]) NOVOS[ad](g, E, D, q, t); else if (!q.tras) { g.save(); g.translate(0, -308); desenhaAdereco(g, ad, [E.x + 0, E.y + 308], [D.x, D.y + 308], t, -160); g.restore(); }
    }) });
    stepAndDrawParticles(ctx, st, dt);
    ctx.restore();
  }

  /* objetos que ele segura de verdade: ficam presos à mão */
  const NOVOS = {
    garrafa(g, E, D, q) {
      if (q.tras) return;
      const dx = q.centro[0] - D.x, k = Math.max(0, Math.min(1, 1 - (Math.hypot(dx, q.centro[1] + 30 - D.y) - 20) / 60));
      g.save(); g.translate(D.x, D.y - 4); g.rotate(-.15 - k * 1.05);
      g.fillStyle = "#0284C7"; g.beginPath(); g.roundRect(-10, -30, 20, 40, 8); g.fill();
      g.fillStyle = "#38BDF8"; g.beginPath(); g.roundRect(-10, -30, 16, 38, 7); g.fill();
      g.fillStyle = "#E0F2FE"; g.beginPath(); g.roundRect(-6, -39, 12, 10, 3); g.fill(); g.restore();
    },
    barra(g, E, D, q) {
      if (!q.tras) return;
      const a = Math.atan2(D.y - E.y, D.x - E.x), cx = (E.x + D.x) / 2, cy = (E.y + D.y) / 2 - 8;
      g.save(); g.translate(cx, cy); g.rotate(a);
      g.fillStyle = "#94A3B8"; g.beginPath(); g.roundRect(-132, -4, 264, 8, 4); g.fill();
      for (const l of [-1, 1]) { g.fillStyle = "#1E293B"; g.beginPath(); g.roundRect(l * 110 - 8, -29, 16, 58, 7); g.fill(); g.fillStyle = "#EF4444"; g.beginPath(); g.roundRect(l * 122 - 6, -21, 12, 42, 5); g.fill(); }
      g.restore();
    },
    tigela(g, E, D, q) {
      if (q.tras) return;
      g.strokeStyle = "#B45309"; g.lineWidth = 6; g.lineCap = "round"; g.beginPath(); g.moveTo(D.x - 3, D.y - 16); g.lineTo(-2 + D.x * .4, -52); g.stroke();
      g.fillStyle = "#FEF3C7"; g.beginPath(); g.ellipse(2, -58, 34, 8, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = "#0284C7"; g.beginPath(); g.moveTo(-34, -58); g.bezierCurveTo(-32, -22, 36, -22, 38, -58); g.quadraticCurveTo(2, -44, -34, -58); g.fill();
    }
  };

  function renderZeca(canvas, modo, st, now, overrideCfg) {
    const dpr = Math.min(self.devicePixelRatio || 1, 2);
    const cw = canvas.clientWidth || 152, ch = canvas.clientHeight || 162;
    const W = Math.round(cw * dpr), H = Math.round(ch * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, W, H);

    const cfg = overrideCfg ? Object.assign({}, loadCfg(), overrideCfg) : loadCfg();
    const especie = cfg.especie || "macaco";
    if (especie === "macaco" && self.ZecaMotor && self.ZecaRigs?.drawMonkeyRig) return pintaMacaco(ctx, W, H, dpr, modo, st, now, cfg, !!overrideCfg?.sceneBg);

    const dt = Math.min(0.05, Math.max(0.004, (now - (st.lastNow || now)) / 1000));
    st.lastNow = now;
    const t = now / 1000;

    /* State Machine autônoma: cada animal prioriza suas próprias animações exclusivas! */
    if (st.act) {
      st.actT += dt;
      if (st.actT >= st.actDur) { st.act = null; st.actT = 0; st.nextAuto = t + 3.0 + Math.random() * 2.5; }
    } else if (modo === "oi" && !calmo() && t > (st.nextAuto || 0)) {
      if (self.ZecaAnims) {
        const excList = self.ZecaAnims.ALL.filter(a => a.species === especie);
        const pickObj = (excList.length && Math.random() < 0.85)
          ? excList[Math.floor(Math.random() * excList.length)]
          : self.ZecaAnims.randomFor(especie);
        if (pickObj) triggerAct(st, pickObj.id, pickObj.dur || 2.5);
      } else {
        const pick = AUTO_ACTS[Math.floor(Math.random() * AUTO_ACTS.length)];
        triggerAct(st, pick, pick === "backflip" ? 1.1 : 2.3);
      }
      st.nextAuto = t + 4.2 + Math.random() * 2.8;
    }

    const animObj = st.act ? self.ZecaAnims?.get?.(st.act) : null;
    const ap = animObj ? animObj.pose(Math.min(1, st.actT / Math.max(0.1, st.actDur)), t, st) : null;

    /* Física de pulo + aterrissagem com poeira */
    if (st.py > 0 || st.vy > 0) {
      st.vy -= 1900 * dt;
      st.py += st.vy * dt;
      if (st.py <= 0) {
        const imp = Math.abs(st.vy);
        st.py = 0;
        if (imp > 150) {
          st.vy = imp * 0.26;
          st.sqV += imp * 0.002;
          spawnP(st, 160, 308, "dust", 5);
          if (imp > 480) { spawnP(st, 160, 304, "ring", 1); spawnP(st, 160, 290, "star", 4); }
        } else { st.vy = 0; }
      }
    }
    st.sqV += (-st.sq * 185 - st.sqV * 14) * dt;
    st.sq += st.sqV * dt;

    /* Olhar suave (ou olhando para os lados na animação "look" / ap.eye === "look") */
    let tx = st.lookTX || 0, ty = st.lookTY || 0;
    if (st.act === "look" || ap?.eye === "look") {
      const u = st.actT / Math.max(0.1, st.actDur);
      tx = u < 0.35 ? -0.95 : u < 0.72 ? 0.95 : 0;
      ty = -0.15;
    }
    st.lookX += (tx - st.lookX) * Math.min(1, dt * 11);
    st.lookY += (ty - st.lookY) * Math.min(1, dt * 11);

    /* Emissão contínua de partículas contextuais + ZecaAnims */
    st.fxAcc = (st.fxAcc || 0) + dt;
    const pRate = ap?.pRate || 0.28;
    if (st.fxAcc > pRate) {
      st.fxAcc = 0;
      if (ap?.pType) spawnP(st, 160 + (Math.random() - .5) * 90, ap.pType === "dust" ? 302 : 98, ap.pType === "spark" ? "star" : ap.pType, ap.pType === "confetti" ? 2 : 1);
      else if (st.act === "dance") spawnP(st, 160 + (Math.random() - .5) * 90, 95, "note", 1);
      else if (st.act === "chestBeat") { spawnP(st, 160, 215, "ring", 1); spawnP(st, 160, 215, "star", 2); }
      else if (st.petting > now) spawnP(st, 160 + (Math.random() - .5) * 70, 90, "heart", 1);
      else if (modo === "treino") spawnP(st, 160 + (Math.random() < .5 ? -56 : 56), 108, "sweat", 1);
      else if (modo === "chef") spawnP(st, 154, 212, "steam", 1);
      else if (modo === "agua") spawnP(st, 194, 174, "water", 1);
      else if (modo === "festa") spawnP(st, 160, 80, "confetti", 2);
      else if (modo === "corrida") spawnP(st, 118, 304, "dust", 1);
    }

    const pal = getPal(cfg);
    const baseShape = shapeParams();
    const muscle = (modo === "festa" || st.act === "flex" || st.act === "biceps") ? Math.max(baseShape.muscle, st.act === "flex" ? 0.75 : 1) : baseShape.muscle;
    const chubby = modo === "festa" ? 0 : baseShape.chubby;
    const excited = st.excited > now ? (st.excited - now) / 1200 : 0;
    const act = st.act;

    const isStage = !!overrideCfg?.sceneBg;
    const sc = Math.min(W / 320, H / 340) * (isStage ? 0.85 : 1);
    const ox = (W - 320 * sc) * 0.5, oy = (H - 340 * sc) * 0.5 + (isStage ? 18 * dpr : 0);

    ctx.save();
    if (overrideCfg?.sceneBg && self.ZecaRigs?.drawSceneBg) {
      const bgSc = Math.max(W / 320, H / 340);
      ctx.save();
      ctx.translate((W - 320 * bgSc) * 0.5, (H - 340 * bgSc) * 0.5);
      ctx.scale(bgSc, bgSc);
      self.ZecaRigs.drawSceneBg(ctx, especie, t);
      ctx.restore();
    }
    ctx.translate(ox, oy);
    ctx.scale(sc, sc);

    /* Aura de energia (para animações especiais, super-herói, zen, arco-íris, etc.) */
    if (ap?.aura) {
      ctx.save();
      const auraCol = ap.aura === "rainbow" ? `hsl(${(t * 140) % 360}, 90%, 60%)` : ap.aura;
      const ag = ctx.createRadialGradient(160, 195, 22, 160, 195, 138);
      ag.addColorStop(0, auraCol);
      ag.addColorStop(1, "rgba(0,0,0,0)");
      ctx.globalAlpha = 0.28 + Math.sin(t * 6) * 0.08;
      ctx.fillStyle = ag;
      ctx.beginPath(); ctx.arc(160, 195, 138, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    /* Linhas de velocidade na Corrida / Sprint! */
    if (modo === "corrida" || act === "sprint" || act === "corrida" || act === "corrida_savana") {
      ctx.save(); ctx.strokeStyle = "rgba(255,255,255,.32)"; ctx.lineWidth = 4; ctx.lineCap = "round";
      for (let i = 0; i < 4; i++) {
        const lx = ((t * 480 + i * 90) % 240);
        const ly = 110 + i * 52;
        ctx.beginPath(); ctx.moveTo(110 - lx * 0.5, ly); ctx.lineTo(110 - lx * 0.5 - 38, ly); ctx.stroke();
      }
      ctx.restore();
    }

    /* Sombra dinâmica no chão */
    const hoverY = ap?.hover || 0;
    const sEsc = Math.max(0.45, 1 - (st.py + hoverY * 2) / 185);
    ctx.fillStyle = `rgba(0,0,0,${(0.24 * sEsc).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(160 + (ap?.shiftX || 0), 314, (64 + muscle * 16 + chubby * 18) * sEsc, 12 * sEsc, 0, 0, Math.PI * 2);
    ctx.fill();

    /* Transformação raiz (respiração + pulo + dança + stretch + mortal 360° + ZecaAnims!) */
    const breath = Math.sin(t * 3.1);
    const stretchAmt = act === "stretch" ? Math.sin(Math.min(1, st.actT / st.actDur) * Math.PI) : 0;
    const danceHip = (act === "dance" ? Math.sin(t * 11) * 10 : 0) + (ap?.shiftX || 0);
    const danceRot = (act === "dance" ? Math.sin(t * 11) * 0.09 : (modo === "corrida" ? 0.16 : 0)) + (ap?.tilt || 0);
    const flipAngle = (ap?.spin || 0) || ((act === "backflip" && st.py > 4) ? Math.min(1, st.actT / 0.72) * Math.PI * 2 * (st.flipDir || 1) : 0);
    const bodySX = (1 + breath * 0.018 + st.sq * 0.72 - stretchAmt * 0.06) * (ap?.scaleX || 1);
    const bodySY = (1 - breath * 0.018 - st.sq * 0.72 + stretchAmt * 0.11) * (ap?.scaleY || 1);
    const bounceY = (modo === "treino" ? Math.abs(Math.sin(t * 4.8)) * 11
      : modo === "corrida" ? Math.abs(Math.sin(t * 12)) * 15
      : act === "dance" ? Math.abs(Math.sin(t * 11)) * 12 : 0) - (ap?.bobY || 0) + hoverY;

    ctx.save();
    if (ap?.camoAlpha != null) ctx.globalAlpha = ap.camoAlpha;
    ctx.translate(160 + danceHip, 308 - st.py * 0.48 - bounceY);
    if (flipAngle) {
      ctx.translate(0, -105); ctx.rotate(flipAngle); ctx.translate(0, 105);
    } else if (danceRot) {
      ctx.rotate(danceRot);
    }
    ctx.scale(bodySX, bodySY);
    ctx.translate(-160, -308);

    /* Rigs 100% dedicados para Kung Fu Panda, Rei Leão e Coala Zen! */
    if (self.ZecaRigs && (especie === "panda" || especie === "leao" || especie === "coala")) {
      const rigP = { t, st, ap, modo, muscle, chubby, excited, now, cfg };
      if (especie === "panda") self.ZecaRigs.drawPandaRig(ctx, rigP);
      else if (especie === "leao") self.ZecaRigs.drawLionRig(ctx, rigP);
      else self.ZecaRigs.drawKoalaRig(ctx, rigP);
      ctx.restore();
      stepAndDrawParticles(ctx, st, dt);
      ctx.restore();
      return;
    }

    /* ===== CAPA DE HERÓI ATRÁS DO CORPO (física esvoaçante 60fps!) ===== */
    const roupa = modo === "financas" ? "plumas" : (modo === "festa" ? "medalha" : cfg.roupa);
    if (roupa === "capa") {
      const cw1 = Math.sin(t * 5.2) * 18, cw2 = Math.sin(t * 5.2 - 1.3) * 26;
      ctx.fillStyle = "#DC2626";
      ctx.beginPath();
      ctx.moveTo(126, 184); ctx.lineTo(194, 184);
      ctx.bezierCurveTo(212 + cw1 * 0.5, 232, 232 + cw2, 274, 212 + cw2, 298);
      ctx.quadraticCurveTo(160 + cw1 * 0.4, 286, 106 + cw2 * 0.8, 298);
      ctx.bezierCurveTo(96 + cw1 * 0.4, 266, 110, 224, 126, 184);
      ctx.fill();
      ctx.fillStyle = "#EF4444";
      ctx.beginPath();
      ctx.moveTo(132, 186); ctx.lineTo(188, 186);
      ctx.bezierCurveTo(202 + cw1 * 0.4, 230, 218 + cw2 * 0.9, 270, 200 + cw2 * 0.9, 290);
      ctx.quadraticCurveTo(160 + cw1 * 0.3, 280, 118 + cw2 * 0.7, 290);
      ctx.closePath(); ctx.fill();
    }

    /* ===== CAUDA POR ESPÉCIE COM ONDA REAL 60FPS ===== */
    const tailFreq = ap?.tailFreq || ((excited > 0 || act === "dance" || st.petting > now) ? 11 : (modo === "treino" || modo === "corrida" ? 7.5 : 3.4));
    const tailAmp = ((excited > 0 || act === "dance") ? 24 : 15) * (ap?.tailAmp || 1);
    const w1 = Math.sin(t * tailFreq) * tailAmp, w2 = Math.sin(t * tailFreq - 1.1) * (tailAmp * 1.35), w3 = Math.sin(t * tailFreq - 2.1) * (tailAmp * 1.1);
    const tRootX = 128 - chubby * 14, tRootY = 252;
    if (especie === "panda") {
      /* Rabinho pompom fofo de Panda */
      ctx.fillStyle = "#1E293B";
      ctx.beginPath(); ctx.arc(tRootX - 10, tRootY + 6 + w1 * 0.12, 14, 0, Math.PI * 2); ctx.fill();
      pill(ctx, tRootX - 14, tRootY + 2 + w1 * 0.12, 7, 5, -0.3, "rgba(255,255,255,.25)");
    } else if (especie === "coala") {
      /* Rabinho fofinho discreto de Coala */
      ctx.fillStyle = pal.furDark;
      ctx.beginPath(); ctx.arc(tRootX - 6, tRootY + 8, 9, 0, Math.PI * 2); ctx.fill();
    } else if (especie === "leao") {
      /* Cauda longa dourada de Leão com tufo fofo marrom-âmbar na ponta! */
      const gmX = 76 + w1 * 0.5, gmY = 264 + w1 * 0.35;
      const guX = 52 + w2 * 0.65, guY = 204 + w2 * 0.45;
      const gtX = 72 + w3 * 0.75, gtY = 178 + w3 * 0.5;
      ctx.save(); ctx.lineCap = "round";
      ctx.strokeStyle = pal.furDark; ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(tRootX + 4, tRootY + 4); ctx.bezierCurveTo(gmX, gmY + 14, guX - 16, guY + 12, gtX, gtY + 2); ctx.stroke();
      ctx.strokeStyle = pal.fur; ctx.lineWidth = 11;
      ctx.beginPath(); ctx.moveTo(tRootX + 4, tRootY + 2); ctx.bezierCurveTo(gmX, gmY + 12, guX - 16, guY + 10, gtX, gtY); ctx.stroke();
      /* Tufo fofo na ponta da cauda do Leão */
      ctx.fillStyle = pal.mane || "#C2410C";
      ctx.beginPath(); ctx.ellipse(gtX + 4, gtY - 4, 15, 11, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = pal.maneLight || "#EA580C";
      ctx.beginPath(); ctx.ellipse(gtX + 2, gtY - 6, 9, 6, -0.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else {
      /* Cauda longa Bezier do Macaco */
      const tMidX = 68 + w1 * 0.5, tMidY = 258 + w1 * 0.45;
      const tUpX = 54 + w2 * 0.65, tUpY = 190 + w2 * 0.5;
      const tTipX = 82 + w3 * 0.75, tTipY = 174 + w3 * 0.55;
      ctx.save(); ctx.lineCap = "round";
      ctx.strokeStyle = pal.furDark; ctx.lineWidth = 17;
      ctx.beginPath(); ctx.moveTo(tRootX, tRootY + 2); ctx.bezierCurveTo(tMidX, tMidY + 18, tUpX - 24, tUpY + 14, tTipX, tTipY + 2); ctx.stroke();
      ctx.strokeStyle = pal.fur; ctx.lineWidth = 14;
      ctx.beginPath(); ctx.moveTo(tRootX, tRootY); ctx.bezierCurveTo(tMidX, tMidY + 15, tUpX - 24, tUpY + 12, tTipX, tTipY); ctx.stroke();
      ctx.strokeStyle = pal.rim; ctx.lineWidth = 4; ctx.globalAlpha = 0.4;
      ctx.beginPath(); ctx.moveTo(tRootX - 10, tRootY - 3); ctx.bezierCurveTo(tMidX + 4, tMidY + 6, tUpX - 18, tUpY + 5, tTipX - 4, tTipY - 2); ctx.stroke();
      ctx.restore();
    }

    /* ===== PERNAS & PÉS COM PESO E FLEXÃO DE JOELHO ===== */
    const limbPal = pal.limb ? Object.assign({}, pal, { fur: pal.limb, furDark: pal.limbDark || pal.limb, skin: pal.limb, skinShade: pal.limbDark || pal.limb }) : pal;
    const knee = ap?.kneeBend || 0;
    const legSpread = 22 + muscle * 10 + chubby * 8 + knee * 8;
    const legW = 20 + muscle * 7 + chubby * 6;
    const legH = Math.max(28, 46 - knee * 12);
    const runL = (modo === "corrida" ? Math.sin(t * 12) * 18 : (act === "dance" ? Math.sin(t * 11) * 7 : 0)) + (ap?.legKick ? ap.legKick * 22 : 0);
    const runR = -runL;
    ctx.fillStyle = limbPal.furDark;
    ctx.beginPath();
    ctx.roundRect(160 - legSpread - legW * 0.5 + runL * 0.4, 256 + knee * 6, legW, legH - Math.max(0, runL) * 0.7, legW * 0.45);
    ctx.roundRect(160 + legSpread - legW * 0.5 + runR * 0.4, 256 + knee * 6, legW, legH - Math.max(0, runR) * 0.7, legW * 0.45);
    ctx.fill();
    ctx.fillStyle = limbPal.fur;
    ctx.beginPath();
    ctx.roundRect(160 - legSpread - legW * 0.5 + runL * 0.4, 254 + knee * 6, legW - 2, legH - 1 - Math.max(0, runL) * 0.7, legW * 0.45);
    ctx.roundRect(160 + legSpread - legW * 0.5 + runR * 0.4, 254 + knee * 6, legW - 2, legH - 1 - Math.max(0, runR) * 0.7, legW * 0.45);
    ctx.fill();
    drawFoot(ctx, 160 - legSpread - 4 + runL * 0.5, 301 - Math.max(0, runL) * 0.7, -1, limbPal, runL * 0.015);
    drawFoot(ctx, 160 + legSpread + 4 + runR * 0.5, 301 - Math.max(0, runR) * 0.7, 1, limbPal, -runR * 0.015);

    /* ===== TRONCO PARAMÉTRICO ===== */
    const torsoW = 42 + muscle * 18 + chubby * 24 + (especie === "panda" ? 6 : 0);
    const torsoTopW = 36 + muscle * 24 + chubby * 10;
    const torsoH = 92 + chubby * 8;
    const torsoY = 180;
    const bodyGrad = ctx.createRadialGradient(148, 204, 12, 160, 228, torsoW * 1.48);
    bodyGrad.addColorStop(0, pal.furLight); bodyGrad.addColorStop(0.55, pal.fur); bodyGrad.addColorStop(1, pal.furDark);
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(160 - torsoTopW, torsoY + 18);
    ctx.bezierCurveTo(160 - torsoW * 1.15, torsoY + torsoH * 0.45, 160 - torsoW * 1.05, torsoY + torsoH, 160, torsoY + torsoH + 4);
    ctx.bezierCurveTo(160 + torsoW * 1.05, torsoY + torsoH, 160 + torsoW * 1.15, torsoY + torsoH * 0.45, 160 + torsoTopW, torsoY + 18);
    ctx.quadraticCurveTo(160, torsoY - 4, 160 - torsoTopW, torsoY + 18);
    ctx.fill();

    /* Faixa preta icônica nos ombros/peito do Panda! */
    if (especie === "panda") {
      ctx.fillStyle = "#111827";
      ctx.beginPath();
      ctx.ellipse(160, torsoY + 26, torsoTopW + 8, 20, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    /* Barriga / Peitoral */
    const bellyW = 28 + muscle * 16 + chubby * 19, bellyH = 40 + chubby * 10;
    ctx.fillStyle = pal.skin;
    ctx.beginPath(); ctx.ellipse(160, 230 + chubby * 6, bellyW, bellyH, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = pal.skinShade;
    ctx.beginPath(); ctx.ellipse(160, 256 + chubby * 10, bellyW * 0.82, bellyH * 0.32, 0, 0, Math.PI); ctx.fill();

    if (muscle > 0.35) {
      ctx.save(); ctx.strokeStyle = pal.furDark; ctx.globalAlpha = 0.32 * muscle; ctx.lineWidth = 3.2; ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(160 - 30 * muscle, 214); ctx.quadraticCurveTo(160 - 14 * muscle, 224, 160, 214);
      ctx.quadraticCurveTo(160 + 14 * muscle, 224, 160 + 30 * muscle, 214);
      ctx.moveTo(160, 216); ctx.lineTo(160, 256);
      ctx.moveTo(160 - 15 * muscle, 234); ctx.quadraticCurveTo(160, 238, 160 + 15 * muscle, 234);
      ctx.moveTo(160 - 13 * muscle, 248); ctx.quadraticCurveTo(160, 252, 160 + 13 * muscle, 248);
      ctx.stroke(); ctx.restore();
      pill(ctx, 144, 206, 16 * muscle, 7 * muscle, -0.15, "rgba(255,255,255,.48)");
      pill(ctx, 176, 206, 16 * muscle, 7 * muscle, 0.15, "rgba(255,255,255,.48)");
    } else if (chubby > 0.4) {
      pill(ctx, 144, 220, 18, 9, -0.3, "rgba(255,255,255,.45)");
    }

    if (roupa === "regata") {
      ctx.fillStyle = "#0EA5E9";
      ctx.beginPath(); ctx.roundRect(160 - torsoW * 0.88, 198, torsoW * 1.76, 66, 18); ctx.fill();
      ctx.fillStyle = "#38BDF8";
      ctx.beginPath(); ctx.roundRect(160 - 20, 216, 40, 10, 5); ctx.fill();
    } else if (roupa === "plumas") {
      ctx.fillStyle = "#D81B60";
      ctx.beginPath(); ctx.roundRect(160 - torsoW * 0.92, 242, torsoW * 1.84, 34, 12); ctx.fill();
      ctx.strokeStyle = "#FF80AB"; ctx.lineWidth = 4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(132, 256); ctx.lineTo(152, 266); ctx.moveTo(168, 256); ctx.lineTo(188, 266); ctx.stroke();
    }

    /* ===== BRAÇOS ARTICULADOS PARA TODAS AS 18+ ANIMAÇÕES ===== */
    const armThick = 15 + muscle * 11 + chubby * 5;
    const shL = [160 - torsoTopW + 4, 198], shR = [160 + torsoTopW - 4, 198];

    if (modo === "treino") {
      const lift = Math.sin(t * 4.8) * 20;
      const barY = 74 - lift;
      const eL = [shL[0] - 28, shL[1] - 32 - lift * 0.4], wL = [shL[0] - 22, barY + 6];
      const eR = [shR[0] + 28, shR[1] - 32 - lift * 0.4], wR = [shR[0] + 22, barY + 6];
      drawArm(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, pal, Math.max(muscle, 0.45), -1);
      drawArm(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, pal, Math.max(muscle, 0.45), 1);
      ctx.fillStyle = "#64748B"; ctx.beginPath(); ctx.roundRect(42, barY - 4, 236, 9, 4.5); ctx.fill();
      for (const side of [-1, 1]) {
        const bx = 160 + side * 88;
        ctx.fillStyle = "#334155"; ctx.beginPath(); ctx.roundRect(bx - 8, barY - 28, 16, 56, 6); ctx.fill();
        ctx.fillStyle = "#475569"; ctx.beginPath(); ctx.roundRect(bx + side * 12 - 6, barY - 21, 12, 42, 5); ctx.fill();
        pill(ctx, bx, barY - 18, 8, 14, 0, "rgba(255,255,255,.22)");
      }
      drawHand(ctx, wL[0], wL[1], 0, 14, pal, "fist", -1);
      drawHand(ctx, wR[0], wR[1], 0, 14, pal, "fist", 1);
    } else if (act === "chestBeat") {
      /* Batendo no peito alternadamente com ritmo forte! */
      const beatL = Math.sin(t * 18) > 0 ? 1 : 0, beatR = 1 - beatL;
      const eL = [shL[0] - 34 + beatL * 14, shL[1] + 12], wL = [148 - (1 - beatL) * 18, 212 - (1 - beatL) * 10];
      const eR = [shR[0] + 34 - beatR * 14, shR[1] + 12], wR = [172 + (1 - beatR) * 18, 212 - (1 - beatR) * 10];
      drawArm(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, pal, Math.max(muscle, 0.6), -1);
      drawArm(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, pal, Math.max(muscle, 0.6), 1);
      drawHand(ctx, wL[0], wL[1], 0.4, 15, pal, "fist", -1);
      drawHand(ctx, wR[0], wR[1], -0.4, 15, pal, "fist", 1);
    } else if (act === "juggle") {
      /* Malabarismo com 3 bananas em arco parabólico 60fps!! */
      const jL = Math.sin(t * 9) * 14, jR = -jL;
      const eL = [shL[0] - 28, shL[1] + 18], wL = [shL[0] - 38, shL[1] + 6 + jL];
      const eR = [shR[0] + 28, shR[1] + 18], wR = [shR[0] + 38, shR[1] + 6 + jR];
      drawArm(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, pal, muscle, -1);
      drawArm(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, pal, muscle, 1);
      drawHand(ctx, wL[0], wL[1], 0.5, 13, pal, "open", -1);
      drawHand(ctx, wR[0], wR[1], -0.5, 13, pal, "open", 1);
      for (let i = 0; i < 3; i++) {
        const ph = (t * 1.4 + i / 3) % 1;
        const bx = 92 + Math.sin(ph * Math.PI * 2) * 68;
        const by = 180 - Math.abs(Math.sin(ph * Math.PI * 2)) * 120;
        ctx.save(); ctx.translate(bx, by); ctx.rotate(t * 8 + i * 2);
        ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 8; ctx.lineCap = "round";
        ctx.beginPath(); ctx.arc(0, 0, 12, 0.3, Math.PI - 0.3); ctx.stroke();
        ctx.strokeStyle = "#FEF08A"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, -1, 10, 0.5, Math.PI - 0.5); ctx.stroke();
        ctx.restore();
      }
    } else if (act === "stretch") {
      /* Espreguiçando os dois braços pro alto */
      const up = stretchAmt;
      const eL = [shL[0] - 26, shL[1] - 24 * up], wL = [shL[0] - 20, shL[1] - 78 * up];
      const eR = [shR[0] + 26, shR[1] - 24 * up], wR = [shR[0] + 20, shR[1] - 78 * up];
      drawArm(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, pal, muscle, -1);
      drawArm(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, pal, muscle, 1);
      drawHand(ctx, wL[0], wL[1], -0.2, 14, pal, "open", -1);
      drawHand(ctx, wR[0], wR[1], 0.2, 14, pal, "open", 1);
    } else if (act === "dance") {
      /* Dancinha estilo Duolingo bombando os braços alternados! */
      const d = Math.sin(t * 11);
      const eL = [shL[0] - 34, shL[1] - 6 - d * 24], wL = [shL[0] - 42, shL[1] - 36 - d * 32];
      const eR = [shR[0] + 34, shR[1] - 6 + d * 24], wR = [shR[0] + 42, shR[1] - 36 + d * 32];
      drawArm(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, pal, muscle, -1);
      drawArm(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, pal, muscle, 1);
      drawHand(ctx, wL[0], wL[1], -0.3 + d * 0.3, 14, pal, "open", -1);
      drawHand(ctx, wR[0], wR[1], 0.3 + d * 0.3, 14, pal, "open", 1);
    } else if (muscle > 0.6 || modo === "festa" || act === "flex") {
      const pump = Math.sin(t * (excited > 0 ? 11 : 4.2)) * 9;
      const eL = [shL[0] - 46, shL[1] + 6 - pump * 0.4], wL = [shL[0] - 48, shL[1] - 46 - pump];
      const eR = [shR[0] + 46, shR[1] + 6 - pump * 0.4], wR = [shR[0] + 48, shR[1] - 46 - pump];
      drawArm(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, pal, Math.max(muscle, 0.8), -1);
      drawArm(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, pal, Math.max(muscle, 0.8), 1);
      drawHand(ctx, wL[0] + 4, wL[1], 0.35, 16, pal, "fist", -1);
      drawHand(ctx, wR[0] - 4, wR[1], -0.35, 16, pal, "fist", 1);
    } else if (modo === "agua") {
      const gulp = (Math.sin(t * 4.4) + 1) * 0.5;
      const eL = [shL[0] - 18, shL[1] + 24], wL = [148, 224 - gulp * 16];
      const eR = [shR[0] + 24, shR[1] + 20], wR = [184, 212 - gulp * 20];
      drawArm(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, pal, muscle, -1);
      drawArm(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, pal, muscle, 1);
      ctx.save(); ctx.translate(184, 194 - gulp * 22); ctx.rotate(-0.55 - gulp * 0.38);
      ctx.fillStyle = "#38BDF8"; ctx.beginPath(); ctx.roundRect(-14, -22, 28, 46, 10); ctx.fill();
      ctx.fillStyle = "#0284C7"; ctx.beginPath(); ctx.roundRect(-7, -30, 14, 10, 4); ctx.fill();
      /* Bolhinhas animadas dentro da garrafa! */
      ctx.fillStyle = "rgba(255,255,255,.75)";
      ctx.beginPath(); ctx.arc(-2, 10 - ((t * 28) % 24), 3, 0, Math.PI * 2); ctx.arc(5, 14 - ((t * 22 + 10) % 24), 2.2, 0, Math.PI * 2); ctx.fill();
      pill(ctx, -6, -4, 5, 22, 0, "rgba(255,255,255,.55)");
      ctx.restore();
      drawHand(ctx, wL[0], wL[1], 0.6, 13, pal, "open", -1);
      drawHand(ctx, wR[0], wR[1], -0.6, 13, pal, "open", 1);
    } else if (modo === "chef") {
      const stirX = Math.cos(t * 8) * 11, stirY = Math.sin(t * 8) * 5;
      const eL = [shL[0] - 24, shL[1] + 22], wL = [128, 226];
      const eR = [shR[0] + 22, shR[1] + 18], wR = [184 + stirX, 206 + stirY];
      drawArm(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, pal, muscle, -1);
      drawArm(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, pal, muscle, 1);
      ctx.strokeStyle = "#B45309"; ctx.lineWidth = 6; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(152 + stirX * 0.6, 228); ctx.lineTo(wR[0] + 4, wR[1] - 14); ctx.stroke();
      ctx.fillStyle = "#38BDF8"; ctx.beginPath(); ctx.arc(154, 228, 30, 0, Math.PI); ctx.fill();
      ctx.fillStyle = "#FEF3C7"; ctx.beginPath(); ctx.ellipse(154, 228, 29, 8, 0, 0, Math.PI * 2); ctx.fill();
      drawHand(ctx, wL[0], wL[1], 0.5, 13, pal, "open", -1);
      drawHand(ctx, wR[0], wR[1], -0.4, 13, pal, "fist", 1);
    } else if (modo === "corrida") {
      const sw = Math.sin(t * 12) * 26;
      const eL = [shL[0] - 22 - sw * 0.6, shL[1] + 18], wL = [shL[0] - 8 - sw, shL[1] + 2];
      const eR = [shR[0] + 22 + sw * 0.6, shR[1] + 18], wR = [shR[0] + 8 + sw, shR[1] + 2];
      drawArm(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, pal, muscle, -1);
      drawArm(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, pal, muscle, 1);
      drawHand(ctx, wL[0], wL[1], 0.3, 13, pal, "fist", -1);
      drawHand(ctx, wR[0], wR[1], -0.3, 13, pal, "fist", 1);
    } else if (ap && (ap.lArm != null || ap.rArm != null || ap.prop)) {
      /* Braços articulados de 2 ossos com flexão real de cotovelo! */
      const la = ap.lArm != null ? ap.lArm : -0.5;
      const ra = ap.rArm != null ? ap.rArm : -0.5;
      const lb = ap.lBend != null ? ap.lBend : (la < -1.1 ? -0.65 : 0.45);
      const rb = ap.rBend != null ? ap.rBend : (ra < -1.1 ? -0.65 : 0.45);
      const len1 = 33, len2 = 31;
      const eL = [shL[0] - Math.cos(la) * len1, shL[1] + Math.sin(la) * len1];
      const wL = [eL[0] - Math.cos(la + lb) * len2, eL[1] + Math.sin(la + lb) * len2];
      const eR = [shR[0] + Math.cos(ra) * len1, shR[1] + Math.sin(ra) * len1];
      const wR = [eR[0] + Math.cos(ra + rb) * len2, eR[1] + Math.sin(ra + rb) * len2];
      drawArm(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, limbPal, muscle, -1);
      drawArm(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, limbPal, muscle, 1);
      drawHand(ctx, wL[0], wL[1], (la + lb) * 0.3, 13.5, limbPal, ap.lHand || "open", -1);
      drawHand(ctx, wR[0], wR[1], -(ra + rb) * 0.3, 13.5, limbPal, ap.rHand || "open", 1);
      if (ap.prop) desenhaAdereco(ctx, ap.prop, wL, wR, t);
    } else {
      /* Postura Idle ÚNICA por espécie! */
      if (especie === "panda") {
        /* 🐼 Kung Fu Panda: guarda de artes marciais fluida com fluxo de Chi! */
        const flow = Math.sin(t * 2.8);
        const eL = [shL[0] - 24, shL[1] + 18 + flow * 5], wL = [shL[0] + 8, shL[1] + 14 - flow * 6];
        const eR = [shR[0] + 28, shR[1] + 12 - flow * 6], wR = [shR[0] + 44 + flow * 8, shR[1] - 10 + Math.cos(t * 2.8) * 8];
        drawArm(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, limbPal, muscle, -1);
        drawArm(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, limbPal, muscle, 1);
        drawHand(ctx, wL[0], wL[1], 0.3, 13.5, limbPal, "open", -1);
        drawHand(ctx, wR[0], wR[1], -0.4, 14, limbPal, "open", 1);
      } else if (especie === "leao") {
        /* 🦁 Rei Leão: postura majestosa, pata na cintura e porte real! */
        const sway = Math.sin(t * 2.4);
        const eL = [shL[0] - 32, shL[1] + 16], wL = [160 - torsoW * 0.78, 236];
        const eR = [shR[0] + 32, shR[1] + 16 + sway * 3], wR = [160 + torsoW * 0.78, 234 + sway * 3];
        drawArm(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, limbPal, Math.max(muscle, 0.35), -1);
        drawArm(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, limbPal, Math.max(muscle, 0.35), 1);
        drawHand(ctx, wL[0], wL[1], 0.7, 14, limbPal, "fist", -1);
        drawHand(ctx, wR[0], wR[1], -0.7, 14, limbPal, "fist", 1);
      } else if (especie === "coala") {
        /* 🐨 Coala: aconchegado segurando raminho de eucalipto! */
        const sway = Math.sin(t * 2.1);
        const eL = [shL[0] - 20, shL[1] + 22], wL = [142, 230 + sway * 3];
        const eR = [shR[0] + 22, shR[1] + 20], wR = [178, 224 - sway * 3];
        drawArm(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, limbPal, muscle, -1);
        drawArm(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, limbPal, muscle, 1);
        /* Raminho de eucalipto na pata do Coala */
        ctx.save(); ctx.translate(wR[0], wR[1] - 4); ctx.rotate(-0.35 + sway * 0.12);
        ctx.fillStyle = "#10B981"; ctx.beginPath(); ctx.ellipse(4, -12, 12, 7, -0.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#34D399"; ctx.beginPath(); ctx.ellipse(-5, -18, 9, 5, 0.4, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
        drawHand(ctx, wL[0], wL[1], 0.5, 13, limbPal, "open", -1);
        drawHand(ctx, wR[0], wR[1], -0.5, 13, limbPal, "open", 1);
      } else {
        /* 🐒 Macaco: animado, brincalhão e acenando com energia da selva! */
        const waveFreq = (act === "wave" || excited > 0) ? 13 : 4.2;
        const waveAmp = (act === "wave" || excited > 0) ? 16 : 8;
        const wave = Math.sin(t * waveFreq);
        const eL = [shL[0] - 26, shL[1] + 22 + breath * 2], wL = [160 - torsoW * 0.72, 240];
        const eR = [shR[0] + 28, shR[1] + 10 - wave * 5], wR = [shR[0] + 48 + wave * waveAmp, shR[1] - 26 - Math.abs(wave) * 9];
        drawArm(ctx, shL[0], shL[1], eL[0], eL[1], wL[0], wL[1], armThick, limbPal, muscle, -1);
        drawArm(ctx, shR[0], shR[1], eR[0], eR[1], wR[0], wR[1], armThick, limbPal, muscle, 1);
        drawHand(ctx, wL[0], wL[1], 0.9, 13, limbPal, "open", -1);
        drawHand(ctx, wR[0], wR[1], 0.35 + wave * 0.32, 14.5, limbPal, "open", 1);
      }
      if (modo === "financas") {
        const coinY = 178 - Math.abs(Math.sin(t * 4.2)) * 34;
        const spin = Math.max(0.18, Math.abs(Math.cos(t * 10)));
        ctx.save(); ctx.translate(226, coinY); ctx.scale(spin, 1);
        ctx.fillStyle = "#F59E0B"; ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FDE047"; ctx.beginPath(); ctx.arc(0, 0, 12.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#B45309"; ctx.font = "900 15px sans-serif"; ctx.textAlign = "center"; ctx.fillText("$", 0, 5.5);
        ctx.restore();
      }
    }

    /* Acessórios no pescoço */
    if (roupa === "cachecol") {
      ctx.fillStyle = "#58CC02"; ctx.beginPath(); ctx.roundRect(122, 174, 76, 18, 9); ctx.fill();
      ctx.fillStyle = "#46A302"; ctx.beginPath(); ctx.roundRect(124, 185, 72, 7, 4); ctx.fill();
      ctx.save(); ctx.translate(178, 184); ctx.rotate(Math.sin(t * 3.8 - 0.8) * 0.16);
      ctx.fillStyle = "#58CC02"; ctx.beginPath(); ctx.roundRect(-8, 0, 20, 36, 6); ctx.fill();
      ctx.fillStyle = "#89E219"; ctx.beginPath(); ctx.roundRect(-4, 6, 12, 18, 4); ctx.fill();
      ctx.restore();
    } else if (roupa === "medalha") {
      ctx.strokeStyle = "#7C3AED"; ctx.lineWidth = 10; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(132, 182); ctx.lineTo(160, 226); ctx.lineTo(188, 182); ctx.stroke();
      ctx.strokeStyle = "#FACC15"; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(132, 182); ctx.lineTo(160, 226); ctx.lineTo(188, 182); ctx.stroke();
      ctx.save(); ctx.translate(160, 226); ctx.rotate(Math.sin(t * 3.0 - 0.5) * 0.11);
      ctx.fillStyle = "#F59E0B"; ctx.beginPath(); ctx.arc(0, 14, 21, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#FDE047"; ctx.beginPath(); ctx.arc(0, 14, 16, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#D97706"; ctx.font = "900 20px sans-serif"; ctx.textAlign = "center"; ctx.fillText("1", 0, 21);
      pill(ctx, -6, 6, 8, 4, -0.5, "rgba(255,255,255,.78)");
      ctx.restore();
    } else if (roupa === "plumas") {
      const plumaSway = Math.sin(t * 3.2) * 3;
      ctx.fillStyle = "#FF80AB";
      for (let i = -3; i <= 3; i++) { ctx.beginPath(); ctx.ellipse(160 + i * 16, 188 + Math.abs(i) * 2.5 + plumaSway * (i * 0.15), 16, 13, i * 0.15, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = "#FF4081";
      for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.ellipse(160 + i * 16, 195 + Math.abs(i) * 2, 11, 7, 0, 0, Math.PI * 2); ctx.fill(); }
    } else if (roupa === "capa") {
      ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.arc(160, 184, 8, 0, Math.PI * 2); ctx.fill();
    }

    /* ===== CABEÇA HIERÁRQUICA + 4 ESPÉCIES + MICRO-EXPRESSÕES 60FPS ===== */
    const headTilt = Math.sin(t * 2.2) * 0.055 + (act === "dance" ? Math.sin(t * 11) * 0.11 : 0) + (act === "giggle" ? Math.sin(t * 16) * 0.08 : 0) + (modo === "agua" ? -0.1 : 0) + st.lookX * 0.08 + (ap?.headTilt || 0);
    const headBob = breath * 2.5 + (act === "giggle" ? Math.abs(Math.sin(t * 16)) * -4 : 0) + (ap?.headBob || 0);
    ctx.save();
    ctx.translate(160, 178 + headBob);
    ctx.rotate(headTilt);
    ctx.translate(-160, -178);

    const earWig = Math.sin(t * (st.petting > now ? 16 : 4.2) - 0.6) * (st.petting > now ? 0.18 : 0.08);
    if (especie === "leao") {
      /* Juba exuberante do Leão com 14 mechas fofas e balanço natural! */
      const maneSway = Math.sin(t * 3.5) * 0.04 + (act === "sacudir_juba" || act === "rugido_rei" ? Math.sin(t * 18) * 0.1 : 0);
      ctx.save(); ctx.translate(160, 116); ctx.rotate(maneSway);
      ctx.fillStyle = pal.mane || "#C2410C";
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        ctx.beginPath(); ctx.arc(Math.cos(a) * 68, Math.sin(a) * 64, 24, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = pal.maneLight || "#EA580C";
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2 + 0.15;
        ctx.beginPath(); ctx.arc(Math.cos(a) * 60, Math.sin(a) * 56, 18, 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(160 + side * 50, 68); ctx.rotate(side * earWig);
        ctx.fillStyle = pal.furDark; ctx.beginPath(); ctx.arc(0, 2, 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.fur; ctx.beginPath(); ctx.arc(0, 0, 16, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.earIn; ctx.beginPath(); ctx.arc(0, 1, 9, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    } else if (especie === "panda") {
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(160 + side * 52, 64); ctx.rotate(side * earWig);
        ctx.fillStyle = "#030712"; ctx.beginPath(); ctx.arc(0, 2, 24, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.arc(0, 0, 22, 0, Math.PI * 2); ctx.fill();
        pill(ctx, -side * 5, -7, 10, 5, -side * 0.4, "rgba(255,255,255,.22)");
        ctx.restore();
      }
    } else if (especie === "coala") {
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(160 + side * 66, 96); ctx.rotate(side * earWig * 1.1);
        ctx.fillStyle = pal.furDark; ctx.beginPath(); ctx.arc(0, 2, 34, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.fur; ctx.beginPath(); ctx.arc(0, 0, 31.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.arc(-side * 3, 2, 20, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.fur; ctx.beginPath(); ctx.arc(-side * 12, -2, 8, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    } else {
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(160 + side * 66, 118); ctx.rotate(side * earWig);
        ctx.fillStyle = pal.furDark; ctx.beginPath(); ctx.arc(0, 2, 23, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.fur; ctx.beginPath(); ctx.arc(0, 0, 21.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.earIn; ctx.beginPath(); ctx.arc(-side * 2, 1, 12.5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = pal.skinShade; ctx.beginPath(); ctx.arc(-side * 4, 3, 7, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }

    const headGrad = ctx.createRadialGradient(142, 90, 14, 160, 118, 78);
    headGrad.addColorStop(0, pal.furLight); headGrad.addColorStop(0.6, pal.fur); headGrad.addColorStop(1, pal.furDark);
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    if (especie === "panda") ctx.ellipse(160, 118, 72, 62, 0, 0, Math.PI * 2);
    else ctx.ellipse(160, 116, 67, 63, 0, 0, Math.PI * 2);
    ctx.fill();
    pill(ctx, 124, 76, 20, 9, -0.55, "rgba(255,255,255,.32)");

    if (especie === "panda") {
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(160 + side * 27, 118); ctx.rotate(side * -0.32);
        ctx.fillStyle = "#111827"; ctx.beginPath(); ctx.ellipse(0, 0, 23, 27, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    } else if (especie === "coala") {
      ctx.fillStyle = pal.skin;
      ctx.beginPath(); ctx.ellipse(160, 142, 42, 24, 0, 0, Math.PI * 2); ctx.fill();
    } else if (especie === "leao") {
      ctx.fillStyle = pal.skin;
      ctx.beginPath(); ctx.ellipse(160, 144, 44, 24, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#92400E"; ctx.lineWidth = 2.4; ctx.lineCap = "round"; ctx.globalAlpha = 0.55;
      for (const side of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(160 + side * 24, 140); ctx.lineTo(160 + side * 48, 136);
        ctx.moveTo(160 + side * 24, 146); ctx.lineTo(160 + side * 48, 148);
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
    } else {
      ctx.fillStyle = pal.skin;
      ctx.beginPath();
      ctx.ellipse(137, 112, 31, 32, -0.1, 0, Math.PI * 2);
      ctx.ellipse(183, 112, 31, 32, 0.1, 0, Math.PI * 2);
      ctx.ellipse(160, 142, 52, 31, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = pal.skinShade;
    ctx.beginPath(); ctx.ellipse(160, 164, 42, 9, 0, 0, Math.PI); ctx.fill();

    /* Bochechas que ficam mais rosadas com carinho/treino/felicidade */
    const blushA = (st.petting > now || modo === "treino" || act === "giggle") ? 0.62 : 0.36;
    pill(ctx, 118, 138, 17, 9.5, 0, `rgba(255,115,125,${blushA})`);
    pill(ctx, 202, 138, 17, 9.5, 0, `rgba(255,115,125,${blushA})`);

    const bCycle = (t + (st.seed || 0)) % 3.5;
    const blink = bCycle > 3.34 ? Math.sin(((bCycle - 3.34) / 0.16) * Math.PI) : 0;
    const isCool = (muscle > 0.65 || modo === "festa") && act !== "giggle" && act !== "stretch";
    const isHappyArc = excited > 0.25 || act === "giggle" || act === "stretch" || st.petting > now || ap?.eye === "happy";
    const isStarEyes = act === "dance" || act === "juggle" || ap?.eye === "star";

    for (const side of [-1, 1]) {
      const ex = 160 + side * 25, ey = 116;
      if (isHappyArc) {
        ctx.strokeStyle = especie === "panda" ? "#FFFFFF" : "#3E2110"; ctx.lineWidth = 5.5; ctx.lineCap = "round";
        ctx.beginPath(); ctx.arc(ex, ey + 4, 13, Math.PI * 1.15, Math.PI * 1.85); ctx.stroke();
      } else {
        ctx.save();
        ctx.beginPath(); ctx.ellipse(ex, ey, 16.5, 18.5, 0, 0, Math.PI * 2); ctx.clip();
        ctx.fillStyle = "#FFFFFF"; ctx.fillRect(ex - 20, ey - 22, 40, 44);
        const px = ex + st.lookX * 5.5 + (side * -1.2), py = ey + st.lookY * 4.5 + 1;
        ctx.fillStyle = "#3D2010"; ctx.beginPath(); ctx.ellipse(px, py, 10.5, 12, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#1E0F07"; ctx.beginPath(); ctx.ellipse(px, py + 0.5, 6.2, 7.2, 0, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = isStarEyes ? "#FDE047" : "#FFFFFF";
        ctx.beginPath(); ctx.arc(px + 3.8, py - 4.2, isStarEyes ? 4.4 : 3.6, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.arc(px - 3, py + 4, 1.8, 0, Math.PI * 2); ctx.fill();
        const coolLid = isCool ? (side === -1 ? 0.36 : 0.24) : (modo === "treino" || act === "chestBeat" ? 0.18 : 0);
        const lidDrop = Math.max(coolLid, blink);
        if (lidDrop > 0.01) {
          ctx.fillStyle = especie === "panda" ? "#111827" : pal.skin;
          const ly = ey - 20 + lidDrop * 40;
          ctx.fillRect(ex - 20, ey - 24, 40, lidDrop * 42);
          ctx.strokeStyle = "#3E2110"; ctx.lineWidth = 3.2;
          ctx.beginPath(); ctx.moveTo(ex - 18, ly); ctx.lineTo(ex + 18, ly); ctx.stroke();
        }
        ctx.restore();
      }
      ctx.strokeStyle = especie === "panda" ? "#111827" : pal.furDark; ctx.lineWidth = 4.5; ctx.lineCap = "round";
      ctx.beginPath();
      if (modo === "treino" || act === "chestBeat" || ap?.brow === "determined") { ctx.moveTo(ex - side * 12, ey - 20); ctx.lineTo(ex + side * 12, ey - 26); }
      else if (isCool && side === -1) { ctx.moveTo(ex - 12, ey - 23); ctx.quadraticCurveTo(ex, ey - 28, ex + 12, ey - 22); }
      else { ctx.moveTo(ex - 11, ey - 23 - excited * 4); ctx.quadraticCurveTo(ex, ey - 29 - excited * 5, ex + 11, ey - 23 - excited * 4); }
      ctx.stroke();
    }

    if (especie === "coala") {
      ctx.fillStyle = "#1E293B";
      ctx.beginPath(); ctx.ellipse(160, 128, 13.5, 18.5, 0, 0, Math.PI * 2); ctx.fill();
      pill(ctx, 155, 119, 6, 4, -0.4, "rgba(255,255,255,.45)");
    } else if (especie === "panda") {
      ctx.fillStyle = "#111827";
      ctx.beginPath(); ctx.ellipse(160, 134, 11, 7.5, 0, 0, Math.PI * 2); ctx.fill();
      pill(ctx, 157, 131.5, 5, 2.5, -0.2, "rgba(255,255,255,.35)");
    } else if (especie === "leao") {
      ctx.fillStyle = "#78350F";
      ctx.beginPath();
      ctx.moveTo(149, 130); ctx.quadraticCurveTo(160, 127, 171, 130);
      ctx.quadraticCurveTo(165, 141, 160, 142); ctx.quadraticCurveTo(155, 141, 149, 130);
      ctx.fill();
      pill(ctx, 157, 131, 5, 2.2, -0.2, "rgba(255,255,255,.35)");
    } else {
      ctx.fillStyle = pal.fur; ctx.beginPath(); ctx.ellipse(160, 134, 9, 5.5, 0, 0, Math.PI * 2); ctx.fill();
      pill(ctx, 158, 132.5, 5, 2.2, -0.2, "rgba(255,255,255,.35)");
    }

    if (modo === "treino") {
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.roundRect(142, 144, 36, 15, 7); ctx.fill();
      ctx.strokeStyle = pal.furDark; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.roundRect(142, 144, 36, 15, 7); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(144, 151.5); ctx.lineTo(176, 151.5); ctx.stroke();
    } else if (isCool) {
      ctx.strokeStyle = "#4E2A15"; ctx.lineWidth = 4; ctx.lineCap = "round";
      ctx.beginPath(); ctx.moveTo(146, 149); ctx.quadraticCurveTo(162, 156, 176, 145); ctx.stroke();
    } else {
      const talkOpen = (excited > 0 || act === "giggle" || act === "chestBeat") ? Math.abs(Math.sin(t * 16)) * 7 : 0;
      ctx.fillStyle = "#7F2A1F";
      ctx.beginPath();
      ctx.moveTo(141, 145); ctx.quadraticCurveTo(160, 147, 179, 145);
      ctx.quadraticCurveTo(175, 164 + talkOpen, 160, 164 + talkOpen);
      ctx.quadraticCurveTo(145, 164 + talkOpen, 141, 145); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.roundRect(146, 145.5, 28, 5, 2.5); ctx.fill();
      ctx.fillStyle = "#FB7185"; ctx.beginPath(); ctx.ellipse(160, 160 + talkOpen * 0.7, 11, 5, 0, 0, Math.PI * 2); ctx.fill();
    }

    /* Óculos */
    const oculos = modo === "financas" ? "rosa" : cfg.oculos;
    if (oculos !== "nenhum") {
      const frame = oculos === "rosa" ? "#FFFFFF" : oculos === "juliete" ? "#38BDF8" : "#111827";
      const lens = oculos === "rosa" ? "#D81B60" : oculos === "juliete" ? "#0284C7" : "#1E293B";
      for (const side of [-1, 1]) {
        ctx.save(); ctx.translate(160 + side * 28, 117); ctx.rotate(side * -0.14);
        ctx.fillStyle = frame; ctx.beginPath(); ctx.roundRect(-24, -14, 48, 28, 12); ctx.fill();
        ctx.fillStyle = lens; ctx.beginPath(); ctx.roundRect(-20, -10, 40, 20, 9); ctx.fill();
        pill(ctx, -6, -3, 14, 6, -0.4, "rgba(255,255,255,.38)");
        ctx.restore();
      }
      ctx.strokeStyle = frame; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.moveTo(153, 117); ctx.lineTo(167, 117); ctx.stroke();
    }

    /* Topete Verde Duo com física */
    const tuftSway = Math.sin(t * 4.8 - 0.9) * 0.15 - headTilt * 0.65;
    ctx.save(); ctx.translate(160, 58); ctx.rotate(tuftSway);
    ctx.fillStyle = pal.tuft;
    ctx.beginPath();
    ctx.moveTo(-22, 6); ctx.quadraticCurveTo(-24, -18, -4, -22); ctx.quadraticCurveTo(6, -38, 16, -24);
    ctx.quadraticCurveTo(30, -24, 24, 0); ctx.quadraticCurveTo(10, 16, -22, 6); ctx.fill();
    pill(ctx, -4, -12, 18, 7, -0.45, pal.tuftHi);
    ctx.restore();

    /* Acessórios de cabeça */
    const cab = modo === "treino" ? "faixa" : (modo === "chef" ? "chef" : cfg.cabeca);
    if (cab === "faixa") {
      ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.roundRect(96, 74, 128, 22, 9); ctx.fill();
      ctx.fillStyle = "#FFFFFF"; ctx.beginPath(); ctx.roundRect(98, 81, 124, 8, 4); ctx.fill();
    } else if (cab === "chef") {
      ctx.save(); ctx.translate(160, 56); ctx.rotate(Math.sin(t * 3.8 - 0.7) * 0.08);
      ctx.fillStyle = "#E2E8F0"; ctx.beginPath(); ctx.roundRect(-34, -12, 68, 22, 6); ctx.fill();
      ctx.fillStyle = "#FFFFFF";
      ctx.beginPath(); ctx.arc(-26, -22, 22, 0, Math.PI * 2); ctx.arc(0, -32, 26, 0, Math.PI * 2); ctx.arc(26, -22, 22, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (cab === "coroa") {
      ctx.save(); ctx.translate(160, 50); ctx.rotate(tuftSway * 0.7);
      ctx.fillStyle = "#FACC15";
      ctx.beginPath(); ctx.moveTo(-26, 8); ctx.lineTo(-30, -18); ctx.lineTo(-10, -4); ctx.lineTo(0, -24); ctx.lineTo(10, -4); ctx.lineTo(30, -18); ctx.lineTo(26, 8); ctx.closePath(); ctx.fill();
      ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.arc(0, -4, 4.5, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (cab === "bone") {
      ctx.fillStyle = "#2563EB";
      ctx.beginPath(); ctx.arc(160, 86, 56, Math.PI, 0); ctx.fill();
      ctx.fillStyle = "#1D4ED8";
      ctx.beginPath(); ctx.roundRect(102, 78, 134, 15, 7); ctx.fill();
    } else if (cab === "fone") {
      ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 10; ctx.lineCap = "round";
      ctx.beginPath(); ctx.arc(160, 114, 72, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
      for (const side of [-1, 1]) {
        ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.roundRect(160 + side * 66 - 10, 96, 20, 44, 10); ctx.fill();
        ctx.fillStyle = "#22D3EE"; ctx.beginPath(); ctx.roundRect(160 + side * 66 - 4, 106, 8, 24, 4); ctx.fill();
      }
    }

    ctx.restore(); /* fim cabeça */
    ctx.restore(); /* fim raiz corpo */

    /* Estrelas brilhantes ambiente quando Musculoso/Festa/Animado */
    if (muscle > 0.65 || modo === "festa" || excited > 0.2 || act === "dance") {
      const spCol = cfg.pele === "duo" ? "#C8F77C" : "#FDE047";
      for (const [sx, sy, sr, ph] of [[54, 88, 13, 0], [268, 96, 11, 1.5], [254, 248, 12, 3.0], [66, 224, 9, 4.2]]) {
        const pulse = 0.55 + 0.45 * Math.sin(t * 4.5 + ph);
        ctx.save(); ctx.translate(sx, sy - Math.sin(t * 2 + ph) * 4); ctx.scale(pulse, pulse);
        ctx.fillStyle = spCol;
        ctx.beginPath(); ctx.moveTo(0, -sr); ctx.quadraticCurveTo(0, 0, sr, 0); ctx.quadraticCurveTo(0, 0, 0, sr); ctx.quadraticCurveTo(0, 0, -sr, 0); ctx.quadraticCurveTo(0, 0, 0, -sr); ctx.fill();
        ctx.restore();
      }
    }

    /* Partículas nativas 60fps sobre o Zeca */
    stepAndDrawParticles(ctx, st, dt);
    ctx.restore();
  }

  /* ---- 5. LOOP ÚNICO 60FPS + INTERAÇÕES (COMBO, CARINHO, ARREMESSO) ---- */
  const palcos = new Set();
  let loopOn = false;
  function iniciaLoop() {
    if (loopOn) return;
    loopOn = true;
    const tick = now => {
      if (document.hidden || !palcos.size) { loopOn = false; return; }
      for (const p of palcos) {
        if (!p.cv.isConnected) { palcos.delete(p); continue; }
        const r = p.cv.getBoundingClientRect();
        if (r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth) renderZeca(p.cv, p.getModo(), p.st, now);
      }
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }
  document.addEventListener("visibilitychange", () => { if (!document.hidden && palcos.size) iniciaLoop(); });

  let lookReset = null;
  document.addEventListener("pointerdown", e => {
    for (const p of palcos) {
      const r = p.cv.getBoundingClientRect(); if (!r.width) continue;
      p.st.lookTX = Math.max(-1, Math.min(1, (e.clientX - (r.left + r.width / 2)) / 180));
      p.st.lookTY = Math.max(-1, Math.min(1, (e.clientY - (r.top + r.height / 2)) / 180));
    }
    clearTimeout(lookReset);
    lookReset = setTimeout(() => { for (const p of palcos) { p.st.lookTX = 0; p.st.lookTY = 0; } }, 1800);
  }, { passive: true });

  /* Micro-sons estilo Duolingo */
  let actx = null;
  function som(tipo) {
    if (calmo()) return;
    try {
      actx = actx || new (self.AudioContext || self.webkitAudioContext)();
      if (actx.state === "suspended") actx.resume();
      const t = actx.currentTime;
      const tone = (f1, f2, dur, vol = .07, wave = "sine", delay = 0) => {
        const o = actx.createOscillator(), g = actx.createGain();
        o.type = wave; o.frequency.setValueAtTime(f1, t + delay);
        if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + delay + dur);
        g.gain.setValueAtTime(vol, t + delay); g.gain.exponentialRampToValueAtTime(.001, t + delay + dur);
        o.connect(g); g.connect(actx.destination); o.start(t + delay); o.stop(t + delay + dur + .02);
      };
      if (tipo === "pop") tone(420, 760, .09, .06);
      else if (tipo === "agua") { tone(320, 540, .08, .06, "sine", 0); tone(460, 780, .1, .06, "sine", .09); }
      else if (tipo === "ding") { tone(523, 523, .12, .07, "triangle", 0); tone(659, 659, .12, .07, "triangle", .09); tone(784, 1046, .22, .08, "triangle", .18); }
      else if (tipo === "whoosh") { tone(240, 520, .18, .05, "sine", 0); tone(520, 220, .22, .04, "sine", .16); }
      else if (tipo === "riso") { tone(540, 720, .07, .06, "sine", 0); tone(620, 840, .08, .06, "sine", .08); }
    } catch {}
  }

  function newState() {
    return { py: 0, vy: 0, sq: 0, sqV: 0, lookX: 0, lookY: 0, lookTX: 0, lookTY: 0, excited: 0, petting: 0, act: null, actT: 0, actDur: 0, nextAuto: performance.now() / 1000 + 2.4, seed: Math.random() * 3, lastNow: performance.now(), parts: [], combo: 0, comboT: 0 };
  }

  function ligaInteracaoCanvas(cv, st) {
    let downY = 0, downX = 0, down = false;
    cv.addEventListener("pointerdown", e => { down = true; downX = e.clientX; downY = e.clientY; });
    cv.addEventListener("pointermove", e => {
      if (!down) return;
      if (Math.abs(e.clientX - downX) > 12) { st.petting = performance.now() + 700; }
    });
    cv.addEventListener("pointerup", e => {
      if (!down) return; down = false;
      const now = performance.now();
      if (downY - e.clientY > 24) {
        triggerAct(st, "backflip", 1.15); vibra([14, 24, 16]); som("whoosh"); spawnP(st, 160, 240, "star", 6); return;
      }
      st.combo = (now - st.comboT < 1100) ? st.combo + 1 : 1;
      st.comboT = now; st.excited = now + 1300;
      if (st.combo === 1) { st.vy = 520; st.sq = -0.14; vibra(12); som("riso"); spawnP(st, 160, 120, "star", 4); }
      else if (st.combo === 2) { triggerAct(st, "wave", 1.8); st.vy = 460; vibra(14); som("pop"); spawnP(st, 160, 110, "heart", 4); }
      else if (st.combo === 3) { triggerAct(st, "backflip", 1.15); vibra([16, 28, 18]); som("whoosh"); spawnP(st, 160, 150, "star", 8); }
      else { triggerAct(st, "dance", 3.4); vibra([16, 26, 16, 26, 20]); som("ding"); spawnP(st, 160, 100, "confetti", 14); st.combo = 0; }
    });
    cv.addEventListener("pointercancel", () => { down = false; });
  }

  /* ---- 6. CSS & MONTAGEM ---- */
  const css = `
#solto, .casa, #maisOlhar, .papear, .z48-palco-bar, .z48-aura { display: none !important; }
.canto .spot canvas:not(.z60-rive), #streak canvas:not(.z60-rive) { display: none !important; }
.canto .spot, #streak .spot { position: relative !important; display: flex !important; align-items: flex-end !important; justify-content: center !important; min-height: 150px !important; overflow: visible !important; }
canvas.z60-rive { width: 154px; height: 162px; display: block !important; cursor: pointer; touch-action: pan-y; -webkit-tap-highlight-color: transparent; }

.zduo-atalhos { display: flex !important; flex-wrap: wrap; justify-content: center; gap: 6px; padding: 6px 10px 12px; width: 100%; box-sizing: border-box; }
.zduo-atalhos button {
  flex-shrink: 0; padding: 8px 12px; border-radius: 99px;
  border: 1px solid var(--line); border-bottom: 3px solid var(--line);
  background: var(--soft); color: var(--fg);
  font-size: 12px; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 5px;
}
#streak .zduo-atalhos { grid-column: 1 / -1; order: 9; }
.zduo-atalhos button:active { transform: translateY(2px); }
.z60-stage { display: flex; align-items: center; justify-content: center; padding: 6px 12px 0; width: 100%; box-sizing: border-box; }

#zduo-peek {
  position: fixed; bottom: calc(86px + env(safe-area-inset-bottom));
  z-index: 9990; pointer-events: none;
  display: flex; align-items: flex-end; gap: 8px;
  transition: transform .48s cubic-bezier(.22, 1.38, .36, 1), opacity .24s ease;
  opacity: 0; will-change: transform, opacity;
}
#zduo-peek.dir { right: -4px; flex-direction: row-reverse; transform: translate3d(135%, 16px, 0); }
#zduo-peek.esq { left: -4px; flex-direction: row; transform: translate3d(-135%, 16px, 0); }
#zduo-peek.on.dir, #zduo-peek.on.esq { transform: translate3d(0, 0, 0); opacity: 1; }
.zduo-avatar { width: 152px; height: 160px; flex-shrink: 0; pointer-events: auto; cursor: pointer; }

.zduo-balao {
  pointer-events: none; max-width: min(225px, 55vw);
  padding: 12px 15px; border-radius: 20px;
  background: #1b2420; color: #f8fafc;
  border: 2px solid #58cc02; border-bottom: 5px solid #46a302;
  box-shadow: 0 12px 26px rgba(0,0,0,.34);
  font-size: 13.5px; font-weight: 800; line-height: 1.35;
  margin-bottom: 26px; position: relative;
}
:root[data-theme=light] .zduo-balao { background: #ffffff; color: #16241c; }
.zduo-balao small { display: block; font-size: 10px; font-weight: 900; color: #58cc02; text-transform: uppercase; letter-spacing: .6px; margin-bottom: 3px; }
.zduo-balao::after { content: ""; position: absolute; bottom: 18px; width: 12px; height: 12px; background: inherit; transform: rotate(45deg); }
#zduo-peek.dir .zduo-balao::after { right: -8px; border-top: 2px solid #58cc02; border-right: 2px solid #58cc02; }
#zduo-peek.esq .zduo-balao::after { left: -8px; border-bottom: 2px solid #58cc02; border-left: 2px solid #58cc02; }

#zduo-cipo { position: fixed; inset: 0 0 auto 0; height: 280px; z-index: 9991; pointer-events: none; overflow: visible; display: none; }
#zduo-cipo.on { display: block; }
#zduo-cipo-rig { position: absolute; top: 0; left: 0; width: 164px; height: 230px; transform-origin: 82px 0; pointer-events: auto; cursor: pointer; will-change: transform; }

#zecaStudioDlg { width: min(490px, 95vw); max-height: 88vh; padding: 0; border: 1px solid var(--line); background: var(--bg); color: var(--fg); border-radius: 28px; overflow: hidden; }
.zs-wrap { display: flex; flex-direction: column; max-height: 88vh; }
.zs-top { display: flex; align-items: center; justify-content: space-between; padding: 16px 18px 10px; border-bottom: 1px solid var(--line); }
.zs-top h2 { margin: 0; font-size: 18px; font-weight: 900; }
.zs-body { padding: 14px; overflow-y: auto; display: flex; flex-direction: column; gap: 10px; }
.zs-stage { height: 214px; border-radius: 22px; background: radial-gradient(circle at 50% 55%, rgba(88,204,2,.24), transparent 72%), var(--soft); display: flex; align-items: center; justify-content: center; border: 1px solid var(--line); }
.zs-stage canvas.z60-rive { width: 204px; height: 210px; }
.zs-grid { display: flex; gap: 6px; flex-wrap: wrap; }
.zs-btn { padding: 7px 11px; border-radius: 99px; border: 1px solid var(--line); background: var(--soft); color: var(--fg); font-size: 12px; font-weight: 800; cursor: pointer; }
.zs-btn.on { background: #58cc02; color: #062100; border-color: transparent; }
`;
  document.head.append(Object.assign(document.createElement("style"), { id: "zduo-style", textContent: css }));

  function fixaNosPalcos() {
    /* o cartão do topo é montado por renderMacaco (macaco.js), que só monta se ele estiver vazio: mexer antes disso trava a abertura do app */
    const alvos = [...document.querySelectorAll(".canto .spot, #streak .spot, #streak .stage, #streak .pet, #streak .z60-stage")];
    for (const el of alvos) {
      if (el.querySelector("canvas.z60-rive")) continue;
      const cv = document.createElement("canvas"); cv.className = "z60-rive";
      const st = newState();
      const getModo = () => el.closest("#v-treino") ? "treino" : el.closest("#v-fin") ? "financas" : "oi";
      ligaInteracaoCanvas(cv, st);
      el.appendChild(cv);
      palcos.add({ cv, getModo, st });
      iniciaLoop();
    }
  }

  const FALAS = {
    agua: ["Hidratação em dia! Mandou bem demais 💧", "Glub glub! Seu corpo agradece esse copo!", "Mais água, mais energia! Continua assim!"],
    comida: ["Refeição anotada! Disciplina nos macros 🍽️", "Boa escolha! Cada refeição constrói sua evolução!"],
    chef: ["Chef Zeca na área! Bora cozinhar algo top 👨‍🍳", "Que cheirinho bom! Registra na dieta depois!"],
    treino: ["Hora de ficar monstro! Postura primeiro 💪", "Bora treinar! Cada série te deixa mais forte! 🔥"],
    corrida: ["Bora correr! Ritmo firme e respiração leve 🏃", "Cada quilômetro conta! Tô correndo com você!"],
    financas: ["Olho no saldo! Disciplina no bolso também 💰", "Estilo e controle financeiro! Mandou bem! ✨"],
    festa: ["É ISSO AÍ!! Nível #1 desbloqueado! 🏆🔥", "Meta esmagada! Orgulho de você! 🎉"],
    oi: ["E aí! Passando só pra ver se tá tudo no foco 👀", "Juntos somos mais fortes! Bora evoluir hoje!"]
  };
  const TITULOS = { agua: "Hidratação", comida: "Dieta", chef: "Chef Zeca · Recipy", treino: "Treino", corrida: "Corrida", financas: "Finanças", festa: "Conquista #1", oi: "Zeca" };

  let peekEl = null, peekTimer = null, peekModo = "oi", peekSt = newState();
  function mostra(modo = "oi", texto = "", lado = null, ms = 4400) {
    if (!peekEl) {
      peekEl = document.createElement("div"); peekEl.id = "zduo-peek";
      peekEl.innerHTML = `<div class="zduo-avatar"><canvas class="z60-rive"></canvas></div><div class="zduo-balao"><small></small><span></span></div>`;
      document.body.appendChild(peekEl);
      const cv = peekEl.querySelector("canvas");
      ligaInteracaoCanvas(cv, peekSt);
      palcos.add({ cv, getModo: () => peekModo, st: peekSt });
    }
    peekModo = modo;
    peekSt.act = null; peekSt.excited = performance.now() + 900;
    const lista = FALAS[modo] || FALAS.oi;
    const msg = texto || lista[Math.floor(Math.random() * lista.length)];
    peekEl.className = lado || (Math.random() < .5 ? "dir" : "esq");
    peekEl.querySelector(".zduo-balao small").textContent = TITULOS[modo] || "Zeca";
    peekEl.querySelector(".zduo-balao span").textContent = msg;
    som(modo === "agua" ? "agua" : modo === "festa" || modo === "chef" ? "ding" : "pop");
    iniciaLoop();
    requestAnimationFrame(() => peekEl.classList.add("on"));
    clearTimeout(peekTimer);
    peekTimer = setTimeout(() => peekEl?.classList.remove("on"), ms);
  }

  let cipoEl = null, cipoBusy = false, cipoSt = newState();
  function passaCipo() {
    if (calmo() || cipoBusy || document.hidden) return;
    cipoBusy = true; som("whoosh");
    if (!cipoEl) {
      cipoEl = document.createElement("div"); cipoEl.id = "zduo-cipo";
      cipoEl.innerHTML = `<div id="zduo-cipo-rig"><svg viewBox="0 0 160 80" width="160" height="80" style="display:block;margin-bottom:-28px"><path d="M80 0 Q72 40 80 80" stroke="#4D7C0F" stroke-width="7" fill="none" stroke-linecap="round"/><ellipse cx="68" cy="24" rx="10" ry="5" transform="rotate(-28 68 24)" fill="#65A30D"/><ellipse cx="92" cy="52" rx="10" ry="5" transform="rotate(25 92 52)" fill="#84CC16"/></svg><canvas class="z60-rive" style="margin:0 auto"></canvas></div>`;
      document.body.appendChild(cipoEl);
      palcos.add({ cv: cipoEl.querySelector("canvas"), getModo: () => "oi", st: cipoSt });
    }
    const rig = cipoEl.querySelector("#zduo-cipo-rig");
    triggerAct(cipoSt, "wave", 3.2);
    cipoEl.classList.add("on");
    iniciaLoop();
    rig.onclick = () => { vibra(16); som("ding"); mostra("festa", "Haha! Me pegou no cipó! 🌿🐒", "dir", 4000); };
    const t0 = performance.now(), dur = 3100, W = innerWidth;
    const voo = now => {
      const p = (now - t0) / dur;
      if (p >= 1) { cipoEl.classList.remove("on"); cipoBusy = false; return; }
      const x = -164 + p * (W + 328), y = Math.sin(p * Math.PI) * 62 - 14, ang = Math.cos(p * Math.PI) * 26;
      rig.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0) rotate(${ang.toFixed(1)}deg)`;
      requestAnimationFrame(voo);
    };
    requestAnimationFrame(voo);
  }

  let studioDlg = null, studioSt = null, studioModo = "oi", studioCat = "exclusivas";
  function abreStudio() {
    if (!studioDlg) {
      studioDlg = document.createElement("dialog"); studioDlg.id = "zecaStudioDlg";
      studioDlg.innerHTML = `<div class="zs-wrap"><div class="zs-top"><h2>🐾 Estúdio do Mascote</h2><button type="button" class="rcp-x" id="zsFechar">✕</button></div><div class="zs-body"></div></div>`;
      document.body.appendChild(studioDlg);
      studioDlg.querySelector("#zsFechar").onclick = () => studioDlg.close();
      studioDlg.addEventListener("click", e => { if (e.target === studioDlg) studioDlg.close(); });
    }
    const renderStudio = () => {
      const cfg = loadCfg(), body = studioDlg.querySelector(".zs-body");
      const sp = cfg.especie || "macaco";
      const spList = self.ZecaAnims ? self.ZecaAnims.forSpecies(sp) : [];
      const catList = spList.filter(a => a.cat === studioCat);
      const cats = self.ZecaAnims ? self.ZecaAnims.CATS : [];
      body.innerHTML = `
        <div class="zs-stage"><canvas class="z60-rive"></canvas></div>
        <b style="font-size:11px;opacity:.8">SEU COMPANHEIRO</b>
        <div class="zs-grid">${Object.entries(SPECIES_META).map(([k, m]) => `<button type="button" class="zs-btn ${sp===k?"on":""}" data-sp="${k}">${m.emoji} ${m.label}</button>`).join("")}</div>
        <b style="font-size:11px;opacity:.8">AÇÕES & REAÇÕES</b>
        <div style="display:flex;gap:6px;overflow-x:auto;padding-bottom:4px;margin-bottom:6px">${cats.map(c => `<button type="button" class="zs-btn ${studioCat===c.id?"on":""}" style="white-space:nowrap;flex:0 0 auto;padding:6px 10px" data-cat="${c.id}">${c.label}</button>`).join("")}</div>
        <div class="zs-grid" style="max-height:142px;overflow-y:auto;padding-right:2px">${catList.map(a => `<button type="button" class="zs-btn" data-act="${a.id}">${a.icon} ${a.name}</button>`).join("")}</div>
        <b style="font-size:11px;opacity:.8">EVOLUÇÃO DO CORPO</b>
        <div class="zs-grid">${[["auto","✨ Auto"],["magro","🏃 Magrinho"],["atletico","⚡ Atlético"],["musculoso","💪 Musculoso #1"],["gordinho","🍔 Gordinho"]].map(([k,l]) => `<button type="button" class="zs-btn ${cfg.corpo===k?"on":""}" data-k="corpo" data-v="${k}">${l}</button>`).join("")}</div>
        <b style="font-size:11px;opacity:.8">COR / PELAGEM</b>
        <div class="zs-grid">${[["duo","Original"],["verde","Verde"],["chocolate","Chocolate"],["caramelo","Caramelo"],["cesar","César"],["lendario","⚡ Lendário"],["neon","💜 Neon"]].map(([k,l]) => `<button type="button" class="zs-btn ${cfg.pele===k?"on":""}" data-k="pele" data-v="${k}">${l}</button>`).join("")}</div>
        <b style="font-size:11px;opacity:.8">CABEÇA & ÓCULOS</b>
        <div class="zs-grid">
          ${[["topete","Topete"],["faixa","Faixa"],["chef","Chef"],["coroa","👑 Coroa"],["bone","🧢 Boné"],["fone","🎧 Fone"]].map(([k,l]) => `<button type="button" class="zs-btn ${cfg.cabeca===k?"on":""}" data-k="cabeca" data-v="${k}">${l}</button>`).join("")}
          ${[["nenhum","Sem óculos"],["rosa","🕶️ Rosa"],["escuro","🕶️ Boss"],["juliete","🕶️ Juliete"]].map(([k,l]) => `<button type="button" class="zs-btn ${cfg.oculos===k?"on":""}" data-k="oculos" data-v="${k}">${l}</button>`).join("")}
        </div>
        <b style="font-size:11px;opacity:.8">ROUPA / ACESSÓRIO</b>
        <div class="zs-grid">${[["cachecol","Cachecol"],["medalha","🏅 Medalha #1"],["capa","🦸 Capa Herói"],["plumas","🎀 Boa Rosa"],["regata","🎽 Regata"],["nenhum","Natural"]].map(([k,l]) => `<button type="button" class="zs-btn ${cfg.roupa===k?"on":""}" data-k="roupa" data-v="${k}">${l}</button>`).join("")}</div>
        <div style="margin-top:8px;display:flex;gap:8px">
          <button type="button" class="zs-btn" id="zsRandAnim" style="flex:1">🎲 Surpresa</button>
          <button type="button" class="zs-btn" id="zsOnboard" style="flex:1">🚀 Configurar do Início</button>
        </div>
      `;
      const cv = body.querySelector("canvas");
      studioSt = newState();
      ligaInteracaoCanvas(cv, studioSt);
      palcos.add({ cv, getModo: () => studioModo, st: studioSt });
      iniciaLoop();
      body.querySelectorAll("[data-sp]").forEach(b => b.onclick = () => {
        const c = loadCfg();
        c.especie = b.dataset.sp;
        c.pele = "duo";
        c.nome = SPECIES_META[c.especie]?.defNome || "Zeca";
        saveCfg(c); studioModo = "oi"; vibra(16); som("ding"); renderStudio();
      });
      body.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => { studioCat = b.dataset.cat; renderStudio(); });
      body.querySelectorAll("[data-act]").forEach(b => b.onclick = () => {
        studioModo = "oi";
        triggerAct(studioSt, b.dataset.act, 2.6);
        vibra(14); som("pop");
      });
      body.querySelectorAll("[data-k]").forEach(b => b.onclick = () => { const c = loadCfg(); c[b.dataset.k] = b.dataset.v; saveCfg(c); studioModo = "oi"; renderStudio(); });
      const btnRand = body.querySelector("#zsRandAnim");
      if (btnRand) btnRand.onclick = () => {
        const rnd = self.ZecaAnims?.randomFor(loadCfg().especie || "macaco");
        if (rnd) { studioModo = "oi"; triggerAct(studioSt, rnd.id, rnd.dur || 2.5); vibra(14); som("ding"); }
      };
      const btnOb = body.querySelector("#zsOnboard");
      if (btnOb) btnOb.onclick = () => { studioDlg.close(); self.ZECA_ONBOARD?.open?.(true); };
    };
    renderStudio();
    if (!studioDlg.open) studioDlg.showModal();
  }

  function limpaESubstitui() {
    fixaNosPalcos();
    const streak = document.getElementById("streak");
    if (streak?.querySelector(".spot") && !streak.querySelector(".zduo-atalhos")) {
      document.querySelectorAll(".zduo-atalhos").forEach(n => n.remove());
      const bar = document.createElement("div");
      bar.className = "zduo-atalhos";
      bar.innerHTML = `<button type="button" data-zd="studio">🐾 Mascote</button>`
        + `<button type="button" data-zd="recipy">📖 Recipy</button>`
        + `<button type="button" data-zd="cipo">🌿 Cipó</button>`
        + `<button type="button" data-zd="agua">💧 +Água</button>`;
      streak.appendChild(bar);
      bar.onclick = e => {
        const b = e.target.closest("[data-zd]"); if (!b) return;
        vibra(10);
        if (b.dataset.zd === "studio") abreStudio();
        else if (b.dataset.zd === "recipy") self.RECIPY?.abre?.();
        else if (b.dataset.zd === "cipo") passaCipo();
        else if (b.dataset.zd === "agua") document.querySelector("#water .b, #water button")?.click();
      };
    }
    const aj = document.querySelector("#v-meta .z48-versao");
    if (aj) aj.textContent = "🐾 Zeca v66";
  }

  const obs = new MutationObserver(() => { fixaNosPalcos(); const s = document.getElementById("streak"); if (s?.querySelector(".spot") && !s.querySelector(".zduo-atalhos")) limpaESubstitui(); });
  if (document.body) obs.observe(document.body, { childList: true, subtree: true });

  document.addEventListener("click", e => {
    const btn = e.target.closest("button"); if (!btn) return;
    if (btn.closest("#water")) { mostra("agua", "", "dir", 3800); return; }
    if (btn.id === "send") { mostra("comida", "", "esq", 3800); return; }
    if (btn.id === "rcpRegDieta") { mostra("festa", "Receita registrada na dieta! Chef aprova 👨‍🍳🔥", "dir", 4400); return; }
    if (btn.matches(".doDia .comeca")) { mostra("treino", "Bora destruir esse treino! 💪🔥", "dir", 4000); return; }
    if (btn.closest("#treinoTabs") && /corrida/i.test(btn.textContent || "")) { mostra("corrida", "", "dir", 3600); return; }
    if (btn.closest("#v-treino") && /feito|conclu|ok|✓/i.test(btn.textContent || "")) { mostra("treino", "Série concluída! Mais uma pra conta 💪", "esq", 3400); }
  }, { passive: true });

  if (typeof show === "function") {
    const showOrig = show;
    show = function (...a) { const r = showOrig(...a); limpaESubstitui(); return r; };
  }

  const ligaRecipy = () => {
    if (self.RECIPY?.abre && !self.RECIPY._duo) {
      const orig = self.RECIPY.abre;
      self.RECIPY.abre = function () { orig(); mostra("chef", "", "dir", 3800); };
      self.RECIPY._duo = true;
    }
  };

  const init = () => { limpaESubstitui(); ligaRecipy(); };
  if (typeof self.afterReady === "function") {
    const prev = self.afterReady;
    self.afterReady = function () { prev(); requestAnimationFrame(init); };
  }
  if (document.readyState !== "loading") requestAnimationFrame(init);
  else document.addEventListener("DOMContentLoaded", () => requestAnimationFrame(init));

  self.ZECA_DUO = { mostra, passaCipo, abreStudio, loadCfg, saveCfg, renderZeca, newState, palcos, iniciaLoop, triggerAct, SPECIES_META };
})();
