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

  /* =========================================================================
   * ANIMATED WORLD BACKDROPS (for Onboarding Character Trailer Showcase!)
   * ========================================================================= */
  /* Cenários calmos: poucas formas, pouco contraste e quase sem movimento, para o mascote aparecer. Chão em y = 292. */
  const CENARIO = {
    macaco: { ceu: ["#BFE8C4", "#E4F6D2"], noite: ["#12352B", "#1D4A36"], longe: ["#A4DAA4", "#17412F"], perto: ["#86C97F", "#1F5239"], chao: ["#74BC6A", "#28633F"], sol: ["#F4FBD8", "#2A5F45"] },
    panda:  { ceu: ["#F6C9B8", "#FBE3CC"], noite: ["#33222F", "#4A2F3A"], longe: ["#EDB3A4", "#432B38"], perto: ["#DB9A8E", "#563644"], chao: ["#C98678", "#63404B"], sol: ["#FFF1DC", "#6B4450"] },
    leao:   { ceu: ["#BFE3EA", "#FBEBC4"], noite: ["#1E2B47", "#4B3B4E"], longe: ["#DDD9A6", "#3B3548"], perto: ["#CFC384", "#4C4250"], chao: ["#BFAE6C", "#5B4D55"], sol: ["#FFF6D2", "#6A5663"] },
    coala:  { ceu: ["#C9E6DC", "#EFF3D8"], noite: ["#142F38", "#23494D"], longe: ["#A9D6C6", "#1B3E45"], perto: ["#8CC5B1", "#25525A"], chao: ["#79B59E", "#2F636A"], sol: ["#FBFAE2", "#33646B"] }
  };
  function drawSceneBg(ctx, sp, t, noite) {
    const c = CENARIO[sp] || CENARIO.macaco, n = noite ? 1 : 0, ceu = noite ? c.noite : c.ceu, v = S(t * .7) * 3;
    ctx.save(); ctx.lineCap = "round";
    const g = ctx.createLinearGradient(0, 0, 0, 300); g.addColorStop(0, ceu[0]); g.addColorStop(1, ceu[1]); ctx.fillStyle = g; ctx.fillRect(-20, -200, 360, 560);
    ctx.fillStyle = c.sol[n]; ctx.globalAlpha = .75; ctx.beginPath(); ctx.arc(160, 168, 118, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
    const morro = (cor, pts) => { ctx.fillStyle = cor; ctx.beginPath(); ctx.moveTo(-20, 360); ctx.lineTo(-20, pts[0]); ctx.bezierCurveTo(70, pts[1], 100, pts[2], 160, pts[3]); ctx.bezierCurveTo(220, pts[4], 260, pts[5], 340, pts[6]); ctx.lineTo(340, 360); ctx.fill(); };
    const folha = (x, y, r, w, h, cor) => { ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.fillStyle = cor; ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(w, -h * .5, 0, -h); ctx.quadraticCurveTo(-w, -h * .5, 0, 0); ctx.fill(); ctx.restore(); };
    morro(c.longe[n], [226, 200, 262, 250, 238, 196, 232]);
    if (sp === "panda") {
      for (const [x, w] of [[20, 13], [50, 9], [274, 9], [302, 13]]) { ctx.strokeStyle = noite ? "#4F6B4C" : "#A9C48A"; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(x, 320); ctx.quadraticCurveTo(x + v * .4, 120, x + v, -180); ctx.stroke(); ctx.strokeStyle = noite ? "#3E563C" : "#8FAE70"; ctx.lineWidth = 3; for (let y = 250; y > -160; y -= 62) { ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.lineTo(x + w / 2 + 1, y); ctx.stroke(); } folha(x, 126, x < 160 ? 1.5 : -1.5, 9, 40, noite ? "#5D7B58" : "#BAD39B"); folha(x, 64, x < 160 ? 1.1 : -1.1, 8, 36, noite ? "#5D7B58" : "#BAD39B"); }
    } else if (sp === "leao") {
      for (const [x, y, k] of [[42, 246, 1], [284, 240, .8]]) { ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = ctx.fillStyle = noite ? "#5E5063" : "#B7A76B"; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 24); ctx.quadraticCurveTo(-5, -20, 4, -52); ctx.moveTo(0, -18); ctx.lineTo(-20, -48); ctx.stroke(); ctx.fillStyle = noite ? "#54607A" : "#A7BE7E"; ctx.beginPath(); ctx.ellipse(0, -62, 50, 14, 0, 0, TAU); ctx.ellipse(-20, -50, 30, 10, 0, 0, TAU); ctx.fill(); ctx.restore(); }
    } else if (sp === "coala") {
      for (const [x, w] of [[26, 26], [296, 30]]) { ctx.fillStyle = noite ? "#3F666A" : "#CFC7AE"; ctx.beginPath(); ctx.moveTo(x - w / 2 - 6, 320); ctx.quadraticCurveTo(x - w / 2 + 3, 100, x - w / 2, -190); ctx.lineTo(x + w / 2, -190); ctx.quadraticCurveTo(x + w / 2 - 3, 100, x + w / 2 + 6, 320); ctx.fill(); const l = x < 160 ? 1 : -1; for (const [y, r] of [[60, 1.9], [36, 1.3], [118, 1.6], [-20, 1.5]]) folha(x + l * w * .3, y, l * r + v * .008, 9, 44, noite ? "#34706A" : "#9CCBB2"); }
    } else {
      for (const [x, y, r, k] of [[-6, 40, 1.9, 1.3], [-8, 90, 1.5, 1.1], [326, 30, -1.9, 1.3], [328, 86, -1.5, 1.15], [-4, 210, .7, 1.1], [324, 214, -.7, 1.1]]) folha(x, y, r + v * .008, 25 * k, 84 * k, noite ? "#26603F" : "#9ED694");
      ctx.strokeStyle = noite ? "#2B6846" : "#8FCB84"; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-10, -30); ctx.quadraticCurveTo(80, 48 + v, 170, -40); ctx.stroke();
    }
    morro(c.perto[n], [270, 256, 284, 278, 272, 250, 268]);
    ctx.fillStyle = c.chao[n]; ctx.beginPath(); ctx.moveTo(-20, 360); ctx.lineTo(-20, 298); ctx.quadraticCurveTo(160, 282, 340, 298); ctx.lineTo(340, 360); ctx.fill();
    ctx.restore();
  }

  /* ================= OS QUATRO MASCOTES: um esqueleto (zeca_motor.js), cada um com o seu corpo =================
   * Luz sempre de cima e da esquerda. Cada forma tem uma cor base, uma sombra e no máximo uma luz. */
  const junta = (...a) => self.ZecaMotor.junta(...a), mistura = (a, b, u) => a + (b - a) * u, prende = (v, a, b) => v < a ? a : v > b ? b : v;

  /* forma fechada e macia passando por todos os pontos */
  function macia(ctx, P, dx = 0, dy = 0) {
    const n = P.length;
    ctx.beginPath(); ctx.moveTo(P[0][0] + dx, P[0][1] + dy);
    for (let i = 0; i < n; i++) {
      const a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], d = P[(i + 2) % n];
      ctx.bezierCurveTo(b[0] + (c[0] - a[0]) / 6 + dx, b[1] + (c[1] - a[1]) / 6 + dy, c[0] - (d[0] - b[0]) / 6 + dx, c[1] - (d[1] - b[1]) / 6 + dy, c[0] + dx, c[1] + dy);
    }
    ctx.closePath();
  }
  /* membro que afina: linha do meio + largura em cada ponto, com as pontas redondas */
  function membro(ctx, L, w0, w1, cor, dx = 0, dy = 0) {
    const n = L.length - 1, e = [], d = [];
    for (let i = 0; i <= n; i++) {
      const a = L[Math.max(0, i - 1)], b = L[Math.min(n, i + 1)], x = b[0] - a[0], y = b[1] - a[1], h = Math.hypot(x, y) || 1, w = mistura(w0, w1, i / n) / 2;
      e.push([L[i][0] + dx + y / h * w, L[i][1] + dy - x / h * w]); d.push([L[i][0] + dx - y / h * w, L[i][1] + dy + x / h * w]);
    }
    ctx.fillStyle = cor; ctx.beginPath(); ctx.moveTo(e[0][0], e[0][1]);
    const liga = (q, a, b, s) => { for (let i = a; i !== b; i += s) ctx.quadraticCurveTo(q[i][0], q[i][1], (q[i][0] + q[i + s][0]) / 2, (q[i][1] + q[i + s][1]) / 2); ctx.lineTo(q[b][0], q[b][1]); };
    liga(e, 1, n, 1);
    const f = Math.atan2(L[n][1] - L[n - 1][1], L[n][0] - L[n - 1][0]);
    ctx.arc(L[n][0] + dx, L[n][1] + dy, w1 / 2, f - PI / 2, f + PI / 2);
    ctx.lineTo(d[n][0], d[n][1]); liga(d, n - 1, 0, -1);
    const g = Math.atan2(L[0][1] - L[1][1], L[0][0] - L[1][0]);
    ctx.arc(L[0][0] + dx, L[0][1] + dy, w0 / 2, g - PI / 2, g + PI / 2);
    ctx.fill();
  }
  const curvaDe = (a, j, b, n = 10) => {      // passa perto da junta sem fazer quina
    const cx = j.x * 1.5 - (a[0] + b[0]) * .25, cy = j.y * 1.5 - (a[1] + b[1]) * .25, L = [];
    for (let i = 0; i <= n; i++) { const u = i / n, v = 1 - u; L.push([v * v * a[0] + 2 * u * v * cx + u * u * b[0], v * v * a[1] + 2 * u * v * cy + u * u * b[1]]); }
    return L;
  };
  const quadro = (x, y, r) => { const c = C(r), s = S(r); return { x, y, r, p: (a, b) => [x + a * c - b * s, y + a * s + b * c] }; };

  /* mão com três dedos e polegar. f = fechada, d = dedos abertos, lado = de que lado fica o polegar */
  function mao(ctx, x, y, ang, f, d, lado, cor, sombra, k = 1) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(lado * Math.min(k, 1.44 / k), k); lado = Math.sign(lado);
    ctx.lineCap = "round"; ctx.lineJoin = "round";
    const dedos = () => {
      for (let i = -1; i <= 1; i++) {
        const a = i * mistura(.2 + d * .27, .1, f), c = mistura(i ? 12 : 14, 3.5, f), bx = i * mistura(5.6, 6.2, f);
        ctx.moveTo(bx, -10); ctx.lineTo(bx + S(a) * c, -10 - C(a) * c);
      }
    };
    const pol = mistura(.95 + d * .35, -.5, f), pc = mistura(12, 10, f), px = mistura(-6, -8, f), py = mistura(-4, -5, f);
    for (const [c, o] of [[sombra, 1.8], [cor, 0]]) {
      ctx.save(); ctx.translate(o * .5 * lado, o); ctx.strokeStyle = ctx.fillStyle = c;
      ctx.lineWidth = 8.6; ctx.beginPath(); dedos(); ctx.stroke();
      ctx.beginPath(); ctx.roundRect(-10, -14, 20, 18, 8); ctx.fill();
      if (f < .55) { ctx.lineWidth = 8.2; ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - S(pol) * pc, py - C(pol) * pc); ctx.stroke(); }
      ctx.restore();
    }
    if (f >= .55) {                          // punho: o polegar cruza na frente
      ctx.strokeStyle = sombra; ctx.lineWidth = 9.4; ctx.beginPath(); ctx.moveTo(-8, -3); ctx.lineTo(2, -5.5); ctx.stroke();
      ctx.strokeStyle = cor; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(-8, -4); ctx.lineTo(2, -6.5); ctx.stroke();
    }
    ctx.restore();
  }

  function pe(ctx, x, y, r, lado, cor, sombra) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.scale(lado * 1.1, 1.06);
    const F = [[-11, -7], [2, -10], [14, -6], [22, 2], [20, 9], [6, 11], [-9, 11], [-14, 3]];
    ctx.fillStyle = sombra; macia(ctx, F); ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = cor; macia(ctx, F, 0, -3); ctx.fill(); ctx.restore();
    ctx.restore();
  }

  function olho(ctx, x, y, rx, ry, aberto, baixo, inc, lx, ly, pup, C0) {
    const g = Math.max(1, aberto); ry *= mistura(1, 1.1, prende((g - 1) * 5, 0, 1)); rx *= mistura(1, 1.05, prende((g - 1) * 5, 0, 1));
    const up = 1 - prende(aberto, 0, 1), lo = prende(baixo, 0, 1);
    const yu = mistura(-ry * 1.2, ry * .34, up), y0 = mistura(ry * 1.25, -ry * .12, lo), yl = mistura(y0, Math.min(y0, ry * .36), up * up);
    ctx.save(); ctx.translate(x, y); ctx.lineCap = "round";
    if (yl - yu < 5) {                       // fechado: arco para cima é riso, para baixo é piscada
      const b = mistura(6, -10, prende(lo * 1.6, 0, 1)), m = (yu + yl) / 2 - b * .25;
      ctx.strokeStyle = C0.traco; ctx.lineWidth = 4.6; ctx.beginPath(); ctx.moveTo(-rx * .82, m + inc * 4); ctx.quadraticCurveTo(0, m + b * 1.5, rx * .82, m - inc * 4); ctx.stroke();
      ctx.restore(); return;
    }
    ctx.beginPath(); ctx.roundRect(-rx, -ry, rx * 2, ry * 2, rx); ctx.save(); ctx.clip();
    ctx.fillStyle = "#fff"; ctx.fillRect(-rx, -ry, rx * 2, ry * 2);
    const px = lx * rx * .34, py = ly * ry * .4 + 1, a = rx * .66 * pup, b = ry * .64 * pup;
    ctx.fillStyle = C0.pupila; ctx.beginPath(); ctx.ellipse(px, py, a, b, 0, 0, TAU); ctx.fill();
    if (C0.det > .05) {                       // de perto a íris ganha cor
      ctx.save(); ctx.globalAlpha = C0.det; ctx.clip(); ctx.fillStyle = C0.iris; ctx.beginPath(); ctx.ellipse(px, py + b * .62, a * .92, b * .62, 0, 0, TAU); ctx.fill(); ctx.fillStyle = C0.pupila; ctx.beginPath(); ctx.ellipse(px, py + b * .08, a * .62, b * .6, 0, 0, TAU); ctx.fill(); ctx.restore();
    }
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.ellipse(px - a * .3, py - b * .42, a * (.4 + C0.bri * .1), b * (.34 + C0.bri * .08), 0, 0, TAU); if (C0.bri > .02) ctx.ellipse(px + a * .34, py + b * .4, a * .28 * C0.bri, b * .24 * C0.bri, 0, 0, TAU); ctx.fill();
    /* pálpebras */
    ctx.fillStyle = C0.palpebra;
    const q = inc * rx * .5;
    ctx.beginPath(); ctx.moveTo(-rx * 1.3, -ry * 2); ctx.lineTo(-rx * 1.3, yu + q); ctx.quadraticCurveTo(0, yu - ry * (.26 - up * .1), rx * 1.3, yu - q); ctx.lineTo(rx * 1.3, -ry * 2); ctx.fill();
    if (lo > .02 || up > .3) { ctx.fillStyle = C0.pele; ctx.beginPath(); ctx.moveTo(-rx * 1.3, ry * 2); ctx.lineTo(-rx * 1.3, yl + ry * .2); ctx.quadraticCurveTo(0, yl - ry * .32, rx * 1.3, yl + ry * .2); ctx.lineTo(rx * 1.3, ry * 2); ctx.fill(); }
    if (yu > -ry * .95 || abs(inc) > .3) { ctx.strokeStyle = C0.traco; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(-rx * 1.3, yu + q); ctx.quadraticCurveTo(0, yu - ry * (.26 - up * .1), rx * 1.3, yu - q); ctx.stroke(); }
    ctx.restore(); ctx.restore();
  }
  const abs = Math.abs;

  function boca(ctx, x, y, w, s, o, dente, C0) {
    ctx.save(); ctx.translate(x, y); ctx.lineCap = ctx.lineJoin = "round";
    const cy = -s * 5;
    if (o < .07) {
      ctx.strokeStyle = C0.traco; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-w, cy); ctx.quadraticCurveTo(0, cy + s * 15, w, cy); ctx.stroke();
      ctx.restore(); return;
    }
    const redonda = (1 - prende(s, 0, 1)) * o * 15, f = cy + 6 + o * 38;
    const forma = () => { ctx.beginPath(); ctx.moveTo(-w, cy); ctx.bezierCurveTo(-w * .55, cy + s * 5 - redonda, w * .55, cy + s * 5 - redonda, w, cy); ctx.bezierCurveTo(w * .98, f, -w * .98, f, -w, cy); ctx.closePath(); };
    forma(); ctx.fillStyle = ctx.strokeStyle = C0.boca; ctx.lineWidth = 4; ctx.fill(); ctx.stroke();
    ctx.save(); forma(); ctx.clip();
    ctx.fillStyle = C0.lingua; ctx.beginPath(); ctx.ellipse(0, cy + (f - cy) * .8, w * .62, (f - cy) * .3, 0, 0, TAU); ctx.fill();
    if (dente > .05 && s > .15) { ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.moveTo(-w * .86, cy - 6); ctx.lineTo(-w * .8, cy + 3); ctx.quadraticCurveTo(0, cy + 3 + 6 * dente + s * 4, w * .8, cy + 3); ctx.lineTo(w * .86, cy - 6); ctx.fill(); }
    ctx.restore(); ctx.restore();
  }

  const COURO = [[0, -57], [30, -53], [56, -33], [66, -2], [62, 26], [43, 48], [18, 58], [0, 59], [-18, 58], [-43, 48], [-62, 26], [-66, -2], [-56, -33], [-30, -53]];
  const ROSTO = [[0, -27], [13, -38], [31, -39], [46, -25], [49, -4], [48, 12], [53, 27], [42, 44], [19, 53], [0, 54], [-19, 53], [-42, 44], [-53, 27], [-48, 12], [-49, -4], [-46, -25], [-31, -39], [-13, -38]];

  const dobra = M => [...M, ...M.slice(1, -1).reverse().map(([x, y]) => [-x, y])];   // desenha metade e espelha
  /* O que muda de um para o outro. cab: contorno da cabeça; olho: [distância, altura, largura, tamanho]; boca: altura */
  const BICHO = {
    macaco: { cab: COURO, olho: [20, -6, 18.6, 23.5], boca: 33, sob: -37, larg: 25, anca: 38, tronco: 62, perna: 23, barr: 26, grossa: 23, braco: 20 },
    panda:  { cab: dobra([[0, -53], [32, -50], [61, -31], [73, 1], [68, 29], [46, 50], [20, 58], [0, 59]]), olho: [26, -4, 14.2, 18.5], boca: 35, sob: -39, larg: 31, anca: 48, tronco: 60, perna: 21, barr: 37, grossa: 28, braco: 24, esc: 1.05 },
    leao:   { cab: dobra([[0, -52], [28, -50], [51, -34], [61, -4], [60, 24], [45, 46], [19, 57], [0, 58]]), olho: [20, -7, 16.4, 21], boca: 37, sob: -35, larg: 30, anca: 35, tronco: 73, perna: 25, barr: 24, grossa: 23, braco: 22, esc: .95 },
    coala:  { cab: dobra([[0, -50], [30, -48], [57, -31], [67, 1], [64, 28], [45, 49], [19, 57], [0, 58]]), olho: [29, -6, 14, 17.5], boca: 39, sob: -31, larg: 24, anca: 41, tronco: 56, perna: 19, barr: 29, grossa: 24, braco: 21, esc: 1.08 }
  };
  const ROSTO_COALA = dobra([[0, 26], [20, 24], [36, 30], [38, 44], [22, 54], [0, 56]]);

  /* R: { sp, p: pose do motor, pal, cfg, forma: { muscle, chubby (negativo = magro), g (idade de 0 a 1) }, det (perto, com detalhes), t, prop(ctx, mãoE, mãoD, quadro) } */
  function drawBicho(ctx, R) {
    const { p, pal, cfg, modo, t } = R, sp = BICHO[R.sp] ? R.sp : "macaco", B0 = BICHO[sp], m = p.m, mu = R.forma.muscle, go = R.forma.chubby, cheio = Math.max(0, go), det = R.det || 0;
    /* idade: 0 bebê, .45 é o tamanho de referência, 1 adulto. Bebê é cabeçudo e de perna curta; adulto estica e alarga os ombros. */
    const g0 = R.forma.g ?? .45, fx = (a, b) => g0 < .45 ? mistura(a, 0, g0 / .45) : mistura(0, b, (g0 - .45) / .55);
    const cabK = 1 + fx(.13, -.1), le = fx(-9, 13), tr = fx(-13, 10), lo = fx(-5, 5), todo = (1 + fx(-.1, .015)) * (B0.esc || 1);
    const limb = pal.limb || pal.fur, limbS = pal.limbDark || pal.furDark, maoC = pal.mao || pal.skin, maoS = pal.maoS || pal.skinShade;
    const C0 = { traco: pal.traco || "#43210F", pupila: "#2A1509", palpebra: pal.palpebra || pal.skinShade, boca: "#7A2323", lingua: "#FF7C82", pele: pal.lidLo || pal.skin, risco: pal.risco, det: prende((det - .25) * 2, 0, 1), iris: { macaco: "#8A5426", panda: "#5C78B8", leao: "#B4691C", coala: "#5B7C8F" }[sp], bri: prende(p.bri, 0, 1) };
    const roupa = modo === "financas" ? "plumas" : modo === "festa" ? "medalha" : cfg.roupa === "cachecol" && (sp === "panda" || sp === "leao") ? "propria" : cfg.roupa;
    const cab = modo === "treino" ? "faixa" : modo === "chef" ? "chef" : cfg.cabeca;
    const oculos = modo === "financas" ? "rosa" : cfg.oculos;
    ctx.save(); ctx.lineCap = ctx.lineJoin = "round";
    ctx.translate(160 + p.raizX, 308 - p.raizY); ctx.scale(.87 * todo, .87 * todo);
    const e = prende(p.estica, -.24, .24); ctx.scale(1 / (1 + e), 1 + e);
    if (p.giro) { ctx.translate(0, -118); ctx.rotate(p.giro); ctx.translate(0, 118); }

    /* ---- esqueleto: o chão fica em y = 0 ---- */
    const Q = quadro(p.quadX, Math.min(-19 + go * 2, -(8 + B0.perna * 2 + le) + p.quadY), p.quadR), pc = Q.p(0, -(B0.tronco + tr + go * 4) - p.peitoY);
    const T = quadro(pc[0], pc[1], p.quadR * .5 + p.peitoR);
    const nk = T.p(0, -10), K = quadro(nk[0] + p.cabX, nk[1] + p.cabY, T.r * .45 + p.cabR), hc = K.p(p.vira * 5, -53);
    const larg = B0.larg + lo + mu * 15 + go * 9, ancaW = B0.anca + lo * .3 + mu * 2 + go * 25, baW = B0.barr + mu * 3 + go * 22, g = 1 + m.barriga.x + (p.ar || 0) * .012;

    /* ponto da cabeça no corpo: a mão encontra a boca em qualquer idade */
    const amC = prende(m.cabeca.x, -.13, .13), esX = 1.08 * cabK * (1 - amC * .8) * (1 + cheio * .085), esY = 1.08 * cabK * (1 + amC);
    const naCabeca = (x, y) => { const a = x * esX, b = (y - 53) * esY + 53, c = C(K.r), n = S(K.r); return [hc[0] + a * c - b * n, hc[1] + a * n + b * c]; };

    /* ---- rabo ---- */
    if (sp === "leao") {
      const r0 = Q.p(-20 - go * 8, 6), L = [r0]; let x = r0[0], y = r0[1];
      for (let i = 0; i < 16; i++) { const u = i / 15 * 6, k = Math.min(5, u | 0), a = mistura(2.7, 5.2, i / 15) + p.raboR + p.raboC * u * .16 + prende(m.rabo[k].x * .6, -.5, .5) + S(t * 1.7 - u * .6) * .09 * p.raboO + Q.r; x += C(a) * 7.4; y += S(a) * 7.4; L.push([x, y]); }
      membro(ctx, L, 12, 9, pal.furDark);
      const f = L[16], h = L[14], an = Math.atan2(f[1] - h[1], f[0] - h[0]) + m.rabo[6].x * .5;
      ctx.save(); ctx.translate(f[0], f[1]); ctx.rotate(an); ctx.fillStyle = pal.mane; macia(ctx, [[-8, -7], [6, -13], [24, -6], [30, 3], [18, 11], [2, 12], [-9, 6]]); ctx.fill(); ctx.restore();
    }
    if (sp === "macaco") { const r0 = Q.p(-18 - go * 8, 4), base = [2.75, 2.95, 3.45, 4.15, 5.0, 6.0, 7.05], L = [r0]; let x = r0[0], y = r0[1];
      const an = base.map((b, i) => b + p.raboR + p.raboC * i * .16 + prende(m.rabo[i].x * .6, -.5, .5) + S(t * 2.3 - i * .62) * .085 * p.raboO * (.4 + i * .16) + Q.r);
      for (let i = 0; i < 20; i++) { const u = i / 20 * (an.length - 1), k = u | 0, a = mistura(an[k], an[k + 1], u - k); x += C(a) * 8.2; y += S(a) * 8.2; L.push([x, y]); }
      membro(ctx, L, 17, 14, pal.fur); }

    /* ---- capa ---- */
    if (roupa === "capa") {
      const a = T.p(-larg + 4, -8), b = T.p(larg - 4, -8), v = m.pano.x * 46, h = m.pano2.x * 34, o = S(t * 2.4) * 3;
      for (const [c, d] of [["#B91C1C", 0], ["#EF4444", 5]]) {
        ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(a[0] + d, a[1] + d); ctx.lineTo(b[0] - d, b[1] + d);
        ctx.bezierCurveTo(b[0] + 16 + v * .4 - d, b[1] + 40, b[0] + 20 + v - d, -44 - h, 50 + v + o - d, -14 - h - d);
        ctx.quadraticCurveTo(v * .8, -26 - h * .7 - d, -50 + v + o + d, -14 - h - d);
        ctx.bezierCurveTo(a[0] - 20 + v + d, -44 - h, a[0] - 16 + v * .4 + d, a[1] + 40, a[0] + d, a[1] + d); ctx.fill();
      }
    }

    /* ---- pernas ---- */
    const grossa = B0.grossa + mu * 6 + go * 8, passo = B0.anca * .4 + lo * .4, sentado = prende((p.quadY - 16) / 10, 0, 1), pes = [];
    for (const l of [-1, 1]) {
      const s = l < 0 ? "E" : "D", q = Q.p(l * (passo + go * 9 + mu * 4), 2), px = l * (passo + 6 + go * 9 + mu * 5) + p["pe" + s + "x"], py = -9 - p["pe" + s + "y"], r = p["pe" + s + "r"];
      const tx = px - S(r) * 6 * l, ty = py - 5, j = junta(q[0], q[1], tx, ty, B0.perna + le / 2, B0.perna + le / 2, -l * .85), L = curvaDe(q, j, [tx, ty], 8);
      membro(ctx, L, grossa, 18 + mu * 3, l > 0 ? limbS : limb); // a perna de trás é toda na cor de sombra
      pes.push([px, py, r, l]); if (!sentado) pe(ctx, px, py, r, l, maoC, maoS);
    }

    /* ---- corpo em gota ---- */
    const sq = [T.p(-12, -14), T.p(-larg + 3, -9), T.p(-larg - 2, 5), Q.p(-ancaW * .93 * g, -28), Q.p(-ancaW * g, -6), Q.p(-ancaW * .78 * g, 13), Q.p(-14, 21)];
    const sd = [Q.p(14, 21), Q.p(ancaW * .78 * g, 13), Q.p(ancaW * g, -6), Q.p(ancaW * .93 * g, -28), T.p(larg + 2, 5), T.p(larg - 3, -9), T.p(12, -14)];
    const corpo = [...sq, ...sd];
    ctx.fillStyle = pal.furDark; macia(ctx, corpo); ctx.fill();
    ctx.save(); ctx.clip();
    ctx.fillStyle = pal.fur; macia(ctx, corpo, -3.2, -2); ctx.fill();
    if (sp === "panda") { const Y0 = [T.p(-larg - 30, -40), T.p(larg + 30, -40), T.p(larg + 26, 16), T.p(12, 24), T.p(-12, 24), T.p(-larg - 26, 16)]; ctx.fillStyle = limbS; macia(ctx, Y0, 1, 2.5); ctx.fill(); ctx.fillStyle = limb; macia(ctx, Y0, -1.5, 0); ctx.fill(); }
    const bv = p.vira * 3, B = [T.p(bv, 4), T.p(15 + bv + mu * 5, 11), Q.p(baW * g + bv, -20), Q.p(baW * 1.02 * g + bv, 0), Q.p(baW * .6 + bv, 14), Q.p(bv, 17), Q.p(-baW * .6 + bv, 14), Q.p(-baW * 1.02 * g + bv, 0), Q.p(-baW * g + bv, -20), T.p(-15 + bv - mu * 5, 11)];
    if (sp !== "panda") { ctx.fillStyle = pal.skinShade; macia(ctx, B); ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = pal.skin; macia(ctx, B, -.6, -2.6); ctx.fill(); ctx.restore(); }
    if (det > .3) { ctx.globalAlpha = prende((det - .3) * 2, 0, 1) * .8; ctx.strokeStyle = pal.skinShade; ctx.lineWidth = 2.4; for (const [x, y] of sp === "panda" ? [] : [[-8, 26], [2, 31], [11, 25]]) { const q = T.p(x + bv, y); ctx.beginPath(); ctx.moveTo(q[0] - 3, q[1] - 3); ctx.quadraticCurveTo(q[0], q[1] + 4, q[0] + 4, q[1] - 2); ctx.stroke(); } const u = Q.p(bv, -4); ctx.beginPath(); ctx.arc(u[0], u[1], 3.2, .2, PI - .2); ctx.stroke(); ctx.globalAlpha = 1; }
    if (mu > .35 && sp !== "panda") { const a = T.p(-17, 20), b = T.p(0, 25), c = T.p(17, 20); ctx.strokeStyle = pal.skinShade; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo((a[0] + b[0]) / 2, a[1] + 8, b[0], b[1] - 3); ctx.quadraticCurveTo((c[0] + b[0]) / 2, c[1] + 8, c[0], c[1]); ctx.stroke(); }
    if (roupa === "regata") {
      ctx.fillStyle = "#0284C7"; macia(ctx, [T.p(-14, -12), T.p(-19, 8), T.p(-larg - 12, 22), Q.p(-ancaW - 8, -2), Q.p(0, 4), Q.p(ancaW + 8, -2), T.p(larg + 12, 22), T.p(19, 8), T.p(14, -12), T.p(0, 4)]); ctx.fill();
      ctx.fillStyle = "#38BDF8"; macia(ctx, [T.p(-14, -12), T.p(-19, 8), T.p(-larg - 12, 22), Q.p(-ancaW - 8, -6), Q.p(0, -1), Q.p(ancaW + 8, -6), T.p(larg + 12, 22), T.p(19, 8), T.p(14, -12), T.p(0, 4)], -4, -2); ctx.fill();
    }
    /* sombra da cabeça no peito */
    ctx.globalAlpha = .3; ctx.fillStyle = sp === "panda" ? limbS : pal.furDark; ctx.beginPath(); ctx.ellipse(nk[0] + 2, nk[1] + 5, larg + 8, 13, T.r, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
    ctx.restore();

    if (sentado) for (const [x, y, r, l] of pes) pe(ctx, x, y, r, l, maoC, maoS);
    if (roupa === "propria" && sp === "panda") {   // faixa na cintura, com o nó de lado
      const y = -30, F = [Q.p(-ancaW * g - 3, y - 6), Q.p(0, y + 2), Q.p(ancaW * g + 3, y - 6), Q.p(ancaW * g + 5, y + 6), Q.p(0, y + 15), Q.p(-ancaW * g - 5, y + 6)], n = Q.p(ancaW * .42, y + 7);
      for (const [d, c] of [[.25, "#B4232E"], [-.12, "#E23B45"]]) { const an = d + m.pano.x * .8, x = n[0] - S(an) * -25, yy = n[1] + C(an) * 25; ctx.strokeStyle = c; ctx.lineWidth = 9; ctx.beginPath(); ctx.moveTo(n[0], n[1]); ctx.quadraticCurveTo(n[0] + 3, n[1] + 12, x, yy); ctx.stroke(); }
      ctx.save(); macia(ctx, corpo.map(([x, y]) => [x, y])); ctx.clip(); ctx.fillStyle = "#B4232E"; macia(ctx, F, 0, 2.5); ctx.fill(); ctx.fillStyle = "#E23B45"; macia(ctx, F, 0, -.5); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#E23B45"; ctx.beginPath(); ctx.roundRect(n[0] - 8, n[1] - 8, 16, 15, 6); ctx.fill();
    }

    /* ---- braços ---- */
    const CO = 42 + le * .45, grB = B0.braco + mu * 11 + go * 5, maos = {};
    for (const l of [-1, 1]) {
      const s = l < 0 ? "E" : "D", o = T.p(l * (larg + (sp === "leao" ? 1 : -3)), (sp === "leao" ? 11 : 1) - p["omb" + s]), a = p["m" + s + "a"] + (p["m" + s + "a"] < 1.1 ? cheio * .24 + mu * .1 : 0), r = p["m" + s + "r"] * CO * 2;
      const lx = l * S(a) * r, ly = C(a) * r, c = C(T.r), n = S(T.r), w = [o[0] + lx * c - ly * n, o[1] + lx * n + ly * c], P = "m" + s;
      const leva = (k, q) => { if (k) { w[0] = mistura(w[0], q[0], k); w[1] = mistura(w[1], q[1], k); } };
      leva(p[P + "b"], naCabeca(p.vira * 15 + l * (15 + p.sep), B0.boca + 29 - p.bO * 4)); leva(p[P + "t"], naCabeca(l * 55, 6)); leva(p[P + "v"], Q.p(l * (baW * .66 + 3), -9)); leva(p[P + "j"], T.p(l * (9 + p.sep), 27));
      const j = junta(o[0], o[1], w[0], w[1], CO, CO, -l * prende(p["m" + s + "c"], -1, 1)), L = curvaDe(o, j, w), f = L[L.length - 1], h = L[L.length - 3];
      maos[s] = { x: w[0], y: w[1], L, ang: Math.atan2(f[1] - h[1], f[0] - h[0]) + PI / 2 + l * p["m" + s + "g"], l, f: prende(p["m" + s + "f"], 0, 1), d: prende(p["m" + s + "d"], 0, 1.2), fina: 1 / Math.sqrt(j.k), palma: a > 1.15 ? prende((a - 1.15) * 5, .7, 1) : -prende((1.15 - a) * 5, .7, 1), z: Math.max(p[P + "z"], p[P + "b"] > .3 || p[P + "t"] > .3 || p[P + "j"] > .3 ? 1 : 0, sp === "leao" && a > 1.15 && a < 1.95 && p[P + "t"] < .3 ? 1.6 : 0) };
    }
    const braco = h => { membro(ctx, h.L, grB * h.fina, 16 + mu * 4, limbS, .6, .9); membro(ctx, h.L, (grB - 2.6) * h.fina, 13.4 + mu * 4, limb, -.7, -.7); };
    const punho = h => mao(ctx, h.x, h.y, h.ang, h.f, h.d, h.l * h.palma, maoC, maoS, (1.2 + mu * .1) * (1 + p["rap" + (h.l < 0 ? "E" : "D")]));
    /* até onde ele chega na tela, para a câmera abrir quando os braços abrem */
    if (R.mede) { const Q0 = ctx.getTransform(), t0 = naCabeca(0, -86), l0 = naCabeca(-88, 0), l1 = naCabeca(88, 0); for (const [x, y, m] of [[maos.E.x, maos.E.y, 40], [maos.D.x, maos.D.y, 40], [t0[0], t0[1], 6], [l0[0], l0[1], 0], [l1[0], l1[1], 0]]) R.mede(Q0.a * x + Q0.c * y + Q0.e, Q0.b * x + Q0.d * y + Q0.f, m); }
    const segura = tras => R.prop && R.prop(ctx, maos.E, maos.D, { tras, cabeca: K, centro: hc, peito: T, quadril: Q, boca: naCabeca(p.vira * 15, B0.boca), topo: naCabeca(0, -60), p });
    segura(true);
    for (const h of [maos.E, maos.D]) { if (h.z < 1.5) braco(h); if (h.z < .5) punho(h); }

    /* ---- no pescoço ---- */
    if (roupa === "cachecol") {
      const a = T.p(13, 2), cor = R.cachecol || ["#58CC02", "#3F9E00"];
      for (const [i, d, c] of [[1, 27, cor[1]], [0, 33, cor[0]]]) {
        const an = .12 + i * .34 + m.pano.x * (1 + i * .3) - max0(m.pano2.x) * (i ? 1 : .7), x = a[0] - S(an) * d * -1, y = a[1] + C(an) * d;
        ctx.strokeStyle = c; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.quadraticCurveTo(a[0] + S(an * .4) * d * .6, a[1] + C(an * .4) * d * .6, x, y); ctx.stroke();
      }
      const F = [T.p(-larg - 3, -14), T.p(0, -6), T.p(larg + 3, -14), T.p(larg + 5, -2), T.p(14, 11), T.p(-14, 11), T.p(-larg - 5, -2)];
      ctx.fillStyle = cor[1]; macia(ctx, F, 0, 2.5); ctx.fill(); ctx.fillStyle = cor[0]; macia(ctx, F, 0, -1); ctx.fill();
      if (det > .3) { ctx.globalAlpha = prende((det - .3) * 2, 0, 1) * .55; ctx.strokeStyle = cor[1]; ctx.lineWidth = 2.6; for (let i = -3; i <= 3; i++) { const a = T.p(i * larg * .27, -7 + (3 - abs(i)) * 1.9), b = T.p(i * larg * .285, 2 + (3 - abs(i)) * 1.8); ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke(); } ctx.globalAlpha = 1; }
    } else if (roupa === "medalha") {
      const b = T.p(m.pano.x * 14, 36);
      ctx.lineWidth = 8; ctx.strokeStyle = "#7C3AED"; ctx.beginPath(); let q = T.p(-17, -10); ctx.moveTo(q[0], q[1]); ctx.lineTo(b[0], b[1] - 8); q = T.p(17, -10); ctx.lineTo(q[0], q[1]); ctx.stroke();
      ctx.fillStyle = "#D97706"; ctx.beginPath(); ctx.arc(b[0], b[1] + 1.5, 15, 0, TAU); ctx.fill(); ctx.fillStyle = "#FBBF24"; ctx.beginPath(); ctx.arc(b[0], b[1], 14, 0, TAU); ctx.fill();
      ctx.fillStyle = "#B45309"; ctx.font = "900 17px Nunito,sans-serif"; ctx.textAlign = "center"; ctx.fillText("1", b[0], b[1] + 6);
    } else if (roupa === "plumas") {
      for (const [c, d, r] of [["#DB2777", 3, 12], ["#FF80AB", 0, 11]]) { ctx.fillStyle = c; for (let i = -3; i <= 3; i++) { const q = T.p(i * 10.5 + m.pano.x * 5, -5 + abs(i) * -1.5 + d + (i & 1) * 2); ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, TAU); ctx.fill(); } }
    } else if (roupa === "capa") {
      const F = [T.p(-larg, -14), T.p(0, -5), T.p(larg, -14), T.p(larg, -5), T.p(10, 5), T.p(-10, 5), T.p(-larg, -5)]; ctx.fillStyle = "#DC2626"; macia(ctx, F); ctx.fill();
      const q = T.p(0, 1); ctx.fillStyle = "#FACC15"; ctx.beginPath(); ctx.arc(q[0], q[1], 7, 0, TAU); ctx.fill();
    }

    /* ---- cabeça ---- */
    ctx.save(); ctx.translate(hc[0], hc[1]); ctx.rotate(K.r); ctx.translate(0, 53); ctx.scale(esX, esY); ctx.translate(0, -53);
    const vi = prende(p.vira, -1.2, 1.2), inc = prende(p.inclina, -1.2, 1.2), X = (x, d) => x * (1 - abs(vi) * .07) + vi * 13 * d, Y = (y, d) => y + inc * 11 * d;
    if (sp === "leao") {                      // juba: gomos macios que chegam atrasados; cresce com a idade
      const jk = prende(.74 + g0 * .62, .74, 1.02), sx = m.topete.x * 26, sy = -m.topeteS.x * 24 + inc * 4;
      for (const [c, r0, fundo, n, f] of [[pal.mane, 93, .87, 11, 0], [pal.maneLight, 78, .9, 11, .285]]) {
        const G = []; for (let i = 0; i < n * 4; i++) { const a = i / (n * 4) * TAU + f - PI / 2, u = i % 4, r = r0 * jk * [fundo, .965, 1.0, .965][u] * (1 + S(t * 1.3 + (i >> 2) * 1.7) * .008), k = u ? 1 : .6, b = S(a); G.push([C(a) * r * .98 - vi * 7 + sx * k * (.6 - b * .4), 2 + b * r * (b > 0 ? .85 : .97) + sy * k * (.5 + abs(b) * .5)]); }
        ctx.fillStyle = c; macia(ctx, G); ctx.fill();
      }
    }
    const CAB = B0.cab, orelhas = sp === "macaco" ? null : sp === "panda" ? [50, -44, 21, 20] : sp === "leao" ? [46, -46, 17, 17] : [66, -20, 35, 33];
    if (orelhas) for (const l of [-1, 1]) {
      const mo = l < 0 ? m.orE : m.orD, [ox, oy, ow, oh] = orelhas;
      ctx.save(); ctx.translate(X(l * ox, -.6), Y(oy, -.5)); ctx.rotate(l * (.1 - mo.x * (sp === "coala" ? 1.5 : 1))); ctx.scale(1 - prende(l * vi, -.6, 1) * .16, 1);
      if (sp === "coala") {                   // orelha fofa, com a borda em tufos
        const pts = (r, k) => Array.from({ length: 18 }, (_, i) => { const a = i / 18 * TAU, q = i % 2 ? 1 : k; return [l * 6 + C(a) * ow * r * q, S(a) * oh * r * q]; });
        ctx.fillStyle = pal.furDark; macia(ctx, pts(1, .92), 0, 2.5); ctx.fill(); ctx.fillStyle = pal.fur; macia(ctx, pts(1, .92)); ctx.fill();
        ctx.fillStyle = pal.earIn; macia(ctx, pts(.62, .86), l * 1, 3); ctx.fill();
      } else { ctx.fillStyle = sp === "panda" ? limb : pal.fur; ctx.beginPath(); ctx.ellipse(0, 0, ow, oh, 0, 0, TAU); ctx.fill(); ctx.fillStyle = sp === "panda" ? limbS : pal.earIn; ctx.beginPath(); ctx.ellipse(-l * 1, 3, ow * .56, oh * .56, 0, 0, TAU); ctx.fill(); }
      ctx.restore();
    }
    if (!orelhas) for (const l of [-1, 1]) {
      const mo = l < 0 ? m.orE : m.orD;
      ctx.save(); ctx.translate(X(l * 62, -.75), Y(3, -.6)); ctx.rotate(l * (.12 - mo.x)); ctx.scale(1 - prende(l * vi, -.6, 1) * .2, 1);
      ctx.fillStyle = pal.fur; ctx.beginPath(); ctx.ellipse(l * 7, 0, 22, 23, 0, 0, TAU); ctx.fill();
      ctx.fillStyle = pal.earIn; ctx.beginPath(); ctx.ellipse(l * 8, 1, 13, 14, 0, 0, TAU); ctx.fill();
      ctx.restore();
    }
    /* topete: duas mechas enroladas para o lado, cada uma com a sua demora */
    const mecha = (x, y, an, k, c1, c2) => {
      ctx.save(); ctx.translate(X(x, .15), Y(y, .15)); ctx.rotate(an + m.topete.x * (1.1 + k * .3)); ctx.scale(k, k * (1 - prende(m.topeteS.x, -.16, .4)));
      ctx.beginPath(); ctx.moveTo(-15, 12); ctx.bezierCurveTo(-23, -14, -9, -34, 15, -33); ctx.bezierCurveTo(27, -32, 28, -17, 17, -17); ctx.bezierCurveTo(9, -17, 10, -7, 15, 12); ctx.closePath();
      ctx.fillStyle = c1; ctx.fill();
      if (c2) { ctx.strokeStyle = c2; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-8, -9); ctx.quadraticCurveTo(-4, -22, 8, -26); ctx.stroke(); }
      ctx.restore();
    };
    const cobre = cab === "bone" || cab === "chef", mac = sp === "macaco", nos = sp === "panda" && (cab === "topete" || cab === "faixa");
    if (nos) for (const [d, c] of [[.5, "#B4232E"], [.02, "#E23B45"]]) {   // pontas da faixa atrás da cabeça
      const an = 1.05 + d + m.pano.x * .9 + m.topete.x * .7, x0 = X(66, -.5), y0 = Y(-20, -.3); ctx.strokeStyle = c; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 + S(an + .5) * 14, y0 + C(an + .5) * 8, x0 + S(an) * 30, y0 + C(an) * 30); ctx.stroke();
    }
    if (mac && !cobre) mecha(20, -49, .55, .8, pal.furDark);
    ctx.fillStyle = pal.furDark; macia(ctx, CAB); ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = pal.fur; macia(ctx, CAB, -1.6, -3); ctx.fill(); ctx.restore();
    if (mac && !cobre) mecha(1, -50, -.02, 1.16 + fx(-.3, .06), pal.tuft, pal.tuftHi);
    if (sp === "leao" && !cobre) for (const [x, an, k] of [[14, .5, .7], [-9, -.25, .84]]) {   // franja da juba caindo na testa
      ctx.save(); ctx.translate(X(x, .1), Y(-52, .1)); ctx.rotate(an + m.topete.x); ctx.scale(k * (.7 + g0 * .4), k); ctx.fillStyle = an > 0 ? pal.mane : pal.maneLight; macia(ctx, [[-17, -8], [0, -16], [18, -8], [16, 8], [4, 21], [-10, 14], [-18, 3]]); ctx.fill(); ctx.restore();
    }
    if (sp === "coala" && !cobre) {            // folha de eucalipto no alto da cabeça
      ctx.save(); ctx.translate(X(2, .15), Y(-49, .15)); ctx.rotate(.25 + m.topete.x * 1.3); ctx.fillStyle = "#2F9E6E"; macia(ctx, [[-3, 4], [-13, -12], [-4, -32], [6, -40], [12, -26], [9, -8], [3, 4]]); ctx.fill(); ctx.fillStyle = "#53C894"; macia(ctx, [[-2, 2], [-12, -12], [-4, -31], [5, -38], [4, -20], [1, -4]]); ctx.fill(); ctx.restore();
    }

    /* rosto */
    if (mac) {
    const face = ROSTO.map(([x, y]) => [X(x, .72), Y(y, .55) + (y > 20 ? p.bO * 3 : 0)]);
    ctx.save(); macia(ctx, CAB); ctx.clip();
    ctx.fillStyle = pal.skinShade; macia(ctx, face); ctx.fill();
    ctx.save(); ctx.clip(); ctx.fillStyle = pal.skin; macia(ctx, face, -.8, -3); ctx.fill(); ctx.restore();
    ctx.restore();
    } else if (sp === "leao") {
      ctx.save(); macia(ctx, CAB); ctx.clip(); const F = dobra([[0, 13], [14, 11], [33, 20], [38, 35], [26, 50], [0, 60]]).map(([x, y]) => [X(x, 1), Y(y, .9) + (y > 30 ? p.bO * 5 : 0)]);
      ctx.fillStyle = pal.skinShade; macia(ctx, F); ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = pal.skin; macia(ctx, F, -.8, -3); ctx.fill(); ctx.restore(); ctx.restore();
    } else if (sp === "coala") {
      ctx.save(); macia(ctx, CAB); ctx.clip(); const F = ROSTO_COALA.map(([x, y]) => [X(x, 1), Y(y, .9) + (y > 30 ? p.bO * 5 : 0)]); ctx.fillStyle = pal.skin; macia(ctx, F); ctx.fill(); ctx.restore();
    } else {
      for (const l of [-1, 1]) { ctx.save(); ctx.translate(X(l * 26.5, .95), Y(0, .9)); ctx.rotate(l * -.42); ctx.scale(1 - prende(l * vi, 0, 1.2) * .14, 1); ctx.fillStyle = limb; ctx.beginPath(); ctx.ellipse(0, 1, 21.5, 27, 0, 0, TAU); ctx.fill(); ctx.restore(); }
    }
    /* bochechas: sobem com o sorriso e enchem quando ele sopra */
    for (const l of [-1, 1]) {
      const pa = l < 0 ? p.palE : p.palD, k = 1 + p.infla * .55;
      if (p.infla > .05) { ctx.fillStyle = mac ? pal.skin : pal.fur; ctx.beginPath(); ctx.arc(X(l * 36, .8), Y(27, .8), 15 * k, 0, TAU); ctx.fill(); }
      ctx.globalAlpha = prende(p.boch, 0, 1); ctx.fillStyle = pal.cheek; ctx.beginPath(); ctx.ellipse(X(l * (mac ? 40 : sp === "panda" ? 48 : 44), .85), Y((mac ? 26 : 28) - pa * 4, .8), 10 * k * (1 - prende(l * vi, 0, 1) * .3), 6.5 * k, 0, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
    }
    for (const l of [-1, 1]) {
      const s = l < 0 ? "E" : "D", est = 1 - prende(l * vi, 0, 1.2) * .16, ex = X(l * B0.olho[0], 1), ey = Y(B0.olho[1], .95), bb = 1 + fx(.07, -.05);
      olho(ctx, ex, ey, B0.olho[2] * est * bb, B0.olho[3] * bb, p["olho" + s], p["pal" + s] + Math.max(0, p.bS - .6) * .22, -l * p.lidR, p.olhX, p.olhY, p.pup, C0);
      
      if (p.lag > .02) { const u = (t * .55 + (l < 0 ? .5 : 0)) % 1, y = ey + B0.olho[3] * .7 + u * u * 34; ctx.globalAlpha = p.lag * (u < .8 ? 1 : (1 - u) * 5); ctx.fillStyle = "#59C1F5"; ctx.beginPath(); ctx.moveTo(ex + l * 9, y - 11); ctx.quadraticCurveTo(ex + l * 9 + 8, y + 2, ex + l * 9, y + 5); ctx.quadraticCurveTo(ex + l * 9 - 8, y + 2, ex + l * 9, y - 11); ctx.fill(); ctx.globalAlpha = 1; }
      const by = Y(B0.sob, .9) - p["sob" + s] * 8, br = l * p["sobR" + s] * .5;
      ctx.save(); ctx.translate(X(l * (B0.olho[0] + 1), .95), by); ctx.rotate(-br);
      ctx.strokeStyle = pal.sobr || C0.traco; ctx.lineWidth = 6.4 + fx(-1.2, 1.2); ctx.beginPath(); ctx.moveTo(-10 * est, 2 - (l < 0 ? 0 : 1)); ctx.quadraticCurveTo(0, -4.5, 10 * est, 2 - (l < 0 ? 1 : 0)); ctx.stroke(); ctx.restore();
    }
    { const cn = { ...C0, traco: C0.risco || C0.traco };
      if (sp === "coala") {
        const nx = X(0, 1.5), ny = Y(12, 1.35) - p.bO * 1.5; ctx.fillStyle = "#2B3242"; macia(ctx, dobra([[0, -20], [10, -17], [15, -2], [13, 12], [0, 18]]).map(([x, y]) => [nx + x, ny + y])); ctx.fill(); pill(ctx, nx - 4.5, ny - 9, 7, 11, .3, "rgba(255,255,255,.5)");
        boca(ctx, X(p.bX, 1.25), Y(B0.boca, 1.2), Math.max(3, p.bW * .8), p.bS, p.bO * .8, p.dente * .6, cn);
      } else {
      const gr = sp === "leao" ? 1.75 : sp === "panda" ? 1.25 : 1, nx = X(0, 1.45), ny = Y(sp === "leao" ? 18 : 19, 1.35) - p.bO * 1.5;
      if (sp !== "macaco") { ctx.save(); ctx.translate(nx, ny); ctx.scale(gr, gr); ctx.translate(-nx, -ny); }
      ctx.fillStyle = C0.risco || C0.traco; ctx.beginPath(); ctx.moveTo(nx - 7.5, ny - 3); ctx.quadraticCurveTo(nx, ny - 7, nx + 7.5, ny - 3); ctx.quadraticCurveTo(nx + 6, ny + 4.5, nx, ny + 5); ctx.quadraticCurveTo(nx - 6, ny + 4.5, nx - 7.5, ny - 3); ctx.fill();
      pill(ctx, nx - 2.5, ny - 2.6, 5, 2.4, -.2, "rgba(255,255,255,.55)");
      if (sp !== "macaco") ctx.restore();
      if (det > .3 && sp === "macaco") { ctx.globalAlpha = prende((det - .3) * 2, 0, 1) * .55; ctx.fillStyle = pal.fur; for (const l of [-1, 1]) for (const [x, y] of [[30, 17], [36, 13], [38, 20]]) { ctx.beginPath(); ctx.arc(X(l * x, .9), Y(y, .9), 1.7, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }
      if (det > .3 && sp === "leao") { ctx.globalAlpha = prende((det - .3) * 2, 0, 1) * .7; ctx.fillStyle = pal.furDark; for (const l of [-1, 1]) for (const [x, y] of [[17, 29], [24, 27], [23, 34]]) { ctx.beginPath(); ctx.arc(X(l * x, 1.1), Y(y, 1.05), 1.6, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }
      boca(ctx, X(p.bX, 1.25), Y(B0.boca, 1.2), Math.max(3, p.bW), p.bS, p.bO, p.dente, cn);
      } }

    /* óculos e chapéus acompanham a virada do rosto */
    if (oculos && oculos !== "nenhum") {
      const ar = oculos === "rosa" ? "#FFFFFF" : oculos === "juliete" ? "#38BDF8" : "#111827", le = oculos === "rosa" ? "#DB2777" : oculos === "juliete" ? "#0369A1" : "#1F2937", y = Y(-5, 1.1);
      ctx.strokeStyle = ar; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(X(-56, 0), y - 4); ctx.lineTo(X(56, 0), y - 4); ctx.stroke();
      for (const l of [-1, 1]) { ctx.save(); ctx.translate(X(l * 22, 1.15), y); ctx.rotate(l * -.1); ctx.fillStyle = ar; ctx.beginPath(); ctx.roundRect(-21, -15, 42, 31, 13); ctx.fill(); ctx.fillStyle = le; ctx.beginPath(); ctx.roundRect(-17, -11, 34, 23, 10); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.5)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-9, -1); ctx.lineTo(-3, -6); ctx.stroke(); ctx.restore(); }
    }
    if (cab === "faixa" || nos) {
      const y0 = Y(-37, .7), fa = (c, d, h) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-60, y0 + 3 - d); ctx.quadraticCurveTo(0, y0 - 13 - d + inc * 4, 60, y0 + 3 - d); ctx.lineTo(63, y0 + 3 + h - d); ctx.quadraticCurveTo(0, y0 - 13 + h - d + inc * 4, -63, y0 + 3 + h - d); ctx.fill(); };
      ctx.save(); macia(ctx, CAB.map(([x, y]) => [x * 1.02, y * 1.02])); ctx.clip(); if (nos) { fa("#B4232E", 0, 17); fa("#E23B45", 0, 13.5); } else { fa("#B91C1C", 0, 16); fa("#EF4444", 0, 13); fa("#fff", -5, 4); } ctx.restore();
    } else if (cab === "chef") {
      ctx.save(); ctx.translate(X(0, .2), Y(-52, .2)); ctx.rotate(m.topete.x * .3);
      ctx.fillStyle = "#CBD5E1"; ctx.beginPath(); ctx.arc(-21, -20, 18, 0, TAU); ctx.arc(2, -28, 22, 0, TAU); ctx.arc(24, -20, 18, 0, TAU); ctx.roundRect(-33, -14, 66, 24, 7); ctx.fill();
      ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(-23, -22, 17, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(0, -30, 21, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.arc(22, -22, 17, 0, TAU); ctx.fill(); ctx.beginPath(); ctx.roundRect(-33, -14, 66, 20, 7); ctx.fill(); ctx.restore();
    } else if (cab === "coroa") {
      ctx.save(); ctx.translate(X(0, .2), Y(-56, .2)); ctx.rotate(m.topete.x * .25);
      for (const [c, d] of [["#D97706", 2.5], ["#FACC15", 0]]) { ctx.fillStyle = ctx.strokeStyle = c; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-24, 10 + d); ctx.lineTo(-29, -15 + d); ctx.lineTo(-11, -3 + d); ctx.lineTo(0, -22 + d); ctx.lineTo(11, -3 + d); ctx.lineTo(29, -15 + d); ctx.lineTo(24, 10 + d); ctx.closePath(); ctx.fill(); ctx.stroke(); }
      ctx.fillStyle = "#EF4444"; ctx.beginPath(); ctx.arc(0, 2, 4.5, 0, TAU); ctx.fill(); ctx.restore();
    } else if (cab === "bone") {
      const y = Y(-34, .5), domo = [[-62, y + 4], [-60, -48], [-34, -68], [0, -73], [34, -68], [60, -48], [62, y + 4], [32, y - 3], [0, y - 5], [-32, y - 3]];
      ctx.fillStyle = "#1D4ED8"; macia(ctx, domo); ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = "#3B82F6"; macia(ctx, domo, -6, -5); ctx.fill(); ctx.restore();
      ctx.fillStyle = "#1E3A8A"; macia(ctx, [[X(-44, .6), y - 4], [X(0, .9), y - 12], [X(44, .6), y - 4], [X(50, 1.3), y + 7], [X(26, 1.6), y + 6], [X(0, 1.7), y + 4], [X(-26, 1.6), y + 6], [X(-50, 1.3), y + 7]]); ctx.fill();
      ctx.fillStyle = "#1D4ED8"; ctx.beginPath(); ctx.arc(X(0, .1), -73, 5, 0, TAU); ctx.fill();
    } else if (cab === "fone") {
      ctx.strokeStyle = "#1E293B"; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(X(0, -.2), Y(4, -.2), 67, PI * 1.03, PI * 1.97); ctx.stroke();
      for (const l of [-1, 1]) { const x = X(l * 66, -.5), y = Y(6, -.5); ctx.fillStyle = "#0F172A"; ctx.beginPath(); ctx.roundRect(x - 10, y - 22, 20, 42, 10); ctx.fill(); ctx.fillStyle = "#22D3EE"; ctx.beginPath(); ctx.roundRect(x - 4, y - 12, 8, 22, 4); ctx.fill(); }
    }
    ctx.restore();

    segura(false);
    for (const h of [maos.E, maos.D]) if (h.z >= .5) { if (h.z >= 1.5) braco(h); punho(h); }
    ctx.restore();
  }
  const max0 = v => Math.max(0, v);

  window.ZecaRigs = {
    drawBicho, drawMonkeyRig: drawBicho,
    drawSceneBg,
    drawPandaRig: (c, R) => drawBicho(c, { ...R, sp: "panda" }),
    drawLionRig: (c, R) => drawBicho(c, { ...R, sp: "leao" }),
    drawKoalaRig: (c, R) => drawBicho(c, { ...R, sp: "coala" }),
    pill
  };
})();
