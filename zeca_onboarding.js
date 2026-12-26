/* ---------- começo do app: o mascote conduz, uma pergunta por tela, e no fim sai o plano do dia ---------- */
(() => {
  const FEITO = "zeca_onboard_v66", ORDEM = ["macaco", "panda", "leao", "coala"];
  const D = () => self.ZECA_DUO, meta = sp => D().SPECIES_META[sp], quieto = () => typeof calm === "function" && calm(), escapa = t => String(t).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const OBJ = [["-500", "🔥", "Perder gordura", "Secar sem perder força"], ["300", "💪", "Ganhar massa", "Crescer com comida de verdade"], ["0", "⚡", "Ficar em forma", "Mais disposição no dia a dia"]];
  const TREINO = [["1.2", "🌱", "Estou começando", "Ainda não treino"], ["1.375", "👟", "1 a 3 vezes", "por semana"], ["1.55", "🏋️", "3 a 5 vezes", "por semana"], ["1.725", "🚀", "Quase todo dia", "6 ou 7 vezes"]];
  const REAGE = { "-500": ["correr", "Bora secar com saúde, sem passar fome!"], "300": ["treinar", "Hora de crescer! Eu cresço junto."], "0": ["comemorar", "Boa! Constância vence tudo."], "1.2": ["oi", "Todo mundo começa do zero. Eu também!"], "1.375": ["treinar", "Já é um ótimo ritmo!"], "1.55": ["treinar", "Aí sim! Gostei de ver."], "1.725": ["comemorar", "Uau! Só não esquece de descansar."] };

  const css = document.createElement("style"); css.textContent = `
#zecaOnboard{position:fixed;inset:0;z-index:9999;background:#0c1613;color:#eef6f0;font-family:Nunito,system-ui,sans-serif;display:flex;justify-content:center;overflow:hidden}
#zecaOnboard[hidden]{display:none}#zecaOnboard *{box-sizing:border-box}
.zob-in{width:100%;max-width:460px;height:100%;display:flex;flex-direction:column;padding:calc(12px + env(safe-area-inset-top)) 18px calc(16px + env(safe-area-inset-bottom))}
.zob-bar{display:flex;align-items:center;gap:12px;min-height:44px;flex:none}.zob-bar button{width:44px;height:44px;min-height:0;padding:0;border:0;border-radius:50%;background:none;color:#eef6f0;font-size:36px;font-weight:700;line-height:1;box-shadow:none}.zob-bar button[hidden]{display:none}
.zob-track{flex:1;height:14px;border-radius:99px;background:#22332b;overflow:hidden}.zob-fill{height:100%;width:0;border-radius:99px;background:#58cc02;transition:width .5s cubic-bezier(.2,.9,.25,1.15)}.zob-bar.ini .zob-track{visibility:hidden}
.zob-palco{position:relative;flex:none;height:34vh;min-height:170px;max-height:300px;margin:6px 0 0;border-radius:28px;overflow:hidden;transition:height .45s cubic-bezier(.2,.9,.25,1)}.zob-palco.g{height:50vh;max-height:470px}.zob-palco.m{height:26vh}.zob-palco.p{height:23vh;min-height:140px}
.zob-palco canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:pan-y}
.zob-fala{position:relative;flex:none;align-self:center;max-width:100%;margin:12px 0 0;padding:11px 18px;border-radius:20px;background:#fff;color:#17231c;font-size:17px;font-weight:800;line-height:1.3;text-align:center}.zob-fala::before{content:"";position:absolute;left:50%;top:-8px;margin-left:-8px;border:8px solid transparent;border-top:0;border-bottom-color:#fff}
.zob-corpo{flex:1;min-height:0;overflow-y:auto;padding:14px 2px 10px;scrollbar-width:none;display:flex;flex-direction:column;gap:10px}.zob-corpo::-webkit-scrollbar{display:none}
.zob-corpo.vem{animation:zobVem .38s cubic-bezier(.2,.9,.25,1.05)}@keyframes zobVem{from{transform:translateX(38px);opacity:0}}
.zob-corpo h1{margin:4px 0 0;font-size:27px;line-height:1.15;font-weight:900;text-align:center}.zob-corpo p{margin:0;text-align:center;font-size:17px;line-height:1.4;color:#bcd0c4}
.zob-op{display:flex;align-items:center;gap:14px;width:100%;min-height:68px;padding:10px 16px;text-align:left;border-radius:20px;border:2px solid #2b3f36;border-bottom-width:5px;background:#15231d;color:#eef6f0;box-shadow:none}.zob-op span{font-size:28px;width:34px;text-align:center}.zob-op b{display:block;font-size:18px;font-weight:900}.zob-op small{display:block;font-size:14.5px;font-weight:600;color:#a9c0b3}
.zob-op.on,.zob-quem button.on,.zob-sexo button.on{border-color:#58cc02;background:#1b3a1f}.zob-op:active,.zob-pri:active{transform:translateY(3px);border-bottom-width:2px}
.zob-quem{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.zob-quem button{padding:5px 5px 8px;min-height:0;border-radius:18px;border:2px solid #2b3f36;border-bottom-width:5px;background:#15231d;color:#eef6f0;font-size:15px;font-weight:900;box-shadow:none;display:block}.zob-quem canvas{width:100%;aspect-ratio:1;border-radius:13px;display:block;margin-bottom:5px;pointer-events:none}
.zob-nome{display:block;font-size:15px;font-weight:800;color:#bcd0c4}.zob-nome input{width:100%;margin-top:6px;padding:13px 16px;border-radius:16px;border:2px solid #2b3f36;background:#15231d;color:#fff;font:800 18px Nunito,sans-serif}
.zob-sexo{display:grid;grid-template-columns:1fr 1fr;gap:8px}.zob-sexo button{min-height:50px;border-radius:16px;border:2px solid #2b3f36;border-bottom-width:4px;background:#15231d;color:#eef6f0;font-size:17px;font-weight:900;box-shadow:none}
.zob-num{display:grid;grid-template-columns:48px 1fr 48px;gap:4px 10px;align-items:center;padding:8px 12px 9px;border-radius:20px;background:#15231d}.zob-num>div{text-align:center;font-size:15px;font-weight:700;color:#a9c0b3}.zob-num>div b{font-size:25px;color:#fff;font-weight:900}.zob-num button{width:48px;height:48px;min-height:0;padding:0;border:0;border-radius:50%;background:#263a31;color:#fff;font-size:26px;font-weight:800;box-shadow:none}.zob-num input{grid-column:1/-1;width:100%;height:28px;margin:0;accent-color:#58cc02;touch-action:pan-y}
.zob-plano{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.zob-plano div{padding:14px 4px;border-radius:20px;background:#15231d;text-align:center;animation:zobPop .5s backwards cubic-bezier(.2,1.5,.4,1)}.zob-plano div:nth-child(2){animation-delay:.12s}.zob-plano div:nth-child(3){animation-delay:.24s}@keyframes zobPop{from{transform:scale(.5);opacity:0}}.zob-plano span{font-size:24px;display:block}.zob-plano b{display:block;font-size:22px;font-weight:900}.zob-plano small{font-size:14px;color:#a9c0b3}
.zob-corpo .zob-nota{font-size:14.5px;padding:10px 14px;border-radius:16px;background:#1b2f3a;color:#d3e8f3;text-align:left}
.zob-pe{flex:none;display:grid;gap:4px;padding-top:8px}.zob-pri{width:100%;min-height:58px;border-radius:20px;border:0;border-bottom:5px solid #3f9e00;background:#58cc02;color:#0c2600;font-size:19px;font-weight:900;box-shadow:none}.zob-pri:disabled{background:#22332b;border-color:#1a2822;color:#75897e;opacity:1}
.zob-sec{width:100%;min-height:46px;border:0;background:none;color:#a9c0b3;font-size:16px;font-weight:800;box-shadow:none}.zob-pontos{display:flex;gap:9px;justify-content:center;padding:16px}.zob-pontos i{width:13px;height:13px;border-radius:50%;background:#58cc02;animation:zobPulo .7s infinite alternate}.zob-pontos i:nth-child(2){animation-delay:.18s}.zob-pontos i:nth-child(3){animation-delay:.36s}@keyframes zobPulo{to{transform:translateY(-12px);opacity:.5}}
@media(max-height:680px){.zob-palco,.zob-palco.m{height:22vh;min-height:120px}.zob-palco.p{height:17vh;min-height:104px}.zob-palco.g{height:40vh}.zob-op{min-height:58px}.zob-corpo h1{font-size:24px}}
@media(prefers-reduced-motion:reduce){#zecaOnboard *{animation:none!important;transition:none!important}}`;
  document.head.append(css);

  let raiz = null, passo = 0, S = null, st = null, laco = 0, espera = 0;
  const q = s => raiz.querySelector(s), faz = c => D().triggerAct(st, c), diz = t => { q(".zob-fala").textContent = t; };
  const nomeDe = k => meta(k)[S.sexo === "f" ? "ela" : "ele"][1], g = (a, b) => S.sexo === "f" ? b : a;
  const inicio = () => { const c = D().loadCfg(); let p = {}; try { p = data.perfil || {}; } catch {} return { especie: ORDEM.includes(c.especie) ? c.especie : "macaco", nome: c.nome || "Zeca", obj: null, ativ: null, sexo: p.sexo || null, idade: +p.idade || 22, altura: +p.altura || 170, peso: +p.peso || 70 }; };

  /* a conta: quem tem menos de 18 anos ou já está abaixo do peso não recebe corte de calorias */
  function plano(s) {
    const jovem = s.idade < 18, magro = s.peso / (s.altura / 100) ** 2 < 18.5, corta = +s.obj < 0, obj = corta && (jovem || magro) ? 0 : +s.obj;
    const gasto = 10 * s.peso + 6.25 * s.altura - 5 * s.idade + (s.sexo === "m" ? 5 : -161), piso = s.sexo === "m" ? 1500 : 1200;
    return { obj, k: Math.max(piso, Math.round((gasto * s.ativ + obj) / 50) * 50), p: Math.round(s.peso * (jovem ? 1.6 : 2)), w: Math.min(4000, Math.max(1500, Math.round(s.peso * 35 / 50) * 50)),
      nota: corta && jovem ? "Você ainda está crescendo, então seu plano não corta comida: ele foca em treino e comida boa. Para perder peso, fale com um médico ou nutricionista." : corta && magro ? "Seu peso já está baixo para a sua altura. Por isso, seu plano não corta comida. Se quiser emagrecer, fale com um médico ou nutricionista." : "" };
  }

  const num = (k, nome, un, min, max, inc) => `<div class="zob-num" data-n="${k}"><button type="button" data-d="${-inc}" aria-label="Diminuir ${nome}">−</button><div>${nome}<br><b></b> ${un}</div><button type="button" data-d="${inc}" aria-label="Aumentar ${nome}">+</button><input type="range" min="${min}" max="${max}" step="${inc}" aria-label="${nome}"></div>`;
  const opcoes = (l, k) => l.map(([v, i, t, d]) => `<button type="button" class="zob-op${S[k] === v ? " on" : ""}" aria-pressed="${S[k] === v}" data-v="${v}"><span>${i}</span><div><b>${t}</b><small>${d}</small></div></button>`).join("");
  const escolhe = k => { for (const b of raiz.querySelectorAll(".zob-op")) b.onclick = () => { S[k] = b.dataset.v; for (const x of raiz.querySelectorAll(".zob-op")) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); } const [c, t] = REAGE[S[k]]; faz(c); diz(t); vibra(); pode(); }; };
  const vibra = () => { try { vib(12); } catch {} }, pode = () => { q(".zob-pri").disabled = !!TELAS[passo].falta?.(); };

  const TELAS = [
    { palco: "g", cena: "oi", fala: () => S.sexo ? `Oi! Eu sou ${g("o", "a")} ${S.nome}.` : `Oi! Aqui é ${S.nome}.`, botao: "Começar", html: () => `<h1>Bora evoluir junto?</h1><p>Treino, comida e dinheiro no mesmo lugar. Você cuida de você, e eu evoluo junto.</p>` },
    { palco: "m", cena: "oi", fala: () => S.sexo ? `${S.nome} na área! Me escolhe?` : "Primeiro, me conta: você é…", botao: "Continuar", falta: () => !S.sexo, html: () => `<h1>Escolha quem vai com você</h1><div class="zob-sexo"><button type="button" data-s="m">Homem</button><button type="button" data-s="f">Mulher</button></div><div class="zob-quem">${ORDEM.map(k => `<button type="button" data-sp="${k}" class="${S.especie === k ? "on" : ""}" aria-pressed="${S.especie === k}"><canvas></canvas><span>${nomeDe(k)}</span></button>`).join("")}</div><label class="zob-nome">Nome<input maxlength="16" autocomplete="off" enterkeyhint="done" value="${escapa(S.nome)}"></label>`,
      liga() {
        const inp = q(".zob-nome input"); inp.oninput = () => { S.nome = inp.value.trim() || nomeDe(S.especie); diz(`Gostei! Pode me chamar de ${S.nome}.`); }; inp.onkeydown = e => { if (e.key === "Enter") inp.blur(); };
        for (const b of raiz.querySelectorAll("[data-sp]")) {
          b.onclick = () => { const padrao = D().nomePadrao(S.nome); S.especie = b.dataset.sp; if (padrao) S.nome = inp.value = nomeDe(S.especie); for (const x of raiz.querySelectorAll("[data-sp]")) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); } faz(self.ZecaMotor.UNICAS[S.especie][0][0]); diz(`${S.nome} na área! Bora?`); vibra(); };
        }
        const retratos = () => { for (const b of raiz.querySelectorAll("[data-sp]")) { b.lastChild.textContent = nomeDe(b.dataset.sp); D().renderZeca(b.firstChild, "oi", D().newState(), performance.now(), { ...veste(b.dataset.sp), zoom: 1.45, fundoDentro: true }); } };
        requestAnimationFrame(retratos);
        const marca = () => { for (const b of raiz.querySelectorAll("[data-s]")) { b.classList.toggle("on", b.dataset.s === S.sexo); b.setAttribute("aria-pressed", String(b.dataset.s === S.sexo)); } }; marca();
        for (const b of raiz.querySelectorAll("[data-s]")) b.onclick = () => { S.sexo = b.dataset.s; if (D().nomePadrao(S.nome)) S.nome = inp.value = nomeDe(S.especie); marca(); retratos(); faz("oi"); diz(`${S.nome} na área! Bora?`); vibra(); pode(); };
      } },
    { cena: "pensar", fala: () => "O que você quer conquistar?", botao: "Continuar", falta: () => S.obj == null, html: () => opcoes(OBJ, "obj"), liga: () => escolhe("obj") },
    { cena: "treinar", fala: () => "Quantas vezes você treina?", botao: "Continuar", falta: () => S.ativ == null, html: () => opcoes(TREINO, "ativ"), liga: () => escolhe("ativ") },
    { palco: "p", cena: "oi", fala: () => "Me conta de você. Eu vou ter a sua idade!", botao: "Montar meu plano", html: () => num("idade", "Idade", "anos", 14, 90, 1) + num("altura", "Altura", "cm", 130, 215, 1) + num("peso", "Peso", "kg", 35, 200, .5),
      liga() {
        const idadeDele = k => { if (k === "idade") diz(`Então eu também tenho ${S.idade} anos!`); };
        for (const c of raiz.querySelectorAll("[data-n]")) { const k = c.dataset.n, i = c.querySelector("input"), m = () => { c.querySelector("b").textContent = String(S[k]).replace(".", ","); i.value = S[k]; }; S[k] = Math.max(+i.min, Math.min(+i.max, S[k])); m(); i.oninput = () => { S[k] = +i.value; m(); idadeDele(k); }; for (const b of c.querySelectorAll("button")) b.onclick = () => { S[k] = Math.max(+i.min, Math.min(+i.max, S[k] + +b.dataset.d)); m(); vibra(); idadeDele(k); }; }
      } },
    { palco: "g", cena: "pensar", fala: () => "Só um segundo…", html: () => `<h1>Montando seu plano</h1><div class="zob-pontos"><i></i><i></i><i></i></div>`, liga() { espera = setTimeout(() => vai(passo + 1), quieto() ? 300 : 2300); } },
    { cena: "comemorar", fala: () => "Seu plano está pronto! 🎉", botao: "Começar meu dia 1", html() { const g = plano(S), pode = !!self.Android?.reminders; return `<h1>Seu dia ideal</h1><div class="zob-plano"><div><span>🔥</span><b>${g.k}</b><small>calorias</small></div><div><span>🍗</span><b>${g.p} g</b><small>proteína</small></div><div><span>💧</span><b>${(g.w / 1000).toFixed(1).replace(".", ",")} L</b><small>água</small></div></div>${g.nota ? `<p class="zob-nota">${g.nota}</p>` : ""}<p>Comece leve: registre sua próxima refeição e um copo de água. Dá para mudar tudo em Ajustes.</p>${pode ? '<button type="button" class="zob-op" id="zobAviso"><span>🔔</span><div><b>Me lembre todo dia</b><small>Água e refeições, das 8h às 22h</small></div></button>' : ""}`; },
      liga() { const b = q("#zobAviso"); if (b) b.onclick = () => { S.aviso = !S.aviso; b.classList.toggle("on", S.aviso); b.setAttribute("aria-pressed", String(S.aviso)); vibra(); }; } }
  ];
  const veste = sp => ({ especie: sp, pele: "duo", cabeca: "topete", roupa: "cachecol", oculos: "nenhum", sceneBg: true, noite: false, amplia: 1.04, forma: self.ZecaVida.forma([.5, .3, 0], { idade: S?.idade || 22, v: .25, fem: S?.sexo === "f" }) });

  function vai(n) {
    clearTimeout(espera); passo = n; const t = TELAS[n], c = q(".zob-corpo");
    q(".zob-palco").className = "zob-palco " + (t.palco || ""); q(".zob-bar").classList.toggle("ini", n === 0); q(".zob-fill").style.width = n / (TELAS.length - 1) * 100 + "%"; q("#zobBack").hidden = n === 0 || n >= 5;
    c.innerHTML = t.html(); c.scrollTop = 0; c.classList.remove("vem"); void c.offsetWidth; c.classList.add("vem"); diz(t.fala());
    const b = q(".zob-pri"); b.hidden = !t.botao; b.textContent = t.botao || ""; q("#zobSkip").hidden = n !== 0; t.liga?.(); if (t.botao) pode(); faz(t.cena);
  }
  function fecha() { cancelAnimationFrame(laco); laco = 0; clearTimeout(espera); try { localStorage.setItem(FEITO, "1"); } catch {} raiz.hidden = true; }
  function termina() {
    const g = plano(S), c = D().loadCfg(); Object.assign(c, { especie: S.especie, nome: S.nome, pele: "duo", genero: "" }); D().saveCfg(c);
    save("perfil", { peso: String(S.peso), altura: String(S.altura), idade: String(S.idade), sexo: S.sexo, ativ: S.ativ, obj: String(g.obj) }); save("metas", { k: g.k, p: g.p, w: g.w }); self.ZecaVida.guardaIdade(); D().corpoNovo(); fillForms(); render();
    if (S.aviso) try { Android.reminders(true); } catch {}
    fecha(); show("hoje"); scrollTo(0, 0); self.ZECA_PALCO?.pinta(); setTimeout(() => D().mostra("festa", "Dia 1! Me conta o que você comeu hoje."), 500);
  }
  function abre(forca = false) {
    if (!forca && localStorage.getItem(FEITO) === "1") return;
    if (!D() || typeof ready === "undefined" || !ready) return void setTimeout(() => abre(forca), 120);
    /* quem já tem registros (voltou de um backup, por exemplo) não precisa se apresentar de novo */
    if (!forca && data.perfil?.idade && Object.keys(data).some(k => /^\d{4}-\d\d-\d\d$/.test(k) && data[k].items?.length)) { try { localStorage.setItem(FEITO, "1"); } catch {} return; }
    S = inicio(); st = D().newState(); st.nextAuto = 1e9; st.fala = true;
    if (!raiz) {
      raiz = document.createElement("div"); raiz.id = "zecaOnboard"; raiz.setAttribute("role", "dialog"); raiz.setAttribute("aria-label", "Vamos começar");
      raiz.innerHTML = `<div class="zob-in"><div class="zob-bar"><button type="button" id="zobBack" aria-label="Voltar">‹</button><div class="zob-track"><div class="zob-fill"></div></div></div><div class="zob-palco"><canvas></canvas></div><div class="zob-fala" aria-live="polite"></div><div class="zob-corpo"></div><div class="zob-pe"><button type="button" class="zob-pri" id="zobNext"></button><button type="button" class="zob-sec" id="zobSkip">Já tenho um backup</button></div></div>`;
      document.body.append(raiz);
      q("#zobNext").onclick = () => { vibra(); passo === TELAS.length - 1 ? termina() : vai(passo + 1); }; q("#zobBack").onclick = () => vai(passo - 1);
      q("#zobSkip").onclick = () => { fecha(); show("meta"); try { mostra_.meta = true; enxugaTudo(); } catch {} const b = document.getElementById("backup"); for (let n = b; n; n = n.parentElement) if (n.tagName === "DETAILS") n.open = true; b?.scrollIntoView({ block: "center" }); };
    }
    raiz.hidden = false; vai(0);
    const cv = q(".zob-palco canvas"), anda = now => { if (raiz.hidden) return; D().renderZeca(cv, "oi", st, now, { ...veste(S.especie), forma: self.ZecaVida.forma([.3, .1, 0], { idade: S.idade, v: .15, fem: S.sexo === "f" }) }); laco = requestAnimationFrame(anda); }; cancelAnimationFrame(laco); laco = requestAnimationFrame(anda);
  }
  /* o botão voltar do celular volta uma pergunta */
  const antes = self.onBack; self.onBack = () => { if (raiz && !raiz.hidden) { if (passo > 0 && passo < 5) { vai(passo - 1); return true; } return passo >= 5; } return antes ? antes() : false; };
  self.ZECA_ONBOARD = { open: abre, plano };
  if (document.readyState !== "loading") abre(); else document.addEventListener("DOMContentLoaded", () => abre());
})();
