/* ---------- os quatro personagens: o cachorro, a cachorra, o pantera e a pantera, cada um em três corpos ----------
   A arte é imagem pronta (personas_arte.js). O movimento continua sendo o do Ator de caramelo.js: aqui a pose dobra a imagem
   em faixas (respirar, pular, balançar, virar a cabeça), abana o rabo e fecha os olhos. Corpo: 0 desnutrido, 1 saudável, 2 fortão. */
self.PERSONA = (() => {
  const LISTA = [["caramelo", "cao", "Caramelo", "O cachorro", 0], ["cadela", "cadela", "Amora", "A cachorra", 1], ["pantero", "pantero", "Brutus", "O pantera", 0], ["pantera", "pantera", "Malva", "A pantera", 1]];
  const S = Math.sin, PI = Math.PI, cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a) * k, io = k => k * k * (3 - 2 * k);
  const ALT = { cao: [238, 276, 316], cadela: [234, 270, 306], pantero: [250, 296, 336], pantera: [256, 300, 336] };
  const FILTRO = { chocolate: "saturate(.75) brightness(.68)", caramelo: "saturate(1.15) brightness(1.12)", verde: "hue-rotate(65deg) saturate(.8)", cesar: "grayscale(.9)", neon: "hue-rotate(225deg)", lendario: "sepia(.5) saturate(2) brightness(1.15)" };
  const imgs = {}, acha = q => LISTA.find(l => l[0] === q), chave = q => acha(q)?.[1];
  const img = (n, i) => { const k = n + i; if (!imgs[k]) { const m = imgs[k] = new Image(); m.src = PERSONA_ARTE[n][i].s; m.decode?.().catch(() => {}); } return imgs[k]; };
  const carrega = q => Promise.all([0, 1, 2].map(i => { const m = img(chave(q) || "cao", i); return m.complete ? 0 : new Promise(r => { m.onload = m.onerror = r; }); }));
  /* corpo que aparece: segue a fase; muitos dias sem cuidado deixam magro de novo até voltar a se cuidar */
  const corpo = (f, seco) => seco > .55 ? 0 : f < .497 ? 0 : f < .997 ? 1 : 2;
  /* sempre crescendo: dentro de cada corpo ele alarga um pouco a cada dia bem cuidado */
  const largo = (i, f, seco) => i === 0 ? lerp(.93, 1.05, cl(f * 2) * (1 - seco)) : i === 1 ? lerp(.95, 1.07, cl(f * 2 - 1)) * (1 - seco * .05) : 1;

  let tela = null, ct = null;
  function base(n, i, p, pele) {                       // a imagem com o rabo e os olhos do momento
    const A = PERSONA_ARTE[n][i], m = img(n, i); if (!m.complete || !m.naturalWidth) return null;
    if (!tela) { tela = document.createElement("canvas"); tela.width = 460; tela.height = 800; ct = tela.getContext("2d"); }
    ct.setTransform(1, 0, 0, 1, 0, 0); ct.clearRect(0, 0, 460, 800); const f = FILTRO[pele]; if (f) ct.filter = f;
    const [rx, y0, y1] = A.rabo, ab = rx ? p.rab * (i ? 1 : .5) : 0, folga = 24;
    ct.translate(folga, folga);
    if (rx && Math.abs(ab) > .004) {
      ct.save(); ct.beginPath(); ct.rect(-folga, -folga, 460, 800); ct.rect(-folga, y0 - 22, rx + folga, y1 - y0 + 44); ct.clip("evenodd"); ct.drawImage(m, 0, 0); ct.restore();
      for (let x = 0; x < rx; x += 3) { const k = (rx - x) / rx, w = Math.min(3, rx - x), dy = -ab * k * k * rx * 1.15; ct.drawImage(m, x, y0 - 22, w, y1 - y0 + 44, x, y0 - 22 + dy, w + .6, y1 - y0 + 44); }
    } else ct.drawImage(m, 0, 0);
    const fe = cl(Math.max(p.fecha, p.feliz * .95, p.no === "dormir" ? 1 : 0, p.sono * .6));
    A.olhos.forEach(([x, y, a, b, r, g, bl], k) => {
      const q = Math.max(fe, k ? cl(p.pisca) : 0); if (q < .06) return; const feliz = p.feliz > .5 && p.no !== "dormir", d = v => `rgb(${r * v | 0},${g * v | 0},${bl * v | 0})`;
      ct.save(); ct.beginPath(); ct.ellipse(x, y, a, b, 0, 0, 7); ct.clip(); const gr = ct.createLinearGradient(0, y - b, 0, y + b); gr.addColorStop(0, d(.8)); gr.addColorStop(1, d(1)); ct.fillStyle = gr; ct.fillRect(x - a, y - b, a * 2, b * 2 * q); ct.restore();
      ct.strokeStyle = n[0] === "c" ? "#3a1d12" : "#0c0708"; ct.lineCap = "round"; ct.lineWidth = Math.max(2, b * .24); const ly = y - b + b * 2 * q * .82, cv = feliz ? -b * .75 : b * .5 * (q * 2 - 1); ct.beginPath(); ct.moveTo(x - a * .92, ly + (feliz ? b * .2 : -cv * .4)); ct.quadraticCurveTo(x, ly + cv, x + a * .92, ly + (feliz ? b * .2 : -cv * .4)); ct.stroke();
      if (n === "cadela" || n === "pantera") { ct.lineWidth *= .7; const s = k ? 1 : -1; ct.beginPath(); ct.moveTo(x + s * a * .9, ly); ct.lineTo(x + s * a * 1.25, ly - b * .35 + (feliz ? b * .3 : 0)); ct.stroke(); }
    });
    ct.filter = "none"; return { A, folga };
  }

  /* X: contexto já no chão dele, na escala do palco; ac: peças de caramelo.js (acessórios e objetos) */
  function desenha(X, p, fs, VS, ac) {
    const n = chave(VS.quem); if (!n) return false; const i = corpo(fs, p.seco), B = base(n, i, p, VS.pele); if (!B) { carrega(VS.quem); return true; }
    const { A, folga } = B, t = p.t, no = p.no, H = lerp(ALT[n][0], ALT[n][2], cl(fs)) * (i === 0 && fs > .5 ? .96 : 1), e = H / A.h, lg = largo(i, fs, p.seco);
    const triste = cl(p.pena + (i === 0 && no === "parado" ? .35 : 0)), agacha = no === "treinar" && p.presa ? (S(p.u * 3.1) * .5 + .5) * .13 : 0;
    const ay = 1 - p.am * .85 - agacha, ax = lg * (1 + p.am * .6 + agacha * .35), resp = S(t * 2.1), pn = 1 - A.pe / A.h, passo = no === "correr" ? S(t * PI * 3.6) : 0, y0 = p.y;
    /* v: 0 no pé, 1 no alto da cabeça. Devolve quanto a faixa anda para o lado, e a altura dela */
    const lado = v => { const c = cl((v - pn * .93) / (1 - pn * .93)); return p.qx * 1.25 * v * v + S(t * .9) * 1.6 * v * v + p.tomba * H * v + c * (p.hr * H * .3 + p.vira * 7 + triste * 5) + passo * 3 * v; };
    const alt = v => { const c = cl((v - pn * .9) / (1 - pn * .9)); return H * ay * (v + (resp * .006 + p.barr * .004) * Math.min(v, pn) / pn) + c * (p.hy * .6 + p.cima * 7 - triste * 9 - (no === "dormir" ? 12 + resp * 2 : 0) + (p.mast ? S(t * 22) * 2.2 : 0)); };
    const pt = (x, y) => { const v = 1 - y / A.h; return [(x - A.cx) * e * ax * (1 + (v < pn ? resp * .006 * S(cl(v / pn) * PI) : 0)) + lado(v), y0 - alt(v)]; };
    /* sombra */
    if (!ac.semS) { const a = cl(1 + y0 / 190, .4); X.save(); X.globalAlpha *= .18 * a; X.fillStyle = "#2a130c"; X.beginPath(); X.ellipse(0, 2, A.w * e * .42 * ax * a, 11 * a, 0, 0, 7); X.fill(); X.restore(); }
    const boca = pt(...A.boca), pesc = pt(A.cx + (A.boca[0] - A.cx) * .55, A.pe), [e1, e2] = A.olhos, naCara = (f, chap) => { const a = pt(e1[0], e1[1]), b = pt(e2[0], e2[1]); let k = Math.hypot(b[0] - a[0], b[1] - a[1]) / 72 * 1.12; X.save(); X.translate((a[0] + b[0]) / 2, (a[1] + b[1]) / 2); X.rotate(Math.atan2(b[1] - a[1], b[0] - a[0]) * .5 + p.hr * .25); if (chap) k *= n[0] === "p" ? .88 : 1; X.scale(k, k); X.translate(0, chap && n[0] === "p" ? 24 : 10); f(); X.restore(); };
    /* atrás dele: capa e barra de treino */
    if (VS.roupa === "capa") { const v = S(t * 1.7) * 6 + p.rab * 20, a = H * .17 * ax, y = pesc[1] + 6; X.beginPath(); X.moveTo(pesc[0] - a, y); X.bezierCurveTo(pesc[0] - a * 2, y * .6, -a * 2.7 + v, y * .3, -a * 2.5 + v, -10); X.quadraticCurveTo(v, 4, a * 2.5 + v, -10); X.bezierCurveTo(a * 2.7 + v, y * .3, pesc[0] + a * 2, y * .6, pesc[0] + a, y); X.closePath(); const g = X.createLinearGradient(-a * 2, 0, a * 2, 0); g.addColorStop(0, "#e8463a"); g.addColorStop(1, "#a92520"); X.fillStyle = g; X.fill(); }
    if (no === "treinar") { const s = p.presa ? 0 : cl(p.u < 1 ? 1 - p.u : 1), y = lerp(pesc[1] + 10, -26, io(s)), L = Math.max(118, A.w * e * ax * .5 + 26) + i * 6, r = [21, 28, 36][i]; X.fillStyle = "#c9ccd6"; X.fillRect(-L - 16, y - 3.5, L * 2 + 32, 7); for (const k of [-1, 1]) for (const [d, m, c] of [[0, 1, "#2b2733"], [k * 11, .76, "#e8463a"]]) { X.fillStyle = c; X.beginPath(); X.roundRect(k * L + d - 5, y - r * m, 10, r * 2 * m, 4); X.fill(); } }
    /* ele, faixa por faixa */
    const F = 46, dh = A.h / F; X.imageSmoothingQuality = "high";
    for (let k = 0; k < F; k++) { const a = k * dh, b = a + dh, ya = y0 - alt(1 - a / A.h), yb = y0 - alt(1 - b / A.h), v = 1 - (a + b) / 2 / A.h, w = e * ax * (1 + (v < pn ? resp * .006 * S(cl(v / pn) * PI) : 0)), la = lado(1 - a / A.h), lb = lado(1 - b / A.h), hh = Math.max(.1, yb - ya), cis = (lb - la) / hh, sy = k ? a : -folga, sh = k ? k === F - 1 ? dh + folga : dh : dh + folga, py = hh / dh;
      X.save(); X.transform(1, 0, cis, 1, la - cis * ya, 0); X.drawImage(tela, 0, sy + folga, A.w + folga * 2, sh + (k < F - 1 ? 5 : 0), (-folga - A.cx) * w, ya + (sy - a) * py, (A.w + folga * 2) * w, (sh + (k < F - 1 ? 5 : 0)) * py); X.restore(); }
    /* pescoço: medalha, boá e a jaqueta do mês como lenço */
    ac.pescoco?.(X, p, pesc, H / 276 * (n[0] === "p" ? .8 : 1) * [.72, .9, 1.12][i]);
    if (VS.oculos !== "nenhum") naCara(() => ac.oculos(0)); if (VS.cabeca !== "topete") naCara(() => ac.chapeu(p), 1);
    /* objetos perto da boca ou no chão */
    const em = (x, y, r, f, s = 1) => { X.save(); X.translate(x, y); X.rotate(r); X.scale(s, s); f(); X.restore(); }, u = p.u, lat = A.w * e * ax * .34 + 30;
    if (no === "comer" && u < 3.42) { const f = io(cl(u / 1.5)), z = u > 3.12 ? 1 - cl((u - 3.12) / .26) : 1; if (z > .02) em(lerp(230, boca[0] + 14, f), lerp(-60, boca[1] + 14, f) - S(f * PI) * 70, (1 - f) * 5, () => ac.pc.maca(u > 1.76), z * .72); }
    if (no === "beber" && p.it > .02) { const f = io(cl((u - .4) / .9)) * (u > 3 ? 1 - io(cl((u - 3) / .5)) : 1); em(lerp(130, boca[0] + 26, f), lerp(-60, boca[1] - 14, f), lerp(.08, -2, f), () => ac.pc.garrafa(p.nivel), .8 * cl(p.it)); }
    if (no === "anotar") { em(lat, -52, -.1, ac.pc.bloco, .85); em(lat + 14 + (u < 2.2 ? S(t * 16) * 5 : 0), -66, .15, ac.pc.lapis, .85); }
    if (no === "mexer") em(lat, -34, 0, () => { em(Math.cos(t * 7) * 11, -26 + S(t * 7) * 4, .22, ac.pc.colher); ac.pc.tigela(); }, .8);
    return true;
  }
  /* a cabeça dele em unidades do palco, para gotas, corações e brilhos nascerem no lugar */
  const cabeca = (q, fs) => { const n = chave(q); return n ? -lerp(ALT[n][0], ALT[n][2], cl(fs)) * .84 : 0; };
  /* nome próprio de cada um, para trocar só quando a pessoa não escolheu outro */
  const NOMES = LISTA.map(l => l[2]), ela = q => !!acha(q)?.[4], felino = q => /^pant/.test(q || "");
  /* retrato parado, para os cartões de escolha */
  const retrato = (q, i = 1) => PERSONA_ARTE[chave(q)][i].s;
  return { LISTA, NOMES, desenha, carrega, corpo, cabeca, retrato, ela, felino, tem: q => !!chave(q), nome: q => acha(q)?.[2] || "Caramelo" };
})();
