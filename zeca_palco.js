/* ---------- palco do mascote no alto do Hoje: ele no centro, a tela que cresce ao puxar e as abas embaixo ---------- */
(() => {
  const nx = id => document.getElementById(id), prende = (v, a, b) => Math.max(a, Math.min(b, v)), quieto = () => typeof calm === "function" && calm();
  const BAIXO = 226, conta = () => Math.round(Math.max(BAIXO + 90, Math.min(innerHeight * .56, innerWidth * 1.16, 560)));
  let max = 0; const alto = () => max ||= conta(); addEventListener("resize", () => { max = 0; });   // perguntar o tamanho da tela a cada quadro força o celular a refazer contas
  /* a = quanto o palco está aberto (0 a 1); p = quanto a câmera chegou perto do rosto (0 a 1) */
  let a = 0, p = 0, alvoA = 0, alvoP = 0, roda = 0, antes = 0, volta = 0, spot = null, alca = null;

  function poe() {
    if (!spot?.isConnected) return;
    spot.style.setProperty("--alt", Math.round(BAIXO + (alto() - BAIXO) * a) + "px");
    spot.classList.toggle("aberto", alvoA > .5);
    alca?.setAttribute("aria-expanded", String(alvoA > .5));
    alca?.setAttribute("aria-label", alvoA > .5 ? "Diminuir o mascote" : "Ver o mascote de perto");
  }
  function anda(now) {
    const dt = Math.min(.05, (now - antes) / 1000 || .016), k = 1 - Math.exp(-dt * 13); antes = now;
    a += (alvoA - a) * k; p += (alvoP - p) * k * .8;
    if (Math.abs(alvoA - a) < .002 && Math.abs(alvoP - p) < .002) { a = alvoA; p = alvoP; roda = 0; poe(); return; }
    poe(); roda = requestAnimationFrame(anda);
  }
  function vai(na, np = 0) {
    alvoA = na; alvoP = np; clearTimeout(volta);
    if (np) volta = setTimeout(() => vai(alvoA, 0), 4200);
    if (quieto()) { a = na; p = np; poe(); return; }
    if (!roda) { antes = performance.now(); roda = requestAnimationFrame(anda); }
  }
  const alturaJa = () => Math.round(BAIXO + (alto() - BAIXO) * a);
  const visao = () => ({ sceneBg: true, altoMax: a > 0 ? alto() : BAIXO, altoFundo: alto(), altura: alturaJa(), amplia: 1.08 + a * .08, zoom: 1 + p * .75 });

  /* arrastar: no alto da tela, para baixo abre e para cima fecha; passar do fim chega no rosto */
  let g = null;
  addEventListener("touchstart", e => {
    g = null; if (e.touches.length > 1 || !spot?.isConnected || nx("v-hoje")?.hidden || document.querySelector("dialog[open], body>.jogao, #zecaOnboard:not([hidden]), #tour, #party, #studio, #zen")) return;
    const naAlca = !!e.target.closest(".zpa-alca");
    if (!e.target.closest("#v-hoje") || e.target.closest("input,textarea,select,.pega,.desl,svg[data-drag]")) return;
    g = { x: e.touches[0].clientX, y: e.touches[0].clientY, a: alvoA, naAlca, liga: false, t: performance.now() };
  }, { passive: true });
  addEventListener("touchmove", e => {
    if (!g) return; const x = e.touches[0].clientX, y = e.touches[0].clientY, dx = x - g.x; let dy = y - g.y;
    if (!g.liga) {
      if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy)) { g = null; return; }
      if (Math.abs(dy) < 7) return;
      const pode = g.naAlca || scrollY <= 1 && (dy > 0 ? g.a < 1 || e.target.closest("#streak .spot") : g.a > 0);
      if (!pode || !e.cancelable) { g = null; return; }
      g.liga = true; g.y = y; g.sinal = g.naAlca && g.a < .5 && dy < 0 ? -1 : 1; dy = 0; cancelAnimationFrame(roda); roda = 0; clearTimeout(volta);
    }
    if (e.cancelable) e.preventDefault();
    const q = g.a + dy * g.sinal / (alto() - BAIXO); g.dy = dy * g.sinal;
    a = alvoA = prende(q, 0, 1); p = alvoP = prende((q - 1) * 1.5, 0, 1); poe();
  }, { passive: false });
  const solta = () => {
    if (!g?.liga) { g = null; return; }
    const v = g.dy / Math.max(1, performance.now() - g.t), abre = v > .35 ? 1 : v < -.35 ? 0 : g.a < .5 ? +(a > .28) : +(a > .72);
    const mudou = abre !== g.a; g.soltou = 1; vai(abre, abre && p > .45 ? 1 : 0); if (mudou) try { vib(12); } catch {} g = null;
  };
  addEventListener("touchend", solta); addEventListener("touchcancel", solta);

  /* ---- abas embaixo dele ---- */
  const ABAS = [["estado", "💚", "Estado"], ["brincar", "🎾", "Brincar"], ["visual", "🎨", "Visual"], ["comida", "🍽️", "Comida"]];
  let aba = "estado";
  const D = () => self.ZECA_DUO, ator = () => [...D().palcos].find(q => spot?.contains(q.cv));
  function faz(cena) { const q = ator(); if (!q) return false; if (q.st.act === cena && q.st.actT < 1) return true; D().triggerAct(q.st, cena); D().iniciaLoop(); return true; }
  function botoes(l) { return l.map(([id, n, i, s]) => `<button type="button" data-zp="${id}"${s && !s.livre ? ` class="fora" data-porque="${s.texto}"` : ""}><span>${s && !s.livre ? "🔒" : i}</span>${n}</button>`).join(""); }
  function pinta() {
    const cx = nx("zpaPainel"); if (!cx) return; const cfg = D().loadCfg(), sp = D().SPECIES_META[cfg.especie] ? cfg.especie : "macaco", M = self.ZecaMotor;
    for (const b of cx.parentElement.querySelectorAll("[data-aba]")) { const s = b.dataset.aba === aba; b.classList.toggle("on", s); b.setAttribute("aria-selected", String(s)); }
    const estado = nx("zpaEstado"), resto = nx("zpaResto"); estado.hidden = aba !== "estado"; resto.hidden = aba === "estado";
    if (aba === "brincar") resto.innerHTML = botoes(M.UNICAS[sp].concat(M.FAZ).map(([id, n, i]) => ["faz:" + id, n, i, self.ZecaVida?.situacao("faz", id, sp)]));
    else if (aba === "visual") resto.innerHTML = botoes([["estudio", "Roupas e cores", "👕"], ["conquistas", "Conquistas", "🏆"], ["fr:titulo", "Título", "🏷️"], ["fr:futuro", "Ver o futuro", "🔮"]]) + Object.entries(D().SPECIES_META).map(([k, m]) => `<button type="button" data-zp="sp:${k}" class="${k === sp ? "on" : ""}" aria-pressed="${k === sp}"><span>${m.emoji}</span>${m.label}</button>`).join("");
    else if (aba === "comida") resto.innerHTML = botoes([["receitas", "Receitas", "📖"], ["agua", "Beber água", "💧"], ["registrar", "Registrar comida", "🍽️"], ["fr:troca", "Trocar alimento", "🔄"], ["fr:dia", "Dia pronto", "📋"], ["fr:vontade", "Bateu vontade", "🍫"]]);
    else resto.innerHTML = "";
  }
  function toque(id) {
    const [k, v] = id.split(":");
    if (k === "conquistas") self.ZecaVida?.abre();
    else if (k === "faz") { const s = self.ZecaVida?.situacao("faz", v, D().loadCfg().especie); if (s && !s.livre) { toast("🔒 " + s.texto); self.ZecaSom?.toca("tranca", { vol: .6 }); } else faz(v); }
    else if (k === "sp") { const c = D().loadCfg(); if (c.especie !== v) { const M = D().SPECIES_META, padrao = D().nomePadrao(c.nome); c.especie = v; c.pele = "duo"; if (padrao) c.nome = M[v].defNome; D().saveCfg(c); pinta(); setTimeout(() => faz("oi"), 60); } }
    else if (k === "fr") self.FERR?.abre(v);
    else if (k === "estudio") D().abreStudio();
    else if (k === "receitas") self.RECIPY?.abre?.();
    else if (k === "agua") document.querySelector("#water .b, #water button")?.click();
    else if (k === "registrar") { const i = document.querySelector("#reg input, #reg textarea"); i?.scrollIntoView({ block: "center", behavior: quieto() ? "auto" : "smooth" }); i?.focus({ preventScroll: true }); }
  }
  function monta() {
    const s = nx("streak"), novo = s?.querySelector(".spot"); if (!novo || !D()) return;
    const q = [...D().palcos].find(w => novo.contains(w.cv)); if (q && !q.ov) q.ov = visao;
    if (novo !== spot || !novo.querySelector(".zpa-alca")) {
      spot = novo; alca = document.createElement("button"); alca.type = "button"; alca.className = "zpa-alca"; alca.innerHTML = "<i></i>"; alca.onclick = () => vai(alvoA > .5 ? 0 : 1); spot.append(alca); poe();
    }
    if (!nx("zpaPainel")) {
      const b = document.createElement("div"); b.className = "zpa";
      b.innerHTML = `<div class="zpa-abas" role="tablist">${ABAS.map(([id, i, n]) => `<button type="button" role="tab" data-aba="${id}"><span>${i}</span>${n}</button>`).join("")}</div><div id="zpaPainel"><div id="zpaEstado"></div><div id="zpaResto"></div></div>`;
      s.append(b);
      b.onclick = e => { const t = e.target.closest("[data-aba],[data-zp]"); if (!t) return; try { vib(10); } catch {} if (t.dataset.aba) { aba = t.dataset.aba; self.ZecaSom?.toca("bolha", { vol: .4 }); pinta(); } else toque(t.dataset.zp); };
      pinta();
    }
    for (const id of ["corpoz", "evoChip"]) { const n = nx(id), c = nx("zpaEstado"); if (n && c && n.parentElement !== c) c.append(n); }
  }
  const css = document.createElement("style"); css.textContent = `
#v-hoje>#streak{order:-1!important;display:flex!important;flex-direction:column;align-items:stretch!important;gap:10px;padding:0!important;margin:0!important;position:relative}
#v-hoje>#streak>.top{display:contents}
#streak .spot{order:0;width:100%;height:var(--alt,${BAIXO}px)!important;min-height:0!important;border-radius:28px;overflow:hidden!important;isolation:isolate;position:relative}
#streak .spot canvas.z60-rive{width:100%!important;height:var(--max,100%)!important;position:absolute;inset:auto 0 0}
#streak .top>div:last-child{position:absolute;top:8px;left:8px;z-index:2;margin:0!important;padding:0 12px;border-radius:22px;background:color-mix(in srgb,var(--card) 88%,transparent);max-width:calc(100% - 16px)}
#streak .top>div:last-child .n{padding:0!important;min-height:44px;font-size:20px}#streak.sem_ .top>div:last-child{padding-bottom:10px}
#streak .say{order:1;margin:0!important}#streak .say::before{display:none!important}#streak .say::after{content:"";position:absolute;left:50%;top:-7px;margin-left:-7px;border:7px solid transparent;border-top:0;border-bottom-color:var(--card)}#v-hoje>#streak .say{position:relative;align-self:center;max-width:100%}
#streak #papo{order:2;margin:0}#streak .chest,#streak .gift{order:4;margin:0!important}
.zpa{order:3;min-width:0}.zpa-abas{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:4px;border-radius:20px;background:var(--soft)}
.zpa-abas button{min-width:0;min-height:46px;padding:4px 2px;border:0;border-radius:16px;background:none;color:var(--fg);font-size:13.5px;font-weight:800;display:flex;align-items:center;justify-content:center;gap:5px;box-shadow:none}
.zpa-abas button.on{background:var(--card);box-shadow:0 1px 4px #0003}
#zpaPainel{padding:10px 2px 2px}#zpaEstado{display:grid;gap:10px}#zpaEstado[hidden],#zpaResto[hidden]{display:none}#streak #zpaEstado #corpoz{grid-area:auto;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;margin:0 6px!important;gap:16px;width:auto}#streak #zpaEstado #evoChip{display:block!important;margin:0;justify-self:center;font-size:14px;min-height:40px;padding:8px 16px}
#zpaResto{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;padding-bottom:4px}#zpaResto::-webkit-scrollbar{display:none}
#zpaResto button{flex:0 0 auto;min-height:44px;padding:8px 14px;border-radius:99px;border:2px solid transparent;background:var(--soft);color:var(--fg);font-size:14px;font-weight:800;white-space:nowrap;display:inline-flex;gap:6px;align-items:center;box-shadow:none}#zpaResto button.on{border-color:#58cc02}#zpaResto button.fora{opacity:.62}
.zpa-alca{position:absolute!important;left:50%;bottom:0;margin-left:-44px!important;width:88px!important;height:34px;min-height:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;z-index:2;display:grid;place-items:end center;touch-action:none}.zpa-alca i{width:44px;height:5px;border-radius:9px;background:#fff;opacity:.85;margin-bottom:8px;box-shadow:0 1px 3px #0005}
`; document.head.append(css);

  const base = self.renderIdeias; if (base) self.renderIdeias = () => { base(); monta(); };
  const pronto = self.afterReady; if (pronto) self.afterReady = () => { pronto(); requestAnimationFrame(monta); };
  addEventListener("resize", poe);

  /* comeu ou bebeu: quem está no palco faz junto */
  const naVista = () => { if (!spot?.isConnected || nx("v-hoje")?.hidden) return false; const r = spot.getBoundingClientRect(); return r.bottom > 110 && r.top < innerHeight * .7; };
  const junto = cena => { const q = ator(); if (q && q.st.act !== cena && naVista()) faz(cena); };
  if (typeof petDrinks === "function") { const f = petDrinks; petDrinks = (...x) => { junto("beber"); return f(...x); }; }
  if (typeof petEats === "function") { const f = petEats; petEats = (...x) => { junto("comer"); return f(...x); }; }
  self.ZECA_PALCO = { faz, naVista, monta, pinta, abre: (n = 1, perto = 0) => vai(n, perto), get aberto() { return alvoA > .5; } };
})();
