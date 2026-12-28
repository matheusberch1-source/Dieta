/* ---------- o Caramelo dentro do app: quem o desenha em cada tela, o toque, o balão que aparece e a loja dele ---------- */
(() => {
  const menos = matchMedia("(prefers-reduced-motion:reduce)");
  const calmo = () => (typeof calm === "function" && calm()) || menos.matches;
  const vibra = (ms = 12) => { if (!calmo() && navigator.vibrate) try { navigator.vibrate(ms); } catch {} };
  const C = self.CARAMELO, prende = (v, a, b) => Math.max(a, Math.min(b, v)), soa = (n, o) => self.ZecaSom?.toca(n, o);
  /* o boneco 3D antigo fica desligado */
  if (typeof FOGO !== "undefined") { FOGO.abre = () => Promise.resolve(null); FOGO.vivos?.clear?.(); }

  /* ---- o que a pessoa escolheu ---- */
  const KEY_CFG = "zeca_rive_v61", NOMES_VELHOS = ["", "Zeca", "Zara", "Pipo", "Mei", "Léo", "Léa", "Kiko", "Kika"];
  const DEF_CFG = { especie: "caramelo", nome: "Caramelo", pele: "duo", cabeca: "topete", roupa: "cachecol", oculos: "nenhum", cenario: "parque" };
  const SPECIES_META = { caramelo: { emoji: "🐶", label: "Vira-lata caramelo", defNome: "Caramelo", desc: "Leal, brincalhão e sempre com fome." } };
  const nomePadrao = n => !n || n === "Caramelo" || NOMES_VELHOS.includes(n);
  let cfgCru = null, cfgLido = null;             // só relê quando muda: isto é pedido a cada quadro
  const loadCfg = () => {
    try {
      const raw = localStorage.getItem(KEY_CFG) || localStorage.getItem("zeca_rive_v60") || "{}";
      if (raw !== cfgCru || !cfgLido) {
        const c = Object.assign({}, DEF_CFG, JSON.parse(raw)); cfgCru = raw;
        if (!PERSONA.tem(c.especie)) { c.especie = "caramelo"; c.pele = "duo"; if (NOMES_VELHOS.includes(c.nome)) c.nome = "Caramelo"; delete c.genero; delete c.corpo; }   // veio dos mascotes antigos: nome próprio, roupa e chapéu ficam
        cfgLido = c;
      }
      return { ...cfgLido };
    } catch { return { ...DEF_CFG }; }
  };
  const saveCfg = c => { try { localStorage.setItem(KEY_CFG, JSON.stringify(c)); } catch {} try { if (ready && c.nome && xt().nome !== c.nome) saveXt(x => { x.nome = c.nome; }); } catch {} };
  const vida_ = () => self.ZecaVida, corpo = () => { try { return vida_().corpo(); } catch { return { fase: 0, seco: 0 }; } };
  let corpoMemo = null, corpoT = -1e9; const corpoJa = () => { const n = performance.now(); if (!corpoMemo || n - corpoT > 3000) { corpoT = n; corpoMemo = corpo(); } return corpoMemo; }, corpoNovo = () => { corpoT = -1e9; };

  /* ---- o que ele faz ---- */
  const NOME = { comemorar: "festa", cocegas: "toque", bater_peito: "latir", cipo: "correr", malabares: "danca", repouso: "parado" }, cena = n => { n = NOME[n] || n; return C.A[n] ? n : "oi"; };
  const DO_MODO = { treino: "treinar", corrida: "correr", agua: "beber", chef: "mexer", comida: "comer" };
  const SOZINHO = ["oi", "alongar", "latir", "sacudir", "pensar", "carinho", "danca", "anotar", "uivar"];
  function newState() { return { P: null, act: null, actT: 0, actDur: 0, novo: false, lookTX: 0, lookTY: 0, nextAuto: 0, seed: Math.random() * 3, lastNow: performance.now(), combo: 0, comboT: 0, sq: 0 }; }
  function triggerAct(st, act) { const n = cena(act); st.act = act; st.actT = 0; st.actDur = C.A[n].dur * (C.CICLO[n] ? Math.max(1, Math.round(4.5 / C.A[n].dur)) : 1); st.novo = true; st.sozinho = false; st.mexeu = performance.now(); }
  /* parado: brinca, dorme quando é hora (ou durante o jejum) e fica fraco se passou dias sem cuidado */
  function base(st, modo, seco) {
    if (DO_MODO[modo]) return DO_MODO[modo]; if (st.rep) return cena(st.rep); if (seco > .55) return "fraco";
    if (self.JEJUM?.dormindo?.()) return "dormir"; const h = new Date().getHours(); if ((h >= 23 || h < 5) && performance.now() - (st.mexeu || 0) > 25000 && modo === "oi") return "dormir";
    return seco > .28 ? "triste" : "parado";
  }
  function anda(st, modo, now, ov) {
    const c = ov.corpo || corpoJa(), quieto = !ov.foto && calmo(), dt = Math.min(.1, Math.max(0, (now - (st.lastNow || now)) / 1000)); st.lastNow = now;
    if (!st.P) { st.P = new C.Palco(c.fase, base(st, modo, c.seco)); st.P.a.seco = c.seco; st.P.a.t = st.seed; st.P.a.u = st.seed % 1; st.P.a.som = e => self.ZecaSom?.evento(e, st, st.P.a.no, !!st.act); st.nextAuto = now / 1000 + 9 + st.seed * 3; }
    const P = st.P, a = P.a; a.fase += (c.fase - a.fase) * Math.min(1, dt * 3); if (Math.abs(a.fase - c.fase) < .004) a.fase = c.fase; a.alvoSeco = c.seco; a.tx = st.lookTX; a.ty = st.lookTY;
    if (modo === "festa" && !st.festejou) { st.festejou = true; triggerAct(st, "festa"); } else if (modo !== "festa") st.festejou = false;
    const b = base(st, modo, c.seco);
    if (st.novo) { st.novo = false; const n = cena(st.act); if (st.fala) self.ZecaSom?.corta(); P.faz(n, C.CICLO[n] ? null : b); if (quieto) { st.gelo = now + 1800; for (let i = 0; i < 40; i++) P.anda(C.A[n].dur * .5 / 40); } }
    if (st.act) { st.actT += dt; if (st.actT >= (quieto ? 1.8 : st.actDur)) { st.act = null; st.nextAuto = now / 1000 + 13 + Math.random() * 12; } }
    else {
      if (a.no !== b || a.depois) { P.faz(b, null); st.gelo = 0; }
      if (modo === "oi" && !quieto && b === "parado" && !ov.foto && now / 1000 > st.nextAuto) { triggerAct(st, SOZINHO[Math.floor(Math.random() * SOZINHO.length)]); st.sozinho = true; }
    }
    if (quieto) { if (!st.quieto_) { st.quieto_ = 1; P.w = 1; P.anda(.02); } P.w = 1; return P; }
    P.anda(dt); if (dt > .09) P.w = 1; return P;
  }
  function opcoes(ov, fase) {
    const v = vida_()?.veste(loadCfg()) || loadCfg(), veste = { roupa: ov.roupa || v.roupa, cabeca: ov.cabeca || v.cabeca, oculos: ov.oculos || v.oculos, pele: ov.pele || v.pele, quem: ov.quem || v.especie }; C.lugar(ov.cenario || v.cenario);
    return ov.sceneBg ? { veste, ch: ov.ch ?? .84, zoom: (ov.amplia || 1) * (PERSONA.felino(veste.quem) ? .84 : .92) * (1.22 - .2 * fase) * (1 + (ov.foco || 0) * .8), foco: ov.foco || 0, zf: 1 + (ov.foco || 0) * .25 } : { veste, ch: ov.ch ?? .955, zoom: (ov.zoom || 1) * (fase < .5 ? 1.56 - .5 * fase : 1.31 - (fase - .5) * .4), fundo: "nao", sombra: !ov.semSombra };
  }

  /* ---- desenho em cada tela ---- */
  const tam = new WeakMap(), regua = typeof ResizeObserver === "function" ? new ResizeObserver(l => { for (const e of l) { const c = e.contentRect; tam.set(e.target, [c.width, c.height]); } }) : null;
  function medida(cv) { let m = tam.get(cv); if (!m) { m = [cv.clientWidth, cv.clientHeight]; if (regua && cv.isConnected && m[0]) { tam.set(cv, m); regua.observe(cv); } } return m; }
  function renderZeca(canvas, modo, st, now, ov = {}) {
    ov ||= {}; const dpr = Math.min(self.devicePixelRatio || 1, 2), [mw, mh] = medida(canvas), W = Math.round((mw || 152) * dpr), H = Math.round((mh || 162) * dpr);
    if (canvas.width !== W || canvas.height !== H) { canvas.width = W; canvas.height = H; }
    const x = canvas.getContext("2d"), P = anda(st, modo, now, ov); if (!ov.sceneBg) x.clearRect(0, 0, W, H); const o = opcoes(ov, P.a.fase); if (canvas.classList.contains("solta")) { o.zoom /= 1.5; o.ch = (.45 + o.ch) / 1.5; } P.pinta(x, W, H, o);
  }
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
          if (p.uma && p.em) { if (retrato++) continue; for (let q = p.em; q > 0; q -= .05) anda(p.st, "oi", now - q * 1000, p.ov?.() || {}); }   // retrato: leva a cena até a pose pedida, um por quadro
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

  /* sons de toque */
  function som(tipo) { const q = { pop: ["bolha", .5], agua: ["enche", .8], ding: ["brilho", 1], whoosh: ["vup2", .9], festa: ["sobe", .6] }[tipo]; if (q) return soa(q[0], { vol: q[1] }); soa(["cao_late", "cao_late2", "cao_hum"][Math.floor(Math.random() * 3)], { vol: .9 }); }

  /* "solta": o quadro é maior que o lugar dele, para braço e pulo não serem cortados. O toque vale só no lugar, não na folga */
  function ligaInteracaoCanvas(tela, st) {
    st.fala = true; const cv = tela.classList.contains("solta") && tela.parentElement || tela;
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
        triggerAct(st, "festa"); vibra([14, 24, 16]); return;
      }
      st.combo = (now - st.comboT < 1100) ? st.combo + 1 : 1;
      st.comboT = now; st.excited = now + 1300;
      if (st.combo === 1) { triggerAct(st, ["latir", "oi", "carinho", "sacudir"][st.vez = ((st.vez ?? -1) + 1) % 4]); vibra(12); }
      else if (st.combo === 3) { triggerAct(st, "toque"); vibra([16, 28, 18]); }
      else if (st.combo > 5) { triggerAct(st, "danca"); vibra([16, 26, 16]); st.combo = 0; }
    });
    cv.addEventListener("pointercancel", () => { down = false; });
  }

  const css = `
body:has(dialog[open]) #zduo-peek, body:has(>.jogao) #zduo-peek { display: none !important; }
.canto .spot, .zduo-avatar, .stage.vivo2 { position: relative; touch-action: pan-y; } .canto .spot { width: 154px; height: 162px; } canvas.z60-rive.solta { position: absolute !important; left: -25% !important; top: -45% !important; right: auto !important; bottom: auto !important; width: 150% !important; height: 150% !important; margin: 0 !important; max-width: none !important; pointer-events: none; }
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
  border: 2px solid #1fb36b; border-bottom: 5px solid #12834c;
  box-shadow: 0 12px 26px rgba(0,0,0,.34);
  font-size: 13.5px; font-weight: 800; line-height: 1.35;
  margin-bottom: 26px; position: relative;
}
:root[data-theme=light] .zduo-balao { background: #ffffff; color: #16241c; }
.zduo-balao small { display: block; font-size: 13px; font-weight: 900; color: #1fb36b; text-transform: uppercase; letter-spacing: .6px; margin-bottom: 3px; }
.zduo-balao::after { content: ""; position: absolute; bottom: 18px; width: 12px; height: 12px; background: inherit; transform: rotate(45deg); }
#zduo-peek.dir .zduo-balao::after { right: -8px; border-top: 2px solid #1fb36b; border-right: 2px solid #1fb36b; }
#zduo-peek.esq .zduo-balao::after { left: -8px; border-bottom: 2px solid #1fb36b; border-left: 2px solid #1fb36b; }

#zduo-corre { position: fixed; left: 0; bottom: calc(84px + env(safe-area-inset-bottom)); z-index: 9991; display: none; will-change: transform; } #zduo-corre.on { display: block; }

#zecaStudioDlg { width: min(490px, 100vw); height: min(92vh, 780px); max-width: 100vw; max-height: 92vh; margin: auto auto 0; padding: 0; border: 0; background: var(--bg); color: var(--fg); border-radius: 28px 28px 0 0; overflow: hidden; }
.zs-wrap { display: flex; flex-direction: column; height: 100%; }
.zs-stage { position: relative; flex: none; height: 44%; min-height: 190px; overflow: hidden; isolation: isolate; }
.zs-stage canvas.z60-rive { position: absolute; inset: 0; width: 100%; height: 100%; }
.zs-stage .rcp-x { position: absolute; top: 10px; right: 10px; z-index: 3; width: 46px; height: 46px; min-height: 0; padding: 0; border: 0; border-radius: 50%; background: color-mix(in srgb, var(--card) 90%, transparent); color: var(--fg); font-size: 20px; box-shadow: none; }
.zs-aviso { position: absolute; left: 50%; bottom: 10px; z-index: 3; transform: translateX(-50%); width: max-content; max-width: calc(100% - 24px); padding: 9px 16px; border-radius: 18px; background: var(--card); color: var(--fg); font-size: 15px; font-weight: 800; text-align: center; box-shadow: 0 3px 12px #0004; }
.zs-aviso[hidden] { display: none; }
.zs-abas { flex: none; display: flex; gap: 6px; overflow-x: auto; padding: 10px 12px 8px; scrollbar-width: none; } .zs-abas::-webkit-scrollbar { display: none; }
.zs-abas button { flex: 0 0 auto; min-height: 44px; padding: 8px 15px; border: 2px solid transparent; border-radius: 99px; background: var(--soft); color: var(--fg); font-size: 15px; font-weight: 800; box-shadow: none; } .zs-abas button.on { border-color: #1fb36b; background: color-mix(in srgb, #1fb36b 18%, var(--soft)); }
.zs-body { flex: 1; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 4px 12px calc(16px + env(safe-area-inset-bottom)); }
.zs-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 8px; }
.zs-btn { position: relative; display: flex; flex-direction: column; align-items: center; justify-content: flex-start; gap: 3px; min-width: 0; min-height: 88px; padding: 10px 5px 8px; border-radius: 18px; border: 2px solid var(--line); background: var(--card); color: var(--fg); font-size: 14.5px; line-height: 1.2; font-weight: 800; cursor: pointer; box-shadow: none; white-space: normal; text-align: center; }
.zs-btn > img { width: 72px; height: 72px; } .zs-quem { grid-template-columns: repeat(2, minmax(0, 1fr)); } .zs-quem .zs-btn > img { width: 100%; height: 130px; object-fit: contain; } .zs-cor { position: absolute; top: 14px; left: 14px; z-index: 3; padding: 9px 15px; border-radius: 99px; background: var(--card); font-size: 16px; font-weight: 900; }
.zs-aviso .zs-troca { min-height: 44px; margin: 0 0 0 10px; padding: 8px 16px; border: 0; border-radius: 99px; background: var(--tinta, #2b1a1f); color: var(--papel, #fff); font-size: 15px; font-weight: 900; box-shadow: none; white-space: nowrap; } .zs-aviso .zs-troca:disabled { opacity: .45; } .zs-aviso small { display: block; font-size: 13.5px; margin-top: 3px; }
.zs-btn > span { font-size: 28px; line-height: 1.15; } .zs-btn small { font-size: 13px; font-weight: 700; line-height: 1.2; color: var(--muted); }
.zs-btn.on { border-color: #1fb36b; background: color-mix(in srgb, #1fb36b 16%, var(--card)); }
.zs-btn.fora > span, .zs-btn.fora > i, .zs-btn.fora > img { filter: grayscale(1); opacity: .5; } .zs-btn.fora::after { content: "🔒"; position: absolute; top: 5px; right: 7px; font-size: 13px; }
.zs-btn > i { width: 34px; height: 34px; border-radius: 50%; border: 3px solid var(--line); }
.zs-mais { grid-column: 1 / -1; margin: 8px 2px 0; font-size: 15px; font-weight: 900; }
`;
  document.head.append(Object.assign(document.createElement("style"), { id: "zduo-style", textContent: css }));

  function fixaNosPalcos() {
    /* o cartão do topo é montado por renderMacaco (macaco.js), que só monta se ele estiver vazio: mexer antes disso trava a abertura do app */
    const alvos = [...document.querySelectorAll(".canto .spot, #streak .spot, #streak .stage, #streak .pet, #streak .z60-stage")];
    for (const el of alvos) {
      if (el.querySelector("canvas.z60-rive")) continue;
      const cv = document.createElement("canvas"); cv.className = el.closest("#streak") ? "z60-rive" : "z60-rive solta";
      const st = newState();
      const getModo = () => el.closest("#v-treino") ? "treino" : el.closest("#v-fin") ? "financas" : "oi";
      el.appendChild(cv);
      ligaInteracaoCanvas(cv, st);
      palcos.add({ cv, getModo, st });
      iniciaLoop();
    }
  }

  const FALAS = {
    agua: ["Glub, glub! Que delícia de água 💧", "Mais um copo! Seu corpo agradece.", "Água fresquinha é tudo de bom!"],
    comida: ["Anotado! Tava com um cheiro bom 🍽️", "Hmm! Cada refeição certa me deixa mais forte."],
    chef: ["Hora de cozinhar! Deixa eu provar primeiro? 👨‍🍳", "Que cheirinho bom! Depois registra aqui."],
    treino: ["Bora treinar! Tô do seu lado 💪", "Cada série deixa a gente mais forte!"],
    corrida: ["Oba, correr! Eu vou na frente 🐾", "Ritmo firme e respiração leve!"],
    financas: ["Tô de olho no saldo, hein? 💰", "Guardou um pouquinho? Eu enterro o meu osso."],
    festa: ["AU AU! Conseguimos! 🎉", "Meta batida! Que orgulho de você!"],
    oi: ["Só passei pra ver se tá tudo bem 👀", "Juntos a gente vai longe. Bora?"]
  };
  const TITULOS = { agua: "Água", comida: "Comida", chef: "Cozinha", treino: "Treino", corrida: "Corrida", financas: "Finanças", festa: "Conquista", oi: "" };

  let peekEl = null, peekTimer = null, peekModo = "oi", peekSt = newState();
  const nome = () => (loadCfg().nome || "Caramelo").trim() || "Caramelo";
  function mostra(modo = "oi", texto = "", lado = null, ms = 4400) {
    const P = self.ZECA_PALCO, cenaDe = modo === "festa" ? "festa" : DO_MODO[modo] || "oi", l = FALAS[modo] || FALAS.oi, msg = texto || l[Math.floor(Math.random() * l.length)];
    if (P?.naVista() && !document.querySelector("dialog[open]") && P.faz(cenaDe)) { P.diz?.(msg); return; }
    if (document.querySelector("dialog[open],body>.jogao,body>.rx-tela,#party,#zeca-onboard,#zecaOnboard:not([hidden])")) return;   // nunca por cima de uma tela aberta
    if (!peekEl) {
      peekEl = document.createElement("div"); peekEl.id = "zduo-peek";
      peekEl.innerHTML = `<div class="zduo-avatar"><canvas class="z60-rive solta"></canvas></div><div class="zduo-balao"><small></small><span></span></div>`;
      document.body.appendChild(peekEl);
      const cv = peekEl.querySelector("canvas"); ligaInteracaoCanvas(cv, peekSt); palcos.add({ cv, getModo: () => peekModo, st: peekSt });
    }
    peekModo = modo; peekSt.act = null; peekSt.mexeu = performance.now(); peekEl.className = lado || (Math.random() < .5 ? "dir" : "esq");
    peekEl.querySelector(".zduo-balao small").textContent = TITULOS[modo] || nome(); peekEl.querySelector(".zduo-balao span").textContent = msg;
    som(modo === "festa" ? "festa" : "whoosh"); iniciaLoop();
    requestAnimationFrame(() => peekEl.classList.add("on")); clearTimeout(peekTimer); peekTimer = setTimeout(() => peekEl?.classList.remove("on"), ms);
  }

  /* de surpresa, ele atravessa a tela correndo; quem consegue tocar ganha um latido */
  let corrEl = null, correndo = false; const corrSt = newState();
  function passaCipo() {
    if (calmo() || correndo || document.hidden || document.querySelector("dialog[open],body>.jogao,body>.rx-tela,#party")) return; correndo = true;
    if (!corrEl) { corrEl = document.createElement("div"); corrEl.id = "zduo-corre"; corrEl.innerHTML = '<canvas class="z60-rive"></canvas>'; document.body.appendChild(corrEl); palcos.add({ cv: corrEl.firstChild, getModo: () => "corrida", st: corrSt }); }
    corrSt.fala = true; corrEl.classList.add("on"); iniciaLoop(); const t0 = performance.now(), W = innerWidth;
    corrEl.onclick = () => { vibra(16); soa("cao_auau"); corrEl.onclick = null; mostra("festa", "Haha! Você me pegou! 🐾", "dir", 3600); };
    const vai = now => { const p = (now - t0) / 3000; if (p >= 1) { corrEl.classList.remove("on"); correndo = false; return; } corrEl.style.transform = `translate3d(${(-150 + p * (W + 300)).toFixed(1)}px,0,0)`; requestAnimationFrame(vai); }; requestAnimationFrame(vai);
  }

  /* ---- a loja dele: ele fica fixo em cima e só a lista rola. Tudo dá para experimentar; o que falta se ganha cuidando ou se troca por corações ---- */
  const BRINCA = [["latir", "Latir", "🐶"], ["carinho", "Carinho", "💛"], ["toque", "Cócegas", "🤭"], ["alongar", "Esticar", "🥱"], ["danca", "Dançar", "🎵"], ["sacudir", "Sacudir", "💦"], ["correr", "Correr", "🐾"], ["uivar", "Uivar", "🌙"], ["treinar", "Treinar", "🏋️"], ["festa", "Comemorar", "🎉"], ["mexer", "Cozinhar", "🥣"], ["pensar", "Pensar", "💡"], ["dormir", "Dormir", "😴"], ["anotar", "Anotar", "📝"]];
  const ABAS = [["quem", "Personagem"], ["roupa", "Roupas"], ["cabeca", "Cabeça"], ["oculos", "Óculos"], ["cenario", "Cenários"], ["pele", "Cores"], ["faz", "Brincar"]], PERTO = { roupa: .05, cabeca: .55, oculos: .8 };
  /* troca de personagem: tudo o que a pessoa conquistou continua; o nome só muda se ela não tinha escolhido outro */
  function trocaQuem(q, nome_) {
    const c = loadCfg(), padrao = nomePadrao(c.nome) || PERSONA.NOMES.includes(c.nome); c.especie = q; c.nome = nome_ || (padrao ? PERSONA.nome(q) : c.nome); saveCfg(c); corpoNovo(); for (const k in miniaturas) delete miniaturas[k];
    try { streakKey = ""; render(); self.looksNovos && lookSoon?.(); } catch {} const t = document.querySelector(".zpa-topo b"); if (t) t.textContent = c.nome;
  }
  const nomeB = (id, n) => id === "latir" && PERSONA.felino(loadCfg().especie) ? "Rugir" : id === "uivar" && PERSONA.felino(loadCfg().especie) ? "Rugir para a lua" : n;
  let dlg = null, dSt = null, aba = "roupa", prova = null, provaT = 0, foco = 0, focoAlvo = 0, dP = null;
  const coracoes = () => { try { return progress().bananas; } catch { return 0; } };
  const miniaturas = {}, mini = (l, id) => miniaturas[loadCfg().especie + l + id] ||= (() => {
    const c = document.createElement("canvas"); c.width = c.height = 144; const x = c.getContext("2d");
    if (l === "cenario") { x.save(); x.beginPath(); x.roundRect(6, 14, 132, 116, 26); x.clip(); C.cenario(x, id === "parque" ? "dia" : id, 144, 144); x.restore(); }
    else { const P = new C.Palco(.5); P.anda(.05); P.pinta(x, 144, 144, { fundo: "nao", sombra: false, ...(l === "cabeca" || l === "oculos" ? { zoom: 2.7, ch: .58 - PERSONA.cabeca(loadCfg().especie, .5) * .884 / 144 } : l === "roupa" ? { zoom: 1.9, ch: .5 - PERSONA.cabeca(loadCfg().especie, .5) * .47 / 144 } : { zoom: 1.35, ch: .96 }), veste: { quem: loadCfg().especie, [l]: id } }); }
    return c.toDataURL();
  })();
  function abreStudio(qual) {
    const V = vida_, livre = (l, id) => V()?.situacao(l, id) || { livre: true };
    if (!dlg) {
      dlg = document.createElement("dialog"); dlg.id = "zecaStudioDlg"; dlg.setAttribute("aria-label", "Loja do mascote");
      dlg.innerHTML = `<div class="zs-wrap"><div class="zs-stage"><canvas class="z60-rive"></canvas><span class="zs-cor"></span><button type="button" class="rcp-x" id="zsFechar" aria-label="Fechar">✕</button><div class="zs-aviso" role="status" hidden></div></div><div class="zs-abas" role="tablist"></div><div class="zs-body"></div></div>`;
      document.body.appendChild(dlg); dlg.querySelector("#zsFechar").onclick = () => dlg.close(); dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
      dlg.addEventListener("close", () => { prova = null; self.ZecaSom?.corta(); });
      dSt = newState(); const cv = dlg.querySelector("canvas"); ligaInteracaoCanvas(cv, dSt);
      dP = { cv, getModo: () => "oi", st: dSt, ov: () => { foco += (focoAlvo - foco) * .14; if (Math.abs(focoAlvo - foco) < .002) foco = focoAlvo; return { sceneBg: true, amplia: .98 - (aba === "faz" ? .2 : 0), ch: .88, foco, ...prova }; } };
    }
    const av = dlg.querySelector(".zs-aviso"), avisa = (t, item) => { av.hidden = !t; av.textContent = t || ""; if (item) { const p = V().preco(...item), tem = coracoes(), b = document.createElement("button"); b.type = "button"; b.className = "zs-troca"; b.textContent = `Trocar por ${p} ❤️`; b.disabled = tem < p; b.onclick = () => { if (!V().compra(...item)) return; vibra([14, 30, 14]); soa("moeda"); soa("coracao", { em: .15 }); prova = null; clearTimeout(provaT); const c = loadCfg(); if (item[0] !== "faz") { c[item[0]] = item[1]; saveCfg(c); } avisa(""); lista(); triggerAct(dSt, "festa"); }; av.append(b); if (tem < p) av.append(Object.assign(document.createElement("small"), { textContent: `Faltam ${p - tem} ❤️` })); } };
    const lista = () => {
      const c = loadCfg(); dlg.querySelector(".zs-cor").textContent = "❤️ " + coracoes();
      for (const b of dlg.querySelectorAll("[data-aba-z]")) { const on = b.dataset.abaZ === aba; b.classList.toggle("on", on); b.setAttribute("aria-selected", String(on)); }
      const bloco = (attr, on, s, icone, n) => `<button type="button" class="zs-btn${on ? " on" : ""}${s.livre ? "" : " fora"}" ${attr} aria-pressed="${on}">${icone}${n}${s.livre ? "" : `<small>${s.texto}</small>`}</button>`;
      const itens = V().ITENS.filter(i => i[0] === aba).concat(aba === "roupa" ? V().daMes() : []);
      dlg.querySelector(".zs-body").innerHTML = `<div class="zs-grid${aba === "quem" ? " zs-quem" : ""}">${aba === "quem" ? PERSONA.LISTA.map(([id, , n, d]) => bloco(`data-quem="${id}"`, c.especie === id, { livre: true }, `<img src="${PERSONA.retrato(id)}" alt="">`, n + `<small>${d}</small>`)).join("") : aba === "faz" ? BRINCA.map(([id, n, i]) => bloco(`data-act="${id}"`, false, livre("faz", id), `<span>${i}</span>`, nomeB(id, n))).join("") : itens.map(i => { const s = livre(i[0], i[1]); return bloco(`data-k="${i[0]}" data-v="${i[1]}"`, c[i[0]] === i[1] && s.livre, s, `<img src="${mini(i[0], i[1])}" alt="" width="72" height="72">`, i[2]); }).join("")}</div>`;
    };
    dlg.querySelector(".zs-body").onclick = e => {
      const b = e.target.closest("button"); if (!b) return; const d = b.dataset, c = loadCfg(); clearTimeout(provaT); prova = null; avisa(""); if (d.quem) { vibra(14); trocaQuem(d.quem); PERSONA.carrega(d.quem).then(() => { lista(); triggerAct(dSt, "festa"); }); return; } const [l, id] = d.act ? ["faz", d.act] : [d.k, d.v], s = livre(l, id); vibra(14);
      if (l === "faz") { if (s.livre) triggerAct(dSt, id); else { soa("tranca", { vol: .6 }); avisa(s.texto + (s.guardado ? "" : " · ou"), s.guardado ? null : [l, id]); } return; }
      if (s.livre) { c[l] = id; saveCfg(c); lista(); soa(id === "coroa" ? "sino" : id === "medalha" || l === "oculos" ? "ferro2" : l === "cenario" ? "vup2" : l === "pele" ? "bolha" : "pano2", { vol: .9 }); soa("brilho", { vol: .6, em: .16 }); if (!dSt.act) triggerAct(dSt, l === "cenario" ? "oi" : l === "pele" ? "sacudir" : "latir"); }
      else { prova = { [l]: id }; soa("pano", { vol: .8 }); avisa(s.guardado || s.premio ? "Experimentando · " + s.texto : s.texto + " · ou", s.guardado || s.premio ? null : [l, id]); provaT = setTimeout(() => { prova = null; avisa(""); }, 9000); }
    };
    const troca = a => { aba = a; focoAlvo = PERTO[a] || 0; prova = null; clearTimeout(provaT); avisa(""); lista(); dlg.querySelector(".zs-body").scrollTop = 0; }, abas = dlg.querySelector(".zs-abas");
    abas.innerHTML = ABAS.map(([k, n]) => `<button type="button" role="tab" data-aba-z="${k}">${n}</button>`).join("");
    abas.onclick = e => { const b = e.target.closest("[data-aba-z]"); if (b) { vibra(10); troca(b.dataset.abaZ); b.scrollIntoView({ block: "nearest", inline: "center", behavior: calmo() ? "auto" : "smooth" }); } };
    troca(ABAS.some(a => a[0] === qual) ? qual : "quem"); if (!dlg.open) { dlg.showModal(); soa("ziper", { vol: .5 }); } palcos.add(dP); dP.vis = undefined; iniciaLoop();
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
    if (btn.id === "rcpRegDieta") { mostra("festa", "Receita registrada na dieta! Chef aprova 👨‍🍳🔥", "dir", 4400); return; }
    if (btn.matches(".doDia .comeca:not(.feito)")) { mostra("treino", "Bora destruir esse treino! 💪🔥", "dir", 4000); return; }
    if (btn.closest("#treinoTabs") && /corrida/i.test(btn.textContent || "")) { mostra("corrida", "", "dir", 3600); return; }
    if (btn.closest("#v-treino") && /feito|conclu|ok|✓/i.test(btn.textContent || "")) { mostra("treino", "Série concluída! Mais uma pra conta 💪", "esq", 3400); }
  }, { passive: true });

  if (typeof show === "function") {
    const showOrig = show;
    show = function (...a) { const r = showOrig(...a); limpaESubstitui(); return r; };
  }

  const init = () => { limpaESubstitui(); };
  if (typeof self.afterReady === "function") {
    const prev = self.afterReady;
    self.afterReady = function () { prev(); requestAnimationFrame(init); };
  }
  if (document.readyState !== "loading") requestAnimationFrame(init);
  else document.addEventListener("DOMContentLoaded", () => requestAnimationFrame(init));

  /* ---- foto dele, com fundo transparente: widgets, avisos, figurinhas e imagem de compartilhar ---- */
  function foto(que, em, size, ov = {}) {
    const c = document.createElement("canvas"), st = newState(), o = { semSombra: true, foto: true, ...ov }, modo = "oi"; c.width = c.height = size; st.seed = 0; st.rep = C.CICLO[cena(que)] ? que : null; st.lastNow = 0; st.nextAuto = 1e9;
    if (!st.rep) triggerAct(st, que); let P; for (let i = 0, n = Math.max(1, Math.round(em * 60)); i <= n; i++) P = anda(st, modo, i * 1000 / 60, o);
    P.w = 1;
    /* braço, rabo ou coração no limite do quadro: afasta um pouco até caber inteiro */
    const x = c.getContext("2d", { willReadFrequently: size < 400 }), corta = () => [[0, 0, size, 1], [0, 0, 1, size], [size - 1, 0, 1, size]].some(r => { const d = x.getImageData(...r).data; for (let i = 3; i < d.length; i += 4) if (d[i] > 40) return true; return false; });
    for (let z = 1, n = 0; n < 6; n++, z *= .95) { c.width = size; P.pinta(x, size, size, opcoes({ ...o, zoom: (o.zoom || 1) * z }, P.a.fase)); if (!corta()) break; }
    return c;
  }
  const CENA_FOTO = [[/^(beber)/, "beber", 2], [/^(correr)/, "correr", .5], [/^(sorrisao|confete|trofeu|comemorar|festa)/, "festa", 4], [/^(oi|joinha)/, "oi", 1.3], [/^(fome|morder)/, "comer", 1.2], [/^(rosca|supino|polichinelo)/, "treinar", 5.5], [/^cochilo/, "dormir", 2.6], [/^facepalm/, "triste", 3], [/^(beijinho|coracaozinho)/, "carinho", 1.4], [/^careta/, "toque", .6], [/^olha/, "pensar", 1.4], [/^rei/, "latir", 1.7]];
  petSnap = async (z, u = 0, { size = 1080, breath, cara, faz, traje, seg = 0 } = {}) => {
    const id = faz?.[2] || (typeof z === "string" ? z : z?.id) || "", r = CENA_FOTO.find(q => q[0].test(id)), o = typeof ready !== "undefined" && ready ? {} : { corpo: { fase: .5, seco: 0 } }, resp = .5 + ((breath ?? 0) + 1) * .3;
    if (r) return foto(r[1], r[2] + (r[1] === "correr" ? u * 1.111 : 0) + (faz ? seg : 0), size, o);
    return cara?.e === "fecha" ? foto("dormir", 2 + resp, size, o) : cara?.e === "triste" ? foto("triste", 1 + resp, size, o) : cara?.m === "ri" ? foto("festa", 3.8 + resp * .3, size, o) : traje === "treino" ? foto("treinar", 5.2 + resp * .4, size, o) : foto("parado", resp, size, o);
  };
  /* põe o mascote vivo em qualquer lugar da tela */
  function poeEm(el, modo, ov = {}) { const cv = document.createElement("canvas"), st = newState(); cv.className = "z60-rive" + (el.classList.contains("vivo2") ? " solta" : ""); el.append(cv); ligaInteracaoCanvas(cv, st); palcos.add({ cv, getModo: () => modo, st, ov: () => ov }); iniciaLoop(); return st; }
  /* telas antigas pediam o boneco 3D, que saiu: o mascote de agora entra no lugar e faz o gesto pedido */
  const GESTO = [[/festa|comemor|trofeu|confete|danc|medalha|tchans|pula|joinha|palma|coroa|rei/, "comemorar"], [/^com|morder|fome|mastig/, "comer"], [/beb|agua/, "beber"], [/^ex_|rosca|supino|forca|treino|halter|flexao/, "treinar"], [/corr|caminh|anda|passeio/, "correr"], [/dorm|cochil|sono|boce/, "dormir"], [/trist|chor|ops|saudade/, "triste"], [/pens|duvid|escut|olha/, "pensar"]], gesto = z => { const i = String(z?.id || z || ""); return (GESTO.find(q => q[0].test(i)) || [0, "oi"])[1]; }, vivos_ = new WeakMap();
  if (typeof stage === "function" && typeof Puppet === "function") {
    const palco0 = stage; stage = function (...a) {
      const s = palco0(...a); let n = 0; const poe = () => { if (!s.isConnected) { if (n++ < 6) setTimeout(poe, 60); return; } if (s.id === "zeca" || s.closest("#streak,#solto,.canto") || s.querySelector("canvas.z60-rive")) return; s.classList.add("vivo2"); const st = poeEm(s, "oi"); vivos_.set(s, st); if (s._gesto) triggerAct(st, s._gesto); }; setTimeout(poe, 0); return s;
    };
    const faz0 = Puppet.prototype.play; Puppet.prototype.play = function (z, o) { const s = this.root?.closest?.(".stage"), c = gesto(z); if (s) { const st = vivos_.get(s); if (!st) s._gesto = c; else if (st.act !== c || st.actT >= 1) triggerAct(st, c); } return faz0.call(this, z, o); };
  }
  self.ZECA_DUO = { poeEm, corpoNovo, som, foto, mostra, passaCipo, abreStudio, loadCfg, saveCfg, renderZeca, newState, palcos, iniciaLoop, triggerAct, SPECIES_META, BRINCA, nomePadrao, trocaQuem, nomeB, ehEla: () => PERSONA.ela(loadCfg().especie) };
})();
