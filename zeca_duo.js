/* ---------- Zeca v61 · ULTRA Rive-Grade Duolingo Engine (60fps) ----------
 * State Machine com 18+ animações vivas (mortal 360°, dança, malabarismo, bater no peito, espreguiçar,
 * olhar em volta, corrida com speed-lines, supino/barra com suor, chef com vapor, água com bolhas,
 * moeda 3D, capa de herói esvoaçante, carinho/cócegas, combo de toques) + partículas nativas em Canvas 60fps! */
(() => {
  const menos = matchMedia("(prefers-reduced-motion:reduce)");
  const calmo = () => (typeof calm === "function" && calm()) || menos.matches;
  const vibra = (ms = 12) => { if (!calmo() && navigator.vibrate) try { navigator.vibrate(ms); } catch {} };

  /* Desliga 100% o motor 3D antigo */
  if (typeof FOGO !== "undefined") { FOGO.abre = () => Promise.resolve(null); FOGO.vivos?.clear?.(); }

  /* ---- 1. PERSONALIZAÇÃO ULTRA, 4 ESPÉCIES & EVOLUÇÃO ---- */
  const KEY_CFG = "zeca_rive_v61";
  const DEF_CFG = { especie: "macaco", nome: "Zeca", corpo: "auto", pele: "duo", cabeca: "topete", roupa: "cachecol", oculos: "nenhum" };
  const SPECIES_META = {
    macaco: { ele: ["Macaco", "Zeca", "Ágil, esperto e sempre no corre."], ela: ["Macaca", "Zara", "Ágil, esperta e sempre no corre."], emoji: "🐒" },
    panda:  { ele: ["Panda", "Pipo", "Calmo, pesado e difícil de derrubar."], ela: ["Panda", "Mei", "Calma, firme e difícil de derrubar."], emoji: "🐼" },
    coala:  { ele: ["Coala", "Kiko", "Na dele, sem pressa e sem falhar."], ela: ["Coala", "Kika", "Na dela, sem pressa e sem falhar."], emoji: "🐨" },
    leao:   { ele: ["Leão", "Léo", "Confiante, vaidoso e rei do salão."], ela: ["Leoa", "Léa", "Confiante, vaidosa e rainha do salão."], emoji: "🦁" }
  };
  const ehEla = cfg => { try { return self.ZecaVida.ela(cfg); } catch { return cfg?.genero === "f"; } };
  for (const m of Object.values(SPECIES_META)) ["label", "defNome", "desc"].forEach((k, i) => Object.defineProperty(m, k, { get: () => m[ehEla(loadCfg()) ? "ela" : "ele"][i] }));
  const nomePadrao = n => !n || Object.values(SPECIES_META).some(m => m.ele[1] === n || m.ela[1] === n);
  /* mudou de versão: o nome de fábrica acompanha; nome escolhido pela pessoa fica */
  function acertaNome() { const c = loadCfg(), m = SPECIES_META[c.especie] || SPECIES_META.macaco; if (nomePadrao(c.nome) && c.nome !== m.defNome) { c.nome = m.defNome; saveCfg(c); } }
  let cfgCru = null, cfgLido = null;             // só relê quando muda: isto é pedido a cada quadro
  const loadCfg = () => {
    try {
      const raw = localStorage.getItem(KEY_CFG) || localStorage.getItem("zeca_rive_v60") || "{}";
      if (raw !== cfgCru || !cfgLido) { cfgLido = Object.assign({}, DEF_CFG, JSON.parse(raw)); cfgCru = raw; if (cfgLido.especie === "lagartixa") cfgLido.especie = "leao"; }
      return { ...cfgLido };
    } catch { return { ...DEF_CFG }; }
  };
  const saveCfg = c => { try { localStorage.setItem(KEY_CFG, JSON.stringify(c)); } catch {} try { if (ready && c.nome && xt().nome !== c.nome) saveXt(x => { x.nome = c.nome; }); } catch {} };

  const PALETAS = {
    duo:       { fur: "#855339", furDark: "#5C3626", furLight: "#A3704F", rim: "#C9966F", skin: "#E3B68C", skinShade: "#BD8A62", earIn: "#A86E4F", cheek: "#C9664C", tuft: "#3E241B", tuftHi: "#6E4431" },
    verde:     { fur: "#4F8A3C", furDark: "#33602A", furLight: "#74AC55", rim: "#A8CF7E", skin: "#CFDCA0", skinShade: "#A3B673", earIn: "#86A05A", cheek: "#C9664C", tuft: "#24421F", tuftHi: "#4B7A37" },
    chocolate: { fur: "#5E3A29", furDark: "#3E251A", furLight: "#7E523B", rim: "#A87A5C", skin: "#CFA07A", skinShade: "#A67852", earIn: "#8A5C42", cheek: "#B0583F", tuft: "#1F1310", tuftHi: "#4A2E24" },
    caramelo:  { fur: "#B87A3E", furDark: "#865324", furLight: "#D09A5E", rim: "#E6BF8A", skin: "#F0D0A4", skinShade: "#CBA06E", earIn: "#BD8450", cheek: "#C9664C", tuft: "#6B3A17", tuftHi: "#9C602E" },
    cesar:     { fur: "#45434A", furDark: "#2C2A30", furLight: "#646169", rim: "#8E8A92", skin: "#C2A48C", skinShade: "#977A64", earIn: "#75604F", cheek: "#A85C4C", tuft: "#17161A", tuftHi: "#3F3D45" },
    lendario:  { fur: "#C2902F", furDark: "#8A611A", furLight: "#E0B556", rim: "#F2D98E", skin: "#F3DFAE", skinShade: "#CDAE70", earIn: "#B78A3E", cheek: "#C9664C", tuft: "#4A3212", tuftHi: "#8A6424" },
    neon:      { fur: "#5B4596", furDark: "#3C2C6B", furLight: "#7D67B8", rim: "#AC9BDB", skin: "#D8CBE8", skinShade: "#A897C4", earIn: "#8672AC", cheek: "#B0588C", tuft: "#1E7F92", tuftHi: "#4FB3C4" }
  };
  const SPECIES_PAL = {
    panda: { fur: "#EDE7DB", furDark: "#B9B1A8", furLight: "#FAF6EE", rim: "#FFFFFF", skin: "#FAF6EE", skinShade: "#CFC7BB", earIn: "#17191F", cheek: "#C9664C", tuft: "#2B2E37", tuftHi: "#4A4E5B", limb: "#31343E", limbDark: "#1D1F26", mao: "#454956", maoS: "#262931", traco: "#0F1014", risco: "#2A2226", sobr: "#23252D", nariz: "#1D1F26" },
    coala: { fur: "#8792A3", furDark: "#5F697B", furLight: "#A7B0BE", rim: "#C4CBD5", skin: "#D9D3C8", skinShade: "#ABA59C", earIn: "#C9A7A0", cheek: "#C9664C", tuft: "#5F697B", tuftHi: "#A7B0BE", mao: "#98A2B1", maoS: "#667083", traco: "#23262F", sobr: "#4A5263" },
    leao:  { fur: "#D69A4A", furDark: "#A26C2C", furLight: "#E8B56C", rim: "#F2D09A", skin: "#F1DDB6", skinShade: "#CDAE7C", earIn: "#8E5530", cheek: "#C9664C", tuft: "#5A2B1A", tuftHi: "#8A4A2A", mane: "#4E2417", maneLight: "#7C3E24", mao: "#DDA75C", maoS: "#A06C30", traco: "#2B1510", nariz: "#5A2A24" }
  };
  /* outra cor num bicho que não é o macaco: muda o pelo e guarda o que faz dele panda, leão ou coala */
  const feitas = {};
  function pintado(sp, c) {
    const b = SPECIES_PAL[sp]; if (!c) return b;
    return feitas[sp + c.fur] ||= sp === "panda" ? { ...b, limb: c.fur, limbDark: c.furDark, mao: c.furLight, maoS: c.furDark, earIn: c.furDark, palpebra: c.furLight, lidLo: c.fur, sobr: c.fur }
      : { ...b, fur: c.fur, furDark: c.furDark, furLight: c.furLight, mao: c.furLight, maoS: c.furDark, palpebra: c.furLight, lidLo: c.fur, ...(sp === "leao" ? { mane: c.tuft === "#58CC02" ? "#6B2F14" : c.furDark, maneLight: c.tuft } : {}) };
  }
  function getPal(cfg) {
    const sp = cfg.especie || "macaco";
    if (sp !== "macaco" && (cfg.pele === "duo" || !cfg.pele)) return SPECIES_PAL[sp] || PALETAS.duo;
    if (sp !== "macaco") return pintado(sp, PALETAS[cfg.pele]);
    return PALETAS[cfg.pele] || PALETAS.duo;
  }

  /* corpo: idade da pessoa, treino, comida e água (zeca_vida.js). Nada disso se escolhe à mão: é conquistado */
  let formaMemo = null, formaT = -1e9;
  function shapeParams(cfg = loadCfg()) {
    if (cfg.forma) return cfg.forma.fem === undefined ? { ...cfg.forma, fem: ehEla(cfg) } : cfg.forma;
    const n = performance.now(); if (!formaMemo || n - formaT > 4000) { formaT = n; try { formaMemo = self.ZecaVida.forma(evoState()); } catch { formaMemo = { muscle: 0, chubby: 0, g: .45, fem: ehEla(cfg) }; } }
    return formaMemo;
  }
  const corpoNovo = () => { formaT = -1e9; try { if (ready) acertaNome(); } catch {} };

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
        type, x: x + (type === "ring" ? 0 : (Math.random() - .5) * 18), y: y + (type === "ring" ? 0 : (Math.random() - .5) * 10),
        vx: type === "ring" ? 0 : type === "steam" || type === "note" || type === "heart" || type === "zzz" ? (Math.random() - .5) * 24 : Math.cos(ang) * spd,
        vy: type === "ring" ? 0 : type === "folha" ? 26 + Math.random() * 20 : type === "steam" || type === "note" || type === "heart" || type === "zzz" ? -38 - Math.random() * 34 : (type === "dust" ? -18 - Math.random() * 24 : -50 - Math.random() * 80),
        life: 0, max: type === "folha" ? 2.2 : type === "zzz" ? 1.7 : type === "confetti" ? 1.15 : type === "steam" ? 1.3 : 0.85,
        sz: type === "dust" ? 8 + Math.random() * 8 : 7 + Math.random() * 6,
        rot: Math.random() * 6.28, vr: (Math.random() - .5) * 8,
        col: type === "confetti" ? ["#58CC02", "#E3B447", "#F2EEE6", "#A8323A", "#4F86A8"][i % 5]
          : type === "water" ? "#38BDF8"
          : type === "sweat" ? "#BAE6FD"
          : type === "heart" ? "#D05564"
          : type === "migalha" ? "#F0C989"
          : "#E9C558"
      });
    }
  }

  function stepAndDrawParticles(ctx, st, dt) {
    for (let i = st.parts.length - 1; i >= 0; i--) {
      const p = st.parts[i];
      p.life += dt;
      if (p.life >= p.max) { st.parts.splice(i, 1); continue; }
      const u = p.life / p.max;
      if (p.type === "confetti" || p.type === "water" || p.type === "sweat" || p.type === "migalha") p.vy += 260 * dt;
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
      } else if (p.type === "zzz") {
        ctx.rotate(-p.rot); const s = p.sz * (.7 + u * .8); ctx.strokeStyle = "#8FB4E8"; ctx.lineWidth = 3.6; ctx.lineCap = ctx.lineJoin = "round"; ctx.beginPath(); ctx.moveTo(-s * .55, -s * .6); ctx.lineTo(s * .55, -s * .6); ctx.lineTo(-s * .55, s * .6); ctx.lineTo(s * .55, s * .6); ctx.stroke();
      } else if (p.type === "migalha") {
        ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc(0, 0, p.sz * .3, 0, 7); ctx.fill();
      } else if (p.type === "folha") {
        ctx.fillStyle = "#53C894"; ctx.beginPath(); ctx.ellipse(0, 0, p.sz * .4, p.sz * .85, 0, 0, 7); ctx.fill();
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

  /* ---- 4. STATE MACHINE DE 18+ ANIMAÇÕES VIVAS A 60FPS ---- */
  const AUTO_ACTS = ["wave", "look", "stretch", "flex", "giggle", "juggle", "dance", "chestBeat", "backflip"];
  function triggerAct(st, act, dur = 2.4) {
    const def = self.ZecaAnims?.get?.(act);
    st.act = act; st.actT = 0; st.sozinho = false; st.actDur = def ? (def.dur || dur) : dur;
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

  /* ---- os quatro atuam pelo motor (zeca_motor.js + cenas) e são desenhados em zeca_rigs.js ---- */
  const DO_MODO = { treino: "treinar", corrida: "correr", agua: "beber", chef: "mexer", comida: "comer" };
  function escolheCena(st, modo, sp) {
    const M = self.ZecaMotor, Z = M.CENAS[sp], ap = M.APELIDO[sp] || {};
    const nome = st.act ? ap[st.act] || st.act : null;
    if (nome && Z[nome]) return { id: nome, cn: Z[nome], ato: true };
    if (st.act) return { id: "antiga:" + st.act, cn: Z.repouso, ato: true, antiga: self.ZecaAnims?.get?.(st.act)?.pose || M.SOLTAS[st.act] || null };
    if (modo === "festa") { if (!st.festejou) { st.festejou = true; st.act = "comemorar"; st.actT = 0; return { id: "comemorar", cn: Z.comemorar, ato: true }; } }
    else { st.festejou = false; const n = DO_MODO[modo]; if (n) return { id: "modo:" + n, cn: Z[n] }; }
    /* repouso: as variações se revezam, sem repetir a última */
    const rs = M.REPOUSOS[sp];
    if (!rs.includes(st.rep) || (st.ator?.id === st.rep && st.ator.a.t >= Z[st.rep].dur - .05)) { const o = rs.filter(r => r !== st.rep); st.rep = rs.includes(st.rep) ? o[Math.floor(st.ator.a.sorte() * o.length)] : rs[0]; }
    return { id: st.rep, cn: Z[st.rep] };
  }
  /* o que ele faz sozinho combina com a hora e com o que falta no dia */
  function sorteia(sp, a) {
    const l = self.ZecaMotor.SORTEIO[sp].slice(), h = new Date().getHours();
    if (h >= 22 || h < 6) l.push("dormir", "dormir", "dormir");
    try { const v = typeof vida === "function" && ready ? vida() : null; if (v && v.fome < .15 && v.sede < .15) l.push("triste"); } catch {}
    return l[Math.floor(a.sorte() * l.length)];
  }

  function pinta(ctx, W, H, dpr, modo, st, now, cfg, sp, ov) {
    const palco = !!ov.sceneBg;
    const M = self.ZecaMotor, t = now / 1000, quieto = !ov.foto && calmo();
    const dt = Math.min(.1, Math.max(0, (now - (st.lastNow || now)) / 1000));
    st.lastNow = now;
    if (st.sp !== sp) { st.sp = sp; st.ator = null; st.rep = null; }
    const at = st.ator ||= { a: M.ator((st.seed || 1) / 3), id: "" }, a = at.a, ZZ = M.CENAS[sp];

    if (st.act) {
      const nome = M.APELIDO[sp]?.[st.act] || st.act, cn = ZZ[nome];
      if (cn) st.actDur = quieto ? 1.6 : cn.volta ? cn.dur * Math.max(1, Math.round(4 / cn.dur)) : cn.dur;
      st.actT += dt;
      if (st.actT >= st.actDur) { st.act = null; st.actT = 0; st.nextAuto = t + 12 + a.sorte() * 10; }
    } else if (modo === "oi" && !quieto && t > (st.nextAuto || 0)) {
      if (st.nextAuto && st.jaAuto) { triggerAct(st, sorteia(sp, a)); st.sozinho = true; }
      st.jaAuto = true; st.nextAuto = t + 14 + a.sorte() * 12;
    }
    const c = escolheCena(st, modo, sp);
    if (c.id !== at.id || (c.ato && st.actT < at.actT)) { if (st.fala && c.ato && at.id) self.ZecaSom?.corta(); M.troca(a, c.cn); at.id = c.id; at.fx = 0; }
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
    const p = M.avanca(a, dt, { t, olharX: st.lookX, olharY: st.lookY, pulo: quieto ? 0 : st.py * .34, amassa: quieto ? 0 : st.sq, carinho: st.carinho > .02 ? st.carinho : 0, calmo: quieto, pose: ap && M.daAntiga(ap, sp),
      aoEvento: ev => {
        if (ev.tipo === "som") self.ZecaSom?.evento(ev, st, c.id, c.ato);
        else if (ev.tipo === "sopro") { a.m.topete.v -= 9; a.m.topeteS.v -= 5; }
        else if (ev.tipo === "pouso") { spawnP(st, 104, 306, "dust", 2); spawnP(st, 220, 306, "dust", 2); }
        else if (ev.tipo === "brilho") spawnP(st, 256, 84, "star", 4);
        else if (ev.tipo === "fx") spawnP(st, ev.x ?? 160, ev.y ?? 110, ev.p, ev.n || 1);
      } });

    /* câmera: perto chega no rosto sem cortar o topo; ov.zoom vai de 1 (corpo todo) para cima */
    const sc = Math.min(W / 320, H / 340) * (palco ? .92 * (ov.amplia || 1) : 1) * (ov.zoom || 1) * (st.abre ||= 1), foco = Math.max(0, (ov.zoom || 1) - 1), ox = W / 2 - 160 * sc, oy = H - 340 * sc + foco * 235 * sc / (ov.zoom || 1) + (palco ? -4 * dpr : (sc / (ov.zoom || 1) / st.abre * 340 - H) / 2 + 14 * sc / st.abre * (st.abre - 1));
    ctx.save();
    if (palco && !ov.fundoFora && self.ZecaRigs.drawSceneBg) { const b = Math.max(W / 320, H / 340) * (1 + foco * .3); ctx.save(); ctx.globalAlpha = ov.fundo ?? 1; ctx.translate((W - 320 * b) * .5, H - 340 * b); ctx.scale(b, b); self.ZecaRigs.drawSceneBg(ctx, sp, quieto ? 0 : t, ov.noite ?? document.documentElement.dataset.theme !== "light"); ctx.restore(); }
    ctx.translate(ox, oy); ctx.scale(sc, sc);
    const forma = shapeParams(cfg), alt = Math.max(0, p.raizY), e = Math.max(.5, 1 - alt / 130);
    ctx.fillStyle = `rgba(0,0,0,${(.26 * e).toFixed(3)})`;
    if (!ov.semSombra) { const sw = (56 + forma.chubby * 12 + forma.muscle * 8) * e, sh = 7.5 * e; ctx.beginPath(); ctx.roundRect(160 + p.raizX + p.quadX * .5 - sw, 309 - sh, sw * 2, sh * 2, sh); ctx.fill(); }
    const ad = ap?.prop || c.cn.adereco, O = self.ZecaObjetos[c.antiga === undefined ? c.cn.adereco : ap?.prop], ta = c.cn.volta ? a.t % c.cn.dur : a.t;
    let vaza = 0; const chao = H - oy > 0 ? oy + 309 * sc : H, folga = c.cn.folga || 0;
    self.ZecaRigs.drawBicho(ctx, { mede: (x, y, m) => { y -= ov.y0 || 0; m = (m === 6 ? 6 + (c.cn.topo || 0) : m && m + folga) * sc; vaza = Math.max(vaza, (Math.abs(x - W / 2) + m) / (W / 2), (chao - y + m) / chao); }, sp, p, pal: getPal(cfg), cfg, forma, modo, t, cachecol: sp === "coala" && ["#FFC93C", "#E3A021"], det: Math.max(0, Math.min(1, (sc / dpr - .8) / .5)), prop: ad && ((g, E, D, q) => {
      const surge = c.ato && !quieto ? Math.max(0, Math.min(1, a.tb / .14, (st.actDur - st.actT) / .16)) : 1; g.globalAlpha = surge;
      if (O) O(g, E, D, q, t, ta, c.cn.dados); else if (!q.tras) { g.save(); g.translate(0, -308); desenhaAdereco(g, ad, [E.x, E.y + 308], [D.x, D.y + 308], t, -160); g.restore(); }
      g.globalAlpha = 1;
    }) });
    stepAndDrawParticles(ctx, st, dt);
    ctx.restore();
    { const cheio = vaza / st.abre, sobe = dt > 0 ? Math.max(0, cheio - (st.cheio || cheio)) / dt : 0; st.cheio = cheio;   // quanto o braço ainda vai abrir
      const alvo = foco > .02 ? 1 : Math.max(.6, Math.min(1, .97 / (cheio + Math.min(.4, sobe * .07)))); st.abre += (alvo - st.abre) * (1 - Math.exp(-dt / (alvo < st.abre ? .03 : .5))); }
  }

  /* o cenário não se mexe: fica numa tela própria, pintada uma vez, e a câmera só a aumenta por fora */
  const tam = new WeakMap(), regua = typeof ResizeObserver === "function" ? new ResizeObserver(l => { for (const e of l) { const c = e.contentRect; tam.set(e.target, [c.width, c.height]); } }) : null;
  function medida(cv) { let m = tam.get(cv); if (!m) { m = [cv.clientWidth, cv.clientHeight]; if (regua && cv.isConnected && m[0]) { tam.set(cv, m); regua.observe(cv); } } return m; }
  function fundo(canvas, sp, cw, ch, max, dpr, foco, noite) {
    let f = canvas._fundo; if (!f || f.parentNode !== canvas.parentNode) { f = canvas._fundo = document.createElement("canvas"); f.className = "zfundo"; f.setAttribute("aria-hidden", "true"); canvas.parentNode.insertBefore(f, canvas); }
    const b = Math.max(cw / 320, max / 340), k = [sp, cw, max, dpr, noite].join();
    if (f._k !== k) {
      f._k = k; const L = Math.ceil(cw * 1.3); f.width = Math.round(L * dpr); f.height = Math.round(max * dpr); f.style.width = L + "px"; f.style.height = max + "px"; f.style.left = (cw - L) / 2 + "px";
      const x = f.getContext("2d"); x.translate(f.width / 2 - 160 * b * dpr, f.height - 340 * b * dpr); x.scale(b * dpr, b * dpr); self.ZecaRigs.drawSceneBg(x, sp, 0, noite);
    }
    const z = (Math.max(cw / 320, ch / 340) / b * (1 + foco * .3)).toFixed(4); if (f._z !== z) { f._z = z; f.style.transform = `scale(${z})`; }
  }
  function renderZeca(canvas, modo, st, now, overrideCfg) {
    const ov = overrideCfg || {}, dpr = Math.min(self.devicePixelRatio || 1, 2), [mw, mh] = medida(canvas), cw = mw || 152, max = ov.altoMax || mh || 162, ch = Math.min(max, ov.altura || max);
    /* com o palco se abrindo a tela já tem o tamanho máximo, e abrir só muda a parte usada; fechado, ela é pequena */
    const W = Math.round(cw * dpr), HM = Math.round(max * dpr), H = Math.round(ch * dpr), y0 = HM - H;
    if (canvas.width !== W || canvas.height !== HM) { canvas.width = W; canvas.height = HM; if (ov.altoMax) canvas.style.setProperty("--max", max + "px"); }
    const ctx = canvas.getContext("2d"); ctx.clearRect(0, 0, W, HM);
    const cfg = Object.assign(self.ZecaVida ? { ...self.ZecaVida.veste(loadCfg()) } : loadCfg(), overrideCfg), sp = SPECIES_META[cfg.especie] ? cfg.especie : "macaco";
    const fora = ov.sceneBg && !ov.fundoDentro && canvas.parentNode && canvas.isConnected; if (fora) fundo(canvas, sp, cw, ch, ov.altoFundo || max, dpr, Math.max(0, (ov.zoom || 1) - 1), ov.noite ?? document.documentElement.dataset.theme !== "light");
    if (y0) { ctx.save(); ctx.translate(0, y0); }
    pinta(ctx, W, H, dpr, modo, st, now, cfg, sp, fora || y0 ? { ...ov, fundoFora: fora, y0 } : ov);
    if (y0) ctx.restore();
  }

  /* ---- 5. LOOP ÚNICO 60FPS + INTERAÇÕES (COMBO, CARINHO, ARREMESSO) ---- */
  const palcos = new Set(), donos = new WeakMap(), olheiro = typeof IntersectionObserver === "function" ? new IntersectionObserver(l => { for (const e of l) { const p = donos.get(e.target); if (p) p.vis = e.isIntersecting; } }) : null;
  let loopOn = false;
  /* algo em tela cheia por cima dele (Visual, tela inicial, folha aberta)? Então não gasta desenho com quem ninguém vê */
  const raizDe = n => { while (n.parentElement && n.parentElement !== document.body) n = n.parentElement; return n; };
  function coberto(cv) {
    const r = cv.getBoundingClientRect(), y0 = Math.max(0, r.top), y1 = Math.min(innerHeight, r.bottom), h = document.elementFromPoint(r.left + r.width / 2, y0 + (y1 - y0) * .45);
    if (!h || h === document.documentElement || h === document.body) return false; const a = raizDe(h); if (a === raizDe(cv)) return false;
    const q = a.getBoundingClientRect(); return q.width * q.height > innerWidth * innerHeight * .6;
  }
  /* ritmo do desenho: tela de 120 desenha o mascote a cada dois quadros (a rolagem segue a 120). Se o celular não dá conta, um ritmo firme em vez de engasgos */
  const ritmo = { de: 1, n: 0, soma: 0, min: 99, ate: 0, ult: 0, vez: 0 };
  function mede(now) {
    const R = ritmo, dt = now - R.ult; R.ult = now; if (dt > 250 || dt <= 0) return;
    R.n++; R.soma += dt; R.min = Math.min(R.min, dt); if (R.n < 90) return;
    const m = R.soma / R.n; if (R.de === 2 && now > R.ate) R.de = 1; else if (R.de === 1 && (m < 10 || m > 27)) { R.de = 2; R.ate = now + (m < 10 ? 6e4 : 2e4); }
    R.n = R.soma = 0; R.min = 99;
  }
  function iniciaLoop() {
    if (loopOn) return;
    loopOn = true;
    const tick = now => {
      if (document.hidden || !palcos.size) { loopOn = false; return; }
      mede(now); if (ritmo.de === 2 && ritmo.vez++ & 1) { requestAnimationFrame(tick); return; }
      let retrato = 0;
      for (const p of palcos) {
        if (!p.cv.isConnected) { palcos.delete(p); olheiro?.unobserve(p.cv); regua?.unobserve(p.cv); continue; }
        if (p.vis === undefined) { const r = p.cv.getBoundingClientRect(); p.vis = r.width > 0 && r.bottom > 0 && r.top < innerHeight && r.right > 0 && r.left < innerWidth; if (olheiro) { donos.set(p.cv, p); olheiro.observe(p.cv); } }
        if (p.vis && !p.uma && !(now < p.olha)) { p.olha = now + 350; p.cob = coberto(p.cv); }
        if (p.vis && !p.cob) {
          if (p.uma && p.em) { if (retrato++) continue; for (let q = 0; q < p.em; q += .06) renderZeca(p.cv, "oi", p.st, now - (p.em - q) * 1000, p.ov?.()); }   // retrato: leva a cena até a pose pedida, um por quadro
          renderZeca(p.cv, p.getModo(), p.st, now, p.ov?.()); if (p.uma) { palcos.delete(p); olheiro?.unobserve(p.cv); }
        }
        if (!olheiro) p.vis = undefined;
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

  /* sons de toque: a voz é a do mascote escolhido (zeca_som.js) */
  function som(tipo) {
    const Z = self.ZecaSom; if (!Z) return; const sp = loadCfg().especie, q = { pop: ["bolha", .5], agua: ["enche", .8], ding: ["brilho", 1], whoosh: ["vup2", .9], festa: ["sobe", .6] }[tipo];
    if (q) return Z.toca(q[0], { vol: q[1] });
    const F = Z.FALA[sp], l = F ? F.riso : ["zeca_uh", "zeca_uh2"]; Z.toca(l[Math.floor(Math.random() * l.length)], { vol: .9, tom: 1.08 });
  }

  function newState() {
    return { py: 0, vy: 0, sq: 0, sqV: 0, lookX: 0, lookY: 0, lookTX: 0, lookTY: 0, excited: 0, petting: 0, act: null, actT: 0, actDur: 0, nextAuto: performance.now() / 1000 + 2.4, seed: Math.random() * 3, lastNow: performance.now(), parts: [], combo: 0, comboT: 0 };
  }

  function ligaInteracaoCanvas(cv, st) {
    st.fala = true;
    let downY = 0, downX = 0, down = false, afago = 0, ux = 0;
    cv.addEventListener("pointerdown", e => { down = true; downX = ux = e.clientX; downY = e.clientY; afago = 0; });
    cv.addEventListener("pointermove", e => {
      if (!down) return;
      if (Math.abs(e.clientX - downX) > 12) {
        st.petting = performance.now() + 700; afago += Math.abs(e.clientX - ux);
        if (afago > 120 && st.act !== "carinho") { triggerAct(st, "carinho"); vibra(18); }
      }
      ux = e.clientX;
    });
    cv.addEventListener("pointerup", e => {
      if (!down) return; down = false;
      const now = performance.now(); if (afago > 40) return;
      if (downY - e.clientY > 24) {
        triggerAct(st, "comemorar"); vibra([14, 24, 16]); return;
      }
      st.combo = (now - st.comboT < 1100) ? st.combo + 1 : 1;
      st.comboT = now; st.excited = now + 1300;
      if (st.combo === 1) { st.vy = 520; st.sq = -0.14; vibra(12); som("riso"); spawnP(st, 160, 120, "star", 4); }
      else if (st.combo === 2) { triggerAct(st, "oi"); vibra(14); }
      else if (st.combo === 3) { triggerAct(st, "toque"); vibra([16, 28, 18]); }
      else if (st.combo > 5) { const u = self.ZecaMotor.UNICAS[loadCfg().especie] || self.ZecaMotor.UNICAS.macaco; triggerAct(st, u[Math.floor(Math.random() * u.length)][0]); vibra([16, 26, 16]); st.combo = 0; }
    });
    cv.addEventListener("pointercancel", () => { down = false; });
  }

  /* ---- 6. CSS & MONTAGEM ---- */
  const css = `
body:has(dialog[open]) #zduo-peek, body:has(>.jogao) #zduo-peek { display: none !important; }
.stage.vivo2 { position: relative; } .stage.vivo2 > :is(.pet, .fire, .zzz) { opacity: 0 !important; } .stage.vivo2 > canvas.z60-rive { position: absolute; inset: 0; width: 100%; height: 100%; }
#solto, .casa, .papear, .z48-palco-bar, .z48-aura { display: none !important; }
.canto .spot canvas:not(.z60-rive), #streak canvas:not(.z60-rive) { display: none !important; }
.canto .spot, #streak .spot { position: relative !important; display: flex !important; align-items: flex-end !important; justify-content: center !important; min-height: 150px !important; overflow: visible !important; }
canvas.z60-rive { width: 154px; height: 162px; display: block !important; cursor: pointer; touch-action: pan-y; -webkit-tap-highlight-color: transparent; }

.zduo-atalhos { display: flex !important; flex-wrap: wrap; justify-content: center; gap: 6px; padding: 6px 10px 12px; width: 100%; box-sizing: border-box; }
.zduo-atalhos button {
  flex-shrink: 0; padding: 8px 12px; border-radius: 99px;
  border: 1px solid var(--line); border-bottom: 3px solid var(--line);
  background: var(--soft); color: var(--fg);
  font-size: 14px; font-weight: 800; cursor: pointer; display: inline-flex; align-items: center; gap: 5px;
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
.zduo-balao small { display: block; font-size: 13px; font-weight: 900; color: #58cc02; text-transform: uppercase; letter-spacing: .6px; margin-bottom: 3px; }
.zduo-balao::after { content: ""; position: absolute; bottom: 18px; width: 12px; height: 12px; background: inherit; transform: rotate(45deg); }
#zduo-peek.dir .zduo-balao::after { right: -8px; border-top: 2px solid #58cc02; border-right: 2px solid #58cc02; }
#zduo-peek.esq .zduo-balao::after { left: -8px; border-bottom: 2px solid #58cc02; border-left: 2px solid #58cc02; }

#zduo-cipo { position: fixed; inset: 0 0 auto 0; height: 280px; z-index: 9991; pointer-events: none; overflow: visible; display: none; }
#zduo-cipo.on { display: block; }
#zduo-cipo-rig { position: absolute; top: 0; left: 0; width: 164px; height: 230px; transform-origin: 82px 0; pointer-events: auto; cursor: pointer; will-change: transform; }

.zfundo { position: absolute !important; top: auto !important; bottom: 0 !important; display: block !important; pointer-events: none; transform-origin: 50% 100%; will-change: transform; }
#zecaStudioDlg { width: min(490px, 100vw); height: min(92vh, 780px); max-width: 100vw; max-height: 92vh; margin: auto auto 0; padding: 0; border: 0; background: var(--bg); color: var(--fg); border-radius: 28px 28px 0 0; overflow: hidden; }
.zs-wrap { display: flex; flex-direction: column; height: 100%; }
.zs-stage { position: relative; flex: none; height: 44%; min-height: 190px; overflow: hidden; isolation: isolate; }
.zs-stage canvas.z60-rive { position: absolute; inset: 0; width: 100%; height: 100%; }
.zs-stage .rcp-x { position: absolute; top: 10px; right: 10px; z-index: 3; width: 46px; height: 46px; min-height: 0; padding: 0; border: 0; border-radius: 50%; background: color-mix(in srgb, var(--card) 90%, transparent); color: var(--fg); font-size: 20px; box-shadow: none; }
.zs-aviso { position: absolute; left: 50%; bottom: 10px; z-index: 3; transform: translateX(-50%); width: max-content; max-width: calc(100% - 24px); padding: 9px 16px; border-radius: 18px; background: var(--card); color: var(--fg); font-size: 15px; font-weight: 800; text-align: center; box-shadow: 0 3px 12px #0004; }
.zs-aviso[hidden] { display: none; }
.zs-abas { flex: none; display: flex; gap: 6px; overflow-x: auto; padding: 10px 12px 8px; scrollbar-width: none; } .zs-abas::-webkit-scrollbar { display: none; }
.zs-abas button { flex: 0 0 auto; min-height: 44px; padding: 8px 15px; border: 2px solid transparent; border-radius: 99px; background: var(--soft); color: var(--fg); font-size: 15px; font-weight: 800; box-shadow: none; } .zs-abas button.on { border-color: #58cc02; background: color-mix(in srgb, #58cc02 18%, var(--soft)); }
.zs-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 4px 12px calc(16px + env(safe-area-inset-bottom)); }
.zs-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.zs-btn { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: 3px; min-width: 0; min-height: 88px; padding: 10px 5px 8px; border-radius: 18px; border: 2px solid var(--line); background: var(--card); color: var(--fg); font-size: 14.5px; line-height: 1.2; font-weight: 800; cursor: pointer; box-shadow: none; white-space: normal; text-align: center; }
.zs-btn > span { font-size: 28px; line-height: 1.15; } .zs-btn small { font-size: 13px; font-weight: 700; line-height: 1.2; color: var(--muted); }
.zs-btn.on { border-color: #58cc02; background: color-mix(in srgb, #58cc02 16%, var(--card)); }
.zs-btn.fora > span, .zs-btn.fora > i { filter: grayscale(1); opacity: .5; } .zs-btn.fora::after { content: "🔒"; position: absolute; top: 5px; right: 7px; font-size: 13px; }
.zs-btn > i { width: 34px; height: 34px; border-radius: 50%; border: 3px solid var(--line); }
.zs-mais { grid-column: 1 / -1; margin: 8px 2px 0; font-size: 15px; font-weight: 900; }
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
  const nome = () => (loadCfg().nome || "Zeca").trim() || "Zeca", doNome = t => { t = t.replaceAll("Chef Zeca", "Chef " + nome()); try { return self.ZecaVida.gen(t); } catch { return t; } };
  function mostra(modo = "oi", texto = "", lado = null, ms = 4400) {
    const P = self.ZECA_PALCO, cenaDe = modo === "festa" ? "comemorar" : DO_MODO[modo] || "oi";
    if (P?.naVista() && !document.querySelector("dialog[open]") && P.faz(cenaDe)) {
      const l = FALAS[modo] || FALAS.oi, f = document.querySelector("#streak .say"); if (f) f.textContent = doNome(texto || l[Math.floor(Math.random() * l.length)]);
      return;
    }
    if (document.querySelector("dialog[open],body>.jogao,#zeca-onboard")) return;   // nunca por cima de uma tela aberta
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
    const msg = doNome(texto || lista[Math.floor(Math.random() * lista.length)]);
    peekEl.className = lado || (Math.random() < .5 ? "dir" : "esq");
    peekEl.querySelector(".zduo-balao small").textContent = modo === "oi" ? nome() : doNome(TITULOS[modo] || nome());
    peekEl.querySelector(".zduo-balao span").textContent = msg;
    som(modo === "festa" ? "festa" : "whoosh");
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
    triggerAct(cipoSt, "oi");
    cipoEl.classList.add("on");
    iniciaLoop();
    rig.onclick = () => { vibra(16); som("ding"); mostra("festa", "Haha! Me pegou no cipó! 🌿", "dir", 4000); };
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

  /* ---- Estúdio: o mascote fica fixo em cima e só a lista de baixo rola. O que ainda não foi conquistado dá para experimentar. ---- */
  let studioDlg = null, studioSt = null, studioModo = "oi", studioAba = "roupa", prova = null, provaT = 0, perto = 1, pertoAlvo = 1, studioP = null;
  const ABAS_ESTUDIO = [["roupa", "Roupas"], ["cabeca", "Cabeça"], ["oculos", "Óculos"], ["pele", "Cores"], ["faz", "Brincar"], ["parceiro", "Parceiro"]], PERTO = { roupa: 1.12, cabeca: 1.55, oculos: 1.75, pele: 1.05 };
  function abreStudio(aba) {
    const V = () => self.ZecaVida, livre = (l, id, sp) => V()?.situacao(l, id, sp) || { livre: true };
    if (!studioDlg) {
      studioDlg = document.createElement("dialog"); studioDlg.id = "zecaStudioDlg"; studioDlg.setAttribute("aria-label", "Visual do mascote");
      studioDlg.innerHTML = `<div class="zs-wrap"><div class="zs-stage"><canvas class="z60-rive"></canvas><button type="button" class="rcp-x" id="zsFechar" aria-label="Fechar">✕</button><div class="zs-aviso" role="status" hidden></div></div><div class="zs-abas" role="tablist"></div><div class="zs-body"></div></div>`;
      document.body.appendChild(studioDlg);
      studioDlg.querySelector("#zsFechar").onclick = () => studioDlg.close();
      studioDlg.addEventListener("click", e => { if (e.target === studioDlg) studioDlg.close(); });
      studioDlg.addEventListener("close", () => { prova = null; self.ZecaSom?.corta(); });
      studioSt = newState(); const cv = studioDlg.querySelector("canvas"); ligaInteracaoCanvas(cv, studioSt);
      studioP = { cv, getModo: () => studioModo, st: studioSt, ov: () => { perto += (pertoAlvo - perto) * .14; if (Math.abs(pertoAlvo - perto) < .002) perto = pertoAlvo; return { sceneBg: true, amplia: 1.04, zoom: perto, ...prova }; } };
    }
    const avisa = t => { const a = studioDlg.querySelector(".zs-aviso"); a.hidden = !t; a.textContent = t || ""; };
    const lista = () => {
      const cfg = loadCfg(), sp = cfg.especie || "macaco", M = self.ZecaMotor, A = self.ZecaAnims, itens = l => V().ITENS.filter(i => i[0] === l).concat(l === "roupa" ? V().daMes() : []);
      for (const b of studioDlg.querySelectorAll("[data-aba-z]")) { const on = b.dataset.abaZ === studioAba; b.classList.toggle("on", on); b.setAttribute("aria-selected", String(on)); }
      const bloco = (attr, on, s, icone, n) => `<button type="button" class="zs-btn${on ? " on" : ""}${s.livre ? "" : " fora"}" ${attr} aria-pressed="${on}">${icone}${n}${s.livre ? "" : `<small>${s.texto}</small>`}</button>`;
      let h = "";
      if (studioAba === "parceiro") h = Object.entries(SPECIES_META).map(([k, m]) => bloco(`data-sp="${k}"`, sp === k, { livre: true }, `<span>${m.emoji}</span>`, m.label)).join("") + `<div class="zs-mais">Versão</div>` + [["", "Igual a mim", "🪞"], ["m", "Masculina", "♂️"], ["f", "Feminina", "♀️"]].map(([v, n, i]) => bloco(`data-gen="${v}"`, (cfg.genero || "") === v, { livre: true }, `<span>${i}</span>`, n)).join("") + `<button type="button" class="zs-btn" id="zsOnboard"><span>🚀</span>Refazer o começo</button>`;
      else if (studioAba === "faz") {
        h = M.UNICAS[sp].concat(M.FAZ).map(([id, n, i]) => bloco(`data-act="${id}"`, false, livre("faz", id, sp), `<span>${i}</span>`, n)).join("");
        for (const c of A?.CATS || []) { const l = A.forSpecies(sp).filter(a => a.cat === c.id), s = livre("cat", c.id); if (l.length) h += `<div class="zs-mais">${c.label}</div>` + (s.livre ? l.map(a => bloco(`data-act="${a.id}"`, false, s, `<span>${a.icon}</span>`, a.name)).join("") : bloco(`data-tranca="${s.texto}"`, false, s, "<span>🎭</span>", l.length + " gestos")); }
      } else h = itens(studioAba).map(i => { const p = PALETAS[i[1]], s = livre(i[0], i[1]), ic = studioAba === "pele" ? `<i style="background:linear-gradient(135deg,${(i[1] === "duo" ? SPECIES_PAL[sp]?.fur : 0) || p.fur} 55%,${(i[1] === "duo" ? SPECIES_PAL[sp]?.furDark : 0) || p.tuft} 55%)"></i>` : `<span>${i[3]}</span>`; return bloco(`data-k="${i[0]}" data-v="${i[1]}"`, cfg[i[0]] === i[1] && s.livre, s, ic, i[2]); }).join("");
      const body = studioDlg.querySelector(".zs-body"); body.innerHTML = `<div class="zs-grid">${h}</div>`;
      body.onclick = e => {
        const b = e.target.closest("button"); if (!b) return; const d = b.dataset, c = loadCfg(); clearTimeout(provaT); prova = null; avisa(""); studioModo = "oi";
        if (d.sp) { if (c.especie !== d.sp) { if (nomePadrao(c.nome)) c.nome = SPECIES_META[d.sp].defNome; c.especie = d.sp; c.pele = "duo"; saveCfg(c); self.ZECA_PALCO?.pinta(); } vibra(16); lista(); triggerAct(studioSt, "oi"); }
        else if (d.gen !== undefined) { c.genero = d.gen; saveCfg(c); corpoNovo(); acertaNome(); self.ZECA_PALCO?.pinta(); vibra(16); lista(); triggerAct(studioSt, "oi"); }
        else if (d.act) { const s = livre("faz", d.act, c.especie); if (!s.livre) { vibra(8); self.ZecaSom?.toca("tranca", { vol: .6 }); avisa("🔒 " + s.texto); return; } triggerAct(studioSt, d.act, 2.6); vibra(14); }
        else if (d.tranca) { self.ZecaSom?.toca("tranca", { vol: .6 }); avisa("🔒 " + d.tranca); }
        else if (d.k) {
          const s = livre(d.k, d.v); vibra(14);
          if (s.livre) { c[d.k] = d.v; saveCfg(c); lista(); self.ZecaSom?.toca(d.k === "cabeca" && d.v === "coroa" ? "sino" : d.v === "medalha" || d.k === "oculos" ? "ferro2" : "pano2", { vol: .9 }); setTimeout(() => self.ZecaSom?.toca("brilho", { vol: .7 }), 160); studioSt.sq = -.1; }
          else { prova = { [d.k]: d.v }; self.ZecaSom?.toca("pano", { vol: .8 }); avisa("Experimentando · " + s.texto); provaT = setTimeout(() => { prova = null; avisa(""); }, 5000); }
        } else if (b.id === "zsOnboard") { studioDlg.close(); self.ZECA_ONBOARD?.open?.(true); }
      };
    };
    const troca = a => { studioAba = a; pertoAlvo = PERTO[a] || 1; prova = null; clearTimeout(provaT); avisa(""); lista(); studioDlg.querySelector(".zs-body").scrollTop = 0; };
    const abas = studioDlg.querySelector(".zs-abas"); abas.innerHTML = ABAS_ESTUDIO.map(([k, n]) => `<button type="button" role="tab" data-aba-z="${k}">${n}</button>`).join("");
    abas.onclick = e => { const b = e.target.closest("[data-aba-z]"); if (b) { vibra(10); som("pop"); troca(b.dataset.abaZ); b.scrollIntoView({ block: "nearest", inline: "center", behavior: calmo() ? "auto" : "smooth" }); } };
    troca(typeof aba === "string" ? aba : "roupa");
    if (!studioDlg.open) studioDlg.showModal();
    palcos.add(studioP); studioP.vis = undefined; iniciaLoop();
  }

  function limpaESubstitui() {
    fixaNosPalcos();
    self.ZECA_PALCO?.monta();
    const aj = document.querySelector("#v-meta .z48-versao");
    if (aj) aj.textContent = "🐾 Versão " + VERSAO;
  }

  let olhar_ = 0; const obs = new MutationObserver(() => { olhar_ ||= requestAnimationFrame(() => { olhar_ = 0; confere(); }); }), confere = () => { fixaNosPalcos(); if (document.querySelector("#streak .spot") && !document.getElementById("zpaPainel")) limpaESubstitui(); };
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

  /* ---- foto dele, com fundo transparente: widgets, avisos, figurinhas e imagem de compartilhar ---- */
  function foto(cena, em, size, ov = {}) {
    const c = document.createElement("canvas"), x = c.getContext("2d"), cfg = { ...(self.ZecaVida?.veste(loadCfg()) || loadCfg()), ...ov }, sp = SPECIES_META[cfg.especie] ? cfg.especie : "macaco", st = newState();
    c.width = c.height = size; Object.assign(st, { seed: 1, lastNow: 1e4, nextAuto: 1e9 });
    if (/^repouso/.test(cena)) st.rep = cena; else triggerAct(st, cena, 99, true);
    for (let i = 0, n = Math.max(1, Math.round(em * 60)); i <= n; i++) { x.clearRect(0, 0, size, size); pinta(x, size, size, 1, "oi", st, 1e4 + em * 1000 * i / n, cfg, sp, { semSombra: true, foto: true, ...ov }); }
    return c;
  }
  const CENA_FOTO = [[/^(beber)/, "beber", 1.8], [/^(correr)/, "correr", .5], [/^(sorrisao|confete|trofeu)/, "comemorar", 3.2], [/^(oi|joinha)/, "oi", 2], [/^(fome|morder)/, "comer", 1.6], [/^(rosca|supino|polichinelo)/, "treinar", 1.6], [/^cochilo/, "dormir", 5], [/^facepalm/, "triste", 2.6], [/^(beijinho|coracaozinho)/, "carinho", 1.4], [/^careta/, "toque", .6], [/^olha/, "pensar", 1.4]];
  petSnap = async (z, u = 0, { size = 1080, breath, cara, faz, traje, seg = 0 } = {}) => {
    const id = faz?.[2] || (typeof z === "string" ? z : z?.id) || "", r = CENA_FOTO.find(q => q[0].test(id)), M = self.ZecaMotor, sp = SPECIES_META[loadCfg().especie] ? loadCfg().especie : "macaco", dur = n => M.CENAS[sp][n].dur;
    const forma = typeof evoState === "function" && ready ? undefined : { g: .6, muscle: .35, chubby: 0 }, o = forma ? { forma } : {};
    if (faz && r && /correr|treinar/.test(r[1])) return foto(r[1], dur(r[1]) + seg / (r[1] === "correr" ? 1.17 : 1.25) * dur(r[1]), size, o);   // uma volta certinha
    if (faz && id === "oi") return foto("oi", 1.4 + seg / 4.92 * 1.2, size, o);
    if (r) return foto(r[1], r[2], size, o);
    if (id === "rei") return foto(M.UNICAS[sp][1][0], 1.9, size, o);
    const resp = .5 + ((breath ?? 0) + 1) * .3;
    return cara?.e === "fecha" ? foto("dormir", 5 + resp, size, o) : cara?.e === "triste" ? foto("triste", 2.3 + resp, size, o) : cara?.m === "ri" ? foto("comemorar", 3 + resp * .3, size, o) : traje === "treino" ? foto("treinar", 1.4 + resp * .4, size, o) : foto("repouso", resp, size, o);
  };
  /* põe o mascote vivo em qualquer lugar da tela */
  function poeEm(el, modo, ov = {}) {
    const cv = document.createElement("canvas"), st = newState(); cv.className = "z60-rive"; el.append(cv); ligaInteracaoCanvas(cv, st); palcos.add({ cv, getModo: () => modo, st, ov: () => ov }); iniciaLoop(); return st;
  }
  /* telas antigas pediam o boneco 3D, que saiu: o mascote de agora entra no lugar e faz o gesto pedido */
  const GESTO = [[/festa|comemor|trofeu|confete|danc|medalha|tchans|pula|joinha|palma|coroa|rei/, "comemorar"], [/^com|morder|fome|mastig/, "comer"], [/beb|agua/, "beber"], [/^ex_|rosca|supino|forca|treino|halter|flexao/, "treinar"], [/corr|caminh|anda|passeio/, "correr"], [/dorm|cochil|sono|boce/, "dormir"], [/trist|chor|ops|saudade/, "triste"], [/pens|duvid|escut|olha/, "pensar"]], gesto = z => { const i = String(z?.id || z || ""); return (GESTO.find(q => q[0].test(i)) || [0, "oi"])[1]; }, vivos_ = new WeakMap();
  if (typeof stage === "function" && typeof Puppet === "function") {
    const palco0 = stage; stage = function (...a) {
      const s = palco0(...a); let n = 0; const poe = () => { if (!s.isConnected) { if (n++ < 6) setTimeout(poe, 60); return; } if (s.id === "zeca" || s.closest("#streak,#solto,.canto") || s.querySelector("canvas.z60-rive")) return; s.classList.add("vivo2"); const st = poeEm(s, "oi"); vivos_.set(s, st); if (s._gesto) triggerAct(st, s._gesto); }; setTimeout(poe, 0); return s;
    };
    const faz0 = Puppet.prototype.play; Puppet.prototype.play = function (z, o) { const s = this.root?.closest?.(".stage"), c = gesto(z); if (s) { const st = vivos_.get(s); if (!st) s._gesto = c; else if (st.act !== c || st.actT >= 1) triggerAct(st, c); } return faz0.call(this, z, o); };
  }
  self.ZECA_DUO = { poeEm, corpoNovo, som, foto, mostra, passaCipo, abreStudio, loadCfg, saveCfg, renderZeca, newState, palcos, iniciaLoop, triggerAct, SPECIES_META, nomePadrao, ehEla };
})();
