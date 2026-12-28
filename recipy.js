/* ---------- Recipy 2.0 integrado ao Zeca: 12 receitas fit, Favoritos, Filtros, Busca por Ingredientes, Timer, Compartilhar e Compras ---------- */
(() => {
  const KEY_R = "zeca_recipy_v2", KEY_L = "zeca_recipy_lista_v1", KEY_F = "zeca_recipy_fav_v1";
  const PADRAO = [
    { id: "r1", nome: "Panqueca de Banana Proteica", cat: "Café", tempo: "10 min", kcal: 320, prot: 24, ing: ["1 banana madura amassada", "2 ovos inteiros", "2 colheres de aveia", "1 scoop de whey ou canela"], passos: ["Amasse bem a banana.", "Misture ovos, aveia e whey.", "Doure 2 min de cada lado em fogo baixo."] },
    { id: "r2", nome: "Frango Cremoso com Batata Doce", cat: "Almoço", tempo: "25 min", kcal: 460, prot: 46, ing: ["180g de peito de frango", "150g de batata doce cozida", "2 colheres de requeijão light", "Alho, páprica e sal"], passos: ["Tempere e grelhe o frango em cubos.", "Misture requeijão light com um fio de água.", "Sirva com a batata doce."] },
    { id: "r3", nome: "Crepioca Turbinada de Frango", cat: "Lanche", tempo: "12 min", kcal: 340, prot: 31, ing: ["1 ovo inteiro", "2 colheres de tapioca", "80g de frango desfiado", "1 fatia de queijo minas"], passos: ["Bata o ovo com a tapioca e sal.", "Firme na frigideira e recheie com frango e queijo.", "Dobre e doure 1 minuto."] },
    { id: "r4", nome: "Overnight Oats de Chocolate", cat: "Café", tempo: "5 min", kcal: 360, prot: 26, ing: ["4 colheres de aveia", "150ml de leite", "1 scoop de whey chocolate", "1 colher de chia + morangos"], passos: ["Misture aveia, leite, whey e chia no pote.", "Leve à geladeira por 4h ou durante a noite.", "Finalize com morangos."] },
    { id: "r5", nome: "Bowl de Atum com Arroz e Abacate", cat: "Almoço", tempo: "10 min", kcal: 480, prot: 38, ing: ["1 lata de atum em água", "120g de arroz cozido", "1/4 de abacate", "Tomate cereja, limão e gergelim"], passos: ["Monte o arroz na base.", "Adicione atum, abacate e tomates.", "Tempere com limão, sal e gergelim."] },
    { id: "r6", nome: "Mousse Fit de Maracujá Proteico", cat: "Doce Fit", tempo: "5 min", kcal: 190, prot: 22, ing: ["170g de iogurte grego natural", "1 scoop de whey baunilha", "Polpa de 1/2 maracujá"], passos: ["Misture bem o iogurte com o whey.", "Cubra com maracujá e gele por 20 min."] },
    { id: "r7", nome: "Tapioca de Ovo com Queijo", cat: "Café", tempo: "8 min", kcal: 310, prot: 19, ing: ["3 colheres de goma de tapioca", "2 ovos mexidos", "1 fatia de queijo mussarela", "Orégano a gosto"], passos: ["Espalhe a tapioca na frigideira quente.", "Recheie com ovos mexidos, queijo e orégano.", "Dobre e sirva quente."] },
    { id: "r8", nome: "Smoothie Proteico de Frutas Vermelhas", cat: "Lanche", tempo: "4 min", kcal: 270, prot: 28, ing: ["100g de morango/frutas vermelhas congeladas", "1 scoop de whey", "200ml de leite ou água", "1/2 banana"], passos: ["Bata tudo no liquidificador até ficar bem cremoso.", "Sirva gelado na hora."] },
    { id: "r9", nome: "Carne Moída com Abóbora Cabotiá", cat: "Almoço", tempo: "25 min", kcal: 440, prot: 42, ing: ["160g de patinho moído", "180g de abóbora cabotiá cozida", "Cebola, alho e cheiro-verde"], passos: ["Refogue alho e cebola e doure o patinho.", "Amasse ou corte a cabotiá cozida.", "Misture cheiro-verde e sirva."] },
    { id: "r10", nome: "Wrap de Frango Crocante", cat: "Lanche", tempo: "10 min", kcal: 380, prot: 34, ing: ["1 pão folha (Rap10)", "100g de frango desfiado", "Alface, tomate e 1 colher de creme de ricota"], passos: ["Espalhe o creme de ricota no pão folha.", "Recheie com frango, alface e tomate.", "Enrole firme e doure 1 min na frigideira."] },
    { id: "r11", nome: "Omelete de Forno Turbinado", cat: "Almoço", tempo: "15 min", kcal: 350, prot: 29, ing: ["3 ovos", "Tomate picado e espinafre", "40g de queijo cottage ou minas", "Sal e pimenta"], passos: ["Bata os ovos com sal e pimenta.", "Misture os vegetais e o queijo.", "Asse na airfryer ou forno a 180°C por 12 min."] },
    { id: "r12", nome: "Bolo de Caneca Fit de Cacau", cat: "Doce Fit", tempo: "3 min", kcal: 240, prot: 18, ing: ["1 ovo", "2 colheres de aveia", "1 colher de cacau 100%", "1 colher de whey ou adoçante + 1 pitada de fermento"], passos: ["Misture tudo na caneca com um garfo.", "Leve ao micro-ondas por 1m30s.", "Espere esfriar 1 min e aproveite!"] }
  ];

  const loadR = () => { try { const v = JSON.parse(localStorage.getItem(KEY_R) || "null"); return Array.isArray(v) && v.length ? v : PADRAO.slice(); } catch { return PADRAO.slice(); } };
  const saveR = l => { try { localStorage.setItem(KEY_R, JSON.stringify(l)); } catch {} };
  const loadL = () => { try { const v = JSON.parse(localStorage.getItem(KEY_L) || "[]"); return Array.isArray(v) ? v : []; } catch { return []; } };
  const saveL = l => { try { localStorage.setItem(KEY_L, JSON.stringify(l)); } catch {} };
  const loadF = () => { try { return new Set(JSON.parse(localStorage.getItem(KEY_F) || "[]")); } catch { return new Set(); } };
  const saveF = s => { try { localStorage.setItem(KEY_F, JSON.stringify([...s])); } catch {} };

  const css = `
#recipyDlg{width:min(520px,96vw);max-height:88vh;padding:0;border:1px solid var(--line);background:var(--bg);color:var(--fg);border-radius:28px;overflow:hidden}
.rcp-wrap{display:flex;flex-direction:column;max-height:88vh}
.rcp-top{display:flex;align-items:center;justify-content:space-between;padding:16px 18px 10px;border-bottom:1px solid var(--line)}
.rcp-top h2{margin:0;font-size:20px;font-weight:900;display:flex;align-items:center;gap:8px}
.rcp-x{border:0;background:var(--soft);color:var(--fg);width:34px;height:34px;border-radius:99px;font-weight:900;cursor:pointer}
.rcp-tabs{display:flex;gap:6px;padding:10px 14px;border-bottom:1px solid var(--line)}
.rcp-tabs button{flex:1;padding:9px 8px;border-radius:99px;border:1px solid var(--line);background:var(--soft);color:var(--fg);font-weight:800;font-size:14px;cursor:pointer}
.rcp-tabs button.on{background:var(--tinta);color:var(--papel);border-color:transparent}
.rcp-body{padding:14px;overflow-y:auto;display:flex;flex-direction:column;gap:10px}
.rcp-cats{flex:none;display:flex;gap:6px;overflow-x:auto;padding-bottom:2px;scrollbar-width:none}
.rcp-cats::-webkit-scrollbar{display:none}
.rcp-cats button{flex-shrink:0;padding:6px 12px;border-radius:99px;border:1px solid var(--line);background:var(--soft);color:var(--fg);font-size:14px;font-weight:800;cursor:pointer}
.rcp-cats button.on{background:var(--tinta);color:var(--papel);border-color:transparent}
.rcp-card{display:flex;align-items:center;gap:15px;padding:12px 0;min-height:92px;border-bottom:1px solid var(--line);cursor:pointer}.rcp-card.destaque{padding:12px 16px;border:0;border-radius:24px;background:var(--card)}
.rcp-agora{font-size:18px;font-weight:900;margin:8px 0 0}
.rcp-fav{flex:none;width:48px;height:48px;min-height:0;padding:0;border:0;background:none;color:var(--muted);font-size:25px;box-shadow:none}.rcp-fav[aria-pressed=true]{color:#e79400}
.rcp-meta{font-size:14px;opacity:.85;display:flex;gap:10px;flex-wrap:wrap}
.rcp-inp{width:100%;box-sizing:border-box;padding:11px 13px;border-radius:14px;border:1px solid var(--line);background:var(--bg);color:var(--fg);font:inherit;font-size:14px}
.rcp-btn{padding:10px 13px;border-radius:99px;border:0;min-height:48px;background:var(--tinta);color:var(--papel);font-weight:900;cursor:pointer;font-size:14px}
.rcp-btn.sec{background:var(--soft);color:var(--fg);border:1px solid var(--line)}
.rcp-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.rcp-item{display:flex;align-items:center;gap:10px;padding:9px 12px;border-radius:14px;background:var(--soft);border:1px solid var(--line);font-size:13px;cursor:pointer}
.rcp-item.ok{opacity:.55;text-decoration:line-through}
.rcp-step{padding:12px 14px;border-radius:16px;background:var(--soft);border:1px solid var(--line);font-size:14px;line-height:1.45}
.rcp-step b{color:var(--orange);margin-right:6px}
.rcp-timer{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:10px 14px;border-radius:16px;background:var(--soft);border:1px solid var(--line)}
`;
  document.head.append(Object.assign(document.createElement("style"), { id: "recipy-style", textContent: css }));

  let dlg = null, aba = "lista", busca = "", cat = "Todas", aberta = null, escala = 1;
  let timerSec = 0, timerId = null;

  function formataT(s) { const m = Math.floor(s / 60), r = s % 60; return `${String(m).padStart(2, "0")}:${String(r).padStart(2, "0")}`; }
  function iniciaTimer(min) {
    clearInterval(timerId); timerSec = min * 60;
    const tick = () => {
      const el = dlg?.querySelector("#rcpTVal");
      if (el) el.textContent = formataT(timerSec);
      if (timerSec <= 0) {
        clearInterval(timerId); timerId = null;
        if (navigator.vibrate) try { navigator.vibrate([200, 100, 200, 100, 300]); } catch {}
        if (typeof toast === "function") toast("⏰ Timer do Recipy finalizado!");
      } else timerSec--;
    };
    tick(); timerId = setInterval(tick, 1000);
  }

  function render() {
    if (!dlg) return;
    const receitas = loadR(), compras = loadL(), favs = loadF();
    const pend = compras.filter(x => !x.ok).length;
    const body = dlg.querySelector(".rcp-body");
    dlg.querySelectorAll(".rcp-tabs button").forEach(b => {
      b.classList.toggle("on", b.dataset.aba === aba);
      if (b.dataset.aba === "compras") b.textContent = pend ? `🛒 Compras (${pend})` : "🛒 Compras";
    });

    if (aberta) {
      const r = receitas.find(x => x.id === aberta);
      if (!r) { aberta = null; return render(); }
      const kcal = Math.round(r.kcal * escala), prot = Math.round(r.prot * escala), isCustom = !PADRAO.some(p => p.id === r.id);
      body.innerHTML = `
        <div class="rcp-row" style="justify-content:space-between">
          <button type="button" class="rcp-btn sec" id="rcpVolta">← Voltar</button>
          <div class="rcp-row">${[1, 2, 3].map(n => `<button type="button" class="rcp-btn ${escala === n ? "" : "sec"}" data-esc="${n}">${n}x</button>`).join("")}</div>
        </div>
        ${self.FOTOP.prato(r.nome, "gr")}<h3 style="margin:4px 0 0;font-size:24px;font-weight:900;line-height:1.15;text-align:center">${r.nome}</h3>
        <div class="rcp-meta"><span>⏱️ ${r.tempo}</span><span>🔥 ${kcal} kcal</span><span>💪 ${prot}g proteína</span><span>🍽️ ${escala} porção(ões)</span></div>
        <div class="rcp-row">
          <button type="button" class="rcp-btn" id="rcpRegDieta">🍽️ Registrar na dieta</button>
          <button type="button" class="rcp-btn sec" id="rcpAddLista">🛒 Compras</button>
          <button type="button" class="rcp-btn sec" id="rcpCopiar">📋 Copiar</button>
          ${isCustom ? `<button type="button" class="rcp-btn sec" id="rcpDel">🗑️</button>` : ""}
        </div>
        <div class="rcp-timer">
          <b id="rcpTVal" style="font-variant-numeric:tabular-nums">⏱️ ${timerSec ? formataT(timerSec) : "00:00"}</b>
          <div class="rcp-row">
            ${[5, 10, 15].map(m => `<button type="button" class="rcp-btn sec" data-tmin="${m}">${m}m</button>`).join("")}
          </div>
        </div>
        <b style="font-size:13px;margin-top:4px">Ingredientes (toque para riscar)</b>
        ${r.ing.map(i => `<div class="rcp-item" onclick="this.classList.toggle('ok')"><span>☐</span><span>${escala > 1 ? escala + "x · " : ""}${i}</span></div>`).join("")}
        <b style="font-size:13px;margin-top:6px">Modo Cozinha (Passo a Passo)</b>
        ${r.passos.map((p, idx) => `<div class="rcp-step"><b>${idx + 1}.</b>${p}</div>`).join("")}
      `;
      body.querySelector("#rcpVolta").onclick = () => { aberta = null; escala = 1; render(); };
      body.querySelectorAll("[data-esc]").forEach(b => b.onclick = () => { escala = Number(b.dataset.esc); render(); });
      body.querySelectorAll("[data-tmin]").forEach(b => b.onclick = () => iniciaTimer(Number(b.dataset.tmin)));
      body.querySelector("#rcpAddLista").onclick = () => {
        const l = loadL(); r.ing.forEach(txt => l.push({ txt: `${txt} (${r.nome})`, ok: false })); saveL(l);
        if (typeof toast === "function") toast("Ingredientes enviados para a lista!");
        render();
      };
      body.querySelector("#rcpCopiar").onclick = () => {
        const txt = `📖 ${r.nome}\n🔥 ${kcal} kcal | 💪 ${prot}g prot | ⏱️ ${r.tempo}\n\nIngredientes:\n- ${r.ing.join("\n- ")}\n\nModo de preparo:\n${r.passos.map((p, i) => `${i + 1}. ${p}`).join("\n")}`;
        navigator.clipboard?.writeText(txt).catch(() => {});
        if (typeof toast === "function") toast("Receita copiada para colar no WhatsApp!");
      };
      const del = body.querySelector("#rcpDel");
      if (del) del.onclick = () => { saveR(loadR().filter(x => x.id !== r.id)); aberta = null; render(); };
      body.querySelector("#rcpRegDieta").onclick = () => {
        const inp = document.querySelector("#reg input"), send = document.querySelector("#reg #send");
        if (inp) { inp.value = `${r.nome} ${kcal}kcal ${prot}g prot`; if (send) send.click(); }
        const z = typeof zecaVivo === "function" ? zecaVivo() : null;
        if (z?.fig) { z.fig.pula(760, 12); try { z.fig.come("🍽️", false, 3200); } catch {} }
        self.Z48?.faiscas?.(innerWidth / 2, innerHeight * .4, "#5ef08a", 10);
        if (typeof toast === "function") toast(`Registrado: ${r.nome} (${kcal} kcal)`);
        dlg.close();
      };
      return;
    }

    if (aba === "lista") {
      const h = new Date().getHours();
      const catHora = h < 11 ? "Café" : h < 15 ? "Almoço" : h < 18 ? "Lanche" : "Doce Fit";
      const sug = receitas.find(r => r.cat === catHora) || receitas[0];
      const termos = busca.toLowerCase().split(/\s+/).filter(Boolean);
      const filt = receitas.filter(r => {
        if (cat === "Favoritas" && !favs.has(r.id)) return false;
        if (cat !== "Todas" && cat !== "Favoritas" && r.cat !== cat) return false;
        if (!termos.length) return true;
        const hay = (r.nome + " " + r.cat + " " + r.ing.join(" ")).toLowerCase();
        return termos.every(t => hay.includes(t));
      }).sort((a, b) => (favs.has(b.id) ? 1 : 0) - (favs.has(a.id) ? 1 : 0));

      const cats = ["Todas", "Favoritas", "Café", "Almoço", "Lanche", "Doce Fit", "Minhas"];
      body.innerHTML = `
        <input class="rcp-inp" id="rcpBusca" placeholder="Buscar por nome ou ingredientes (ex: ovo banana)..." value="${busca.replace(/"/g, "&quot;")}">
        <div class="rcp-cats">${cats.map(c => `<button type="button" class="${cat === c ? "on" : ""}" data-cat="${c}">${c === "Favoritas" ? "⭐ Favoritas" : c}</button>`).join("")}</div>
        ${!busca && cat === "Todas" && sug ? `<b class="rcp-agora">Boa para agora</b><div class="rcp-card destaque" data-open="${sug.id}" role="button" tabindex="0">${self.FOTOP.linha(sug.nome, sug.kcal, parseInt(sug.tempo))}</div><b class="rcp-agora">Todas as receitas</b>` : ""}
        ${filt.map(r => `
          <div class="rcp-card" data-open="${r.id}" role="button" tabindex="0">
            ${self.FOTOP.linha(r.nome, r.kcal, parseInt(r.tempo))}
            <button type="button" class="rcp-fav" data-fav="${r.id}" aria-label="${favs.has(r.id) ? "Tirar das favoritas" : "Guardar nas favoritas"}" aria-pressed="${favs.has(r.id)}">${favs.has(r.id) ? "★" : "☆"}</button>
          </div>
        `).join("") || `<div style="text-align:center;opacity:.7;padding:18px">Nenhuma receita encontrada.</div>`}
      `;
      const bInp = body.querySelector("#rcpBusca");
      bInp.oninput = e => { busca = e.target.value; render(); const el = dlg.querySelector("#rcpBusca"); if (el) { el.focus(); el.setSelectionRange(busca.length, busca.length); } };
      body.querySelectorAll("[data-cat]").forEach(b => b.onclick = () => { cat = b.dataset.cat; render(); });
      body.querySelectorAll("[data-fav]").forEach(b => b.onclick = e => {
        e.stopPropagation();
        const f = loadF(); f.has(b.dataset.fav) ? f.delete(b.dataset.fav) : f.add(b.dataset.fav); saveF(f); render();
      });
      body.querySelectorAll("[data-open]").forEach(c => { c.onclick = () => { aberta = c.dataset.open; escala = 1; render(); body.scrollTop = 0; }; c.onkeydown = e => { if (e.key === "Enter" && e.target === c) c.onclick(); }; });
    } else if (aba === "nova") {
      body.innerHTML = `
        <input class="rcp-inp" id="rcpLink" placeholder="Link do Instagram, TikTok, YouTube ou site (opcional)">
        <input class="rcp-inp" id="rcpNome" placeholder="Nome da receita (ex: Bolo de Banana Fit)">
        <div class="rcp-row">
          <input class="rcp-inp" id="rcpKcal" type="number" placeholder="Kcal" style="flex:1">
          <input class="rcp-inp" id="rcpProt" type="number" placeholder="Proteína (g)" style="flex:1">
          <input class="rcp-inp" id="rcpTempo" placeholder="Tempo (15 min)" style="flex:1">
        </div>
        <textarea class="rcp-inp" id="rcpIng" rows="3" placeholder="Ingredientes (1 por linha)"></textarea>
        <textarea class="rcp-inp" id="rcpPas" rows="3" placeholder="Passo a passo (1 por linha)"></textarea>
        <button type="button" class="rcp-btn" id="rcpSalva">💾 Salvar no Recipy</button>
      `;
      body.querySelector("#rcpSalva").onclick = () => {
        const nome = body.querySelector("#rcpNome").value.trim() || "Receita Importada";
        const ing = body.querySelector("#rcpIng").value.split("\n").map(s => s.trim()).filter(Boolean);
        const passos = body.querySelector("#rcpPas").value.split("\n").map(s => s.trim()).filter(Boolean);
        const nova = {
          id: "r" + Date.now(), nome, cat: "Minhas",
          tempo: body.querySelector("#rcpTempo").value.trim() || "15 min",
          kcal: Number(body.querySelector("#rcpKcal").value) || 350,
          prot: Number(body.querySelector("#rcpProt").value) || 25,
          ing: ing.length ? ing : ["Ingredientes a gosto"],
          passos: passos.length ? passos : ["Prepare seguindo a receita salva."]
        };
        const l = loadR(); l.unshift(nova); saveR(l);
        if (typeof toast === "function") toast("Receita salva no Recipy!");
        aba = "lista"; aberta = nova.id; render();
      };
    } else if (aba === "compras") {
      body.innerHTML = `
        <div class="rcp-row">
          <input class="rcp-inp" id="rcpNovoItem" placeholder="Adicionar item à lista..." style="flex:1">
          <button type="button" class="rcp-btn" id="rcpAddItem">+</button>
        </div>
        ${compras.map((it, i) => `<div class="rcp-item ${it.ok ? "ok" : ""}" data-ci="${i}"><span>${it.ok ? "✅" : "☐"}</span><span style="flex:1">${it.txt}</span></div>`).join("") || `<div style="text-align:center;opacity:.7;padding:18px">Lista vazia. Abra uma receita e toque em "🛒 Compras"!</div>`}
        ${compras.length ? `<button type="button" class="rcp-btn sec" id="rcpLimpa">🗑️ Limpar itens marcados</button>` : ""}
      `;
      body.querySelector("#rcpAddItem").onclick = () => {
        const v = body.querySelector("#rcpNovoItem").value.trim(); if (!v) return;
        const l = loadL(); l.push({ txt: v, ok: false }); saveL(l); render();
      };
      body.querySelectorAll("[data-ci]").forEach(el => el.onclick = () => {
        const l = loadL(), i = Number(el.dataset.ci);
        if (l[i]) { l[i].ok = !l[i].ok; saveL(l); render(); }
      });
      const limp = body.querySelector("#rcpLimpa");
      if (limp) limp.onclick = () => { saveL(loadL().filter(x => !x.ok)); render(); };
    }
  }

  function abre() {
    if (!dlg) {
      dlg = document.createElement("dialog");
      dlg.id = "recipyDlg";
      dlg.innerHTML = `
        <div class="rcp-wrap">
          <div class="rcp-top"><h2>📖 Recipy</h2><button type="button" class="rcp-x" id="rcpFechar">✕</button></div>
          <div class="rcp-tabs">
            <button type="button" data-aba="lista">📚 Receitas</button>
            <button type="button" data-aba="nova">➕ Importar</button>
            <button type="button" data-aba="compras">🛒 Compras</button>
          </div>
          <div class="rcp-body"></div>
        </div>
      `;
      document.body.appendChild(dlg);
      dlg.querySelector("#rcpFechar").onclick = () => dlg.close();
      dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
      dlg.querySelectorAll(".rcp-tabs button").forEach(b => b.onclick = () => { aba = b.dataset.aba; aberta = null; render(); });
    }
    render();
    if (!dlg.open) dlg.showModal();
  }

  self.RECIPY = { abre };
})();
