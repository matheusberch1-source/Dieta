/* ---------- pratos com foto: a lista de receitas, as ideias para agora e os pratos que cabem ----------
 * As fotos vêm de fotos_pratos.js (recortes redondos, na ordem de ORDEM_FOTO). Sem a foto, aparece o desenho da comida num prato. */
(() => {
  const ORDEM_FOTO = ["Panqueca de Banana Proteica", "Frango Cremoso com Batata Doce", "Crepioca Turbinada de Frango", "Overnight Oats de Chocolate", "Bowl de Atum com Arroz e Abacate", "Mousse Fit de Maracujá Proteico", "Tapioca de Ovo com Queijo", "Smoothie Proteico de Frutas Vermelhas", "Carne Moída com Abóbora Cabotiá", "Wrap de Frango Crocante", "Omelete de Forno Turbinado", "Bolo de Caneca Fit de Cacau",
    "Ovos mexidos com pão", "Tapioca de frango com queijo", "Mingau de aveia com whey", "Cuscuz com ovo e queijo", "Iogurte, banana e aveia", "Arroz, feijão e frango", "Arroz, feijão e patinho", "Tilápia com batata-doce", "Macarrão com carne moída", "Macarrão com atum", "Vitamina de whey com banana", "Sanduíche de atum",
    "Pão com frango e queijo", "Banana com pasta de amendoim", "Cottage com banana", "Hambúrguer caseiro", "Pizza de pão sírio com frango", "Wrap de frango", "Omelete de queijo", "Frango com salada", "Omelete de abobrinha com queijo", "Escondidinho de frango", "Estrogonofe leve de frango", "Carne moída com legumes",
    "Frango com brócolis", "Salada de grão-de-bico com atum", "Panqueca de banana e aveia", "Crepioca de frango", "Iogurte com morango e whey", "Sopa de frango com legumes", "Batata recheada com carne", "Cuscuz com frango",
    "Arroz, feijão e ovo", "Macarrão com sardinha", "Frango assado com batata", "Carne de panela com legumes", "Arroz de carreteiro", "Pão recheado de forno", "Misto quente com ovo", "Vitamina de abacate com banana", "Pão de queijo caseiro", "Arroz com lentilha e legumes", "Omelete de caneca", "Batata-doce recheada com frango", "Salada de frutas com aveia", "Frango na airfryer com legumes", "Purê com carne moída", "Sanduíche de ovo com milho"];
  const MIN = { "Ovos mexidos com pão": 8, "Tapioca de frango com queijo": 10, "Mingau de aveia com whey": 8, "Cuscuz com ovo e queijo": 15, "Iogurte, banana e aveia": 3, "Arroz, feijão e frango": 25, "Arroz, feijão e patinho": 25, "Tilápia com batata-doce": 25, "Macarrão com carne moída": 25, "Macarrão com atum": 15, "Vitamina de whey com banana": 3, "Sanduíche de atum": 5, "Pão com frango e queijo": 8, "Banana com pasta de amendoim": 2, "Cottage com banana": 2, "Hambúrguer caseiro": 20, "Pizza de pão sírio com frango": 12, "Wrap de frango": 10, "Omelete de queijo": 8, "Frango com salada": 15, "Omelete de abobrinha com queijo": 12, "Escondidinho de frango": 35, "Estrogonofe leve de frango": 25, "Carne moída com legumes": 25, "Frango com brócolis": 20, "Salada de grão-de-bico com atum": 8, "Panqueca de banana e aveia": 10, "Crepioca de frango": 12, "Iogurte com morango e whey": 3, "Sopa de frango com legumes": 35, "Batata recheada com carne": 30, "Cuscuz com frango": 15 };
  const DESENHO = [[/panqueca/i, "🥞"], [/bolo|mousse/i, "🍮"], [/smoothie|vitamina/i, "🥤"], [/oats|mingau|iogurte|cottage/i, "🥣"], [/wrap|crepioca|tapioca/i, "🌯"], [/omelete|ovos/i, "🍳"], [/hamb/i, "🍔"], [/pizza/i, "🍕"], [/sandu|pão com/i, "🥪"], [/macarr/i, "🍝"], [/sopa/i, "🍲"], [/salada/i, "🥗"], [/til[áa]pia|atum/i, "🐟"], [/banana/i, "🍌"], [/arroz|bowl|estrogonofe/i, "🍛"], [/batata|escondid|ab[óo]bora/i, "🥔"], [/frango/i, "🍗"], [/carne|patinho/i, "🥩"], [/cuscuz/i, "🌽"]];
  const chave = t => norm(String(t)).trim(), IDX = new Map(ORDEM_FOTO.map((n, i) => [chave(n), i]));
  const src = n => { const i = IDX.get(chave(n)); return i == null ? "" : self.PRATOS_FOTO?.[i] || ""; };
  /* foto montada: empilha as peças de camadas_fotos.js em um canvas. Só desenha perto da tela e solta a memória quando sai, então a lista pode crescer sem fim */
  const PECA = new Map(), peca = id => { let p = PECA.get(id); if (!p) { const c = self.CAMADAS?.[id]; p = c ? new Promise(ok => { const i = new Image(); i.onload = () => ok({ i, x: c[0], y: c[1] }); i.onerror = () => ok(null); i.src = "data:image/webp;base64," + c[2]; }) : Promise.resolve(null); PECA.set(id, p); } return p; };
  const olho = new IntersectionObserver(l => { for (const e of l) e.isIntersecting ? e.target.desenha() : e.target.solta(); }, { rootMargin: "700px 0px", scrollMargin: "700px 0px" });
  customElements.define("foto-prato", class extends HTMLElement {
    connectedCallback() { olho.observe(this); } disconnectedCallback() { olho.unobserve(this); this.solta(); }
    solta() { this.vez = 0; if (this.cv) { this.cv.width = this.cv.height = 0; this.cv.remove(); this.cv = null; } }
    async desenha() { if (this.cv || this.vez) return; const vez = this.vez = Date.now() + Math.random(), l = JSON.parse(this.getAttribute("k")).map(k => Array.isArray(k) ? k : [k, 0, 0, 1]), P = await Promise.all(l.map(k => peca(k[0]))); if (this.vez !== vez || !this.isConnected) return; const t = Math.min(432, Math.max(120, Math.round((this.clientWidth || 68) * Math.min(3, devicePixelRatio || 1)))), c = document.createElement("canvas"), g = c.getContext("2d"); c.width = c.height = t; g.scale(t / 288, t / 288); g.imageSmoothingQuality = "high"; l.forEach(([, x, y, s], i) => { const p = P[i]; if (p) g.drawImage(p.i, x + p.x * s, y + p.y * s, p.i.width * s, p.i.height * s); }); this.cv = c; this.replaceChildren(c); }
  });
  const montada = (k, cls) => `<foto-prato class="ftP ${cls}" aria-hidden="true" k='${JSON.stringify(k)}'></foto-prato>`;
  /* extra: ingredientes de uma receita criada pela pessoa, para achar a foto mais parecida */
  const prato = (n, cls = "", extra = "") => { let s = src(n); if (!s) { let k = self.RECEITAS?.fotoDe?.(n) || self.RECEITAS?.parecida?.(n + " " + extra); if (typeof k === "string") { s = src(k); k = 0; } if (k && self.CAMADAS) return montada(k, cls); } return s ? `<img class="ftP ${cls}" src="${s}" alt="" decoding="async">` : `<span class="ftP des ${cls}" aria-hidden="true">${(DESENHO.find(d => d[0].test(n)) || [0, "🍽️"])[1]}</span>`; };
  const linha = (n, k, min) => `${prato(n)}<div class="ftT"><b>${esc(n)}</b><small>${pt(Math.round(k))} kcal${min ? ` • ${min} min` : ""}</small></div>`;

  /* ideias para agora, na tela Hoje: três pratos que cabem no que falta */
  const TIT = { cafe: "Ideias para o café", almoco: "Ideias para o almoço", lanche: "Ideias para o lanche", janta: "Ideias para a janta" };
  const agora = () => { const h = new Date().getHours(); return h < 10 ? "cafe" : h < 15 ? "almoco" : h < 18 ? "lanche" : "janta"; };
  function ideias() {
    const v = $("v-hoje"); if (!v || !ready) return; let c = $("ideiaC"); const m = agora(), l = left().k < 80 ? [] : rankDishes(m, left()).slice(0, 3);
    if (!l.length) { c?.remove(); return; }
    if (!c) { c = el("div", "card"); c.id = "ideiaC"; ($("water") || v.lastChild).before(c); }
    const k = JSON.stringify([m, l.map(o => [o.n, Math.round(o.k)]), !!self.PRATOS_FOTO]); if (c.dataset.k === k) return; c.dataset.k = k;
    c.innerHTML = `<h2>${TIT[m]}</h2>`;
    for (const o of l) { const b = button(linha(o.n, o.k, MIN[o.n]) + '<i class="ftV" aria-hidden="true">›</i>', () => receitaBox(o.n, o.it.map(x => ({ ...x, meal: m }))), "ftL"); c.append(b); }
    c.append(button("Ver receitas sem fim", () => self.RECIPY?.abre?.(), "ftM"));
  }

  /* receita aberta e "pratos que cabem": foto também */
  const caixa = self.receitaBox; self.receitaBox = (n, l, ok) => { caixa(n, l, ok); const h = $("dlg").querySelector("h2"); if (h && IDX.has(chave(n))) h.insertAdjacentHTML("beforebegin", prato(n, "gr")); if (h && MIN[n]) { const p = $("dlg").querySelector(".ml b"); if (p) p.textContent += ` · ${MIN[n]} min`; } };
  const cabem = showDishes; showDishes = () => { cabem(); const l = left().k < 80 ? [] : rankDishes($("meal").value, left()); [...$("sugg").querySelectorAll(".item")].forEach((r, i) => { if (l[i] && !r.querySelector(".ftP")) { r.insertAdjacentHTML("afterbegin", prato(l[i].n)); r.classList.add("ftI"); } }); };
  const r0 = self.renderIdeias; self.renderIdeias = () => { r0(); ideias(); }; const p0 = self.afterReady; self.afterReady = () => { p0(); ideias(); };
  document.addEventListener("visibilitychange", () => { if (!document.hidden) ideias(); });

  document.head.append(Object.assign(el("style"), { textContent: `
.ftP{flex:none;width:68px;height:68px;border-radius:50%;object-fit:cover;display:block}foto-prato canvas{display:block;width:100%;height:100%}.ftP.des{display:grid;place-items:center;font-size:33px;line-height:1;background:radial-gradient(circle,#fff 0 55%,#f0eae5 56% 60%,#fff 61%);box-shadow:inset 0 0 0 1px #e9e1db}.ftP.gr{width:148px;height:148px;margin:0 auto 12px}dialog img.ftP.gr{width:168px!important;height:168px!important;max-height:none!important;object-fit:contain!important;background:none!important;border-radius:50%!important;margin:0 auto 6px!important;display:block!important}.ftP.gr.des{font-size:70px}
#ideiaC h2{margin:0 0 6px;font-size:21px;font-weight:900;letter-spacing:-.4px}.ftL{display:flex!important;align-items:center;gap:15px;width:100%;min-height:92px;padding:12px 0;border:0!important;border-radius:0!important;border-bottom:1px solid var(--line)!important;background:none!important;color:var(--fg);text-align:left;box-shadow:none!important}.ftT{flex:1;min-width:0}.ftT b{display:block;font-size:17.5px;font-weight:900;line-height:1.22;letter-spacing:-.2px}.ftT small{display:block;margin-top:4px;font-size:15px;font-weight:700;color:var(--muted)}.ftV{font-style:normal;font-size:26px;color:var(--muted);line-height:1}
.ftM{width:100%;margin-top:14px;min-height:52px;border:0;border-radius:99px;background:var(--soft);color:var(--fg);font-size:16px;font-weight:800;box-shadow:none}.ftI .t{min-width:0}#sugg .ftI .ftP{width:56px;height:56px;margin-right:12px}#sugg .ftI .ftP.des{font-size:27px}` }));
  self.FOTOP = { prato, linha, tem: n => !!src(n), ORDEM_FOTO, ideias };
})();
