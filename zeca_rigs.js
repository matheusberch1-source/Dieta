/* ---------- os quatro mascotes: desenho ----------
 * Adultos: corpo de atleta, olhar meio fechado, roupa de treino e tênis. Formas chapadas com um plano de sombra,
 * quinas onde há osso ou músculo e curvas no resto. Sem contorno preto. */
(() => {
  const PI = Math.PI, TAU = PI * 2, S = Math.sin, C = Math.cos;

  function pill(ctx, x, y, w, h, rot = 0, col = "rgba(255,255,255,.42)") {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(0, 0, w * 0.5, h * 0.5, 0, 0, TAU); ctx.fill();
    ctx.restore();
  }

  /* Cenários de treino, em cores sóbrias e quase parados, para o mascote aparecer. Chão em y = 292. */
  const CENARIO = {
    macaco: { dia: ["#8FB3BD", "#E3C9A4", "#7E98A0", "#5F7780", "#4A5A60", "#F2DDB8"], noite: ["#141C2B", "#33384F", "#232B40", "#1A2133", "#2B3144", "#4A4B66"] },
    panda:  { dia: ["#A9A096", "#CDC2B2", "#94897E", "#6F665E", "#57504B", "#E2D6C2"], noite: ["#1D1B20", "#35303A", "#2A262E", "#201D23", "#3A3440", "#564A52"] },
    leao:   { dia: ["#C98B5E", "#F0C88C", "#B47A50", "#8E5C3E", "#6E4A36", "#FBE0AC"], noite: ["#1C1A30", "#5A3444", "#3A2A40", "#2A2034", "#43303E", "#8A4C48"] },
    coala:  { dia: ["#8FAFA6", "#DAD9BC", "#7C9B8E", "#5C7C70", "#4B6258", "#EDE9CB"], noite: ["#12222A", "#28434A", "#1C343A", "#15282E", "#2C4448", "#41646A"] }
  };
  function drawSceneBg(ctx, sp, t, noite) {
    const c = (CENARIO[sp] || CENARIO.macaco)[noite ? "noite" : "dia"], caixa = (cor, ...l) => { ctx.fillStyle = cor; ctx.beginPath(); for (const [x, y, w, h, r = 0] of l) ctx.roundRect(x, y, w, h, r); ctx.fill(); };
    ctx.save(); ctx.lineCap = "round";
    const g = ctx.createLinearGradient(0, -40, 0, 290); g.addColorStop(0, c[0]); g.addColorStop(1, c[1]); ctx.fillStyle = g; ctx.fillRect(-60, -240, 440, 640);
    ctx.fillStyle = c[5]; ctx.globalAlpha = .55; ctx.beginPath(); ctx.arc(160, 158, 112, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;
    if (sp === "panda") {                     // academia de garagem: tijolo, espelho d'água de luz, gaiola e anilhas
      ctx.globalAlpha = .35; caixa(c[2], ...[[-30, 20, 44, 13], [22, 44, 36, 13], [258, 14, 40, 13], [284, 38, 44, 13], [-20, 84, 34, 13], [292, 96, 40, 13], [236, 62, 30, 13]].map(q => [...q, 2])); ctx.globalAlpha = 1;
      caixa(c[3], [16, -60, 9, 360], [66, -60, 9, 360], [246, -60, 9, 360], [296, -60, 9, 360], [10, 30, 300, 7]); caixa(c[2], [12, 176, 66, 7, 3], [242, 176, 66, 7, 3]);
      for (const [x, y, r] of [[20, 212, 25], [300, 212, 25]]) { ctx.fillStyle = c[4]; ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill(); ctx.fillStyle = c[2]; ctx.beginPath(); ctx.arc(x, y, r * .3, 0, TAU); ctx.fill(); }
    } else if (sp === "leao") {               // fim de tarde: mesas de pedra ao longe
      ctx.fillStyle = c[2]; ctx.beginPath(); ctx.moveTo(-60, 300); ctx.lineTo(-60, 206); ctx.lineTo(26, 200); ctx.lineTo(44, 158); ctx.lineTo(98, 154); ctx.lineTo(116, 214); ctx.lineTo(206, 222); ctx.lineTo(228, 176); ctx.lineTo(292, 172); ctx.lineTo(306, 206); ctx.lineTo(380, 200); ctx.lineTo(380, 300); ctx.fill();
      ctx.fillStyle = c[3]; ctx.beginPath(); ctx.moveTo(-60, 310); ctx.lineTo(-60, 176); ctx.lineTo(-6, 170); ctx.lineTo(20, 236); ctx.lineTo(96, 258); ctx.lineTo(232, 256); ctx.lineTo(300, 230); ctx.lineTo(322, 150); ctx.lineTo(380, 146); ctx.lineTo(380, 310); ctx.fill();
    } else if (sp === "coala") {              // parque da cidade com barras
      ctx.fillStyle = c[2]; ctx.beginPath(); for (const [x, y, r] of [[-10, 190, 56], [48, 214, 44], [104, 232, 36], [220, 230, 38], [276, 206, 48], [332, 184, 58]]) { ctx.moveTo(x + r, y); ctx.arc(x, y, r, 0, TAU); } ctx.rect(-60, 214, 440, 90); ctx.fill();
      caixa(c[3], [6, -60, 20, 370], [298, -60, 24, 370]); ctx.fillStyle = c[3]; ctx.beginPath(); ctx.ellipse(4, 6, 74, 32, .2, 0, TAU); ctx.ellipse(322, -4, 80, 36, -.2, 0, TAU); ctx.fill();
      caixa(c[4], [42, 118, 7, 180, 3], [104, 118, 7, 180, 3], [40, 116, 73, 7, 3]);
    } else {                                  // alto de um prédio, cidade atrás
      caixa(c[2], [-40, 150, 52, 160], [18, 112, 38, 200], [62, 172, 44, 140], [204, 160, 36, 150], [246, 96, 42, 210], [292, 140, 70, 170]);
      caixa(c[3], [-50, 206, 60, 110], [40, 200, 34, 110], [98, 222, 56, 90], [190, 216, 40, 90], [236, 190, 34, 120], [300, 198, 70, 110]);
      ctx.globalAlpha = noite ? .8 : .4; caixa(noite ? "#E9B75F" : c[5], ...[[26, 126], [38, 126], [26, 146], [254, 112], [268, 130], [254, 150], [304, 158], [318, 158], [-6, 168], [46, 216], [244, 206], [312, 214], [212, 176], [70, 186]].map(([x, y]) => [x, y, 6, 8, 1])); ctx.globalAlpha = 1;
    }
    ctx.fillStyle = c[4]; ctx.fillRect(-60, 282, 440, 120); ctx.fillStyle = c[3]; ctx.globalAlpha = .6; ctx.fillRect(-60, 282, 440, 4); ctx.globalAlpha = 1;
    ctx.restore();
  }

  /* ================= OS QUATRO MASCOTES: adultos, um esqueleto (zeca_motor.js), cada um com o seu corpo =================
   * Cabeça com cerca de 1/3 da altura, ombro largo, perna comprida, roupa de treino. Luz de cima e da esquerda.
   * Ponto com terceiro valor: 0 é curva macia, 1 é quina. */
  const junta = (...a) => self.ZecaMotor.junta(...a), mistura = (a, b, u) => a + (b - a) * u, prende = (v, a, b) => v < a ? a : v > b ? b : v, abs = Math.abs, max0 = v => Math.max(0, v);

  function macia(ctx, P, dx = 0, dy = 0) {
    const n = P.length; ctx.beginPath(); ctx.moveTo(P[0][0] + dx, P[0][1] + dy);
    for (let i = 0; i < n; i++) {
      const a = P[(i + n - 1) % n], b = P[i], c = P[(i + 1) % n], d = P[(i + 2) % n], sb = (1 - (b[2] || 0)) / 6, sc = (1 - (c[2] || 0)) / 6;
      ctx.bezierCurveTo(b[0] + (c[0] - a[0]) * sb + dx, b[1] + (c[1] - a[1]) * sb + dy, c[0] - (d[0] - b[0]) * sc + dx, c[1] - (d[1] - b[1]) * sc + dy, c[0] + dx, c[1] + dy);
    }
    ctx.closePath();
  }
  /* forma com sombra: a cor escura inteira e a clara deslocada para o lado da luz */
  function forma(ctx, P, cor, som, dx = -4, dy = -2.5, dentro) {
    ctx.fillStyle = som; macia(ctx, P); ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = cor; macia(ctx, P, dx, dy); ctx.fill(); dentro?.(); ctx.restore();
  }
  /* pedaço de braço ou perna: largura no começo, no músculo e no fim */
  function gomo(ctx, a, b, w0, wm, w1, cor, dx = 0, dy = 0, onde = .42) {
    const x = b[0] - a[0], y = b[1] - a[1], h = Math.hypot(x, y) || 1, nx = y / h, ny = -x / h, f = Math.atan2(y, x), p = (u, w) => [a[0] + x * u + nx * w / 2 + dx, a[1] + y * u + ny * w / 2 + dy], M = wm * 2 - (w0 + w1) / 2;
    ctx.fillStyle = cor; ctx.beginPath(); ctx.moveTo(...p(0, w0)); ctx.quadraticCurveTo(...p(onde, M), ...p(1, w1)); ctx.arc(b[0] + dx, b[1] + dy, w1 / 2, f - PI / 2, f + PI / 2); ctx.quadraticCurveTo(...p(onde, -M), ...p(0, -w0)); ctx.arc(a[0] + dx, a[1] + dy, w0 / 2, f + PI / 2, f + PI * 1.5); ctx.fill();
  }
  /* rabo: linha do meio que afina */
  function membro(ctx, L, w0, w1, cor) {
    const n = L.length - 1, e = [], d = [];
    for (let i = 0; i <= n; i++) { const a = L[Math.max(0, i - 1)], b = L[Math.min(n, i + 1)], x = b[0] - a[0], y = b[1] - a[1], h = Math.hypot(x, y) || 1, w = mistura(w0, w1, i / n) / 2; e.push([L[i][0] + y / h * w, L[i][1] - x / h * w]); d.unshift([L[i][0] - y / h * w, L[i][1] + x / h * w]); }
    ctx.fillStyle = cor; macia(ctx, [...e, ...d]); ctx.fill();
  }
  const quadro = (x, y, r) => { const c = C(r), s = S(r); return { x, y, r, p: (a, b, q) => q === undefined ? [x + a * c - b * s, y + a * s + b * c] : [x + a * c - b * s, y + a * s + b * c, q] }; };
  const dobra = M => [...M, ...M.slice(1, -1).reverse().map(([x, y, s]) => [-x, y, s])];   // desenha metade e espelha
  const escuro = (h, k) => "#" + [1, 3, 5].map(i => Math.round(parseInt(h.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");

  /* mão de adulto: palma que afina no pulso, três dedos com articulação e polegar. f = fechada, d = dedos abertos */
  function mao(ctx, x, y, ang, f, d, lado, cor, som, k, faixa) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(lado * k, k); ctx.lineCap = ctx.lineJoin = "round";
    if (f >= .55) {                          // punho: bloco com os nós dos dedos e o polegar cruzado
      const P = [[-9, 3], [-12, -6, .4], [-10, -17, .6], [0, -20, .3], [10, -17, .6], [12, -6, .4], [8, 3]];
      forma(ctx, P, cor, som, -2, -1.5);
      ctx.strokeStyle = som; ctx.lineWidth = 1.8; ctx.beginPath(); for (const i of [-3.6, 3.4]) { ctx.moveTo(i, -18); ctx.lineTo(i, -9); } ctx.stroke();
      ctx.strokeStyle = som; ctx.lineWidth = 7.6; ctx.beginPath(); ctx.moveTo(-9, -2); ctx.lineTo(3, -6); ctx.stroke(); ctx.strokeStyle = cor; ctx.lineWidth = 5.6; ctx.beginPath(); ctx.moveTo(-9, -2.8); ctx.lineTo(3, -6.8); ctx.stroke();
    } else {
      const u = f / .55, dedos = (o, w, c) => { ctx.strokeStyle = c; for (let i = -1; i <= 1; i++) { const a = i * (.1 + d * .3), n = (i ? 7.5 : 9) * (1 - u * .15), bx = i * 6 + o, j = [bx + S(a) * n, -13 - C(a) * n + o], a2 = a - u * .5 * (i || .4), q = n * (1 - u * .55); ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(bx, -10 + o); ctx.lineTo(j[0], j[1]); ctx.lineTo(j[0] + S(a2) * q, j[1] - C(a2) * q); ctx.stroke(); } };
      const pol = (o, w, c) => { const a = -.75 - d * .45 + u * .35; ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(-6 + o, -4 + o); ctx.lineTo(-7 + S(a) * 7 + o, -5 - C(a) * 7 + o); ctx.lineTo(-7 + S(a * .7) * 13 + o, -5 - C(a * .7) * 13 + o); ctx.stroke(); };
      dedos(1.1, 6.8, som); pol(1.1, 7, som); dedos(-.2, 5.6, cor); pol(-.2, 5.6, cor);
      forma(ctx, [[-6, 4], [-10, -4], [-9.5, -13, .4], [0, -15.5], [9.5, -13, .4], [9.5, -4], [6, 4]], cor, som, -1.6, -1);
    }
    if (faixa) { ctx.fillStyle = faixa[1]; ctx.beginPath(); ctx.roundRect(-9.5, -6, 19, 13, 3); ctx.fill(); ctx.fillStyle = faixa[0]; ctx.beginPath(); ctx.roundRect(-9.5, -6, 16, 12, 3); ctx.fill(); ctx.strokeStyle = faixa[1]; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(-9, -1); ctx.lineTo(8, -3); ctx.moveTo(-9, 3); ctx.lineTo(8, 1); ctx.stroke(); }
    ctx.restore();
  }

  /* tênis: sola grossa, bico, cadarço. Chão em y + 9 */
  function tenis(ctx, x, y, r, lado, c, k) {
    ctx.save(); ctx.translate(x, y + 9); ctx.rotate(r); ctx.scale(lado * k, k); ctx.lineCap = "round";
    forma(ctx, [[-13, -3, .6], [-13, -17], [-9, -25, .5], [6, -25, .5], [10, -17], [21, -12], [27, -4, .4], [26, -2]], c[0], c[1], -3, -2);
    ctx.strokeStyle = c[3]; ctx.lineWidth = 2.2; ctx.beginPath(); for (const i of [0, 1, 2]) { ctx.moveTo(4 + i * 4, -19 + i * 3); ctx.lineTo(9 + i * 4.2, -21 + i * 3.4); } ctx.stroke();
    ctx.fillStyle = c[3]; ctx.beginPath(); ctx.moveTo(-9, -8); ctx.lineTo(-1, -15); ctx.lineTo(3, -13); ctx.lineTo(-4, -6); ctx.fill();
    ctx.fillStyle = "#B9B4AA"; ctx.beginPath(); ctx.roundRect(-15, -6, 43, 7, [3, 5, 3, 3]); ctx.fill(); ctx.fillStyle = c[2]; ctx.beginPath(); ctx.roundRect(-15, -6, 42, 4.6, [3, 4, 2, 2]); ctx.fill();
    ctx.restore();
  }

  /* olho amendoado: pálpebra pesada, íris colorida, brilho pequeno. l: lado do rosto */
  function olho(ctx, x, y, rx, ry, aberto, baixo, inc, lx, ly, pup, C0, l) {
    const A = aberto <= 1 ? prende(aberto, 0, 1) * C0.aber : C0.aber + (aberto - 1) * (1.12 - C0.aber) * 4, lo = prende(baixo, 0, 1), q = inc * rx * .42;
    const yT = mistura(ry * .5, -ry, Math.min(1.12, A)), yB = mistura(ry * .86, ry * .08, lo * (A < .3 ? .4 : 1)), eY = l * inc < 0 ? 0 : 0, yL = (l < 0 ? -2.6 : 1.8) + q + eY, yR = (l < 0 ? 1.8 : -2.6) - q;
    ctx.save(); ctx.translate(x, y); ctx.lineCap = ctx.lineJoin = "round";
    if (yB - yT < 4.4) {                       // fechado: traço firme; sorrindo, arco para cima
      const b = mistura(4, -8, prende(lo * 1.5, 0, 1)), m = ry * .3 - b * .2; ctx.strokeStyle = C0.traco; ctx.lineWidth = 3.8; ctx.beginPath(); ctx.moveTo(-rx * .95, m + (l < 0 ? -1.5 : 1)); ctx.quadraticCurveTo(0, m + b * 1.5, rx * .95, m + (l < 0 ? 1 : -1.5)); ctx.stroke(); if (C0.cil) { ctx.lineWidth = 2.6; ctx.beginPath(); for (const [a, d, e] of [[.92, 6, 1], [.6, 4, 5]]) { ctx.moveTo(l * rx * a, m + b * (1 - a) * 1.6); ctx.lineTo(l * (rx * a + d), m + b * (1 - a) * 1.6 + (b < 0 ? -e : e)); } ctx.stroke(); } ctx.restore(); return;
    }
    const cima = () => ctx.bezierCurveTo(-rx * .62, yT * 1.18 + q * .9, rx * .62, yT * 1.18 - q * .9, rx, yR);
    ctx.beginPath(); ctx.moveTo(-rx, yL); cima(); ctx.bezierCurveTo(rx * .6, yB * 1.25, -rx * .6, yB * 1.25, -rx, yL); ctx.closePath();
    ctx.save(); ctx.clip(); ctx.fillStyle = C0.branco; ctx.fillRect(-rx - 2, -ry * 2, rx * 2 + 4, ry * 4);
    const R = ry * .86, px = lx * rx * .46, py = ly * ry * .34 + (yT + yB) * .28;
    ctx.fillStyle = C0.iris[1]; ctx.beginPath(); ctx.arc(px, py, R, 0, TAU); ctx.fill(); ctx.fillStyle = C0.iris[0]; ctx.beginPath(); ctx.arc(px, py + R * .16, R * .8, 0, TAU); ctx.fill();
    ctx.fillStyle = C0.pupila; ctx.beginPath(); ctx.arc(px, py, R * .56 * pup, 0, TAU); ctx.fill();
    ctx.fillStyle = "rgba(40,22,30,.26)"; ctx.beginPath(); ctx.moveTo(-rx, yL - 9); ctx.lineTo(-rx, yL + 1.5); ctx.bezierCurveTo(-rx * .62, yT * 1.18 + q * .9 + 4.4, rx * .62, yT * 1.18 - q * .9 + 4.4, rx, yR + 1.5); ctx.lineTo(rx, -ry * 2); ctx.lineTo(-rx, -ry * 2); ctx.fill();
    ctx.fillStyle = "#fff"; ctx.beginPath(); ctx.arc(px - R * .32, py - R * .3, R * (.24 + C0.bri * .1), 0, TAU); if (C0.bri > .02) ctx.arc(px + R * .36, py + R * .38, R * .15 * C0.bri, 0, TAU); ctx.fill(); ctx.restore();
    ctx.strokeStyle = C0.traco; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.moveTo(-rx, yL); cima(); ctx.stroke();
    if (C0.cil) { const y0 = l < 0 ? yL : yR, a = Math.min(0, yT * .55); ctx.fillStyle = C0.traco; ctx.beginPath(); ctx.moveTo(l * rx * .5, yT * .74); ctx.quadraticCurveTo(l * rx * .95, a * .9, l * (rx + 6.5), y0 - 7.5); ctx.quadraticCurveTo(l * (rx + 2.5), y0 - 2, l * (rx + 5.5), y0 - .5); ctx.quadraticCurveTo(l * (rx + 1), y0 + 1.8, l * (rx - 2), y0 + 1); ctx.fill(); }
    ctx.globalAlpha = Math.min(.9, .5 + C0.olheira * .4); ctx.lineWidth = 1.5 + C0.olheira; ctx.beginPath(); ctx.moveTo(rx * .8, yB * .75); ctx.quadraticCurveTo(0, yB * 1.12, -rx * .8, yB * .75); ctx.stroke();   // olheira leve
    ctx.restore();
  }

  function boca(ctx, x, y, w, s, o, dente, C0, presa) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(-.075 * prende(s, 0, 1)); ctx.lineCap = ctx.lineJoin = "round"; const cy = -s * 4;
    if (o < .07) {                             // boca fechada: um canto sobe mais que o outro
      ctx.strokeStyle = C0.traco; ctx.lineWidth = 3.4; ctx.beginPath(); ctx.moveTo(-w, cy + 1); ctx.quadraticCurveTo(-w * .1, cy + s * 11, w, cy - s * 1.5); ctx.stroke(); ctx.restore(); return;
    }
    const red = (1 - prende(s, 0, 1)) * o * 13, f = cy + 5 + o * 29, P = () => { ctx.beginPath(); ctx.moveTo(-w, cy); ctx.bezierCurveTo(-w * .5, cy + s * 4 - red, w * .5, cy + s * 4 - red, w, cy - 1); ctx.bezierCurveTo(w * .86, f, -w * .8, f, -w, cy); ctx.closePath(); };
    P(); ctx.fillStyle = "#4A1A1C"; ctx.strokeStyle = C0.traco; ctx.lineWidth = 3; ctx.fill(); ctx.stroke(); ctx.save(); P(); ctx.clip();
    ctx.fillStyle = "#B9494B"; ctx.beginPath(); ctx.ellipse(0, cy + (f - cy) * .84, w * .56, (f - cy) * .26, 0, 0, TAU); ctx.fill();
    if (dente > .05 && s > .1) { ctx.fillStyle = "#F7F2E8"; ctx.beginPath(); ctx.moveTo(-w, cy - 6); ctx.lineTo(-w * .84, cy + 3); ctx.quadraticCurveTo(0, cy + 4 + 4 * dente + s * 3, w * .84, cy + 2); ctx.lineTo(w, cy - 6); ctx.fill(); if (presa) for (const l of [-1, 1]) { ctx.beginPath(); ctx.moveTo(l * w * .72, cy + 1); ctx.lineTo(l * w * .52, cy + 11); ctx.lineTo(l * w * .34, cy + 3); ctx.fill(); } }
    ctx.restore(); ctx.restore();
  }

  /* corpo: larg ombro, cint cintura, anca quadril, br = larguras do braço (ombro, bíceps, cotovelo, antebraço, pulso), pe = largura da perna (coxa, joelho, tornozelo) */
  const BICHO = {
    macaco: { larg: 43, cint: 27, anca: 25, tronco: 76, perna: 42, br: [20, 21, 14, 17, 10.5], pe: [28, 20, 15], cabK: .76, olho: [19.5, -5, 13.6, 11.4], aber: .8, boca: 33, sob: -21, pesc: 21,
      cab: dobra([[0, -55], [26, -52], [47, -37], [54, -12], [55, 10], [49, 31, .2], [30, 54, .45], [12, 61, .2], [0, 61]]), iris: ["#C98A35", "#7A4A18"],
      roupa: { cor: ["#3E7A58", "#28543C"], calca: ["#363B47", "#22262F"], pe: ["#E9E5DB", "#BFB9AC", "#FFFFFF", "#3E7A58"], capuz: 1 } },
    panda:  { larg: 57, cint: 45, anca: 36, tronco: 75, perna: 36, br: [29, 30, 21, 25, 15.5], pe: [38, 28, 21], cabK: .8, olho: [23, -2, 12, 10.4], aber: .72, boca: 36, sob: -25, pesc: 34, esc: 1.03,
      cab: dobra([[0, -50], [30, -48], [55, -32], [64, -3], [63, 25, .2], [48, 48, .4], [22, 59, .2], [0, 60]]), iris: ["#B98B52", "#6A4826"],
      roupa: { cor: ["#B23238", "#7E1F28"], calca: ["#41454F", "#2A2D35"], pe: ["#2F323B", "#1C1E24", "#E6E0D4", "#B23238"], cinto: 1, faixas: ["#E8E1D2", "#B9AF9C"] } },
    leao:   { larg: 53, cint: 30, anca: 28, tronco: 80, perna: 43, br: [25, 26, 17, 20, 12.5], pe: [32, 23, 17], cabK: .75, olho: [19.5, -8, 13, 10.6], aber: .76, boca: 38, sob: -23, pesc: 28, esc: .97,
      cab: dobra([[0, -50], [26, -49], [46, -35], [52, -8], [51, 16], [43, 40, .3], [25, 58, .4], [0, 63]]), iris: ["#E0A32E", "#8E5A12"],
      roupa: { cor: ["#ECE8DF", "#BCB5A8"], calca: ["#33476B", "#212F4A"], pe: ["#ECE8DF", "#BCB5A8", "#FFFFFF", "#C9962E"], corrente: 1 } },
    coala:  { larg: 42, cint: 33, anca: 29, tronco: 70, perna: 36, br: [23, 23, 17, 20, 14], pe: [31, 23, 17], cabK: .82, olho: [30, -5, 11.8, 10.6], aber: .62, boca: 41, sob: -23, pesc: 24, esc: 1.03,
      cab: dobra([[0, -50], [28, -48], [49, -33], [56, -4], [54, 22, .2], [40, 47, .35], [18, 58, .2], [0, 59]]), iris: ["#7FA3B5", "#41606F"],
      roupa: { cor: ["#C98F35", "#935F1C"], calca: ["#3D4A48", "#28312F"], pe: ["#D9D4C8", "#A8A294", "#FFFFFF", "#C98F35"], capuz: 1, manga: 1, fone: 1 } }
  };

  /* as versões femininas: ombro mais estreito, cintura marcada, traço fino, cabelo e roupa próprios. O resto vem do mesmo corpo */
  const FEM = {
    macaco: { larg: 36, cint: 23, anca: 28, perna: 43, br: [15, 15, 11, 13, 8.6], pe: [27, 17, 11.5], olho: [19.5, -4, 14.4, 13], aber: .9, boca: 34, sob: -20, pesc: 15, esc: .97,
      cab: dobra([[0, -55], [26, -52], [46, -37], [52, -12], [52, 8], [45, 29], [28, 50, .2], [11, 59], [0, 60]]), iris: ["#5E9C6A", "#2F5F40"], roupa: { cor: ["#E07A5F", "#A94C3C"], calca: ["#3B3550", "#262237"], pe: ["#F1ECE4", "#C6BEB2", "#FFFFFF", "#E07A5F"], capuz: 1 } },
    panda: { larg: 46, cint: 35, anca: 38, perna: 37, br: [21, 21, 15, 18, 12], pe: [35, 23, 16], olho: [22.5, -1, 13, 12], aber: .84, boca: 36, sob: -22, pesc: 23, esc: .99,
      cab: dobra([[0, -50], [30, -48], [54, -32], [62, -3], [59, 23], [43, 46, .2], [19, 57], [0, 58]]), roupa: { cor: ["#8E4585", "#5F2A5C"], calca: ["#3A3D49", "#25272F"], pe: ["#F1ECE4", "#C6BEB2", "#FFFFFF", "#8E4585"], faixas: ["#F0E6EE", "#C2AFC0"] } },
    leao: { larg: 42, cint: 25, anca: 30, perna: 45, br: [18, 18, 13, 15, 9.8], pe: [29, 19, 13], olho: [19.5, -7, 14, 12.2], aber: .86, boca: 38, sob: -24, pesc: 18, esc: .95,
      cab: dobra([[0, -50], [26, -49], [45, -35], [50, -8], [48, 16], [39, 39, .2], [21, 56, .2], [0, 60]]), roupa: { cor: ["#2F8F8A", "#1D615F"], calca: ["#30364E", "#1F2336"], pe: ["#F1ECE4", "#C6BEB2", "#FFFFFF", "#C9962E"], corrente: 1 } },
    coala: { larg: 36, cint: 27, anca: 31, perna: 37, br: [17, 17, 13, 15.5, 11], pe: [29, 19, 13], olho: [29.5, -4, 12.8, 12.2], aber: .76, boca: 41, sob: -24, pesc: 17, esc: 1,
      cab: dobra([[0, -50], [28, -48], [49, -33], [55, -4], [52, 21], [37, 46, .2], [17, 57], [0, 58]]), roupa: { cor: ["#D9829B", "#A3536C"], calca: ["#3E4657", "#292F3C"], pe: ["#F1ECE4", "#C6BEB2", "#FFFFFF", "#D9829B"], capuz: 1, manga: 1, fone: 1 } }
  };
  for (const k in FEM) FEM[k] = { ...BICHO[k], ...FEM[k] };

  /* idade e saúde mudam a cor do pelo. idade em anos; seco (0 a 1) = sem água e sem comida; vico (0 a 1) = bem cuidado */
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), hex = v => "#" + v.map(x => Math.round(prende(x, 0, 255)).toString(16).padStart(2, "0")).join(""), tinta = (a, b, k) => { const x = rgb(a), y = rgb(b); return hex(x.map((v, i) => v + (y[i] - v) * k)); };
  const GRISALHO = { tuft: ["#CFCBC6", .88], tuftHi: ["#F1EEEA", .8], sobr: ["#CFCBC6", .85], mane: ["#9C9188", .62], maneLight: ["#D9D0C5", .74], fur: ["#B9B0A6", .3], furDark: ["#8C847C", .24], furLight: ["#DAD4CC", .4], limb: ["#6A6C74", .5], limbDark: ["#4A4C54", .42], mao: ["#A8A29B", .28] }, peles = new Map();
  function pelagem(sp, pal, ci, se, vi) {
    ci = Math.round(ci * 12) / 12; se = Math.round(se * 16) / 16; vi = Math.round(vi * 8) / 8; if (!ci && !se && !vi) return pal;
    let m = peles.get(pal); if (!m) peles.set(pal, m = {}); const k = sp + ci + "_" + se + "_" + vi; if (m[k]) return m[k];
    const o = { ...pal, sobr: pal.sobr || (sp === "macaco" ? escuro(pal.tuft, .75) : sp === "leao" ? pal.mane : pal.traco || "#2A1711") };
    for (const c in o) {
      if (typeof o[c] !== "string" || !/^#[\da-f]{6}$/i.test(o[c])) continue;
      if (ci && GRISALHO[c]) o[c] = tinta(o[c], GRISALHO[c][0], GRISALHO[c][1] * ci);
      if (/^(traco|nariz|risco)$/.test(c)) continue; const v = rgb(o[c]), l = v[0] * .3 + v[1] * .59 + v[2] * .11;
      if (se) o[c] = tinta(hex(v.map((x, i) => x + (l * .92 + [7, 2, -9][i] - x) * .66 * se)), "#8B8272", .2 * se); else if (vi) o[c] = hex(v.map(x => l + (x - l) * (1 + .14 * vi) + 3 * vi));
    }
    return m[k] = o;
  }

  /* jaquetas do desafio de 30 dias, uma cor por mês */
  const JAQ = [["#2A6FB0", "#184873"], ["#C4452F", "#86291B"], ["#D9812B", "#985314"], ["#2F9C95", "#1B625E"], ["#8E2F45", "#5C1A2A"], ["#1F8FC4", "#125C81"], ["#4A4F5C", "#2B2E37"], ["#4C8A3A", "#2E5822"], ["#6B4AA0", "#432C69"], ["#B8762A", "#7A4A14"], ["#23262E", "#101217"], ["#1C6E4C", "#0F442E"]];
  /* R: { sp, p: pose do motor, pal, cfg, forma: { muscle, chubby (negativo = magro), g (de 0, começando, a 1, no auge), idade em anos, seco, vico }, det (perto, com detalhes), t, prop(ctx, mãoE, mãoD, quadro) } */
  function drawBicho(ctx, R) {
    const { cfg, modo, t } = R, sp = BICHO[R.sp] ? R.sp : "macaco", fem = !!R.forma.fem, B0 = (fem ? FEM : BICHO)[sp], F0 = R.forma, idade = F0.idade ?? 27, se = prende(F0.seco || 0, 0, 1), vc = prende(F0.vico || 0, 0, 1), jov = prende((20.5 - idade) / 6.5, 0, 1), vel = prende((idade - 38) / 34, 0, 1), ci = prende((idade - 41) / 24, 0, 1);
    const pal = pelagem(sp, R.pal, ci, se, vc); let p = R.p;
    if (se || vel > .15 || vc) {               // a postura conta a história: seco e velho curvam, bem cuidado abre o peito
      const c = se + vel * .42, d = vc * (1 - vel * .5); p = Object.assign({}, p, { cabY: p.cabY + c * 6, inclina: p.inclina + c * .2 - d * .05, ombE: p.ombE - c * 5 + d * 2.4, ombD: p.ombD - c * 5 + d * 2.4, peitoY: p.peitoY - c * 5 + d * 2.5, peitoR: p.peitoR + c * .045, bS: p.bS - se * (p.bO > .3 ? .35 : .95), orel: p.orel });
    }
    const m = p.m, mu = F0.muscle * (fem ? .72 : 1), go = F0.chubby, cheio = max0(go), det = prende(((R.det || 0) - .25) * 2, 0, 1);
    /* tempo de treino: 0 é um cara magro, começando; 1 é encorpado. Nunca vira criança. */
    const g0 = R.forma.g ?? .45, fx = (a, b) => g0 < .45 ? mistura(a, 0, g0 / .45) : mistura(0, b, (g0 - .45) / .55), alto = (1 + fx(-.07, .035) - jov * .035 - vel * .035) * (B0.esc || 1), grosso = 1 + fx(-.13, .08) + mu * .34 + go * .16 - jov * .07 - se * .24 - vel * .07, esC = B0.cabK * (1 + fx(.05, -.03) + jov * .105);
    const mac = sp === "macaco", pan = sp === "panda", leo = sp === "leao", coa = sp === "coala";
    const pelo = pal.limb || pal.fur, peloS = pal.limbDark || pal.furDark, maoC = pal.mao || pal.skinShade, maoS = pal.maoS || escuro(pal.skinShade, .78);
    const C0 = { traco: pal.traco || "#2A1711", pupila: "#160D0A", cil: fem ? 1 : 0, iris: B0.iris, aber: B0.aber * (1 - se * .3 - vel * .1) + jov * .1 + vc * .05, bri: prende(p.bri + vc * .45, 0, 1), branco: se || vel > .5 ? tinta("#F6F1E6", "#E2BFAE", se * .75 + vel * .2) : "#F6F1E6", olheira: se + vel * .45 };
    const cabK = cfg.cabeca, cab = modo === "treino" ? "faixa" : modo === "chef" ? "chef" : cabK, oculos = modo === "financas" ? "rosa" : cfg.oculos;
    const roupa = modo === "financas" ? "plumas" : modo === "festa" ? "medalha" : cfg.roupa, lisa = roupa === "nenhum" || roupa === "nenhuma", nu = lisa && !fem, MES = /^mes(\d\d)$/.exec(roupa || ""), RO = { ...B0.roupa, ...(MES ? { cor: JAQ[MES[1] - 1] || JAQ[0], capuz: 1, manga: 1, corrente: 0 } : roupa === "regata" ? { cor: ["#3C86B4", "#235A7E"], capuz: 0, manga: 0 } : lisa && fem ? { cor: ["#3A3E49", "#24272F"], capuz: 0, manga: 0, corrente: 0, fone: 0 } : {}) };
    ctx.save(); ctx.lineCap = ctx.lineJoin = "round";
    ctx.translate(160 + p.raizX, 308 - p.raizY); ctx.scale(.87 * alto, .87 * alto);
    const e = prende(p.estica, -.24, .24) * .7; ctx.scale(1 / (1 + e), 1 + e);
    if (p.giro) { ctx.translate(0, -128); ctx.rotate(p.giro); ctx.translate(0, 128); }

    /* ---- esqueleto: o chão fica em y = 0 ---- */
    const PE = B0.perna, alt = 20 + PE * 1.96, senta = -23 + go * 2, Q = quadro(p.quadX * 1.1, Math.min(senta, -alt + (p.quadY > 0 ? p.quadY * (alt + senta) / 36 : p.quadY * 1.2)), p.quadR);
    const pc = Q.p(0, -B0.tronco - p.peitoY), T = quadro(pc[0], pc[1], p.quadR * .5 + p.peitoR), nk = T.p(0, -9), K = quadro(nk[0] + p.cabX, nk[1] + p.cabY, T.r * .4 + p.cabR), hc = K.p(p.vira * 4, -53);
    const larg = B0.larg * (1 + fx(-.13, .06) - jov * .09 - se * .09 - vel * .04) + mu * 11 + go * 5, cint = B0.cint * (1 + fx(-.07, .02) - jov * .04 - se * .08 + vel * .07) + mu * 2 + go * (go > 0 ? 30 : 17) + max0(m.barriga.x) * 12 + (p.ar || 0) * .4, anca = B0.anca + go * 14 + mu * 2;
    const amC = prende(m.cabeca.x, -.13, .13) * .6, esX = esC * (1 - amC * .8) * (1 + cheio * .08), esY = esC * (1 + amC);
    const naCabeca = (x, y) => { const a = x * esX, b = (y - 53) * esY + 53, c = C(K.r), n = S(K.r); return [hc[0] + a * c - b * n, hc[1] + a * n + b * c]; };

    /* ---- rabo ---- */
    if (mac || leo) {
      const r0 = Q.p(leo ? -12 : -10, 2), base = leo ? [2.6, 2.4, 2.2, 2.35, 2.9, 3.6, 4.3] : [2.7, 2.75, 3.1, 3.7, 4.45, 5.3, 6.2], L = [r0]; let x = r0[0], y = r0[1]; const n = leo ? 15 : 19;
      const an = base.map((b, i) => b + p.raboR + p.raboC * i * .16 + prende(m.rabo[i].x * .6, -.5, .5) + S(t * 1.9 - i * .62) * .07 * p.raboO * (.4 + i * .16) + Q.r);
      for (let i = 0; i < n; i++) { const u = i / n * 6, k = u | 0, a = mistura(an[k], an[k + 1], u - k); x += C(a) * 7.6; y = Math.min(-7, y + S(a) * 7.6); L.push([x, y]); }
      membro(ctx, L, leo ? 9 : 11, leo ? 6 : 7.5, pal.furDark);
      if (leo) { const f = L[n], h = L[n - 2]; ctx.save(); ctx.translate(f[0], f[1]); ctx.rotate(Math.atan2(f[1] - h[1], f[0] - h[0]) + m.rabo[6].x * .5); ctx.fillStyle = pal.mane; macia(ctx, [[-5, -5], [7, -10], [30, 0, 1], [8, 10], [-6, 5]]); ctx.fill(); ctx.restore(); }
    }
    if (roupa === "capa") {
      const a = T.p(-larg + 5, -2), b = T.p(larg - 5, -2), v = m.pano.x * 46, h = m.pano2.x * 34, o = S(t * 2.4) * 3;
      for (const [c, d] of [["#6E1620", 0], ["#A3252F", 5]]) { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(a[0] + d, a[1] + d); ctx.lineTo(b[0] - d, b[1] + d); ctx.bezierCurveTo(b[0] + 14 + v * .4 - d, b[1] + 50, b[0] + 12 + v - d, -60 - h, 50 + v + o - d, -18 - h - d); ctx.lineTo(16 + v * .8, -26 - h * .7 - d); ctx.lineTo(-14 + v * .8, -16 - h * .7 - d); ctx.lineTo(-50 + v + o + d, -20 - h - d); ctx.bezierCurveTo(a[0] - 12 + v + d, -60 - h, a[0] - 14 + v * .4 + d, a[1] + 50, a[0] + d, a[1] + d); ctx.fill(); }
    }

    /* ---- pernas: calça de treino e tênis ---- */
    const [cx, jo, to] = B0.pe.map((w, i) => w * (1 + fx(-.1, .05) - jov * .06 - se * .16 - vel * .05) + mu * [6, 4, 2][i] + go * [9, 6, 3][i]), sentado = p.quadY > 20 && Q.y > senta - 9, CA = RO.calca, pernas = [];
    for (const l of [-1, 1]) {
      const s = l < 0 ? "E" : "D", q = Q.p(l * (anca - cx * .5 + 1), 0), px = l * (anca * .78 + 3 + mu * 3 + go * 3) + p["pe" + s + "x"] * 1.15, py = -9 - p["pe" + s + "y"] * 1.25, r = p["pe" + s + "r"], tx = px - S(r) * 8 * l, ty = py - 11;
      const j = junta(q[0], q[1], tx, ty, PE, PE, -l * .8), li = (q[0] + tx) / 2 + l * 27; if ((j.x - li) * l > 0) j.x = mistura(j.x, li, .75);   // joelho vem para a frente em vez de abrir demais
      pernas.push(() => {
        const c = l > 0 ? [escuro(CA[0], .82), CA[1]] : CA, J = [j.x, j.y], f = [tx, ty];
        tenis(ctx, px, py, r, l, RO.pe, .86 + mu * .05);
        gomo(ctx, J, f, jo, jo * 1.02, to, c[1], 0, 0, .35); gomo(ctx, q, J, cx, cx * .98, jo, c[1]);
        gomo(ctx, J, f, jo - 5, jo * 1.02 - 5, to - 4, c[0], -1.8, -.6, .35); gomo(ctx, q, J, cx - 6, cx * .98 - 6, jo - 5, c[0], -2, -.6);
        const a = Math.atan2(ty - j.y, tx - j.x) - PI / 2; ctx.save(); ctx.translate(tx, ty); ctx.rotate(a); ctx.fillStyle = CA[1]; ctx.beginPath(); ctx.roundRect(-to * .56, -5, to * 1.12, 7.5, 3); ctx.fill(); ctx.restore();
      });
    }
    if (!sentado) for (const f of pernas) f();

    /* ---- pescoço (atrás da gola) ---- */
    const PW = B0.pesc * (1 + mu * .22 + cheio * .2 + fx(-.1, .06) - jov * .12 - se * .2) / 2;
    if (RO.capuz && !nu) forma(ctx, [T.p(-larg * .66, 5), T.p(-larg * .56, -13), T.p(0, -21), T.p(larg * .56, -13), T.p(larg * .66, 5), T.p(0, 14)], escuro(RO.cor[1], .82), escuro(RO.cor[1], .7));

    /* ---- tronco ---- */
    const co = cheio * 8, tor = [T.p(-PW - 2, -9), T.p(-larg * .74, -3), T.p(-larg, 9), T.p(-larg * .95, 25), Q.p(-cint - co * .5, -30), Q.p(-anca - 1 - co, -7), Q.p(-anca * .7, 9), Q.p(0, 13), Q.p(anca * .7, 9), Q.p(anca + 1 + co, -7), Q.p(cint + co * .5, -30), T.p(larg * .95, 25), T.p(larg, 9), T.p(larg * .74, -3), T.p(PW + 2, -9)];
    const bv = p.vira * 5, cos = Q.y - 9;
    const peito = (cor, som) => { if (fem) { if (!coa) { ctx.strokeStyle = som; ctx.lineWidth = 2.2; ctx.globalAlpha = .5 * (1 - jov * .6); const a = T.p(-larg * .6 + bv, 35), c = T.p(larg * .6 + bv, 35), b = T.p(bv, 40); ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo(...b, ...c); ctx.stroke(); ctx.globalAlpha = 1; } return; } if (coa && !nu) return;              // peitoral e barriga em poucas linhas
      ctx.strokeStyle = som; ctx.lineWidth = 2.6; ctx.globalAlpha = .75; const a = T.p(-larg * .62 + bv, 33), b = T.p(bv, 37), c = T.p(larg * .62 + bv, 33), o = 7 + mu * 4;
      ctx.beginPath(); ctx.moveTo(...a); ctx.quadraticCurveTo((a[0] + b[0]) / 2, a[1] + o, ...b); ctx.quadraticCurveTo((c[0] + b[0]) / 2, c[1] + o, ...c); ctx.moveTo(...T.p(bv, 24)); ctx.lineTo(...b); ctx.stroke(); ctx.globalAlpha = 1;
    };
    const barra = () => { ctx.fillStyle = CA[1]; macia(ctx, [Q.p(-anca - 20, -11, 1), Q.p(anca + 20, -11, 1), Q.p(anca + 20, 30, 1), Q.p(-anca - 20, 30, 1)]); ctx.fill(); ctx.fillStyle = CA[0]; macia(ctx, [Q.p(-anca - 20, -4, 1), Q.p(anca - 5, -4, 1), Q.p(anca - 8, 30, 1), Q.p(-anca - 20, 30, 1)]); ctx.fill(); if (fem) return; ctx.strokeStyle = "#D8D3C8"; ctx.lineWidth = 2.2; ctx.beginPath(); for (const l of [-1, 1]) { const a = Q.p(l * 3 + bv * .4, -5), v = m.pano.x * 8; ctx.moveTo(...a); ctx.quadraticCurveTo(a[0] + l * 2, a[1] + 8, a[0] + l * 3 + v, a[1] + 15); } ctx.stroke(); };
    forma(ctx, tor, pal.fur, pal.furDark, -5, -2, () => {
      if (mac || leo || coa) { const B = [T.p(bv, 6), T.p(larg * .55 + bv, 16), T.p(larg * .6 + bv, 36), Q.p(cint * .62 + bv, -30), Q.p(cint * .5 + bv, 6), Q.p(-cint * .5 + bv, 6), Q.p(-cint * .62 + bv, -30), T.p(-larg * .6 + bv, 36), T.p(-larg * .55 + bv, 16)]; ctx.fillStyle = pal.skinShade; macia(ctx, B); ctx.fill(); }
      if (pan) { ctx.fillStyle = pelo; macia(ctx, [T.p(-larg - 12, -30), T.p(larg + 12, -30), T.p(larg + 12, 22), T.p(bv, 30), T.p(-larg - 12, 22)]); ctx.fill(); }
      if (nu) { peito(pal.fur, pal.furDark); if (go < .3) { ctx.strokeStyle = pal.furDark; ctx.lineWidth = 2.2; ctx.globalAlpha = .35 + mu * .4; ctx.beginPath(); for (const y of [-38, -26]) { ctx.moveTo(...Q.p(bv - 11, y)); ctx.lineTo(...Q.p(bv + 11, y)); } ctx.moveTo(...Q.p(bv, -46)); ctx.lineTo(...Q.p(bv, -16)); ctx.stroke(); ctx.globalAlpha = 1; } }
      if (!nu) {
        const cava = RO.capuz || RO.manga ? 1.1 : .72, go2 = RO.capuz ? 3 : 14;   // camiseta: cava aberta na regata, fechada no moletom
        const V = [T.p(-larg * cava - (cava > 1 ? 6 : 0), -12, .6), T.p(-PW - 1, -13, .5), T.p(bv * .6, go2), T.p(PW + 1, -13, .5), T.p(larg * cava + (cava > 1 ? 6 : 0), -12, .6), T.p(larg * (cava > 1 ? 1.2 : .74), 16), T.p(larg * 1.15, 31, .3), Q.p(anca + 24, -8, 1), Q.p(anca + 24, -2, 1), Q.p(0, 1), Q.p(-anca - 24, -2, 1), Q.p(-anca - 24, -8, 1), T.p(-larg * 1.15, 31, .3), T.p(-larg * (cava > 1 ? 1.2 : .74), 16)];
        barra(); ctx.fillStyle = RO.cor[1]; macia(ctx, V); ctx.fill(); ctx.save(); ctx.clip(); ctx.fillStyle = RO.cor[0]; macia(ctx, tor, -7 - mu * 2, -1); ctx.fill(); peito(...RO.cor);
        ctx.strokeStyle = RO.cor[1]; ctx.lineWidth = 2.4; ctx.globalAlpha = .7; ctx.beginPath(); ctx.moveTo(...Q.p(-cint * .9, -22)); ctx.quadraticCurveTo(...Q.p(-cint * .4, -16), ...Q.p(-cint * .2, -19)); ctx.moveTo(...Q.p(cint * .95, -30)); ctx.quadraticCurveTo(...Q.p(cint * .5, -22), ...Q.p(cint * .3, -24)); ctx.stroke(); ctx.globalAlpha = 1; ctx.restore();
        if (coa) { ctx.strokeStyle = RO.cor[1]; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(...Q.p(-19 + bv, -10)); ctx.lineTo(...Q.p(-14 + bv, -29)); ctx.lineTo(...Q.p(14 + bv, -29)); ctx.lineTo(...Q.p(19 + bv, -10)); ctx.stroke(); }
      } else barra();
      if (nu && se > .25 && go < .2) { ctx.strokeStyle = "#1A1016"; ctx.lineWidth = 2.4; ctx.globalAlpha = se * .3; ctx.beginPath(); for (const y of [40, 47, 54]) for (const l of [-1, 1]) { const a = T.p(l * larg * .72 + bv, y - 4), b = T.p(l * 9 + bv, y + 2); ctx.moveTo(...a); ctx.quadraticCurveTo((a[0] + b[0]) / 2, a[1] + 6, ...b); } ctx.stroke(); ctx.globalAlpha = 1; }   // costelas
      if (!nu && se > .3) { ctx.fillStyle = "#1A1016"; ctx.globalAlpha = .17 * se; for (const [x, y, w] of [[-15, 40, 11], [17, 55, 8]]) { const q = T.p(x + bv, y); macia(ctx, [[q[0] - w, q[1]], [q[0] - w * .3, q[1] - w * .7], [q[0] + w, q[1] - 2], [q[0] + w * .6, q[1] + w * .7], [q[0] - w * .4, q[1] + w * .5]]); ctx.fill(); } ctx.globalAlpha = 1; }   // roupa encardida
      if (RO.cinto && !nu) { const a = Q.p(-anca - 24, -24), b = Q.p(anca + 24, -24), F = d => [[a[0], a[1], 1], [Q.p(0, -20)[0], Q.p(0, -20)[1]], [b[0], b[1], 1], [b[0], b[1] + 15 + d, 1], [Q.p(0, -4)[0], Q.p(0, -4)[1] + d], [a[0], a[1] + 15 + d, 1]]; ctx.fillStyle = "#3E2616"; macia(ctx, F(1)); ctx.fill(); ctx.fillStyle = "#6B4327"; macia(ctx, F(-3)); ctx.fill(); const f = Q.p(bv, -12); ctx.save(); ctx.translate(...f); ctx.rotate(Q.r); ctx.strokeStyle = "#D9B25A"; ctx.lineWidth = 3; ctx.strokeRect(-8, -6.5, 16, 13); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(8, 0); ctx.stroke(); ctx.restore(); }
      ctx.globalAlpha = .28; ctx.fillStyle = "#1A1016"; ctx.beginPath(); ctx.ellipse(nk[0] + 3, nk[1] + 9, PW + 15, 13, T.r, 0, TAU); ctx.fill(); ctx.globalAlpha = 1;   // sombra da cabeça
    });
    if (sentado) for (const f of pernas) f();
    { const a = T.p(-PW - 3, 1), b = T.p(PW + 3, 1), h = naCabeca(-PW * .8 / esC, 40), i = naCabeca(PW * .8 / esC, 40); ctx.fillStyle = peloS; macia(ctx, [[...a, .4], [...h, .4], [...i, .4], [...b, .4], T.p(0, 7)]); ctx.fill(); }

    /* ---- braços: ombro, bíceps, cotovelo marcado e antebraço ---- */
    const CO = 41 + (B0.tronco - 70) * .3, W = B0.br.map((w, i) => w * grosso + (i === 1 ? mu * 4 : 0)), maos = {}, manga = RO.manga && !nu;
    for (const l of [-1, 1]) {
      const s = l < 0 ? "E" : "D", P = "m" + s, o = T.p(l * (larg - W[0] * .36), 9 - p["omb" + s] * .9), a0 = p[P + "a"], solto = prende((1.05 - a0) / .4, 0, 1), r0 = p[P + "r"], r1 = r0 > 1 ? 1 + (r0 - 1) * .3 : r0, r = mistura(r1, 1 - (1 - Math.min(1, r1)) * .16, solto) * CO * 1.98, a = a0 * (1 - solto * .22) + (a0 < 1.1 ? cheio * .16 + mu * .09 : 0);
      const lx = l * S(a) * r, ly = C(a) * r, c = C(T.r), n = S(T.r), w = [o[0] + lx * c - ly * n, o[1] + lx * n + ly * c], leva = (k, q) => { if (k) { w[0] = mistura(w[0], q[0], k); w[1] = mistura(w[1], q[1], k); } };
      leva(p[P + "b"], naCabeca(p.vira * 15 + l * (17 + p.sep), B0.boca + 32 - p.bO * 4)); leva(p[P + "t"], naCabeca(l * 57, 6)); leva(coa && nu ? 0 : p[P + "v"], coa && !nu ? Q.p(l * 15 + p.vira * 4, -17) : Q.p(l * (cint * .55 + 3), -24)); leva(p[P + "j"], T.p(l * (10 + p.sep), 36));
      const j = junta(o[0], o[1], w[0], w[1], CO, CO, -l * prende(p[P + "c"], -1, 1) * mistura(1 - solto * .55, -1, prende((a0 - .7) / .5, 0, 1)));
      /* mão na frente do corpo: o cotovelo cai perto da costela e o antebraço vem para a frente, sem fazer roda */
      const fora = l * ((w[0] - o[0]) * c + (w[1] - o[1]) * n), baixo = -(w[0] - o[0]) * n + (w[1] - o[1]) * c, dentro = prende((20 - fora) / 16, 0, 1) * prende((baixo + 34) / 26, 0, 1) * (1 - solto * (baixo > CO * 1.5 ? 1 : 0));
      if (dentro) { const d = [l * (9 + cheio * 5), CO * mistura(.98, .86, prende(1 - baixo / CO, 0, 1))]; j.x = mistura(j.x, o[0] + d[0] * c - d[1] * n, dentro); j.y = mistura(j.y, o[1] + d[0] * n + d[1] * c, dentro); }
      maos[s] = { bolso: coa && !nu && p[P + "v"] > .6, x: w[0], y: w[1], o, j: [j.x, j.y], L: [o, [j.x, j.y], w], ang: Math.atan2(w[1] - j.y, w[0] - j.x) + PI / 2 + l * p[P + "g"] * .85, l, f: prende(p[P + "f"], 0, 1), d: prende(p[P + "d"], 0, 1.1), palma: a > 1.15 ? 1 : -1, z: Math.max(p[P + "z"], p[P + "b"] > .3 || p[P + "t"] > .3 || (p[P + "j"] > .3 && !(l < 0 && p.sep < -20)) ? 1 : 0) };
    }
    const braco = h => {
      const w = [h.x, h.y], M = manga, c = M ? RO.cor : [pelo, peloS], v = M ? 5 : 0, u = [mistura(h.o[0], h.j[0], .62), mistura(h.o[1], h.j[1], .62)];
      gomo(ctx, h.o, h.j, W[0] + v, W[1] + v, W[2] + v, c[1]); gomo(ctx, h.o, h.j, W[0] + v - 1, W[1] + v - 5, W[2] + v - 4, c[0], -1.7, -.6);
      if (RO.capuz && !M && !nu) {              // manga curta, com a barra reta
        const q = Math.atan2(h.j[1] - h.o[1], h.j[0] - h.o[0]) - PI / 2, a = W[0] * .5 + 1, b = W[1] * .5 + 3; ctx.save(); ctx.translate(h.o[0], h.o[1]); ctx.rotate(q); forma(ctx, [[-a, 0], [-a * .6, -a * .86], [a * .6, -a * .86], [a, 0], [b, 17, .9], [0, 19.5], [-b, 17, .9]], RO.cor[0], RO.cor[1], -2.4, -2.2); ctx.restore();
      }
      gomo(ctx, h.j, w, W[2] + v, W[3] + v, W[4] + v * .8, c[1], 0, 0, .3); gomo(ctx, h.j, w, W[2] + v - 4, W[3] + v - 5, W[4] + v * .8 - 3, c[0], -1.4, -1, .3);
      if (M) { ctx.save(); ctx.translate(w[0], w[1]); ctx.rotate(Math.atan2(w[1] - h.j[1], w[0] - h.j[0]) + PI / 2); ctx.fillStyle = RO.cor[1]; ctx.beginPath(); ctx.roundRect(-W[4] * .62 - 1.5, -1, W[4] * 1.24 + 3, 8, 3); ctx.fill(); ctx.restore(); }
    };
    const kM = (fem ? .86 : 1) * (coa ? 1.05 : pan ? 1.24 : leo ? 1.12 : 1.04) * (1 + mu * .1 + fx(-.05, .03)), punho = h => h.bolso || mao(ctx, h.x, h.y, h.ang, h.f, h.d, h.l * h.palma, maoC, maoS, kM * (1 + p["rap" + (h.l < 0 ? "E" : "D")] * .6), RO.faixas);
    if (R.mede) { const Q0 = ctx.getTransform(), t0 = naCabeca(0, -82), l0 = naCabeca(-84, 0), l1 = naCabeca(84, 0); for (const [x, y, k] of [[...maos.E.j, 14], [...maos.D.j, 14], [maos.E.x, maos.E.y, sp === "panda" ? 50 : 38], [maos.D.x, maos.D.y, sp === "panda" ? 50 : 38], [t0[0], t0[1], 6], [l0[0], l0[1], 0], [l1[0], l1[1], 0]]) R.mede(Q0.a * x + Q0.c * y + Q0.e, Q0.b * x + Q0.d * y + Q0.f, k); }
    const segura = tras => R.prop && R.prop(ctx, maos.E, maos.D, { tras, cabeca: K, centro: hc, peito: T, quadril: Q, boca: naCabeca(p.vira * 15, B0.boca), topo: naCabeca(0, -60), p });

    /* ---- no peito ---- */
    if (RO.corrente && roupa !== "medalha") { const a = T.p(-PW - 1, -5), b = T.p(PW + 1, -5), q = T.p(bv + m.pano.x * 8, 24); for (const [c, d, w] of [["#8E6417", 1.4, 4], ["#E3B447", 0, 3]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(a[0], a[1] + d); ctx.quadraticCurveTo(a[0] + 4, q[1] - 3 + d, q[0], q[1] + d); ctx.quadraticCurveTo(b[0] - 4, q[1] - 3 + d, b[0], b[1] + d); ctx.stroke(); } }
    if (RO.capuz && !nu) { ctx.strokeStyle = "#E4DFD3"; ctx.lineWidth = 2.4; ctx.beginPath(); for (const l of [-1, 1]) { const a = T.p(l * 8 + bv * .5, 8), v = m.pano.x * 10; ctx.moveTo(...a); ctx.quadraticCurveTo(a[0] + v * .4, a[1] + 9, a[0] + v + l, a[1] + 18 + l * 2); } ctx.stroke(); const F = [T.p(-larg * .6, -7), T.p(-PW - 3, -14), T.p(-PW, -2), T.p(bv * .5, 10), T.p(PW, -2), T.p(PW + 3, -14), T.p(larg * .6, -7), T.p(larg * .34, 7), T.p(bv * .5, 19), T.p(-larg * .34, 7)]; forma(ctx, F, RO.cor[0], RO.cor[1], -2, -3.5); }
    if (RO.fone && !nu && !lisa && cab !== "fone") for (const l of [-1, 1]) { const q = T.p(l * (PW + 7), 6); ctx.save(); ctx.translate(...q); ctx.rotate(T.r - l * .35); ctx.fillStyle = "#17191F"; ctx.beginPath(); ctx.roundRect(-7, -11, 14, 23, 6); ctx.fill(); ctx.fillStyle = "#3A3E49"; ctx.beginPath(); ctx.roundRect(-5, -9, 9, 17, 4); ctx.fill(); ctx.restore(); }
    if (roupa === "medalha") {
      const b = T.p(m.pano.x * 14 + bv, 42); ctx.lineWidth = 6; ctx.strokeStyle = "#7E1F28"; ctx.beginPath(); ctx.moveTo(...T.p(-PW - 1, -8)); ctx.lineTo(b[0], b[1] - 8); ctx.lineTo(...T.p(PW + 1, -8)); ctx.stroke();
      ctx.fillStyle = "#8E6417"; ctx.beginPath(); ctx.arc(b[0], b[1] + 1.5, 12.5, 0, TAU); ctx.fill(); ctx.fillStyle = "#E3B447"; ctx.beginPath(); ctx.arc(b[0], b[1], 11.5, 0, TAU); ctx.fill(); ctx.fillStyle = "#8E6417"; ctx.font = "900 14px Nunito,sans-serif"; ctx.textAlign = "center"; ctx.fillText("1", b[0], b[1] + 5);
    } else if (MES) {                          // a estrela dourada do desafio
      const q = T.p(-larg * .42 + bv, 25); ctx.save(); ctx.translate(q[0], q[1]); ctx.rotate(T.r - .08); for (const [c, d, r] of [["#7A5410", 1.6, 10], ["#F0C24F", 0, 9.4]]) { ctx.fillStyle = c; ctx.lineJoin = "round"; ctx.beginPath(); for (let i = 0; i < 10; i++) { const g = i * PI / 5 - PI / 2, k = i & 1 ? r * .48 : r; ctx.lineTo(C(g) * k, S(g) * k + d); } ctx.closePath(); ctx.fill(); } ctx.restore();
    } else if (roupa === "plumas") { for (const [c, d, r] of [["#7A2348", 3, 10], ["#B23A6B", 0, 9]]) { ctx.fillStyle = c; for (let i = -3; i <= 3; i++) { const q = T.p(i * larg * .24 + m.pano.x * 5, -3 + (3 - abs(i)) * 3 + d + (i & 1) * 2); ctx.beginPath(); ctx.arc(q[0], q[1], r, 0, TAU); ctx.fill(); } } }
    else if (roupa === "capa") { for (const l of [-1, 1]) { const q = T.p(l * larg * .62, 3); ctx.fillStyle = "#E3B447"; ctx.beginPath(); ctx.arc(q[0], q[1], 5.5, 0, TAU); ctx.fill(); } }
    segura(true);
    for (const h of [maos.E, maos.D]) { braco(h); if (h.z < .5) punho(h); }

    /* ---- cabeça ---- */
    ctx.save(); ctx.translate(hc[0], hc[1]); ctx.rotate(K.r); ctx.translate(0, 53); ctx.scale(esX, esY); ctx.translate(0, -53);
    const vi = prende(p.vira, -1.2, 1.2), inc = prende(p.inclina, -1.2, 1.2), X = (x, d) => x * (1 - abs(vi) * .08) + vi * 14 * d, Y = (y, d) => y + inc * 11 * d, V = (P, dx, dy = dx, bo = 0) => P.map(([x, y, s]) => [X(x, dx), Y(y, dy) + (y > 30 ? p.bO * bo : 0), s]);
    const cobre = cab === "bone" || cab === "chef", nos = pan && (cab === "faixa" || cab === "topete" && !fem), tx = m.topete.x, CAB = B0.cab;
    /* cabelo dela, por trás do rosto: rabo de cavalo, trança, cachos soltos ou corte na altura do queixo */
    const curto = 1 - vel * .3, seca = 1 - se * .16, CB = mac ? [pal.tuft, escuro(pal.tuft, .68), pal.tuftHi] : pan ? [tinta(pelo, "#7A3F78", .5 * (1 - ci) * (1 - se * .6)), tinta(peloS, "#4E2550", .5 * (1 - ci) * (1 - se * .6)), tinta(pelo, "#C98AC4", .6)] : leo ? [pal.maneLight, pal.mane, tinta(pal.maneLight, "#FFE3A8", .35)] : [pal.furDark, escuro(pal.furDark, .74), pal.fur];
    const fio = (P, w = 2.6) => { ctx.strokeStyle = CB[2]; ctx.lineWidth = w; ctx.globalAlpha = .55; ctx.beginPath(); for (const q of P) { ctx.moveTo(q[0], q[1]); ctx.quadraticCurveTo(q[2], q[3], q[4], q[5]); } ctx.stroke(); ctx.globalAlpha = 1; };
    if (fem) {
      const v = tx * 26 + m.pano.x * 12, h = -m.topeteS.x * 14;
      if (mac && !cobre) { ctx.save(); ctx.translate(X(20, -.5), Y(-54, -.3)); ctx.rotate(-.1 + tx * .35); ctx.scale(seca, curto); forma(ctx, [[-13, 8], [-10, -14], [10, -25], [34, -18], [52, 6], [58 + v * .5, 40 + h], [48 + v, 78 + h, .5], [39 + v, 96 + h, .9], [35 + v * .8, 74 + h, .5], [30 + v * .5, 44], [17, 18], [2, 14]], CB[0], CB[1], -4, -3, () => fio([[8, -14, 40, -4, 44 + v * .5, 48 + h], [2, -4, 27, 6, 35 + v * .5, 50 + h]])); ctx.restore(); }
      if (pan) { ctx.save(); ctx.translate(X(-52, -.3), Y(18, -.1)); ctx.rotate(tx * .3 + .1); ctx.scale(1.18, 1.05); const N = 5; for (let i = 0; i < N; i++) { const y = 6 + i * 16 * curto, w = (13 - i * 1.3) * seca, d = v * i * .12; forma(ctx, [[d - w, y], [d - w * .5, y - 10], [d + w * .6, y - 9], [d + w, y + 1], [d + w * .3, y + 11], [d - w * .6, y + 10]], CB[0], CB[1], -2.5, -2); } const y = 6 + N * 16 * curto - 7, d = v * .6; ctx.fillStyle = RO.cor[0]; ctx.beginPath(); ctx.roundRect(d - 6.5, y - 4, 13, 7.5, 3); ctx.fill(); ctx.fillStyle = CB[0]; macia(ctx, [[d - 5, y + 3], [d + 5, y + 3], [d + 6, y + 11], [d, y + 21, .8], [d - 6, y + 11]]); ctx.fill(); ctx.restore(); }
      if (leo) { const J = [[0, -70], [30, -74], [58, -60], [71, -34], [68, -8], [80, 14], [75, 40], [85, 62 * curto], [73, 90 * curto, .4], [59, 80 * curto, .2], [48, 99 * curto, .5], [34, 78], [20, 66], [0, 60]].map(([x, y, q]) => [x * (.93 + g0 * .07) * seca, y, q]);
        for (const [c, k, o] of [[CB[1], 1, 0], [CB[0], .93, -3]]) { ctx.fillStyle = c; macia(ctx, dobra(J).map(([x, y, q]) => { const f = Math.max(0, y + 30) / 110; return [x * k - vi * 6 + v * f + o, y * k + h * f + S(t * 1.3 + x * .05) * .8, q]; })); ctx.fill(); }
        fio([[-54, -30, -66, 10, -62 + v * .6, 66 * curto], [54, -28, 62, 8, 57 + v * .6, 62 * curto], [-46, 10, -54, 40, -50 + v * .6, 78 * curto]], 3); }
      if (coa) { const J = [[0, -56], [30, -55], [55, -38], [64, -6], [66, 26], [62, 52, .3], [50, 62, .6], [38, 52, .3], [0, 40]].map(([x, y, q]) => [x * seca, y, q]); for (const [c, o] of [[CB[1], 0], [CB[0], -4]]) { ctx.fillStyle = c; macia(ctx, dobra(J).map(([x, y, q]) => [x - vi * 5 + v * Math.max(0, y) / 90 + o, y, q])); ctx.fill(); } }
    }
    if (leo && !fem) {                                 // juba penteada para trás, em mechas de ponta
      const jk = (.84 + g0 * .16) * (1 - jov * .2 - se * .1), sx = tx * 22, sy = -m.topeteS.x * 20 + inc * 4, J = [[0, -72], [22, -78], [43, -70], [66, -66, .7], [64, -52, .3], [78, -36], [96, -18, .8], [82, -12, .3], [86, 14], [98, 40, .8], [79, 34, .3], [73, 56], [74, 84, .8], [54, 69, .3], [40, 80], [27, 100, .8], [16, 80, .3], [0, 82]];
      for (const [c, k, o] of [[pal.mane, 1, 0], [pal.maneLight, .86, -3]]) { ctx.fillStyle = c; macia(ctx, dobra(J).map(([x, y, s]) => { const f = Math.hypot(x, y) / 90; return [x * jk * k - vi * 7 + sx * f * (y < 0 ? 1 : .6) + o, y * jk * k + sy * f + S(t * 1.3 + x * .05) * .8, s]; })); ctx.fill(); }
    }
    for (const l of [-1, 1]) {                 // orelhas
      const mo = l < 0 ? m.orE : m.orD, [ox, oy] = mac ? [54, 0] : pan ? [45, -45] : leo ? [40, -48] : [54, -25];
      ctx.save(); ctx.translate(X(l * ox, -.6), Y(oy, -.5)); ctx.rotate(l * (.1 - mo.x * (coa ? 1.4 : 1))); ctx.scale(l * (1 - prende(l * vi, -.6, 1) * .18), 1);
      if (mac) { forma(ctx, [[-6, -14], [8, -19], [20, -12], [20, 4], [11, 16, .3], [-4, 14]], pal.fur, pal.furDark, -2, -1.5); ctx.fillStyle = pal.earIn; macia(ctx, [[-2, -9], [8, -12], [14, -6], [13, 3], [6, 10], [-2, 8]]); ctx.fill(); if (l > 0) { ctx.fillStyle = "#E3B447"; ctx.beginPath(); ctx.arc(12, 14, 3.4, 0, TAU); ctx.fill(); } }
      else if (pan) { forma(ctx, [[-15, 8], [-14, -10], [0, -19], [15, -12], [17, 5], [4, 13]], pelo, peloS, -2, -2); }
      else if (leo) { forma(ctx, [[-13, 9], [-9, -12], [4, -19, .3], [15, -9], [13, 9]], pal.fur, pal.furDark, -2, -2); ctx.fillStyle = pal.earIn; macia(ctx, [[-6, 6], [-3, -7], [4, -11, .3], [9, -4], [7, 6]]); ctx.fill(); }
      else { forma(ctx, [[-14, 14], [-14, -14], [0, -31, .6], [6, -24, .6], [19, -31, .7], [21, -20, .6], [34, -19, .7], [30, -6, .6], [40, 3, .7], [29, 9, .6], [31, 22, .7], [17, 19, .6], [6, 26, .5]], pal.fur, pal.furDark, -3, -2); ctx.fillStyle = pal.earIn; macia(ctx, [[-5, 8], [-3, -12], [7, -17, .6], [12, -10, .5], [21, -8, .6], [18, 2, .5], [20, 11, .6], [8, 14]]); ctx.fill(); }
      ctx.restore();
    }
    if (nos) for (const [d, c] of [[.5, RO.cor[1]], [.05, RO.cor[0]]]) { const an = 1.0 + d + m.pano.x * .9 + tx * .7, x0 = X(58, -.5), y0 = Y(-21, -.3); ctx.strokeStyle = c; ctx.lineWidth = 8.5; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.quadraticCurveTo(x0 + S(an + .5) * 16, y0 + C(an + .5) * 9, x0 + S(an) * 36, y0 + C(an) * 36); ctx.stroke(); }
    forma(ctx, CAB, pal.fur, pal.furDark, -5, -2, () => {
      if (mac) {                               // lados raspados e máscara do rosto
        ctx.fillStyle = pal.tuft; ctx.globalAlpha = .55; macia(ctx, [[-70, -70], [70, -70], [70, -22], [X(44, .3), Y(-19, .3)], [X(0, .3), Y(-38, .3)], [X(-44, .3), Y(-19, .3)], [-70, -22]]); ctx.fill(); ctx.globalAlpha = 1;
        const F = V(dobra([[0, -19, .4], [13, -29], [31, -28], [43, -13, .2], [42, 6], [46, 22], [37, 43, .2], [20, 58, .3], [0, 64]]), .75, .6, 3); forma(ctx, F, escuro(pal.skin, .93), pal.skinShade, -4, -1); ctx.fillStyle = pal.skin; macia(ctx, V(dobra([[0, 5], [12, 8], [28, 20], [33, 34], [25, 50, .3], [0, 58]]), 1.05, .95, 3), -1.5, 0); ctx.fill();
      } else if (leo) { const F = V(dobra([[0, -30], [9, -28], [11, 0], [20, 11], [36, 22], [36, 38, .2], [24, 54, .3], [0, 66]]), 1, .9, 4); ctx.fillStyle = pal.skinShade; macia(ctx, F); ctx.fill(); ctx.fillStyle = pal.skin; macia(ctx, F, -3, -1); ctx.fill(); }
      else if (coa) { const F = V(dobra([[0, 28], [21, 27], [36, 34], [33, 50, .3], [16, 62], [0, 66]]), 1, .9, 4); ctx.fillStyle = pal.skin; macia(ctx, F); ctx.fill(); ctx.fillStyle = pal.furDark; ctx.globalAlpha = .5; for (const l of [-1, 1]) { macia(ctx, V([[l * 60, 4], [l * 44, 20, .6], [l * 52, 24, .6], [l * 40, 36, .6], [l * 60, 44]], .5)); ctx.fill(); } ctx.globalAlpha = 1; }
      else { for (const l of [-1, 1]) { ctx.fillStyle = pelo; macia(ctx, V([[l * 9, -11, .3], [l * 22, -21], [l * 39, -14], [l * 46, 6], [l * 41, 23, .4], [l * 27, 17], [l * 13, 8]], .95, .9)); ctx.fill(); } ctx.fillStyle = pal.skin; macia(ctx, V(dobra([[0, 10], [17, 12], [29, 25], [25, 42], [0, 49]]), 1.05, 1, 3)); ctx.fill(); }
      /* maçã do rosto: um plano de sombra que dá osso ao rosto */
      ctx.fillStyle = "#1A1016"; ctx.globalAlpha = (.13 + mu * .05) * (1 - jov * .55) * (fem ? .45 : 1) + se * .06; macia(ctx, V([[58, -6], [44, 12, .4], [30, 40, .3], [34, 62], [70, 50]], .7)); ctx.fill(); ctx.globalAlpha = 1;
      if (se > .05) { ctx.fillStyle = "#1A1016"; ctx.globalAlpha = (pan ? .13 : .2) * se; for (const l of [-1, 1]) { macia(ctx, V([[l * 66, 6, .6], [l * 47, 15, .5], [l * 31, 40, .8], [l * 40, 44, .4], [l * 66, 60, .6]], .8)); ctx.fill(); } ctx.globalAlpha = 1; }   // bochecha funda
      if (vc > .1 || fem) { ctx.fillStyle = pal.cheek || "#C9664C"; ctx.globalAlpha = .2 * Math.max(vc, fem ? .7 * (1 - se) : 0); for (const l of [-1, 1]) { ctx.beginPath(); ctx.ellipse(X(l * 35, .9), Y(23, .9), 10, 6, 0, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }
    });
    /* cabelo e franja: topete de lado para trás; coala com a franja caída */
    if (mac && !cobre && !fem) { ctx.save(); ctx.translate(X(0, .2), Y(-34, .2)); ctx.rotate(tx * .55); ctx.scale(1, 1 - prende(m.topeteS.x, -.14, .3)); const q = tx * 14, H = [[-40, 4, .5], [-46, -14], [-37, -29, .6], [-29, -27, .5], [-20, -43 + q * .2, .7], [-10, -38, .4], [6, -52 + q * .2, .8], [14, -43, .4], [35, -47 + q * .3, .8], [35, -34, .4], [51, -27 + q * .3, .8], [42, -13, .3], [41, 3, .6], [24, -9], [2, -11], [-22, -5]]; forma(ctx, H, pal.tuft, escuro(pal.tuft, .68), -4, -3, () => { ctx.strokeStyle = pal.tuftHi; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-27, -11); ctx.quadraticCurveTo(-18, -29, 2, -38); ctx.moveTo(-6, -15); ctx.quadraticCurveTo(6, -31, 28, -37); ctx.stroke(); }); ctx.restore(); }
    if (leo && !cobre && !fem) { ctx.save(); ctx.translate(X(0, .2), Y(-40, .2)); ctx.rotate(tx * .5); forma(ctx, [[-42, 8, .7], [-43, -14], [-26, -33], [2, -39], [30, -32], [44, -12], [43, 9, .7], [31, -5, .5], [26, 7, .8], [15, -8, .5], [2, -3, .6], [-10, -10, .5], [-20, 4, .8], [-29, -7, .5]], pal.maneLight, pal.mane, -3, -3); ctx.restore(); } if (leo && !fem) { ctx.fillStyle = pal.mane; macia(ctx, V([[-15, 55], [0, 58], [15, 55], [10, 70, .4], [1, 80 + tx * 4 - jov * 13 + vel * 9, .8], [-9, 69, .4]].map(([x, y, s]) => [x * (1 - jov * .5 + vel * .3), y, s]), 1, .9, 5)); ctx.fill(); }
    if (vel > .2 && pan && !fem) {                      // mestre de barba e bigode brancos
      const k = prende((vel - .2) * 1.6, 0, 1), P = [[-19, 45, .5], [0, 51], [19, 45, .5], [15, 59], [7, 64 + k * 8], [1, 66 + k * 26, .8], [-6, 63 + k * 10], [-15, 59]]; ctx.globalAlpha = Math.min(1, k * 1.3); forma(ctx, V(P, 1.1, 1, 5), "#E6E2DB", "#A9A39B", -2, -2); ctx.globalAlpha = 1;
    }
    if (vel > .2 && (mac || coa) && !fem) {            // barba grisalha
      const k = prende((vel - .2) * 1.6, 0, 1); ctx.globalAlpha = Math.min(1, k * 1.3); forma(ctx, V(mac ? [[-37, 40, .4], [-23, 47], [0, 50], [23, 47], [37, 40, .4], [31, 58], [16, 66 + k * 6], [6, 67 + k * 4, .5], [0, 70 + k * 12, .7], [-7, 67 + k * 4, .5], [-17, 66 + k * 6], [-31, 58]] : [[-24, 50, .4], [0, 54], [24, 50, .4], [15, 64, .5], [4, 62, .4], [0, 66 + k * 12, .8], [-6, 62, .4], [-16, 64, .5]], 1, .95, 5), "#D9D5CF", "#A9A39B", -2, -2); ctx.globalAlpha = 1;
    }
    if (se > .12) {                            // pelo arrepiado e sem vida
      const k = prende(se * 1.3, 0, 1); ctx.fillStyle = pal.furDark; for (const [x, y, a, n] of [[-54, 8, -1.9, 12], [-52, 26, -2.2, 13], [-43, 42, -2.5, 11], [54, 4, 1.8, 12], [53, 22, 2.1, 14], [44, 40, 2.5, 11], [-22, -50, -.5, 11], [8, -54, .2, 13], [27, -49, .7, 10]]) { const q = a + S(t * 1.1 + x) * .05, X0 = X(x * (pan ? 1.12 : 1), 0), Y0 = Y(y, 0), L = n * k * 1.15; ctx.beginPath(); ctx.moveTo(X0 - C(q) * 5, Y0 - S(q) * 5); ctx.lineTo(X0 + S(q) * L, Y0 - C(q) * L); ctx.lineTo(X0 + C(q) * 5, Y0 + S(q) * 5); ctx.fill(); }
    }
    if (coa && !cobre && !fem) { ctx.save(); ctx.translate(X(0, .2), Y(-44, .2)); ctx.rotate(tx * .5); forma(ctx, [[-26, 1], [-18, -16, .5], [-4, -13, .5], [4, -25, .8], [11, -13, .5], [27, -18, .8], [25, 2], [6, 13, .6], [-2, 5, .5], [-14, 11, .7]], pal.fur, pal.furDark, -2, -2); ctx.restore(); }
    if (fem && !cobre) {                       // franja
      ctx.save(); ctx.translate(X(0, .25), Y(-40, .25)); ctx.rotate(tx * .22); const q = tx * 8;
      if (mac) forma(ctx, [[-45, 24, .6], [-50, 0], [-38, -20], [-10, -26], [20, -25], [42, -12], [49, 8], [46, 27, .7], [38, 8], [24, -5], [10, -6], [-4 + q, 8], [-22 + q, 15, .4], [-34, 10]], CB[0], CB[1], -3, -3, () => fio([[14, -20, -8, -14, -28, 6], [18, -20, 34, -12, 42, 8]]));
      else if (pan) forma(ctx, [[-54, 26, .5], [-53, 2], [-36, -14], [0, -18], [36, -14], [53, 2], [54, 26, .5], [42, 10], [30, 15, .5], [18, 6], [6, 14, .5], [-6, 5], [-19, 14, .5], [-31, 6], [-43, 14]], CB[0], CB[1], -3, -3, () => fio([[-6, -12, -20, -6, -26, 4], [8, -12, 22, -7, 28, 4]]));
      else if (leo) forma(ctx, [[-50, 30, .6], [-54, 2], [-40, -26], [-8, -38], [26, -36], [50, -14], [53, 12], [47, 32, .7], [40, 8], [26, -8], [8, -13], [-6, -4], [-22 + q, 9, .3], [-38, 14]], CB[0], CB[1], -3, -3, () => fio([[6, -26, -20, -20, -40, 6], [14, -27, 36, -18, 44, 10]], 3));
      else forma(ctx, [[-49, 28, .5], [-53, 4], [-38, -14], [-8, -20], [22, -18], [46, -6], [53, 10], [49, 30, .6], [40, 10], [26, 2], [20 + q, 13, .5], [4, 3], [-10 + q, 15, .5], [-24, 5], [-37, 13]], CB[0], CB[1], -3, -3, () => fio([[0, -14, -22, -10, -32, 5], [10, -14, 28, -8, 36, 5]]));
      if (coa) { ctx.fillStyle = "#F2C14E"; ctx.save(); ctx.translate(38, -4); ctx.rotate(.5); ctx.beginPath(); ctx.roundRect(-9, -2.6, 18, 5.2, 2.6); ctx.fill(); ctx.restore(); }
      ctx.restore();
    }

    /* ---- rosto ---- */
    for (const l of [-1, 1]) {
      const s = l < 0 ? "E" : "D", est = 1 - prende(l * vi, 0, 1.2) * .18, ex = X(l * B0.olho[0], 1), ey = Y(B0.olho[1], .95);
      if (p.infla > .05) { ctx.fillStyle = mac ? pal.skin : pal.fur; ctx.beginPath(); ctx.arc(X(l * 33, .8), Y(31, .8), 9 + p.infla * 7, 0, TAU); ctx.fill(); }
      if (C0.olheira > .1) { ctx.fillStyle = "#4A2338"; ctx.globalAlpha = .4 * se + .14 * vel; macia(ctx, [[ex - 15, ey + 1], [ex, ey - 8], [ex + 15, ey + 1], [ex + 12, ey + 13], [ex, ey + 19], [ex - 12, ey + 13]]); ctx.fill(); ctx.globalAlpha = 1; }
      olho(ctx, ex, ey, B0.olho[2] * est * (1 + jov * .1), B0.olho[3] * (1 + jov * .17), p["olho" + s], p["pal" + s] + max0(p.bS - .6) * .2, -l * p.lidR, p.olhX, p.olhY, p.pup, C0, l);
      if (p.lag > .02) { const u = (t * .55 + (l < 0 ? .5 : 0)) % 1, y = ey + 11 + u * u * 34; ctx.globalAlpha = p.lag * (u < .8 ? 1 : (1 - u) * 5); ctx.fillStyle = "#7DB9D8"; ctx.beginPath(); ctx.moveTo(ex + l * 9, y - 9); ctx.quadraticCurveTo(ex + l * 9 + 6, y + 2, ex + l * 9, y + 4); ctx.quadraticCurveTo(ex + l * 9 - 6, y + 2, ex + l * 9, y - 9); ctx.fill(); ctx.globalAlpha = 1; }
      ctx.save(); ctx.translate(X(l * (B0.olho[0] + 1), .95), Y(B0.sob, .9) - p["sob" + s] * 6.5); ctx.rotate(l * (-.06 - p["sobR" + s] * -.42)); ctx.scale(l * est * (fem ? .94 : 1), (1 - jov * .28 + vel * .22) * (fem ? .62 : 1)); ctx.fillStyle = pal.sobr || (mac ? escuro(pal.tuft, .75) : leo ? pal.mane : pal.traco);   // sobrancelha grossa por dentro e fina por fora
      macia(ctx, [[-15, -1.5, .6], [-13, -7, .5], [2, -8.5], [17, -4, .8], [3, -1.5], [-12, 2.6, .5]]); ctx.fill(); if (mac && !fem && l > 0) { ctx.strokeStyle = pal.skin; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(5, -10); ctx.lineTo(9, 1); ctx.stroke(); } ctx.restore();   // falha na sobrancelha
    }
    const nx = X(0, 1.45), cn = { ...C0, traco: pal.risco || C0.traco }; ctx.fillStyle = pal.nariz || "#2A1A18";
    if (coa) { const ny = Y(11, 1.35) - p.bO * 1.5, N = dobra([[0, -22], [9, -20], [14, -4], [15, 11, .3], [8, 19], [0, 20]]).map(([x, y, s]) => [nx + x, ny + y, s]); forma(ctx, N, "#343945", "#20242D", -3, -2); pill(ctx, nx - 5, ny - 9, 4, 12, .15, "rgba(255,255,255,.28)"); }
    else { const k = leo ? 1.5 : pan ? 1.3 : 1.05, ny = Y(leo ? 17 : pan ? 18 : 17, 1.35) - p.bO * 1.5; macia(ctx, dobra([[0, -4.5], [8, -5, .3], [11.5, -1], [6, 5], [0, 6.5, .4]]).map(([x, y, s]) => [nx + x * k, ny + y * k, s])); ctx.fill(); pill(ctx, nx - 3 * k, ny - 2.4 * k, 6 * k, 1.8 * k, -.12, "rgba(255,255,255,.35)"); if (!mac) { ctx.strokeStyle = cn.traco; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(nx, ny + 7 * k); ctx.lineTo(X(0, 1.3), Y(B0.boca - 5, 1.2)); ctx.stroke(); } }
    boca(ctx, X(p.bX, 1.25), Y(B0.boca, 1.2), Math.max(4, p.bW * (coa ? .74 : .88) * (fem ? .88 : 1)), prende(p.bS, -1, 1), Math.min(1, p.bO) * .88, p.dente, cn, leo || pan);
    if (se > .3 && p.bO < .3) { ctx.strokeStyle = cn.traco; ctx.globalAlpha = se * .7; ctx.lineWidth = 1.3; ctx.beginPath(); const bx = X(p.bX, 1.25), by = Y(B0.boca, 1.2) + 2; for (const d of [-7, 1, 8]) { ctx.moveTo(bx + d, by - 3); ctx.lineTo(bx + d + 1.4, by + 5); } ctx.stroke(); ctx.globalAlpha = 1; }
    if (vel > .1) {                            // rugas: testa, canto dos olhos e ao lado da boca
      ctx.strokeStyle = mac ? pal.skinShade : pan ? "#A79E93" : pal.furDark; ctx.lineWidth = 1.9; ctx.globalAlpha = Math.min(.85, vel * 1.25); ctx.beginPath();
      if (!cobre && !nos && cab !== "faixa") for (const [y, w] of mac || fem ? [] : [[-36, 15], [-30, 19]]) { ctx.moveTo(X(-w, .7), Y(y + 1, .7)); ctx.quadraticCurveTo(X(0, .8), Y(y - 3, .7), X(w, .7), Y(y + 1, .7)); }
      for (const l of [-1, 1]) { const x = X(l * (B0.olho[0] + 14), .9), y = Y(B0.olho[1], .9); ctx.moveTo(x, y - 1); ctx.lineTo(x + l * 7, y - 5); ctx.moveTo(x + l, y + 3); ctx.lineTo(x + l * 7, y + 4); ctx.moveTo(X(l * 18, 1.1), Y(23, 1.1)); ctx.quadraticCurveTo(X(l * 25, 1), Y(30, 1), X(l * 26, 1), Y(39, 1)); } ctx.stroke(); ctx.globalAlpha = 1;
    }
    if (det && jov < .7 && !fem) { ctx.globalAlpha = det * .26 * (1 - jov); ctx.fillStyle = mac ? pal.tuft : pal.furDark; for (const l of [-1, 1]) for (const [x, y] of leo ? [[17, 30], [24, 28], [23, 35]] : [[12, 50], [19, 47], [26, 43], [15, 55], [23, 52], [31, 38], [6, 55]]) { ctx.beginPath(); ctx.arc(X(l * x, 1), Y(y, .95) + p.bO * 4, 1.15, 0, TAU); ctx.fill(); } ctx.globalAlpha = 1; }   // barba por fazer

    /* ---- óculos e chapéus ---- */
    if (oculos && oculos !== "nenhum") {
      const ar = oculos === "rosa" ? "#C9962E" : oculos === "juliete" ? "#7FA6C4" : "#14161B", le = oculos === "rosa" ? "#7A2348" : oculos === "juliete" ? "#1D4E74" : "#22252D", y = Y(-5, 1.1);
      ctx.strokeStyle = ar; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(X(-53, 0), y - 5); ctx.lineTo(X(53, 0), y - 5); ctx.stroke();
      for (const l of [-1, 1]) { ctx.save(); ctx.translate(X(l * (B0.olho[0] + 1), 1.15), y); ctx.scale(l, 1); ctx.fillStyle = ar; macia(ctx, [[-17, -10, .6], [18, -13, .7], [18, 4], [6, 13], [-10, 10]]); ctx.fill(); ctx.fillStyle = le; macia(ctx, [[-14, -7, .6], [15, -9.5, .7], [15, 3], [5, 10], [-8, 7]]); ctx.fill(); ctx.strokeStyle = "rgba(255,255,255,.35)"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-6, 2); ctx.lineTo(1, -6); ctx.stroke(); ctx.restore(); }
    }
    if (cab === "faixa" || nos) {
      const y0 = Y(-31, .6), fa = (c, d, h) => { ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-60, y0 + 3 - d); ctx.quadraticCurveTo(0, y0 - 10 - d + inc * 4, 60, y0 + 3 - d); ctx.lineTo(63, y0 + 3 + h - d); ctx.quadraticCurveTo(0, y0 - 10 + h - d + inc * 4, -63, y0 + 3 + h - d); ctx.fill(); }, c = nos ? RO.cor : ["#D9D4C8", "#A39C8E"];
      ctx.save(); macia(ctx, CAB.map(([x, y, s]) => [x * 1.03, y * 1.02, s])); ctx.clip(); fa(c[1], 0, 13); fa(c[0], 0, 10); ctx.restore();
    } else if (cab === "chef") { ctx.save(); ctx.translate(X(0, .2), Y(-46, .2)); ctx.rotate(tx * .3); forma(ctx, [[-31, 9, .7], [-33, -10], [-45, -28], [-27, -48], [0, -54], [27, -48], [45, -28], [33, -10], [31, 9, .7]], "#F2EEE6", "#C4BEB2", -4, -2); ctx.strokeStyle = "#C4BEB2"; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(-32, -8); ctx.lineTo(32, -8); ctx.moveTo(-12, -14); ctx.lineTo(-14, -30); ctx.moveTo(12, -14); ctx.lineTo(14, -30); ctx.stroke(); ctx.restore(); }
    else if (cab === "coroa") { ctx.save(); ctx.translate(X(0, .2), Y(-60, .2)); ctx.rotate(tx * .25); forma(ctx, [[-27, 12, .8], [-33, -14, 1], [-15, -3, .8], [0, -24, 1], [15, -3, .8], [33, -14, 1], [27, 12, .8], [0, 15]], "#E3B447", "#9C6E1B", -3, -2); ctx.fillStyle = "#A3252F"; ctx.beginPath(); ctx.arc(0, 3, 4, 0, TAU); ctx.fill(); ctx.restore(); }
    else if (cab === "bone") { const y = Y(-28, .5); forma(ctx, [[-58, y + 5, .7], [-57, -45], [-36, -63], [0, -69], [36, -63], [57, -45], [58, y + 5, .7], [0, y - 4]], "#2F4E86", "#1D3159", -7, -4); forma(ctx, [[X(-47, .6), y, .6], [X(0, .9), y - 9], [X(47, .6), y, .6], [X(54, 1.3), y + 10, .5], [X(0, 1.7), y + 4], [X(-54, 1.3), y + 10, .5]], "#22396A", "#14223F", -2, -3); }
    else if (cab === "fone") { ctx.strokeStyle = "#1C1E25"; ctx.lineWidth = 7.5; ctx.beginPath(); ctx.arc(X(0, -.2), Y(2, -.2), 61, PI * 1.03, PI * 1.97); ctx.stroke(); for (const l of [-1, 1]) { const x = X(l * 60, -.5), y = Y(5, -.5); ctx.fillStyle = "#14161B"; ctx.beginPath(); ctx.roundRect(x - 9, y - 20, 18, 39, 8); ctx.fill(); ctx.fillStyle = "#4A505E"; ctx.beginPath(); ctx.roundRect(x - 4, y - 11, 8, 20, 4); ctx.fill(); } }
    ctx.restore();

    segura(false);
    for (const h of [maos.E, maos.D]) if (h.z >= .5) { if (h.z >= 1.5) braco(h); punho(h); }
    ctx.restore();
  }

  window.ZecaRigs = {
    drawBicho, drawMonkeyRig: drawBicho,
    drawSceneBg,
    drawPandaRig: (c, R) => drawBicho(c, { ...R, sp: "panda" }),
    drawLionRig: (c, R) => drawBicho(c, { ...R, sp: "leao" }),
    drawKoalaRig: (c, R) => drawBicho(c, { ...R, sp: "coala" }),
    pill
  };
})();
