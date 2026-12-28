/* ---------- começo do app: a bolsa mexe, ele pula para fora, ganha um nome e faz uma pergunta por tela ---------- */
(() => {
  const FEITO = "zeca_onboard_v66", CHEGOU = "caramelo_v75";      // CHEGOU: já conheceu o Caramelo (quem vem das versões antigas só abre a bolsa e dá o nome)
  const D = () => self.ZECA_DUO, C = self.CARAMELO, quieto = () => typeof calm === "function" && calm(), escapa = t => String(t).replace(/[&<>"']/g, c => "&#" + c.charCodeAt(0) + ";");
  const soa = (n, o) => self.ZecaSom?.toca(n, o), vibra = (n = 12) => { try { vib(n); } catch {} };
  const G = t => PERSONA.ela(S?.quem) ? self.ZecaVida.gen(t) : t, NOMES = ["Paçoca", "Rapadura", "Bolota", "Pipoca", "Farofa", "Biscoito", "Tapioca", "Cuscuz", "Caramelo"];
  const SEXO = [["m", "🙋‍♂️", "Homem", ""], ["f", "🙋‍♀️", "Mulher", ""]];
  const OBJ = [["-500", "correr", .5, "Perder gordura", "Secar sem perder força"], ["300", "treinar", 5.5, "Ganhar massa", "Crescer com comida de verdade"], ["0", "alongar", 1.6, "Ficar em forma", "Mais disposição no dia a dia"]];
  const TREINO = [["1.2", "dormir", 2.6, "Ainda não treino", "Vou começar agora"], ["1.375", "oi", 1.3, "1 a 2 vezes", "por semana"], ["1.55", "treinar", 5.5, "3 a 5 vezes", "por semana"], ["1.725", "festa", 4, "Quase todo dia", "6 ou 7 vezes"]];
  /* perguntas curtas: cada resposta muda o plano, o treino ou as sugestões */
  const DOR = [["fome", "🍫", "Fome e vontade de doce", ""], ["tempo", "⏰", "Falta de tempo", ""], ["foco", "🔥", "Começo e paro", ""], ["saber", "🤔", "Não sei o que comer", ""], ["bolso", "💸", "Comer bem sai caro", ""]];
  const JEITO = { fome: ["Vontade de doce não vai te parar", "Quando bater, abra <b>Bateu vontade</b>. Eu mostro uma troca que mata a vontade e cabe no dia."], tempo: ["Dez segundos por refeição", "Escreva ou mande uma foto ou um print. Eu faço as contas e já deixo a semana de comida pronta."], foco: ["Desta vez você tem companhia", "Dois dias ruins não estragam nada. Eu te espero, e um dia bom já me anima."], saber: ["Eu te digo o que comer", "Na hora de cada refeição aparecem três ideias que cabem no seu dia, com o passo a passo."], bolso: ["Comida simples resolve", "Ovo, arroz, feijão e frango dão conta. A lista de compras da semana sai pronta."] };
  const VEZES = [["v0", "🌱", "É a primeira vez", ""], ["v1", "🔁", "Já tentei e parei", ""], ["v2", "✅", "Já deu certo antes", ""]];
  const RITMO = () => +S.obj < 0 ? [["leve", "🐢", "Com calma", "Mais fácil de manter"], ["normal", "🏃", "No ritmo certo", "Cerca de meio quilo por semana"]] : [["leve", "🐢", "Com calma", "Ganha menos gordura junto"], ["normal", "💪", "No ritmo certo", "Mais comida e mais força"]];
  const NIVEL = [["n0", "🐣", "Nunca treinei", ""], ["n1", "🔄", "Estou voltando", "Parei faz um tempo"], ["n2", "🏋️", "Há alguns meses", ""], ["n3", "🏆", "Há mais de um ano", ""]];
  const LUGAR = [["acad", "🏋️", "Na academia", ""], ["halt", "🏠", "Em casa, com halteres", ""], ["nada", "🤸", "Em casa, sem nada", ""]];
  const NAO = [["ovo", "🥚", "Ovo"], ["leite", "🥛", "Leite"], ["queijo", "🧀", "Queijo"], ["carne", "🥩", "Carne"], ["frango", "🍗", "Frango"], ["peixe", "🐟", "Peixe"], ["amendoim", "🥜", "Amendoim"], ["pão", "🍞", "Pão"]];
  const NAO_MAIS = { leite: ["leite", "iogurte", "whey"], queijo: ["queijo", "cottage", "mussarela"], carne: ["carne", "patinho"], peixe: ["peixe", "tilápia", "atum"], "pão": ["pão"] };
  const AGUA = [["a0", "🏜️", "Quase nada", "Um ou dois copos"], ["a1", "🥤", "Mais ou menos", "Três a cinco copos"], ["a2", "💧", "Bastante", "Seis copos ou mais"]];
  const SONO = [["s0", "😵", "Menos de 6 horas", ""], ["s1", "😪", "6 a 7 horas", ""], ["s2", "😴", "7 a 9 horas", ""], ["s3", "🛌", "Mais de 9 horas", ""]];
  const RELO = [["r1", "⌚", "Tenho", "Quero ligar no Zeca"], ["r0", "📱", "Não tenho", "O celular já conta os passos"]];
  const REAGE = { fome: ["comer", "Eu também adoro um petisco."], tempo: ["correr", "Então vamos ser rápidos!"], foco: ["carinho", "Acontece com todo mundo."], saber: ["pensar", "Deixa comigo."], bolso: ["oi", "Dá para comer bem gastando pouco."],
    v0: ["festa", "Que bom que você veio!"], v1: ["carinho", "Agora são dois contra a preguiça."], v2: ["festa", "Então você sabe o caminho!"], leve: ["oi", "Devagar também chega."], normal: ["correr", "Bora!"], n0: ["oi", "A gente aprende junto."], n1: ["alongar", "Voltar já é metade."], n2: ["treinar", "Boa base!"], n3: ["treinar", "Respeito!"], acad: ["treinar", "Partiu academia!"], halt: ["treinar", "Halter resolve muito."], nada: ["alongar", "Seu corpo já é o peso."],
    a0: ["beber", "Vou te lembrar. Começamos com uma meta menor."], a1: ["beber", "Falta pouco!"], a2: ["beber", "Hidratação nota dez!"], s0: ["dormir", "Dormir mais vai te dar força."], s1: ["dormir", "Mais meia horinha ajuda."], s2: ["dormir", "Perfeito para crescer."], s3: ["dormir", "Igual a mim!"], r1: ["latir", "Já já eu te mostro como ligar."], r0: ["correr", "Sem problema nenhum."],
     m: ["latir", "Prazer! Bora junto."], f: ["latir", "Prazer! Bora junto."], "-500": ["correr", "Secar com saúde, sem passar fome!"], "300": ["treinar", "Eu cresço junto com você!"], "0": ["festa", "Constância vence tudo."], "1.2": ["carinho", "Todo mundo começa do zero. Eu também!"], "1.375": ["oi", "Já é um bom começo!"], "1.55": ["treinar", "Aí sim! Gostei de ver."], "1.725": ["festa", "Uau! Só não esquece de descansar."] };

  const css = document.createElement("style"); css.textContent = `
#zecaOnboard{position:fixed;inset:0;z-index:9999;background:#fff;color:#2b1a1f;font-family:Nunito,system-ui,sans-serif;display:flex;justify-content:center;overflow:hidden}
#zecaOnboard[hidden],#zecaOnboard [hidden]{display:none!important}#zecaOnboard *{box-sizing:border-box}
.zob-in{width:100%;max-width:480px;height:100%;display:flex;flex-direction:column;padding:calc(12px + env(safe-area-inset-top)) 0 calc(18px + env(safe-area-inset-bottom))}
.zob-bar{display:flex;align-items:center;gap:7px;min-height:48px;padding:0 20px;flex:none}.zob-bar button{width:46px;height:46px;min-height:0;padding:0 3px 3px 0;margin-right:9px;border:0;border-radius:50%;background:#f3efec;color:#2b1a1f;font-size:30px;font-weight:800;line-height:1;box-shadow:none}
.zob-bar i{flex:1;height:9px;border-radius:9px;background:#efeae6;overflow:hidden}.zob-bar u{display:block;height:100%;width:0;border-radius:9px;background:#2fc26e;transition:width .5s cubic-bezier(.2,.9,.25,1)}
.zob-tit{margin:0;padding:12px 24px 0;font-size:33px;line-height:1.08;font-weight:900;letter-spacing:-.8px;text-align:center;text-wrap:balance;flex:none}
.zob-palco{position:relative;flex:1;min-height:0}.zob-palco.q{flex:none;height:23vh;min-height:130px;max-height:230px;display:flex;align-items:center}
.zob-palco canvas{width:100%;height:100%;display:block;touch-action:manipulation}.zob-palco.q canvas{width:46%;flex:none}
.zob-fala{position:relative;flex:1;margin:0 22px 0 4px;padding:13px 16px;border-radius:20px;background:#f3efec;font-size:17px;font-weight:800;line-height:1.28}.zob-fala::before{content:"";position:absolute;left:-7px;top:50%;margin-top:-8px;border:8px solid transparent;border-left:0;border-right-color:#f3efec}.zob-palco:not(.q) .zob-fala{display:none}
.zob-corpo{flex:none;max-height:60vh;overflow-y:auto;padding:8px 20px 6px;scrollbar-width:none;display:flex;flex-direction:column;gap:10px}.zob-corpo.cheio{flex:1;min-height:0;max-height:none}.zob-corpo::-webkit-scrollbar{display:none}
.zob-corpo.vem,.zob-tit.vem{animation:zobVem .38s cubic-bezier(.2,.9,.25,1.05)}@keyframes zobVem{from{transform:translateX(38px);opacity:0}}
.zob-corpo p{margin:0;text-align:center;font-size:17px;line-height:1.4;font-weight:700;color:#6b5d61}
.zob-op{display:flex;align-items:center;gap:14px;width:100%;min-height:82px;padding:8px 18px 8px 12px;text-align:left;border-radius:24px;border:3px solid #f3efec;background:#f3efec;color:#2b1a1f;box-shadow:none;flex:none}.zob-op>img,.zob-op>span{width:64px;height:64px;flex:none;display:grid;place-items:center;font-size:38px}.zob-op div{flex:1}.zob-op b{display:block;font-size:19px;font-weight:900}.zob-op small{display:block;font-size:15px;font-weight:700;color:#6b5d61}.zob-op.on{border-color:#2fc26e;background:#eafaf0}
.zob-nome{width:100%;padding:0;border:0;outline:0;background:none;color:#2b1a1f;text-align:center;font:900 44px Nunito,sans-serif;letter-spacing:-1px;min-height:60px;border-radius:0;border-bottom:3px solid #efeae6}.zob-dado{align-self:center;min-height:50px;padding:0 22px;border:0;border-radius:99px;background:#f3efec;color:#2b1a1f;font-size:17px;font-weight:800;box-shadow:none}
.zob-val{text-align:center;font-size:20px;font-weight:800;color:#6b5d61;padding-top:3vh}.zob-val b{font-size:76px;font-weight:900;line-height:1;letter-spacing:-3px;color:#2b1a1f;font-variant-numeric:tabular-nums}
.zob-reg{position:relative;margin:2vh -20px 0;height:110px}.zob-reg::after{content:"";position:absolute;left:50%;top:0;width:6px;height:72px;margin-left:-3px;border-radius:9px;background:#2fc26e;pointer-events:none}.zob-reg>div{height:100%;overflow-x:auto;scrollbar-width:none;touch-action:pan-x;outline-offset:-4px}.zob-reg>div::-webkit-scrollbar{display:none}.zob-reg svg{display:block}
.zob-quem{display:grid;grid-template-columns:1fr 1fr;grid-auto-rows:1fr;gap:12px;height:100%;padding-top:8px}#zecaOnboard .zob-quem .zob-op{flex-direction:column;justify-content:flex-end;gap:6px;min-height:0!important;padding:12px 8px 12px;text-align:center;overflow:hidden}#zecaOnboard .zob-quem img{width:100%;height:0;flex:1;min-height:0;object-fit:contain}.zob-quem b{font-size:18px}
.zob-mm{display:flex;justify-content:center;gap:16px}.zob-mm button{width:58px;height:58px;min-height:0;padding:0 0 3px;border:0;border-radius:50%;background:#f3efec;color:#2b1a1f;font-size:30px;font-weight:800;box-shadow:none}
.zob-plano{display:grid;grid-template-columns:1fr 1fr;gap:10px}.zob-plano div{padding:16px 10px;border-radius:24px;text-align:center;animation:zobPop .5s backwards cubic-bezier(.2,1.5,.4,1)}.zob-plano div:first-child{grid-column:1/-1;background:#2b1a1f;color:#fff}.zob-plano div:nth-child(2){animation-delay:.12s;background:#ffe9e5}.zob-plano div:nth-child(3){animation-delay:.24s;background:#e3f3ff}@keyframes zobPop{from{transform:scale(.5);opacity:0}}.zob-plano b{display:block;font-size:34px;font-weight:900;line-height:1.05;letter-spacing:-1px}.zob-plano div:first-child b{font-size:52px}.zob-plano small{font-size:15.5px;font-weight:800}
.zob-corpo .zob-nota{font-size:15px;padding:12px 16px;border-radius:18px;background:#fff4dc;color:#4a3713;text-align:left}
.zob-pe{flex:none;display:grid;gap:4px;padding:10px 20px 0}.zob-pri{width:100%;min-height:62px;border-radius:99px;border:0;background:#2b1a1f;color:#fff;font-size:20px;font-weight:900;box-shadow:none}.zob-pri:disabled{background:#efeae6;color:#8d8084;opacity:1}
.zob-sec{width:100%;min-height:46px;border:0;background:none;color:#6b5d61;font-size:16px;font-weight:800;box-shadow:none}
.zob-pontos{display:flex;gap:9px;justify-content:center;padding:16px}.zob-pontos i{width:14px;height:14px;border-radius:50%;background:#2fc26e;animation:zobPulo .7s infinite alternate}.zob-pontos i:nth-child(2){animation-delay:.18s}.zob-pontos i:nth-child(3){animation-delay:.36s}@keyframes zobPulo{to{transform:translateY(-12px);opacity:.5}}
.zob-g2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.zob-g2 .zob-op{min-height:64px;padding:6px 10px;gap:9px}.zob-g2 .zob-op>span{width:40px;height:40px;font-size:29px}.zob-g2 .zob-op b{font-size:17px}
#zecaOnboard .zob-gr{font-size:20px;line-height:1.4;padding:4px 10px 14px;color:#4a3a3f;font-weight:700}.zob-gr b{color:#2b1a1f;font-weight:900}
.zob-curva{padding:16px 18px 12px;border-radius:24px;background:#f3efec}.zob-curva b{display:block;font-size:19px;font-weight:900;letter-spacing:-.3px}.zob-curva svg{display:block;width:100%;margin:6px 0 2px}.zob-curva .ln{stroke-dasharray:1;animation:zobLn 1.3s .3s backwards ease-out}@keyframes zobLn{from{stroke-dashoffset:1}}.zob-curva small{display:flex;justify-content:space-between;gap:10px;font-size:14px;font-weight:700;color:#6b5d61}
@media(max-height:700px){.zob-g2 .zob-op{min-height:56px}.zob-op{min-height:62px!important}.zob-tit{font-size:28px}.zob-palco.q{height:19vh;min-height:104px}.zob-op{min-height:70px}.zob-op>img,.zob-op>span{width:52px;height:52px}.zob-val b{font-size:60px}}
@media(prefers-reduced-motion:reduce){#zecaOnboard *{animation:none!important;transition:none!important}}`;
  document.head.append(css);

  let raiz = null, passo = 0, S = null, P = null, laco = 0, espera = 0, so = false, abriu = 0;
  const q = s => raiz.querySelector(s), faz = c => { self.ZecaSom?.corta(); P.faz(c, C.CICLO[c] ? null : "parado"); }, diz = t => { q(".zob-fala").textContent = t; }, titulo = t => { const h = q(".zob-tit"); if (h.textContent === t) return; h.textContent = t; h.classList.remove("vem"); void h.offsetWidth; h.classList.add("vem"); };
  const inicio = () => { const c = D().loadCfg(); let p = {}; try { p = data.perfil || {}; } catch {} return { dor: null, vezes: null, ritmo: null, nivel: null, lugar: null, nao: [], agua: null, sono: null, relo: null, meta: 0, quem: PERSONA.tem(c.especie) ? c.especie : "caramelo", nome: c.nome || "Caramelo", obj: null, ativ: null, sexo: p.sexo || null, idade: +p.idade || 22, altura: +p.altura || 170, peso: +p.peso || 70 }; };

  /* a conta: quem tem menos de 18 anos ou já está abaixo do peso não recebe corte de calorias */
  function plano(s) {
    const jovem = s.idade < 18, magro = s.peso / (s.altura / 100) ** 2 < 18.5, corta = +s.obj < 0, base = corta && (jovem || magro) ? 0 : +s.obj, obj = s.ritmo === "leve" ? base < 0 ? -300 : base > 0 ? 200 : 0 : base;
    const gasto = 10 * s.peso + 6.25 * s.altura - 5 * s.idade + (s.sexo === "m" ? 5 : -161), piso = s.sexo === "m" ? 1500 : 1200;
    return { obj: base, muda: obj, k: Math.max(piso, Math.round((gasto * s.ativ + obj) / 50) * 50), p: Math.round(s.peso * (jovem ? 1.6 : 2)), w: Math.min(4000, Math.max(1500, Math.round(s.peso * (s.agua === "a0" ? 28 : 35) / 50) * 50)),
      nota: corta && jovem ? "Você ainda está crescendo, então seu plano não corta comida: ele foca em treino e comida boa. Para perder peso, fale com um médico ou nutricionista." : corta && magro ? "Seu peso já está baixo para a sua altura. Por isso, seu plano não corta comida. Se quiser emagrecer, fale com um médico ou nutricionista." : "" };
  }

  const fotos = {}, foto = (c, t) => fotos[S.quem + c + t] ||= D().foto(c, t, 160, { corpo: { fase: .5, seco: 0 }, zoom: .84 }).toDataURL();
  /* várias respostas ao mesmo tempo */
  const varias = l => `<div class="zob-g2">${l.map(([v, i, t]) => `<button type="button" class="zob-op${S.nao.includes(v) ? " on" : ""}" aria-pressed="${S.nao.includes(v)}" data-v="${v}"><span>${i}</span><div><b>${t}</b></div></button>`).join("")}</div>`;
  const ligaVarias = () => { for (const b of raiz.querySelectorAll(".zob-op")) b.onclick = () => { const v = b.dataset.v, tem = S.nao.includes(v); S.nao = tem ? S.nao.filter(x => x !== v) : [...S.nao, v]; b.classList.toggle("on", !tem); b.setAttribute("aria-pressed", String(!tem)); soa("bolha", { vol: .5, tom: tem ? .9 : 1.15 }); vibra(); if (!tem) { faz("pensar"); diz("Anotado, não vou sugerir."); } q(".zob-pri").textContent = S.nao.length ? "Continuar" : "Como de tudo"; }; };
  /* quanto a pessoa quer pesar: sempre dentro do que é saudável para a altura */
  const m2 = () => (S.altura / 100) ** 2, querMeta = () => S.idade >= 18 && +S.obj !== 0 && !(+S.obj < 0 && S.peso / m2() < 19.5), lim = () => { const a = Math.ceil(18.5 * m2()), p = Math.round(S.peso); return +S.obj < 0 ? [Math.min(a, p - 1), p - 1] : [p + 1, Math.min(p + 30, Math.max(p + 5, Math.floor(27 * m2())))]; };
  const semanas = (s, g) => { const d = Math.abs(s.meta - s.peso), r = Math.abs(g.muda) * 7 / 7700; return s.meta && r ? Math.max(1, Math.round(d / r)) : 0; }, tempo = n => n < 9 ? `${n} ${n > 1 ? "semanas" : "semana"}` : n < 48 ? `${Math.round(n / 4.35)} meses` : "cerca de " + (n < 70 ? "1 ano" : Math.round(n / 52) + " anos");
  const pergunta = (t, fala, cena, l, k, pula) => ({ t, q: 1, cena, fala: () => fala, botao: "Continuar", falta: () => S[k] == null, pula, html: () => opcoes(typeof l === "function" ? l() : l, k), liga: () => escolhe(k) });
  const pode = () => { q(".zob-pri").disabled = !!TELAS[passo].falta?.(); };
  const opcoes = (l, k) => l.map(o => { const [v, i] = o, [t, d] = o.slice(-2); return `<button type="button" class="zob-op${S[k] === v ? " on" : ""}" aria-pressed="${S[k] === v}" data-v="${v}">${o.length > 4 ? `<img src="${foto(i, o[2])}" alt="">` : `<span>${i}</span>`}<div><b>${t}</b>${d ? `<small>${d}</small>` : ""}</div></button>`; }).join("");
  const escolhe = k => { for (const b of raiz.querySelectorAll(".zob-op")) b.onclick = () => { S[k] = b.dataset.v; for (const x of raiz.querySelectorAll(".zob-op")) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); } const [c, t] = REAGE[S[k]]; faz(c); soa("bolha", { vol: .6 }); diz(t); vibra(); pode(); }; };
  /* régua que desliza com o dedo: cada risco vale um passo */
  const TR = 13, regua = (k, nome, un, a, b, inc, forte) => ({
    html: () => { const n = Math.round((b - a) / inc); let r = "", tx = ""; for (let i = 0; i <= n; i++) { const v = a + i * inc, g = Math.round(v / inc) % forte === 0, x = i * TR + .5; r += `M${x} 0V${g ? 52 : 30}`; if (g) tx += `<text x="${x}" y="82">${v}</text>`; }
      return `<div class="zob-val"><b></b> ${un}</div><div class="zob-reg"><div role="slider" tabindex="0" aria-label="${nome}" aria-valuemin="${a}" aria-valuemax="${b}"><svg width="${n * TR}" height="96" style="padding:0 50vw;box-sizing:content-box"><path d="${r}" stroke="#d3c9c4" stroke-width="3" stroke-linecap="round"/><g font-size="17" font-weight="800" fill="#6b5d61" text-anchor="middle">${tx}</g></svg></div></div><div class="zob-mm"><button type="button" data-d="-1" aria-label="Diminuir ${nome}">−</button><button type="button" data-d="1" aria-label="Aumentar ${nome}">+</button></div>`; },
    liga() {
      const r = q(".zob-reg>div"), svg = r.firstChild, L = r.clientWidth / 2; svg.style.padding = `0 ${L}px`; S[k] = Math.max(a, Math.min(b, Math.round(S[k] / inc) * inc));
      const mostra = () => { q(".zob-val b").textContent = String(S[k]).replace(".", ","); r.setAttribute("aria-valuenow", S[k]); }, leva = () => { r.scrollLeft = (S[k] - a) / inc * TR; }; mostra(); leva(); let ut = 0;
      r.onscroll = () => { const v = Math.max(a, Math.min(b, a + Math.round(r.scrollLeft / TR) * inc)); if (v === S[k]) return; S[k] = v; mostra(); const n = performance.now(); if (n - ut > 55) { ut = n; vibra(4); soa("bolha", { vol: .18, tom: 1.5 }); } };
      const muda = d => { S[k] = Math.max(a, Math.min(b, S[k] + d * inc)); mostra(); leva(); vibra(); soa("bolha", { vol: .4, tom: 1 + d * .15 }); }; for (const x of raiz.querySelectorAll(".zob-mm button")) x.onclick = () => muda(+x.dataset.d); r.onkeydown = e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); muda(d); } };
    }
  });
  const mede = (t, fala, cena, ...a) => { const r = regua(...a); return { t, q: 1, cena, fala: () => fala, botao: "Continuar", html: r.html, liga: r.liga }; };

  const TELAS = [
    { t: "Quem vai com você?", botao: "Escolher", cheio: 1, html: () => `<div class="zob-quem">${PERSONA.LISTA.map(([id, , n, d]) => `<button type="button" class="zob-op${S.quem === id ? " on" : ""}" aria-pressed="${S.quem === id}" data-q="${id}"><img src="${PERSONA.retrato(id)}" alt=""><b>${d}</b></button>`).join("")}</div>`,
      liga() { abriu = 0; for (const b of raiz.querySelectorAll("[data-q]")) b.onclick = () => { S.quem = b.dataset.q; for (const x of raiz.querySelectorAll("[data-q]")) { x.classList.toggle("on", x === b); x.setAttribute("aria-pressed", String(x === b)); } soa("bolha", { vol: .6 }); vibra(); PERSONA.carrega(S.quem); }; } },
    { get t() { return G("Como ele vai se chamar?"); }, botao: "Continuar", html: () => `<input class="zob-nome" maxlength="14" autocomplete="off" enterkeyhint="done" aria-label="${G("Nome dele")}" value="${escapa(S.nome)}"><button type="button" class="zob-dado">🎲 Outro nome</button>`,
      liga() { const i = q(".zob-nome"); let n = Math.floor(Math.random() * NOMES.length); i.oninput = () => { S.nome = i.value.trim() || PERSONA.nome(S.quem); }; i.onkeydown = e => { if (e.key === "Enter") i.blur(); }; q(".zob-dado").onclick = () => { S.nome = i.value = NOMES[n++ % NOMES.length]; vibra(); faz(["latir", "festa", "sacudir"][n % 3]); }; } },
    { t: "Quem vai treinar comigo?", q: 1, cena: "oi", fala: () => `Oi! Eu sou ${S.nome}. E você?`, botao: "Continuar", falta: () => !S.sexo, html: () => opcoes(SEXO, "sexo"), liga: () => escolhe("sexo") },
    { t: "O que você quer conquistar?", q: 1, cena: "pensar", fala: () => "Escolhe um. Dá para mudar depois.", botao: "Continuar", falta: () => S.obj == null, html: () => opcoes(OBJ, "obj"), liga: () => escolhe("obj") },
    pergunta("O que mais te atrapalha?", "Todo mundo tem um. Qual é o seu?", "pensar", DOR, "dor"),
    { get t() { return JEITO[S.dor || "foco"][0]; }, cena: "festa", botao: "Gostei", html: () => `<p class="zob-gr">${JEITO[S.dor || "foco"][1]}</p>` },
    pergunta("Você já tentou antes?", "Não tem resposta errada.", "oi", VEZES, "vezes"),
    { t: "Quantas vezes você treina?", q: 1, cena: "alongar", fala: () => "Pode falar a verdade, eu não julgo.", botao: "Continuar", falta: () => S.ativ == null, html: () => opcoes(TREINO, "ativ"), liga: () => escolhe("ativ") },
    pergunta("Você já fez musculação?", "Assim eu acerto o seu treino.", "treinar", NIVEL, "nivel"),
    pergunta("Onde você treina?", "Vale até na sala.", "treinar", LUGAR, "lugar"),
    mede("Quantos anos você tem?", "Eu estou só começando!", "latir", "idade", "Idade", "anos", 14, 90, 1, 5),
    mede("Qual é a sua altura?", "Eu ainda vou crescer muito.", "alongar", "altura", "Altura", "cm", 130, 215, 1, 10),
    mede("E o seu peso?", "É só para fazer a conta certa.", "anotar", "peso", "Peso", "kg", 35, 200, .5, 10),
    { t: "Quanto você quer pesar?", q: 1, cena: "pensar", fala: () => "Só vou até onde é saudável para a sua altura.", botao: "Continuar", pula: () => !querMeta(), html: () => (alvo = regua("meta", "Peso que você quer", "kg", ...lim(), 1, 5)).html(), liga: () => { const [a, b] = lim(); if (!S.meta || S.meta < a || S.meta > b) S.meta = +S.obj < 0 ? Math.max(a, b - 5) : Math.min(b, a + 4); alvo.liga(); } },
    pergunta("Em que ritmo?", "Os dois funcionam.", "correr", RITMO, "ritmo", () => +S.obj === 0 || +S.obj < 0 && !querMeta()),
    { t: "Tem algo que você não come?", q: 1, cena: "comer", fala: () => "Pode marcar mais de um.", get botao() { return S.nao.length ? "Continuar" : "Como de tudo"; }, html: () => varias(NAO), liga: ligaVarias },
    pergunta("Quanta água você bebe?", "Num dia normal.", "beber", AGUA, "agua"),
    pergunta("Quanto você dorme?", "O músculo cresce dormindo.", "dormir", SONO, "sono"),
    pergunta("Você tem relógio ou pulseira?", "Ele me conta seus passos e seu sono.", "latir", RELO, "relo", () => !self.Android?.healthState),
    { t: "Montando o seu plano", cena: "anotar", html: () => `<div class="zob-pontos"><i></i><i></i><i></i></div>`, liga() { espera = setTimeout(() => vai(FIM), quieto() ? 300 : 2600); } },
    { t: "Seu dia ideal ficou pronto!", q: 1, cheio: 1, cena: "festa", fala: () => G("Se você se cuidar, em uns 3 meses eu fico fortão!"), botao: "Começar meu dia 1", html() { const g = plano(S), sm = querMeta() ? semanas(S, g) : 0, av = !!self.Android?.reminders; return `<div class="zob-plano"><div><b>${pt(g.k)}</b><small>calorias por dia</small></div><div><b>${g.p} g</b><small>de proteína</small></div><div><b>${String(Math.round(g.w / 50) / 20).replace(".", ",")} L</b><small>de água</small></div></div>${S.meta && sm && g.muda ? curva(sm) : ""}${g.nota ? `<p class="zob-nota">${g.nota}</p>` : ""}${av ? '<button type="button" class="zob-op" id="zobAviso"><span>🔔</span><div><b>Me lembre todo dia</b><small>Água e refeições, das 8h às 22h</small></div></button>' : ""}<p>Dá para mudar tudo em Ajustes.</p>`; },
      liga() { const b = q("#zobAviso"); if (b) b.onclick = () => { S.aviso = !S.aviso; b.classList.toggle("on", S.aviso); b.setAttribute("aria-pressed", String(S.aviso)); vibra(); }; } }
  ];
  const FIM = TELAS.length - 1; let alvo = null;
  /* a linha até o peso que a pessoa quer */
  const curva = sm => { const c = S.meta < S.peso, y = c ? [22, 74] : [74, 22]; return `<div class="zob-curva"><b>${S.meta} kg em mais ou menos ${tempo(sm)}</b><svg viewBox="0 0 320 104" aria-hidden="true"><path d="M20 ${y[0]}C110 ${y[0]} 150 ${y[1]} 300 ${y[1]}V104H20Z" fill="#2fc26e22"/><path class="ln" pathLength="1" d="M20 ${y[0]}C110 ${y[0]} 150 ${y[1]} 300 ${y[1]}" fill="none" stroke="#2fc26e" stroke-width="7" stroke-linecap="round"/><circle cx="20" cy="${y[0]}" r="9" fill="#2b1a1f"/><circle cx="298" cy="${y[1]}" r="11" fill="#2fc26e" stroke="#fff" stroke-width="4"/></svg><small><span>Hoje, ${pt(S.peso)} kg</span><span>Estimativa, não promessa</span></small></div>`; };
  const anda1 = (n, d) => { n += d; while (n > 1 && n < FIM && TELAS[n].pula?.()) n += d; return n; };

  function vai(n) {
    clearTimeout(espera); passo = n; const t = TELAS[n], c = q(".zob-corpo");
    q(".zob-palco").className = "zob-palco" + (t.q ? " q" : ""); q(".zob-palco").hidden = !n; q(".zob-bar").style.visibility = n < 2 || so ? "hidden" : ""; q("#zobBack").hidden = n < 3 || n >= FIM - 1;
    const f = Math.max(0, (n - 1) / (FIM - 1)) * 3; [...raiz.querySelectorAll(".zob-bar u")].forEach((u, i) => { u.style.width = Math.max(0, Math.min(1, f - i)) * 100 + "%"; });
    titulo(t.t); c.classList.toggle("cheio", !!(t.q || t.cheio)); c.innerHTML = t.html(); c.scrollTop = 0; c.classList.remove("vem"); void c.offsetWidth; c.classList.add("vem"); if (t.fala) diz(t.fala());
    const b = q(".zob-pri"); b.hidden = !t.botao; b.textContent = t.botao || ""; q("#zobSkip").hidden = n !== 0 || so; t.liga?.(); if (t.botao) pode(); if (t.cena) faz(t.cena);
  }
  function abreBolsa() { if (abriu) return; abriu = 1; { const c = D().loadCfg(), igual = c.especie === S.quem; if (!igual || so || D().nomePadrao(S.nome)) { if (D().nomePadrao(S.nome) || PERSONA.NOMES.includes(S.nome)) S.nome = PERSONA.nome(S.quem); } D().trocaQuem(S.quem, S.nome); } q(".zob-corpo").innerHTML = ""; q(".zob-corpo").classList.remove("cheio"); q(".zob-palco").hidden = false; P.entra(); PERSONA.carrega(S.quem).then(() => setTimeout(() => P.abre(), 700)); titulo(G("Lá vem ele…")); q(".zob-pri").hidden = true; q("#zobSkip").hidden = true; vibra([12, 40, 12]); }
  function fecha() { cancelAnimationFrame(laco); laco = 0; clearTimeout(espera); self.ZecaSom?.corta(); try { localStorage.setItem(FEITO, "1"); localStorage.setItem(CHEGOU, "1"); } catch {} raiz.hidden = true; }
  function guardaNome() { const c = D().loadCfg(); c.nome = S.nome; D().saveCfg(c); }
  function termina() {
    const g = plano(S); guardaNome();
    save("perfil", { peso: String(S.peso), altura: String(S.altura), idade: String(S.idade), sexo: S.sexo, ativ: S.ativ, obj: String(g.obj) }); save("metas", { k: g.k, p: g.p, w: g.w }); self.ZecaVida.guardaIdade(); D().corpoNovo(); fillForms(); render();
    const nao = [...new Set(S.nao.flatMap(n => NAO_MAIS[n] || [n]))]; saveXt(x => { x.quiz = { dor: S.dor, vezes: S.vezes, nivel: +String(S.nivel).slice(1), lugar: S.lugar, sono: S.sono, agua: S.agua, ritmo: S.ritmo, meta: querMeta() ? S.meta : 0, de: S.peso, em: todayK() }; if (nao.length) x.nao = [...new Set([...(x.nao || []), ...nao])]; }); render();
    if (S.aviso) try { Android.reminders(true); } catch {}
    fecha(); show("hoje"); scrollTo(0, 0); self.ZECA_PALCO?.pinta(); setTimeout(() => D().mostra("festa", "Dia 1! Me conta o que você comeu hoje."), 500); if (S.relo === "r1") setTimeout(() => self.RELOGIO?.abre(), 1800);
  }
  function segue() {
    vibra(); if (passo === 0) return abreBolsa(); soa("bolha", { vol: .5 });
    if (passo === 1 && so) { guardaNome(); fecha(); streakKey = ""; render(); show("hoje"); scrollTo(0, 0); return void setTimeout(() => D().mostra("oi", `Oi! Eu sou ${S.nome}. Agora eu cresço com você.`), 500); }
    passo === FIM ? termina() : vai(anda1(passo, 1));
  }
  function abre(forca = false) {
    const li = k => { try { return localStorage.getItem(k) === "1"; } catch { return false; } }; if (!forca && li(FEITO) && li(CHEGOU)) return;
    if (!D() || typeof ready === "undefined" || !ready) return void setTimeout(() => abre(forca), 120);
    /* quem já tem perfil e registros só conhece o Caramelo; o resto continua como estava */
    so = !forca && (li(FEITO) || !!data.perfil?.idade && Object.keys(data).some(k => /^\d{4}-\d\d-\d\d$/.test(k) && data[k].items?.length));
    S = inicio(); P = new C.Palco(0); P.a.som = e => { if (!raiz.hidden) soa(e.p, { vol: e.v, tom: e.r }); };
    if (!raiz) {
      raiz = document.createElement("div"); raiz.id = "zecaOnboard"; raiz.dataset.mudo = ""; raiz.setAttribute("role", "dialog"); raiz.setAttribute("aria-label", "Vamos começar");
      raiz.innerHTML = `<div class="zob-in"><div class="zob-bar"><button type="button" id="zobBack" aria-label="Voltar">‹</button><i><u></u></i><i><u></u></i><i><u></u></i></div><h1 class="zob-tit" aria-live="polite"></h1><div class="zob-palco"><canvas></canvas><div class="zob-fala" aria-live="polite"></div></div><div class="zob-corpo"></div><div class="zob-pe"><button type="button" class="zob-pri" id="zobNext"></button><button type="button" class="zob-sec" id="zobSkip">Já tenho um backup</button></div></div>`;
      document.body.append(raiz);
      q("#zobNext").onclick = segue; q("#zobBack").onclick = () => { soa("bolha", { vol: .4, tom: .8 }); vai(anda1(passo, -1)); }; q(".zob-palco canvas").onclick = () => { if (passo === 0) abreBolsa(); else faz(["carinho", "toque", "latir"][Math.floor(Math.random() * 3)]); };
      q("#zobSkip").onclick = () => { fecha(); show("meta"); try { mostra_.meta = true; enxugaTudo(); } catch {} const b = document.getElementById("backup"); for (let n = b; n; n = n.parentElement) if (n.tagName === "DETAILS") n.open = true; b?.scrollIntoView({ block: "center" }); };
    }
    raiz.hidden = false; vai(0); const cv = q(".zob-palco canvas"); let ult = performance.now();
    const anda = now => {
      if (raiz.hidden) return; const dt = Math.min(.1, Math.max(0, (now - ult) / 1000)); ult = now; P.anda(quieto() && P.ent == null ? dt * .25 : dt);
      if (passo === 0 && abriu === 1 && P.ent > 5.4) { abriu = 2; titulo(PERSONA.ela(S.quem) ? "Ela é a sua nova parceira!" : "Ele é o seu novo parceiro!"); espera = setTimeout(() => vai(1), 1500); }
      const d = Math.min(2, devicePixelRatio || 1), w = Math.round(cv.clientWidth * d), h = Math.round(cv.clientHeight * d); if (w && h) { if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } P.pinta(cv.getContext("2d"), w, h, TELAS[passo].q ? { fundo: "branco", veste: { quem: S.quem }, zoom: 1.3, ch: .93 } : { fundo: "branco", veste: { quem: S.quem }, zoom: passo ? 1.15 : .92, ch: .88 }); }
      laco = requestAnimationFrame(anda);
    }; cancelAnimationFrame(laco); laco = requestAnimationFrame(anda);
  }
  /* o botão voltar do celular volta uma pergunta */
  const antes = self.onBack; self.onBack = () => { if (raiz && !raiz.hidden) { if (passo > 2 && passo < FIM - 1) { vai(anda1(passo, -1)); return true; } return passo >= FIM - 1; } return antes ? antes() : false; };
  self.ZECA_ONBOARD = { open: abre, plano, chaves: [FEITO, CHEGOU] };
  if (document.readyState !== "loading") abre(); else document.addEventListener("DOMContentLoaded", () => abre());
})();
