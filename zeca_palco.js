/* ---------- o alto do Hoje: ele num cenário grande, que cresce ao puxar, e os cartões por baixo ---------- */
(() => {
  const nx = id => document.getElementById(id), prende = (v, a, b) => Math.max(a, Math.min(b, v)), quieto = () => typeof calm === "function" && calm();
  let min = 0, max = 0; const baixo = () => min ||= Math.round(prende(innerHeight * .46, 300, 440)), alto = () => max ||= Math.round(prende(innerHeight * .74, baixo() + 70, 680)); addEventListener("resize", () => { min = max = 0; });   // perguntar o tamanho da tela a cada quadro força o celular a refazer contas
  /* a = quanto o palco está aberto (0 a 1); p = quanto a câmera chegou perto do rosto (0 a 1) */
  let a = 0, p = 0, alvoA = 0, alvoP = 0, roda = 0, antes = 0, volta = 0, spot = null, alca = null;

  function poe() {
    if (!spot?.isConnected) return;
    spot.style.setProperty("--alt", Math.round(baixo() + (alto() - baixo()) * a) + "px");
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
  const visao = () => ({ sceneBg: true, amplia: (innerHeight < 720 ? .64 : .75) + a * (innerHeight < 720 ? .21 : .1), ch: (innerHeight < 720 ? .88 : .85) + a * .015, foco: p });

  /* arrastar: no alto da tela, para baixo abre e para cima fecha; passar do fim chega no rosto */
  let g = null;
  addEventListener("touchstart", e => {
    g = null; if (e.touches.length > 1 || !spot?.isConnected || nx("v-hoje")?.hidden || document.querySelector("dialog[open], body>.jogao,body>.rx-tela, #zecaOnboard:not([hidden]), #tour, #party, #studio, #zen")) return;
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
    const q = g.a + dy * g.sinal / (alto() - baixo()); g.dy = dy * g.sinal;
    a = alvoA = prende(q, 0, 1); p = alvoP = prende((q - 1) * 1.5, 0, 1); poe();
  }, { passive: false });
  const solta = () => {
    if (!g?.liga) { g = null; return; }
    const v = g.dy / Math.max(1, performance.now() - g.t), abre = v > .35 ? 1 : v < -.35 ? 0 : g.a < .5 ? +(a > .28) : +(a > .72);
    const mudou = abre !== g.a; g.soltou = 1; vai(abre, abre && p > .45 ? 1 : 0); if (mudou) try { vib(12); } catch {} g = null;
  };
  addEventListener("touchend", solta); addEventListener("touchcancel", solta);

  /* ---- abas embaixo dele ---- */
  const ABAS = [["estado", "Ele hoje"], ["brincar", "Brincar"], ["loja", "Loja"], ["comida", "Comida"]];
  let aba = "estado";
  const D = () => self.ZECA_DUO, ator = () => [...D().palcos].find(q => spot?.contains(q.cv));
  function faz(cena) { const q = ator(); if (!q) return false; if (q.st.act === cena && q.st.actT < 1) return true; D().triggerAct(q.st, cena); D().iniciaLoop(); return true; }
  function botoes(l) { return l.map(([id, n, i, s]) => `<button type="button" data-zp="${id}"${s && !s.livre ? ` class="fora" data-porque="${s.texto}"` : ""}><span>${s && !s.livre ? "🔒" : i}</span>${n}</button>`).join(""); }
  function pinta() {
    const cx = nx("zpaPainel"); if (!cx) return;
    for (const b of cx.parentElement.querySelectorAll("[data-aba]")) { const s = b.dataset.aba === aba; b.classList.toggle("on", s); b.setAttribute("aria-selected", String(s)); }
    const estado = nx("zpaEstado"), resto = nx("zpaResto"); estado.hidden = aba !== "estado"; resto.hidden = aba === "estado";
    if (aba === "brincar") resto.innerHTML = botoes([["casa", "Medalhas e álbum", "🏅"], ["papear", "Conversar", "💬"]]) + botoes(D().BRINCA.map(([id, n, i]) => ["faz:" + id, D().nomeB(id, n), i, self.ZecaVida?.situacao("faz", id)]));
    else if (aba === "comida") resto.innerHTML = botoes([["registrar", "Registrar comida", "🍽️"], ["receitas", "Receitas", "📖"], ["fr:dia", "Semana pronta", "📋"], ["fr:troca", "Trocar alimento", "🔄"], ["fr:vontade", "Bateu vontade", "🍫"]]);
    else resto.innerHTML = "";
  }
  function toque(id) {
    const [k, v] = id.split(":");
    if (k === "conquistas") self.ZecaVida?.abre();
    else if (k === "faz") { const s = self.ZecaVida?.situacao("faz", v); if (s && !s.livre) { D().abreStudio("faz"); self.ZecaSom?.toca("tranca", { vol: .6 }); } else faz(v); }
    else if (k === "casa" || k === "papear") nx("streak").querySelector("." + k)?.click();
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
      spot = novo; alca = document.createElement("button"); alca.type = "button"; alca.className = "zpa-alca"; alca.innerHTML = "<i></i>"; alca.onclick = () => vai(alvoA > .5 ? 0 : 1);
      const t = document.createElement("div"); t.className = "zpa-topo"; t.innerHTML = '<b></b><button type="button" class="zpa-cor" aria-label="Corações. Toque para abrir a loja"></button>'; t.lastChild.onclick = () => D().abreStudio("roupa"); spot.append(alca, t); poe();
    }
    if (!nx("zpaPainel")) {
      const b = document.createElement("div"); b.className = "zpa";
      b.innerHTML = `<div class="zpa-abas" role="tablist">${ABAS.map(([id, n]) => `<button type="button" role="tab" data-aba="${id}">${n}</button>`).join("")}</div><div id="zpaPainel"><div id="zpaEstado"></div><div id="zpaResto"></div></div>`;
      s.append(b);
      b.onclick = e => { const t = e.target.closest("[data-aba],[data-zp]"); if (!t) return; try { vib(10); } catch {} if (t.dataset.aba === "loja") D().abreStudio("roupa"); else if (t.dataset.aba) { aba = t.dataset.aba; pinta(); } else toque(t.dataset.zp); };
      pinta();
    }
    for (const id of ["corpoz", "evoChip"]) { const n = nx(id), c = nx("zpaEstado"); if (n && c && n.parentElement !== c) c.append(n); }
    topo(); calorias(); copos(); vigia(); vePlus();
  }
  const troca = (n, t) => { if (n && n.textContent !== t) n.textContent = t; };
  function topo() {
    const t = spot?.querySelector(".zpa-topo"); if (!t) return; troca(t.firstChild, D().loadCfg().nome || "Caramelo"); troca(t.lastChild, "❤️ " + progress().bananas);
    const L = self.CARAMELO?.lugarJa, no = ator()?.st.P?.a.no; spot.classList.toggle("escuro", no === "dormir" || no === "uivar" || (L === "noite" || L === "espaco") && /^(parado|oi|latir|toque|correr|alongar|salto)$/.test(no));
  }
  setInterval(() => { if (!document.hidden && spot?.isConnected && !nx("v-hoje")?.hidden) topo(); }, 1200);
  /* o balão fica dentro do cenário */
  function diz(m) { const b = nx("streak")?.querySelector(".say"); if (b) { b.textContent = m; b.classList.remove("fala"); void b.offsetWidth; b.classList.add("fala"); mostraFala(); } }
  /* o balão aparece quando muda a frase e some depois de lido, para não cobrir ele */
  let falaT = 0, falaE = null; function mostraFala() { const b = nx("streak")?.querySelector(".say"); if (!b) return; b.classList.remove("some"); clearTimeout(falaT); falaT = setTimeout(() => b.classList.add("some"), 5200 + b.textContent.length * 45); }
  function vigia() { const b = nx("streak")?.querySelector(".say"); if (!b || b === falaE) return; falaE = b; let t = b.textContent; mostraFala(); new MutationObserver(() => { if (b.textContent !== t) { t = b.textContent; mostraFala(); } }).observe(b, { childList: true, characterData: true, subtree: true }); }

  /* calorias que ainda cabem, em número grande, e as três barras */
  function calorias() {
    const m = nx("meters"); if (!m || !ready) return; let c = nx("kcalN");
    if (!c) { c = document.createElement("div"); c.id = "kcalN"; c.className = "card"; m.before(c); }
    const d = day(todayK()), G = goals(), k = Math.round(total(d, "k")), falta = Math.round(G.k - k), al = G.p * 4, gm = Math.round(G.k * .28 / 9), cm = Math.max(50, Math.round((G.k - al - gm * 9) / 4));
    const v = [["Proteína", Math.round(total(d, "p")), Math.round(G.p), "var(--prot)"], ["Carbo", Math.round(total(d, "c")), cm, "var(--carb)"], ["Gordura", Math.round(total(d, "l")), gm, "var(--gord)"]], ch = JSON.stringify([falta, v]); if (c.dataset.k === ch) return;
    const novo = !c.firstChild; c.dataset.k = ch;
    if (novo) { c.innerHTML = `<div class="kn-t"><button type="button" class="kn-n"><b></b><span></span></button><button type="button" class="kn-m" aria-label="Registrar comida">+</button></div><div class="kn-b">${v.map(q => `<div><span>${q[0]}</span><i><u style="background:${q[3]}"></u></i><small></small></div>`).join("")}</div>`; c.querySelector(".kn-m").onclick = () => toque("registrar"); c.querySelector(".kn-n").onclick = () => vaiPara("hoje", "O que comi"); }
    troca(c.querySelector(".kn-n b"), pt(Math.abs(falta))); troca(c.querySelector(".kn-n span"), falta >= 0 ? "calorias que ainda cabem hoje" : "calorias acima da meta"); c.classList.toggle("passou", falta < 0);
    [...c.querySelectorAll(".kn-b>div")].forEach((x, i) => { x.querySelector("u").style.width = Math.min(100, v[i][1] / v[i][2] * 100) + "%"; troca(x.lastChild, `${v[i][1]} de ${v[i][2]} g`); });
  }
  /* água: dez copinhos que enchem */
  function copos() {
    const w = nx("water"), b = w?.querySelector(".bar"); if (!b) return; let c = w.querySelector(".copos"); if (!c) { c = document.createElement("div"); c.className = "copos"; c.setAttribute("aria-hidden", "true"); c.innerHTML = "<i><u></u></i>".repeat(10); b.after(c); }
    const p = day(todayK()).water / goals().w * 10; [...c.children].forEach((x, i) => { x.firstChild.style.height = prende(p - i, 0, 1) * 100 + "%"; });
  }
  const css = document.createElement("style"); css.textContent = `
#v-hoje>#streak{order:-1!important;display:flex!important;flex-direction:column;align-items:stretch!important;gap:0;padding:0!important;position:relative;background:none!important;box-shadow:none!important;border:0!important;border-radius:0;overflow:visible;margin:0 calc(-1*var(--lado,14px)) 0!important}
#v-hoje>#streak>.top{display:contents}#v-hoje>#streak .casa,#v-hoje>#streak .papear,#v-hoje>#streak>.lv{display:none!important}
#streak .spot{order:0;width:100%!important;max-width:none!important;height:var(--alt,400px)!important;min-height:0!important;margin:0!important;border-radius:0;overflow:hidden!important;isolation:isolate;position:relative;grid-area:auto}
#streak .spot canvas.z60-rive{width:100%!important;height:100%!important;position:absolute;inset:0;margin:0!important}
.zpa-topo{position:absolute;z-index:3;top:calc(10px + env(safe-area-inset-top));left:18px;right:118px;height:46px;display:flex;align-items:center;gap:10px;color:#2b1a1f;pointer-events:none;transition:color .5s}.zpa-topo b{font-size:27px;font-weight:900;letter-spacing:-.6px;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.escuro .zpa-topo{color:#fff}
.zpa-topo .zpa-cor{pointer-events:auto;margin-left:auto;flex:none;min-height:44px;padding:0 15px;border:0;border-radius:99px;background:#fff;color:#2b1a1f;font-size:17px;font-weight:900;box-shadow:none}
body:has(#v-hoje:not([hidden])) #top{position:absolute;z-index:4;background:none!important;box-shadow:none!important;top:calc(10px + env(safe-area-inset-top));right:14px;padding:0;gap:8px;width:auto;height:46px;overflow:visible;margin:0}body:has(#v-hoje:not([hidden])) #top>:not(button){display:none!important}body:has(#v-hoje:not([hidden])) #top button{width:46px;height:46px;min-height:0;margin:0;background:#fff;color:#2b1a1f;border:0;box-shadow:none}
body:has(#v-hoje:not([hidden])) main,body:has(#v-hoje:not([hidden])) #ceu{padding-top:0!important}
#streak .top>div:last-child{position:absolute;top:calc(60px + env(safe-area-inset-top));left:18px;z-index:3;margin:0!important;padding:0 12px;border-radius:22px;background:#fff;color:#2b1a1f;max-width:calc(100% - 36px)}#streak .top>div:last-child .status{color:#6b5d61}
#v-hoje #streak .top>div:last-child .n{padding:0!important;min-height:38px;font-size:16px;font-weight:900;color:#2b1a1f}#streak.sem_ .top>div:last-child{padding-bottom:10px;z-index:5}
#v-hoje>#streak .say{order:0;position:absolute!important;z-index:3;top:calc(60px + env(safe-area-inset-top));right:18px;left:auto;margin:0!important;max-width:min(62%,280px);width:max-content;padding:10px 15px;border-radius:20px 20px 4px 20px;background:#fff!important;color:#2b1a1f;font-size:15.5px;font-weight:800;line-height:1.25;text-align:left;box-shadow:none!important;border:0!important}#streak .say::before,#streak .say::after{display:none!important}#streak .say:empty{display:none}#v-hoje>#streak .say{transition:opacity .5s}#v-hoje>#streak .say.some{opacity:0;pointer-events:none}#streak .say.fala{animation:zpaFala .4s cubic-bezier(.2,1.5,.4,1)}@keyframes zpaFala{from{transform:scale(.6);opacity:0;transform-origin:100% 100%}}
#streak #papo{order:2;margin:0 var(--lado,14px) 12px}#streak .chest,#streak .gift{order:4;width:auto;margin:0 var(--lado,14px) 12px!important}
.zpa{order:1;position:relative;z-index:2;min-width:0;margin-top:-28px;padding:14px var(--lado,14px) 12px;border-radius:30px 30px 0 0;background:var(--bg)}.zpa-abas{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;padding:5px;border-radius:99px;background:var(--card)}
.zpa-abas button{min-width:0;min-height:44px;padding:4px 2px;border:0;border-radius:99px;background:none;color:var(--fg);font-size:15px;font-weight:800;box-shadow:none}.zpa-abas button.on{background:var(--tinta);color:var(--papel)}
#zpaPainel{padding:12px 0 0}#zpaEstado{display:grid;gap:12px;padding:16px;border-radius:26px;background:var(--card)}#zpaEstado[hidden],#zpaResto[hidden]{display:none}#zpaEstado #zvida{background:none!important;padding:0!important;border:0;box-shadow:none}#streak #zpaEstado #corpoz{grid-area:auto;grid-template-columns:minmax(0,1fr) minmax(0,1fr)!important;margin:0!important;gap:16px;width:auto}
#streak #zpaEstado #evoChip{display:grid!important;grid-template-columns:auto 1fr;gap:2px 10px;align-items:center;width:100%;margin:-4px 0 -10px;padding:0;min-height:44px;border:0;background:none;box-shadow:none;text-align:left;font-size:15px;color:var(--fg)}#evoChip b{font-size:17px;font-weight:900}#evoChip span{color:var(--muted);font-weight:700;text-align:right}#evoChip .trilhaE{grid-column:1/-1;margin:4px 0 0}
#zpaResto{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none;margin:0 calc(-1*var(--lado,14px));padding:0 var(--lado,14px)}#zpaResto::-webkit-scrollbar{display:none}
#zpaResto button{flex:0 0 auto;min-height:48px;padding:8px 16px;border-radius:99px;border:0;background:var(--card);color:var(--fg);font-size:15px;font-weight:800;white-space:nowrap;display:inline-flex;gap:7px;align-items:center;box-shadow:none}#zpaResto button.fora{color:var(--muted)}
.zpa-alca{position:absolute!important;left:50%;bottom:26px;margin-left:-44px!important;width:88px!important;height:34px;min-height:0!important;padding:0!important;border:0!important;background:none!important;box-shadow:none!important;z-index:2;display:grid;place-items:end center;touch-action:none}.zpa-alca i{width:44px;height:5px;border-radius:9px;background:#fff;opacity:.9;margin-bottom:8px}
#mao.alto{display:none}#v-hoje>#kcalN{order:-1!important}.kn-t{display:flex;align-items:center;justify-content:space-between;gap:12px}.kn-n{border:0;background:none;box-shadow:none;padding:0;text-align:left;color:var(--fg);min-width:0}.kn-n b{display:block;font-size:42px;font-weight:900;line-height:1;letter-spacing:-1.4px;font-variant-numeric:tabular-nums}.kn-n span{display:block;font-size:15px;font-weight:700;color:var(--muted);margin-top:3px}.passou .kn-n b{color:var(--red)}
.kn-m{flex:none;width:58px;height:58px;min-height:0;padding:0 0 4px;border:0;border-radius:50%;background:var(--tinta);color:var(--papel);font-size:34px;font-weight:700;line-height:1;box-shadow:none}.kn-b{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-top:16px}.kn-b span{font-size:14.5px;font-weight:800}.kn-b i{display:block;height:11px;margin:5px 0 4px;border-radius:9px;background:var(--soft);overflow:hidden}.kn-b u{display:block;height:100%;border-radius:9px;transition:width .7s cubic-bezier(.2,.8,.2,1)}.kn-b small{display:block;font-size:13.5px;font-weight:700;color:var(--muted);white-space:nowrap}
#v-hoje #dia4{grid-template-columns:1fr 1fr;gap:10px}#v-hoje #dia4>button:nth-child(-n+2){display:none}#v-hoje #dia4>button{display:grid;grid-template-columns:62px 1fr;column-gap:11px;text-align:left;align-items:center}#v-hoje #dia4 svg{width:62px;margin:0;grid-row:1/3}#v-hoje #dia4 b{align-self:end;font-size:16px}#v-hoje #dia4 small{align-self:start}
#water>.bar{display:none}.copos{display:grid;grid-template-columns:repeat(10,1fr);gap:6px;margin:12px 0 14px}.copos i{display:flex;align-items:flex-end;height:38px;border-radius:5px 5px 11px 11px;background:var(--copo);overflow:hidden}.copos u{display:block;width:100%;background:var(--agua);transition:height .6s cubic-bezier(.2,.9,.3,1.1)}
`; document.head.append(css);

  const base = self.renderIdeias; if (base) self.renderIdeias = () => { base(); monta(); };
  const pronto = self.afterReady; if (pronto) self.afterReady = () => { pronto(); requestAnimationFrame(monta); };
  addEventListener("resize", poe);

  /* o cartão de calorias já tem um "+": o botão solto só aparece quando esse cartão saiu da tela */
  const vePlus = () => { const m = nx("mao"), c = nx("kcalN"); if (m && c) m.classList.toggle("alto", c.getBoundingClientRect().bottom > 40); }; addEventListener("scroll", vePlus, { passive: true });
  /* comeu ou bebeu: quem está no palco faz junto */
  const naVista = () => { if (!spot?.isConnected || nx("v-hoje")?.hidden) return false; const r = spot.getBoundingClientRect(); return r.bottom > 110 && r.top < innerHeight * .7; };
  const junto = cena => { const q = ator(); if (q && q.st.act !== cena && naVista()) faz(cena); };
  if (typeof petDrinks === "function") { const f = petDrinks; petDrinks = (...x) => { naVista() ? junto("beber") : nx("v-hoje")?.hidden === false && self.ZECA_DUO?.mostra("agua", "", "dir", 3800); return f(...x); }; }
  if (typeof petEats === "function") { const f = petEats; petEats = (...x) => { naVista() ? junto("comer") : nx("v-hoje")?.hidden === false && self.ZECA_DUO?.mostra("comida", "", "esq", 3800); return f(...x); }; }
  self.ZECA_PALCO = { diz, faz, naVista, monta, pinta, abre: (n = 1, perto = 0) => vai(n, perto), get aberto() { return alvoA > .5; } };
})();
