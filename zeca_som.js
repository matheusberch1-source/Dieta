/* ---------- a voz e os barulhos do Caramelo: gravações de verdade, no quadro exato do gesto ---------- */
/* Os sons entram como eventos das cenas ("segundo som*volume@tom"), então andam juntos com a animação mesmo se ela atrasar.
   Só fala quem a pessoa vê e pode tocar (st.fala). Sozinho ele é discreto; quando a pessoa chama, sai inteiro. */
self.ZecaSom = (() => {
  const BICHOS = /^cao_/;
  let ctx, buf, saida, abrindo, vivos = [], ultimoRep = -1e9, cenaAte = 0, ultimo = 0;
  const mudo = () => document.hidden || (typeof pref === "function" && pref("som") === "0"), nivel = () => self.volAgora?.() ?? 1, sorte = l => l[Math.floor(Math.random() * l.length)];
  /* prepara as gravações logo depois da abertura, para o primeiro toque já sair com som */
  function prepara() {
    if (buf || abrindo) return abrindo; const X = self.OfflineAudioContext || self.webkitOfflineAudioContext, d = X ? new X(1, 1, 44100) : ctx;
    const b = atob(ZECA_FITA.mp3), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    return abrindo = new Promise((sim, nao) => { const r = d.decodeAudioData(u.buffer, sim, nao); r?.catch?.(() => {}); }).then(x => { buf = x; ZECA_FITA.mp3 = ""; }).catch(() => { abrindo = null; });
  }
  function abre() {
    if (typeof SFX !== "undefined") ctx ||= SFX.context(); ctx ||= new (self.AudioContext || self.webkitAudioContext)();
    if (!saida) { saida = ctx.createGain(); const k = ctx.createDynamicsCompressor(); k.threshold.value = -12; k.ratio.value = 6; k.attack.value = .003; saida.connect(k).connect(ctx.destination); }
    return prepara();
  }
  setTimeout(() => { const f = () => { try { if (!mudo()) prepara(); } catch {} }; self.requestIdleCallback ? requestIdleCallback(f, { timeout: 2000 }) : f(); }, 1500);
  function toca(nome, { vol = 1, tom = 1, em = 0 } = {}) {
    if (mudo()) return false; if (nome === "bolha") vol = Math.min(vol, .07);/* toque de botão: quase nada */ const c = ZECA_FITA.mapa[nome]; if (!c) return false;
    try { abre(); } catch { return false; }
    ultimo = performance.now();
    const vai = () => {
      if (!buf || mudo()) return; const t = ctx.currentTime + .005 + em, s = ctx.createBufferSource(), g = ctx.createGain();
      s.buffer = buf; s.playbackRate.value = tom * (.97 + Math.random() * .06) * (BICHOS.test(nome) ? (self.ZecaVida?.tom?.() || 1) * (self.PERSONA?.felino(self.ZECA_DUO?.loadCfg().especie) ? .58 : 1) : 1); g.gain.value = vol * nivel(); s.connect(g).connect(saida); s.start(t, c[0], c[1]);
      vivos.push([s, g]); s.onended = () => { vivos = vivos.filter(v => v[0] !== s); }; if (vivos.length > 14) try { vivos[0][0].stop(); } catch {}
    };
    if (ctx.state !== "running") ctx.resume?.(); const pedido = performance.now(); buf ? vai() : abrindo?.then(() => performance.now() - pedido < 700 && vai()); return true;
  }
  /* trocou de cena no meio: o som comprido some depressa, sem estalo */
  function corta() { if (ctx) for (const [s, g] of vivos) try { g.gain.setTargetAtTime(0, ctx.currentTime, .05); s.stop(ctx.currentTime + .3); } catch {} }

  /* chamado pelo desenho a cada evento de som; modo diz por que ele está fazendo aquilo */
  function evento(ev, st, id, ato) {
    if (!st.fala) return; const n = performance.now(); let v = ev.v;
    if (id === "parado") { if (n - ultimoRep < 26000) return; ultimoRep = n; v *= .45; }            // parado: de vez em quando, baixinho
    else if (!ato) { if (st.somId !== id || n - (st.somFim || 0) > 4e3) { st.somId = id; st.somEm = n; } st.somFim = n; if (n - st.somEm > 9000) return; v *= .7; }   // repetindo sem parar: cala depois de um tempo
    else { if (st.sozinho) v *= .5; cenaAte = n + 1600; }
    toca(ev.p, { vol: v, tom: ev.r });
  }

  /* ---- som em cada toque do app: bem baixinho, mudo ao trocar de aba, e nunca por cima de um som que já saiu ---- */
    document.addEventListener("click", e => {
    const b = e.target.closest?.("button,summary,select,.chip,[role=tab],[role=button]"); if (!b || b.disabled || b.closest("nav,#top,[role=tab],.zs-body,.zpa-brinca,[data-mudo]") || b.matches("[role=tab]")) return; const quando = performance.now();
    setTimeout(() => { if (ultimo > quando - 20 || performance.now() < cenaAte - 1500) return; const x = /[✕×]|^fechar$|^voltar$|^agora não$|^cancelar$/i.test((b.textContent || "").trim()) || /fechar|voltar/i.test(b.getAttribute("aria-label") || ""), ok = b.matches(".primary,.mais-r,.cta") || /salvar|guardar|continuar|pronto|começar/i.test(b.textContent || ""); toca(x ? "bolha" : ok ? "moeda" : "bolha", { vol: x ? .05 : ok ? .09 : .06, tom: x ? .8 : ok ? .85 : 1 }); }, 30);
  }, { passive: true });
  /* ---- a voz do app é a dele ---- */
  const FALA = { voz: ["cao_hum", "cao_hum2", "cao_late", "cao_late2"], riso: ["cao_late", "cao_late2"], forte: ["cao_au", "cao_rosna"], oba: ["cao_auau", "cao_au2"], triste: ["cao_gane", "cao_gane2"] };
  const TIPO = { riso: "riso", oba: "oba", aha: "oba", wahoo: "forte", bravo: "forte", ordem: "forte", esforco: "forte", triste: "triste", manha: "triste", ai: "triste", resmunga: "triste" }, IGUAL = { bocejo: "cao_boceja", arroto: "arroto", ofega: "cao_ofega", beijo: "carinho" };
  if (typeof VOZ !== "undefined") {
        VOZ.som = function (n, o = {}) {
      if (performance.now() < cenaAte) return true;                     // a cena já está falando por ele
      const F = FALA;
      return toca(IGUAL[n] || (n === "ronco" ? "cao_ronco" : sorte(F[TIPO[n] || "voz"])), { vol: o.volume ?? .8, tom: o.rate || 1 });
    };
    VOZ.fala = function (texto, p, o = {}) {
      const F = FALA; if (mudo() || !texto) return 0;
      const n = Math.max(1, Math.min(5, Math.round(String(texto).length / 16))); let t = 0; for (let i = 0; i < n; i++) { toca(sorte(F.voz.slice(0, i ? 2 : 4)), { vol: (o.volume ?? .75) * .85, tom: (.94 + Math.random() * .16) * (o.rate || 1), em: t }); t += .3 + Math.random() * .14; }
      return t * 1000;
    };
  }
  return { toca, evento, corta, abre: () => { try { return abre(); } catch {} }, FALA, get pronto() { return !!buf; } };
})();
