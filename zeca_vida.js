/* ---------- a vida do Caramelo: ele cresce com os dias bem cuidados, enfraquece com o descuido e ganha coisas ---------- */
/* Tudo sai dos registros (nada para "ajeitar" à mão):
   · crescimento: filhote até uns 30 dias bem cuidados, jovem, e adulto forte com 90 (uns 3 meses). Dia mais ou menos vale um pouco. Nunca volta de fase.
   · fraqueza: do 3º dia seguido de descuido em diante ele fica triste, cansado, magro e desidratado (de vez em uns 7 dias). Dois dias bons e ele volta a sorrir.
   · condição (-1 a 1): o ânimo, que sobe devagar com dias bons.
   · dia bom: comida perto da meta E água. Comer pouco demais NÃO conta como dia bom, para nunca premiar quem passa fome. Dia marcado como doente não pesa.
   · conquista ganha é da pessoa. Com 4 dias seguidos de descuido, as mais difíceis ficam guardadas; 2 dias bons trazem tudo de volta. */
self.ZecaVida = (() => {
  const prende = (v, a, b) => Math.max(a, Math.min(b, v)), DIA = /^\d{4}-\d\d-\d\d$/, vivo = () => typeof ready !== "undefined" && ready;
  let memo = null, chave = "";

  /* ---- idade ---- */
  const guardaIdade = () => {
    const v = parseInt(data.perfil?.idade); if (!(v > 0)) return; const o = xt().nasc;
    if (!o || o.v !== v) return saveXt(x => { x.nasc = { v, d: todayK() }; });
    const n = Math.floor((diaN(todayK()) - diaN(o.d)) / 365.25);
    if (n >= 1) { const novo = v + n; save("perfil", { ...data.perfil, idade: String(novo) }); saveXt(x => { x.nasc = { v: novo, d: maisDia(o.d, Math.round(n * 365.25)) }; }); try { fillForms(); } catch {} setTimeout(() => { self.zDiz?.(`Parabéns pelos seus ${novo} anos! 🎂`); self.ZecaSom?.toca("sobe"); self.ZECA_PALCO?.faz("festa"); }, 2500); }
  };
  const idade = () => { try { const v = parseInt(data.perfil?.idade); return v > 0 ? prende(v, 13, 95) : 25; } catch { return 25; } };

  /* ---- o dia, de 0 a 1 ---- */
  function nota(k) {
    const d = data[k]; if (!d) return 0; const G = goals(k), q = day(k), c = q.items.length ? total(q, "k") : 0, r = c / Math.max(800, G.k), agua = prende(q.water / Math.max(500, G.w), 0, 1);
    return .62 * (!c ? 0 : r >= .75 && r <= 1.2 ? 1 : r >= .55 && r <= 1.45 ? .6 : .35) + .38 * agua;
  }
  const BOM = .7, RUIM = .4;
  function anda(e, n) {                         // um dia a mais na vida dele
    if (n >= BOM) { e.v += e.v < 0 ? .11 : .03 * (1 - e.v); e.falha = 0; e.seq++; e.melhor = Math.max(e.melhor, e.seq); e.bons++; e.guarda = Math.max(0, e.guarda - .5); e.cresce++; e.seco = Math.max(0, e.seco - .5); }
    else if (n >= RUIM) { e.v += e.v < 0 ? .05 : (.35 - e.v) * .02; e.falha = 0; e.seq = 0; e.cresce += .4; e.seco = Math.max(0, e.seco - .25); }
    else { e.falha++; e.seq = 0; if (e.falha >= 3) { e.v -= .1; e.seco = Math.min(1, e.seco + .22); } if (e.falha >= 4) e.guarda = Math.max(e.guarda, Math.min(1, (e.falha - 3) / 4)); }
    e.v = prende(e.v, -1, 1);
  }
  function conta(h = todayK(), aviso) {
    const e = { v: 0, falha: 0, seq: 0, melhor: 0, bons: 0, guarda: 0, dias: 0, agua: 0, prot: 0, treinos: 0, cresce: 0, seco: 0 };
    const ks = Object.keys(data).filter(k => DIA.test(k) && k <= h).sort(), usados = ks.filter(k => data[k].items?.length || data[k].water > 0), ini = usados[0];
    for (const k of usados) { const q = day(k), G = goals(k); if (q.items.length) { e.dias++; if (total(q, "p") >= G.p * .9) e.prot++; } if (q.water >= G.w) e.agua++; }
    e.treinos = tr().logs.filter(l => l.d <= h).length;
    if (ini) { const N = Math.min(4000, Math.round(diaN(h) - diaN(ini))), lv = xt().leve; for (let i = 0; i < N; i++) { const k = maisDia(ini, i), n = nota(k); if (n < RUIM && lv?.m === "doente" && lv.d === k) continue; anda(e, n); aviso?.(k, e); } if (nota(h) >= BOM) { anda(e, nota(h)); aviso?.(h, e); } }   // hoje só soma, porque ainda não acabou
    return e;
  }
  const estado = () => { if (!vivo()) return { v: 0, falha: 0, seq: 0, melhor: 0, bons: 0, guarda: 0, dias: 0, agua: 0, prot: 0, treinos: 0, cresce: 0, seco: 0 }; const k = todayK(); if (!memo || chave !== k) { chave = k; memo = conta(); } return memo; };
  const NOMES = [[-.6, "Fraco e desidratado", "🥀"], [-.3, "Desidratado", "🍂"], [-.05, "Cansado", "😮‍💨"], [.2, "Normal", "🙂"], [.5, "Bem cuidado", "💧"], [.8, "Hidratado e firme", "💪"], [2, "No auge", "🔥"]];
  const condicao = (v = estado().v) => NOMES.find(n => v < n[0]);
  function dica(e = estado()) {
    if (e.falha >= 3) return `${e.falha} dias sem se cuidar direito. Uma refeição e um copo de água já me ajudam.`;
    if (e.v < -.05) return "Estou me recuperando. Continue registrando comida e água.";
    if (e.falha) return "Registre comida e água hoje para eu não perder o pique.";
    if (e.seq >= 2) return `${e.seq} dias bem cuidados seguidos. Assim a gente vai longe.`;
    return "Chegue perto da meta de comida e de água, e eu fico mais forte.";
  }

  const ela = () => !!self.ZECA_DUO?.ehEla(), GEN = { ele: "ela", dele: "dela", nele: "nela", fraco: "fraca", cansado: "cansada", desidratado: "desidratada", magrinho: "magrinha", "fortão": "fortona", pronto: "pronta", novinho: "novinha", novo: "nova", parceiro: "parceira" };
  /* textos sobre o personagem no feminino quando é a cachorra ou a pantera */
  const gen = t => !ela() ? t : String(t).replace(/(?<![\p{L}])(ele|dele|nele|fraco|cansado|desidratado|magrinho|fortão|novinho|parceiro)(?![\p{L}])/giu, m => { const r = GEN[m.toLowerCase()]; return m[0] === m[0].toUpperCase() ? r[0].toUpperCase() + r.slice(1) : r; });
  /* fase do crescimento: 0 filhote, .5 jovem (30 dias bons), 1 adulto (90 dias bons) */
  const faseDe = c => prende(c <= 30 ? c / 60 : .5 + (c - 30) / 120, 0, 1), corpo = () => { const e = estado(); return { fase: faseDe(e.cresce), seco: e.seco }; };
  /* o corpo dele num dia que passou, e o dia em que chegou a cada marca */
  const corpoEm = k => { const e = conta(k); return { fase: faseDe(e.cresce), seco: e.seco }; }, marcas = alvos => { const o = alvos.map(() => null); conta(todayK(), (k, e) => alvos.forEach((a, i) => { if (!o[i] && e.cresce >= a) o[i] = k; })); return o; };
  const FASES = [["Magrinho", 0], ["Saudável", 30], ["Fortão", 90]].map(([n, d]) => ({ get 0() { return gen(n); }, 1: d, length: 2, *[Symbol.iterator]() { yield gen(n); yield d; } })), faseAgora = (c = estado().cresce) => FASES.findLastIndex(f => c >= f[1]);
  const tom = () => 1.16 - .22 * corpo().fase;     // a voz engrossa quando ele cresce

  /* ---- conquistas: [lugar, id, nome, ícone, o que conta, quanto] ---- */
  const CONTA = { bons: ["dia bem cuidado", "dias bem cuidados"], dias: ["dia com comida anotada", "dias com comida anotada"], agua: ["meta de água", "metas de água"], prot: ["dia com a proteína em dia", "dias com a proteína em dia"], treinos: ["treino", "treinos"], melhor: ["dia bom seguido", "dias bons seguidos"] };
  const ITENS = [
    ["roupa", "cachecol", "Bandana"], ["roupa", "nenhum", "Sem nada"], ["roupa", "regata", "Lenço branco", "🧣", "bons", 3], ["roupa", "medalha", "Medalha", "🏅", "treinos", 10], ["roupa", "capa", "Capa", "🦸", "melhor", 14], ["roupa", "plumas", "Boá", "🪶", "bons", 45],
    ["cabeca", "topete", "Natural"], ["cabeca", "bone", "Boné", "🧢", "dias", 3], ["cabeca", "faixa", "Faixa", "🎀", "treinos", 3], ["cabeca", "fone", "Fone", "🎧", "agua", 5], ["cabeca", "chef", "Chapéu de chef", "👨‍🍳", "dias", 15], ["cabeca", "coroa", "Coroa", "👑", "melhor", 30],
    ["oculos", "nenhum", "Sem óculos"], ["oculos", "escuro", "Escuro", "🕶️", "bons", 7], ["oculos", "rosa", "Dourado", "😎", "prot", 15], ["oculos", "juliete", "Espelhado", "🥽", "bons", 30],
    ["cenario", "parque", "Parque"], ["cenario", "praia", "Praia", "🏖️", "agua", 7], ["cenario", "academia", "Academia", "🏋️", "treinos", 8], ["cenario", "cidade", "Cidade", "🌆", "bons", 20], ["cenario", "espaco", "Espaço", "🪐", "melhor", 21],
    ["pele", "duo", "Natural"], ["pele", "chocolate", "Chocolate", "🍫", "dias", 5], ["pele", "caramelo", "Mel", "🍯", "bons", 10], ["pele", "verde", "Menta", "🌿", "agua", 15], ["pele", "cesar", "Grafite", "🪨", "treinos", 20], ["pele", "neon", "Lilás", "💜", "bons", 40], ["pele", "lendario", "Dourado", "⚡", "bons", 100],
    ["faz", "danca", "Dançar", "🎵", "bons", 1], ["faz", "correr", "Correr", "🐾", "dias", 2], ["faz", "festa", "Comemorar", "🎉", "bons", 2], ["faz", "treinar", "Treinar", "🏋️", "treinos", 1], ["faz", "uivar", "Uivar", "🌙", "bons", 5], ["faz", "mexer", "Cozinhar", "🥣", "dias", 6], ["faz", "pensar", "Pensar", "💡", "agua", 4], ["faz", "dormir", "Dormir", "😴", "dias", 3]
  ];
  const cha = (l, id) => l + ":" + id, acha = (l, id) => ITENS.find(i => i[0] === l && i[1] === id);
  const PESO = { bons: 1, dias: .6, agua: .9, prot: 1.1, treinos: 1.6, melhor: 2 }, DIFICEIS = ITENS.filter(i => i[4]).sort((a, b) => b[5] * PESO[b[4]] - a[5] * PESO[a[4]]).map(i => cha(i[0], i[1]));
  const ganhos = () => xt().ganhos || {};
  /* devolve: { livre, guardado, falta, texto } */
  function situacao(l, id) {
    if (l === "roupa" && /^mes\d\d$/.test(id)) { const n = +id.slice(3) - 1; return self.FERR?.tenhoMes(id) ? { livre: true, ganho: true } : { livre: false, premio: true, falta: 1, pct: 0, texto: "Prêmio do desafio de " + (self.FERR?.MES_N[n] || "").toLowerCase() }; }
    const it = acha(l, id); if (!it || !it[4]) return { livre: true };
    const e = estado(), k = cha(l, id), tem = ganhos()[k] || e[it[4]] >= it[5], falta = Math.max(0, it[5] - e[it[4]]);
    if (!tem) return { livre: false, falta, pct: e[it[4]] / it[5], texto: `Faltam ${falta} ${CONTA[it[4]][falta === 1 ? 0 : 1]}`.replace(/^Faltam 1 /, "Falta 1 ") };
    const guardado = e.guarda > 0 && DIFICEIS.indexOf(k) < Math.ceil(DIFICEIS.length * e.guarda);
    return { livre: !guardado, ganho: true, guardado, texto: guardado ? "Guardado. Volta com 2 dias bem cuidados" : "" };
  }
  /* também dá para trocar por corações, que ele ganha com comida, água e treino */
  const preco = (l, id) => { const i = acha(l, id); return i?.[4] ? Math.max(5, Math.round(i[5] * PESO[i[4]] * 2.4 / 5) * 5) : 0; };
  function compra(l, id) {
    const p = preco(l, id), k = cha(l, id); if (!p || ganhos()[k] || progress().bananas < p) return false;
    saveXt(x => { x.spent = (x.spent || 0) + p; x.ganhos = { ...x.ganhos, [k]: todayK() }; }); return true;
  }
  /* o que ele veste de fato: o que está guardado sai do corpo, mas a escolha continua salva */
  function veste(c) {
    if (!vivo() || !estado().guarda) return c; let o = c;
    for (const [l, p] of [["roupa", "cachecol"], ["cabeca", "topete"], ["oculos", "nenhum"], ["pele", "duo"], ["cenario", "parque"]]) if (situacao(l, c[l]).guardado) { if (o === c) o = { ...c }; o[l] = p; }
    return o;
  }
  /* no Visual entram as jaquetas ganhas e a do mês */
  const daMes = () => (self.FERR?.MES_N || []).map((n, i) => ["roupa", "mes" + String(i + 1).padStart(2, "0"), "Lenço de " + n.toLowerCase(), "🏆"]).filter(i => self.FERR.tenhoMes(i[1]) || i[1] === self.FERR.mesAtual());
  const proximos = (n = 3) => ITENS.filter(i => i[4] && !situacao(i[0], i[1]).ganho).map(i => ({ i, s: situacao(i[0], i[1]) })).sort((a, b) => b.s.pct - a.s.pct || a.s.falta - b.s.falta).slice(0, n);

  let confere_ = false;
  function confere() {
    if (!vivo() || confere_) return; const e = estado(), g = ganhos(), novos = ITENS.filter(i => i[4] && !g[cha(i[0], i[1])] && e[i[4]] >= i[5]), primeira = !xt().ganhos, av = e.guarda > 0 ? 1 : 0, antes = xt().guardou || 0;
    if (!novos.length && !primeira && av === antes) return; confere_ = true;
    setTimeout(() => {
      saveXt(x => {
        x.ganhos = { ...x.ganhos }; for (const i of novos) x.ganhos[cha(i[0], i[1])] = todayK();
        if (primeira) { const c = self.ZECA_DUO?.loadCfg() || {}; for (const l of ["roupa", "cabeca", "oculos", "pele", "cenario"]) if (acha(l, c[l])?.[4]) x.ganhos[cha(l, c[l])] ||= todayK(); }   // o que a pessoa já usava continua dela
        x.guardou = av;
      }); confere_ = false; if (typeof self.pintaVida === "function") self.pintaVida();
      if (document.querySelector("#zecaOnboard:not([hidden])")) return;
      if (novos.length) { toast(novos.length === 1 ? `${novos[0][3]} Conquista: ${novos[0][2]}!` : `🎉 ${novos.length} conquistas novas!`); setTimeout(() => { if (!self.ZECA_PALCO?.naVista() || !self.ZECA_PALCO.faz("festa")) self.ZecaSom?.toca("sobe"); else self.ZecaSom?.toca("sobe", { vol: .7 }); }, 500); }
      else if (av > antes) { toast("🔒 Algumas conquistas foram guardadas. Dois dias bem cuidados trazem de volta."); self.ZecaSom?.toca("tranca"); }
      else if (av < antes) { toast("🔓 Suas conquistas voltaram!"); self.ZecaSom?.toca("chaves"); self.ZecaSom?.toca("sobe", { em: .4, vol: .7 }); }
    }, 0);
  }

  /* ---- telas ---- */
  function cartao() {                            // na aba Estado
    const cx = document.getElementById("zpaEstado"); if (!cx || !vivo()) return; let b = document.getElementById("zvida"); if (!b) { b = document.createElement("button"); b.type = "button"; b.id = "zvida"; b.onclick = abre; cx.prepend(b); } else if (b.parentElement !== cx) cx.prepend(b);
    const e = estado(), c = condicao(), p = proximos(1)[0], k = [e.v.toFixed(2), e.falha, e.seq, idade(), p?.s.texto, e.guarda, Math.floor(e.cresce)].join(); if (b.dataset.k === k) return; b.dataset.k = k;
    b.innerHTML = `<div class="zv-t"><b>${c[2]} ${c[1]}</b></div><div class="zv-b"><i style="width:${Math.round((e.v + 1) * 50)}%" class="${e.v < -.05 ? "mal" : ""}"></i></div>${e.guarda || e.falha > 1 || e.v < -.05 ? `<small>${e.guarda ? "🔒 Itens guardados: faltam dias bem cuidados" : dica(e)}</small>` : ""}`;
  }
  function abre() {
    const o = folha("zvida_", "Conquistas"), e = estado(), c = condicao(), g = { roupa: "Roupas", cabeca: "Cabeça", oculos: "Óculos", cenario: "Cenários", pele: "Cores", faz: "Brincadeiras" }, t = el("div", "card zv-c");
    t.innerHTML = `<div class="zv-t"><b>${c[2]} ${c[1]}</b><span>${FASES[faseAgora()][0]}</span></div><div class="zv-b"><i style="width:${Math.round((e.v + 1) * 50)}%" class="${e.v < -.05 ? "mal" : ""}"></i></div><p>${dica(e)}</p><p class="note">Dia bem cuidado é comer perto da sua meta e beber água. Comer de menos não conta. Se ficar 4 dias seguidos sem se cuidar, algumas conquistas são guardadas. Dois dias bem cuidados trazem tudo de volta.</p>`; o.append(t);
    for (const l in g) { const x = el("div", "card", `<h2>${g[l]}</h2>`), z = el("div", "zv-l"); for (const i of ITENS.filter(q => q[0] === l && q[4])) { const s = situacao(l, i[1]); z.append(el("div", "zv-i" + (s.livre ? " ok" : s.guardado ? " gu" : ""), `<span>${s.guardado ? "🔒" : i[3]}</span><div><b>${i[2]}</b><small>${s.livre ? "Conquistado" : s.texto}</small>${s.ganho ? "" : `<div class="zv-b"><i style="width:${Math.round(s.pct * 100)}%"></i></div>`}</div>`)); } x.append(z); o.append(x); }
  }
  const css = document.createElement("style"); css.textContent = `
#zvida{display:grid;gap:5px;width:100%;margin:0;min-height:0;padding:9px 14px 10px;text-align:left;border:0;border-radius:20px;background:var(--soft);color:var(--fg);box-shadow:none;font-weight:600;white-space:normal}#zvida small{font-size:14.5px;line-height:1.25;color:var(--muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#zvida .zv-t{line-height:1.2}#zvida .zv-b{height:8px}
.zv-t{display:flex;justify-content:space-between;gap:8px;font-size:16px}.zv-t b{font-weight:900}.zv-t span{color:var(--muted);font-weight:800;white-space:nowrap}
.zv-b{height:10px;border-radius:9px;background:color-mix(in srgb,var(--fg) 13%,transparent);overflow:hidden}.zv-b i{display:block;height:100%;border-radius:9px;background:#1fb36b;min-width:6px}.zv-b i.mal{background:#d98a3d}
#zvida_{justify-content:flex-start;overflow:auto;gap:12px}#zvida_>.card{width:100%;max-width:480px;text-align:left}
.zv-l{display:grid;gap:8px}.zv-i{display:flex;gap:12px;align-items:center;padding:9px 12px;border-radius:16px;background:var(--soft)}.zv-i>span{font-size:26px;width:32px;text-align:center;filter:grayscale(1);opacity:.6}.zv-i.ok>span{filter:none;opacity:1}.zv-i>div{flex:1;min-width:0}.zv-i b,.zv-i small{display:block}.zv-i small{font-size:14px;color:var(--muted)}.zv-i .zv-b{height:6px;margin-top:5px}.zv-c{display:grid;gap:9px}.zv-c p{margin:0;text-align:left}`;
  document.head.append(css);

  if (typeof save === "function") { const s0 = save; save = function (...a) { memo = null; return s0(...a); }; }
  const atualiza = () => { if (!vivo()) return; cartao(); confere(); };
  self.pintaVida = () => { cartao(); self.ZECA_DUO?.corpoNovo?.(); self.ZECA_PALCO?.pinta(); };
  const base = self.renderIdeias; if (base) self.renderIdeias = () => { base(); atualiza(); };
  const pronto = self.afterReady; if (pronto) self.afterReady = () => { pronto(); memo = null; guardaIdade(); setTimeout(atualiza, 400); };
  return { ela, gen, idade, estado, condicao, dica, corpo, corpoEm, marcas, faseDe, FASES, faseAgora, preco, compra, tom, nota, situacao, veste, proximos, ITENS, daMes, abre, guardaIdade, atualiza, esquece() { memo = null; }, anda };
})();
