/* ---------- Zeca · motor de atuação dos mascotes ----------
 * Um esqueleto só para os quatro. Cada cena é uma lista de poses-chave, cada trecho com a sua curva.
 * O caminho de um quadro: cena -> transição -> camadas (respiração, olhar, piscada, toque) -> molas -> desenho.
 * Nada aqui depende da velocidade da tela: as cenas usam o relógio e as molas andam em passos fixos. */
(() => {
  const { PI, sin, cos, exp, hypot, max, min, abs, sqrt } = Math;
  const prende = (v, a, b) => v < a ? a : v > b ? b : v;
  const mistura = (a, b, u) => a + (b - a) * u;

  /* Canais do esqueleto. Braço em volta do ombro: a = ângulo (0 para baixo, PI/2 para fora, PI para cima), r = alcance (1 = esticado),
   * c = para que lado o cotovelo dobra, g = giro da mão, f = mão fechada, d = dedos abertos, z = 1 na frente da cabeça.
   * E é o lado esquerdo da tela, D é o direito. */
  const NEUTRO = {
    raizX: 0, raizY: 0, giro: 0, estica: 0,
    quadX: 0, quadY: 0, quadR: 0, peitoR: 0, peitoY: 0, ombE: 0, ombD: 0,
    cabX: 0, cabY: 0, cabR: 0, vira: 0, inclina: 0,
    mEa: .28, mEr: .9, mEc: 1, mEg: 0, mEf: .3, mEd: .25, mEz: 0,
    mDa: .28, mDr: .9, mDc: 1, mDg: 0, mDf: .3, mDd: .25, mDz: 0,
    peEx: 0, peEy: 0, peEr: 0, peDx: 0, peDy: 0, peDr: 0,
    bri: 0, olhX: 0, olhY: 0, olhoE: 1, olhoD: 1, palE: 0, palD: 0, lidR: 0, pup: 1,
    sobE: 0, sobD: 0, sobRE: 0, sobRD: 0,
    bW: 16, bS: .6, bO: 0, bX: 0, dente: 1, infla: 0, boch: .35,
    raboR: 0, raboC: 0, raboO: 1, orel: 0, lag: 0,
    /* mão que vai a um lugar do corpo, seja qual for o tamanho dele: b = boca, t = lado da cabeça, v = barriga, j = na frente do peito */
    mEb: 0, mEt: 0, mEv: 0, mEj: 0, mDb: 0, mDt: 0, mDv: 0, mDj: 0, sep: 0   // sep: afasta as duas mãos para segurar algo no meio
  };
  const CANAIS = Object.keys(NEUTRO);

  /* Quem puxa o movimento: o olhar sai antes, o quadril começa, e peito, cabeça, braço e mão chegam depois. */
  const ATRASO = { olhX: -.07, olhY: -.07, sobE: -.02, sobD: -.02, peitoR: .03, peitoY: .03, ombE: .03, ombD: .045, cabX: .05, cabY: .05, cabR: .07, vira: .05, inclina: .05,
    mEa: .055, mEr: .055, mEc: .055, mEg: .1, mEf: .07, mEd: .09, mDa: .04, mDr: .04, mDc: .04, mDg: .085, mDf: .055, mDd: .075, raboR: .08, raboC: .11,
    mEb: .055, mEt: .055, mEv: .055, mEj: .055, mDb: .04, mDt: .04, mDv: .04, mDj: .04 };

  const CURVA = {
    linear: u => u,
    sai: u => 1 - (1 - u) * (1 - u),            // freia: subida do pulo
    cai: u => u * u,                            // acelera: queda
    seco: u => 1 - Math.pow(1 - u, 4),          // chega de uma vez
    mola: u => { const c = 1.9, v = u - 1; return 1 + (c + 1) * v * v * v + c * v * v; }, // passa do ponto e volta
    molinha: u => { const c = .9, v = u - 1; return 1 + (c + 1) * v * v * v + c * v * v; }
  };

  /* cena: { dur, volta, base, chaves: [{ t, e, p: {canal: valor} }], eventos: [{ t, tipo }], quieto } */
  function cena(def) {
    const base = Object.assign({}, NEUTRO, def.base), trilhas = {};
    for (const ch of [...def.chaves].sort((a, b) => a.t - b.t)) for (const c in ch.p) {
      if (!(c in NEUTRO)) throw new Error("canal desconhecido: " + c);
      (trilhas[c] ||= [{ t: 0, v: base[c], m: 0 }]).push({ t: ch.t, v: ch.p[c], e: ch.e, m: 0 });
    }
    for (const c in trilhas) {
      const l = trilhas[c];
      if (l[1].t === 0) l.shift();
      const fim = l[l.length - 1];
      if (fim.t < def.dur - .001) {            // toda cena termina em casa
        if (fim.v !== base[c] && fim.t < def.dur - .4) l.push({ t: def.dur - .4, v: fim.v, m: 0 });
        l.push({ t: def.dur - .1, v: base[c], m: 0 });
      }
      for (let i = 1; i < l.length - 1; i++) if (l[i].e === "passa") l[i].m = (l[i + 1].v - l[i - 1].v) / (l[i + 1].t - l[i - 1].t);
    }
    return { dur: def.dur, volta: !!def.volta, base, trilhas, eventos: def.eventos || [], quieto: def.quieto || 0, folga: def.folga || 0, topo: def.topo || 0, adereco: def.adereco || null, dados: def.dados || {}, pisca: def.pisca !== false };
  }

  /* Escreve a cena por poses inteiras. passo: [começa, demora, curva, pose, { soma, ant }].
   * O que a pose não cita volta para a base; com soma, continua como estava. ant = quanto ele recua antes de ir.
   * vivo: [canal, de, até, força, período, sobra] é o detalhe que continua mexendo enquanto a pose segura. */
  const RECUA = ["quadX", "quadY", "quadR", "peitoR", "cabR", "vira", "mEa", "mDa", "raizX"];
  function seq(def) {
    const base = Object.assign({}, NEUTRO, def.base), chaves = [], hist = [{ t: 0, p: base }];
    const poe = (t, c, v, e) => chaves.push({ t, e, p: { [c]: v } });
    let antes = base;
    const passos = def.passos.slice(), ult = passos[passos.length - 1];
    if (Object.keys(ult[3]).length) passos.push([def.dur - .55, .45, "molinha", {}]);
    for (const [t, d, e, pose, o = {}] of passos) {
      const novo = Object.assign({}, o.soma ? antes : base, pose), ant = o.ant ?? 0;
      for (const c of CANAIS) {
        const a = antes[c], b = novo[c]; if (a === b) continue;
        if (/^pe.x$/.test(c) && !(novo.raizY > 2)) { poe(t + d * .16, c, a); poe(t + d * .84, c, b); continue; }   // o pé só anda enquanto está no ar
        poe(t, c, a);
        if (ant && RECUA.includes(c)) poe(t + d * .32, c, a - prende((b - a) * ant, -12, 12));
        poe(t + d, c, b, e);
      }
      for (const s of ["E", "D"]) { const x = "pe" + s + "x", y = "pe" + s + "y"; if (antes[x] !== novo[x] && antes[y] < 1 && novo[y] < 1 && !(novo.raizY > 2)) { poe(t, y, 0); poe(t + d * .5, y, min(9, 3 + abs(novo[x] - antes[x]) * .5)); poe(t + d, y, 0, "cai"); } }
      antes = novo; hist.push({ t, p: novo });
    }
    for (const [c, de, ate, f, per, sobra = 1] of def.vivo || []) {
      let v = base[c]; for (const h of hist) if (h.t <= de + .001) v = h.p[c];
      const n = Math.max(2, Math.round((ate - de) / per * 2));
      poe(de, c, v); for (let i = 1; i < n; i++) poe(de + (ate - de) * i / n, c, v + (i % 2 ? 1 : -1) * f * mistura(1, sobra, i / n)); poe(ate, c, v);
    }
    return cena(Object.assign({}, def, { chaves }));
  }

  function valor(l, t) {
    if (t <= l[0].t) return l[0].v;
    const n = l.length - 1;
    if (t >= l[n].t) return l[n].v;
    let i = 1; while (l[i].t < t) i++;
    const a = l[i - 1], b = l[i], d = b.t - a.t, u = (t - a.t) / d;
    const f = CURVA[b.e];
    if (f) return a.v + (b.v - a.v) * f(u);
    const u2 = u * u, u3 = u2 * u;            // curva suave que respeita a velocidade nas poses de passagem
    return (2 * u3 - 3 * u2 + 1) * a.v + (u3 - 2 * u2 + u) * d * a.m + (3 * u2 - 2 * u3) * b.v + (u3 - u2) * d * b.m;
  }

  function amostra(cn, t, para = {}) {
    for (const c of CANAIS) {
      const l = cn.trilhas[c];
      if (!l) { para[c] = cn.base[c]; continue; }
      let q = t - (ATRASO[c] || 0);
      if (cn.volta) q = ((q % cn.dur) + cn.dur) % cn.dur;
      para[c] = valor(l, q);
    }
    return para;
  }

  /* ---- Quem está atuando ---- */
  const N_RABO = 7;
  function ator(semente = Math.random()) {
    const mola = () => ({ x: 0, v: 0 });
    let s = Math.floor(semente * 233280) || 7;
    return { cena: null, t: 0, tb: 9, dif: {}, vdif: {}, sai: null, vel: {}, pose: {}, resto: 0,
      m: { topete: mola(), topeteS: mola(), orE: mola(), orD: mola(), pano: mola(), pano2: mola(), barriga: mola(), cabeca: mola(), maoE: mola(), maoD: mola(), olhar: mola(), olharY: mola(), rabo: Array.from({ length: N_RABO }, mola) },
      ant: null, salto: 0, saltoT: .8, saltoX: 0, saltoY: 0, pisca: 1.4, piscaT: 9, ultPisca: 9, sorte: () => (s = (s * 9301 + 49297) % 233280) / 233280 };
  }

  const W_TROCA = 21; // a diferença entre as poses some em cerca de 200 ms
  function troca(a, cn, t0 = 0) {
    const novo = amostra(cn, t0);
    if (a.sai) for (const c of CANAIS) { a.dif[c] = a.sai[c] - novo[c]; a.vdif[c] = prende(a.vel[c] || 0, -400, 400) * .6; }
    else for (const c of CANAIS) a.dif[c] = a.vdif[c] = 0;
    a.cena = cn; a.t = t0; a.tb = 0;
  }

  const passoMola = (m, alvo, k, c, h) => { m.v += ((alvo - m.x) * k - m.v * c) * h; m.x += m.v * h; };
  const H = 1 / 240;

  /* Avança dt e devolve a pose pronta. x: { t, olharX, olharY, pulo, amassa, carinho, calmo, pose, aoEvento } */
  function avanca(a, dt, x) {
    const antes = a.t;
    if (x.calmo) a.t = a.cena.quieto; else a.t += dt;
    a.tb += dt;
    if (x.aoEvento && !x.calmo) for (const ev of a.cena.eventos) {
      const v = a.cena.volta ? Math.floor(a.t / a.cena.dur) * a.cena.dur : 0;
      if ((ev.t + v > antes && ev.t + v <= a.t)) x.aoEvento(ev);
    }
    /* cena + transição: a sobra da pose anterior some sozinha, mesmo que outra troca chegue no meio */
    const p = x.pose ? Object.assign({}, a.cena.base, x.pose) : amostra(a.cena, a.t);
    const e = a.tb < .8 ? exp(-W_TROCA * a.tb) : 0;
    if (e) for (const c of CANAIS) p[c] += (a.dif[c] + (a.vdif[c] + W_TROCA * a.dif[c]) * a.tb) * e;
    if (a.sai && dt > 0) for (const c of CANAIS) a.vel[c] = (p[c] - a.sai[c]) / dt;
    a.sai = Object.assign({}, p);

    /* respiração: peito sobe, ombros e cabeça vão atrás */
    const ar = x.calmo ? 0 : sin(x.t * 2.15), ar2 = x.calmo ? 0 : sin(x.t * 2.15 - .55);
    p.peitoY += ar * 1.5; p.ombE += ar2 * 1.1; p.ombD += ar2 * 1.4; p.cabY -= ar2 * 1.1; p.cabR += ar2 * .008;
    p.ar = ar;

    /* olhar: os olhos vão na frente e a cabeça acompanha */
    const ox = x.olharX || 0, oy = x.olharY || 0;
    p.olhX = prende(p.olhX + ox * .95, -1.1, 1.1); p.olhY = prende(p.olhY + oy * .9, -1.1, 1.1);
    p.vira += a.m.olhar.x * .5; p.inclina += a.m.olharY.x * .45; p.cabR += a.m.olhar.x * .05;

    /* olho vivo nunca fica parado: pequenos desvios, secos e em intervalos irregulares */
    if (!x.calmo) {
      a.saltoT -= dt;
      if (a.saltoT <= 0) { a.saltoT = .5 + a.sorte() * 1.5; a.saltoX = (a.sorte() - .5) * .22; a.saltoY = (a.sorte() - .5) * .12; }
      p.olhX += a.saltoX; p.olhY += a.saltoY;
    }

    /* toque: pulinho e amassada */
    p.raizY += x.pulo || 0; p.estica -= x.amassa || 0;
    if (x.carinho) {
      const k = x.carinho;
      p.olhoE = mistura(p.olhoE, 0, k); p.olhoD = mistura(p.olhoD, 0, k); p.palE = mistura(p.palE, .7, k); p.palD = mistura(p.palD, .7, k);
      p.bS = mistura(p.bS, 1, k); p.bW = mistura(p.bW, 20, k); p.bO = mistura(p.bO, .3, k); p.boch = mistura(p.boch, .8, k);
      p.cabR += sin(x.t * 7) * .07 * k; p.orel += .12 * k;
    }

    /* piscada: intervalos irregulares, às vezes dupla, e quase sempre quando ele vira a cabeça */
    a.piscaT += dt; a.ultPisca += dt; a.pisca -= dt;
    if (abs(a.vel.vira || 0) > 3.4 && a.ultPisca > .9) a.pisca = 0;
    if (!a.cena.pisca) a.pisca = max(a.pisca, .5);
    if (a.pisca <= 0) { a.piscaT = 0; a.pisca = a.sorte() < .2 ? .26 : 1.6 + a.sorte() * 3.6; a.ultPisca = 0; }
    const q = a.piscaT, fecha = q < .055 ? q / .055 : q < .085 ? 1 : q < .2 ? 1 - (q - .085) / .115 : 0;
    if (fecha) { p.olhoE = min(p.olhoE, mistura(p.olhoE, 0, fecha)); p.olhoD = min(p.olhoD, mistura(p.olhoD, 0, fecha)); p.sobE -= fecha * .12; p.sobD -= fecha * .12; }

    /* molas: o que é mole chega atrasado e assenta */
    const agora = { cx: p.raizX + p.quadX * 1.2 + p.cabX + (p.peitoR + p.quadR) * 60 + p.cabR * 50, cy: -p.raizY + p.quadY + p.cabY - p.estica * 200, cr: p.cabR + p.peitoR * .6 + p.giro,
      qx: p.raizX + p.quadX, qy: -p.raizY + p.quadY, qr: p.quadR + p.giro, me: p.mEa * p.mEr, md: p.mDa * p.mDr };
    const an = a.ant || agora, v = {};
    for (const k in agora) v[k] = dt > 0 ? prende((agora[k] - an[k]) / dt, -700, 700) : 0;
    a.ant = agora;
    v.me = prende(v.me, -16, 16); v.md = prende(v.md, -16, 16);
    if (abs(v.cr) > 12) v.cr = 12 * Math.sign(v.cr);
    const m = a.m;
    a.resto = min(a.resto + dt, .1);
    while (a.resto >= H) {
      a.resto -= H;
      passoMola(m.topete, prende(-v.cx * .0021 - v.cr * .075 - p.cabR * .35, -.9, .9), 210, 11, H);
      passoMola(m.topeteS, prende(v.cy * .0011, -.4, .4), 260, 12, H);
      passoMola(m.orE, prende(v.cy * .0012 + v.cx * .0008, -.5, .5) + p.orel, 330, 14, H);
      passoMola(m.orD, prende(v.cy * .0012 - v.cx * .0008, -.5, .5) + p.orel, 280, 13, H);
      passoMola(m.pano, prende(-v.qx * .003 - v.cr * .1 - p.peitoR * .8, -1.1, 1.1), 120, 8, H);
      passoMola(m.pano2, prende(v.qy * .0032, -.3, 1.5), 130, 9, H);
      passoMola(m.barriga, prende(-v.qy * .0007, -.16, .16), 240, 11, H);
      passoMola(m.cabeca, prende(-v.qy * .0007, -.11, .11), 300, 13, H);      // a cabeça amassa no impacto e volta
      passoMola(m.maoE, prende(-v.me * .055, -.75, .75), 260, 15, H);          // a mão fica para trás do braço
      passoMola(m.maoD, prende(-v.md * .055, -.75, .75), 260, 15, H);
      passoMola(m.olhar, ox, 60, 15, H); passoMola(m.olharY, oy, 60, 15, H);
      let pai = prende(v.qx * .0022 - v.qr * .06, -.6, .6) + prende(v.qy * .0011, -.5, .5);
      for (let i = 0; i < N_RABO; i++) {      // cada pedaço do rabo segue o anterior
        passoMola(m.rabo[i], pai, 150 - i * 11, 11 - i * .6, H);
        pai = m.rabo[i].x * 1.12;
      }
    }
    if (x.calmo) for (const k in m) for (const s of [m[k]].flat()) s.x = s.v = 0;
    p.mEg += m.maoE.x; p.mDg += m.maoD.x;
    p.rapE = min(.2, abs(m.maoE.x) * .3); p.rapD = min(.2, abs(m.maoD.x) * .3); // mão rápida estica no caminho
    p.m = m;
    return a.pose = p;
  }

  /* Cotovelo e joelho a partir da mão e do pé. dobra de -1 a 1 diz o lado; passou do alcance, o membro estica um pouco. */
  function junta(ax, ay, bx, by, l1, l2, dobra) {
    const dx = bx - ax, dy = by - ay, d = max(.001, hypot(dx, dy)), k = max(1, d / ((l1 + l2) * .995));
    l1 *= k; l2 *= k;
    const m = (l1 * l1 - l2 * l2 + d * d) / (2 * d), h = sqrt(max(0, l1 * l1 - m * m)) * dobra;
    return { x: ax + dx / d * m - dy / d * h, y: ay + dy / d * m + dx / d * h, k };
  }

  self.ZecaMotor = { NEUTRO, CANAIS, CURVA, cena, seq, amostra, ator, troca, avanca, junta, prende, mistura, N_RABO, CENAS: {}, APELIDO: {}, SORTEIO: {} };
})();
