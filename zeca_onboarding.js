/* ---------- Zeca v66 · Seleção de Personagem Estilo Play Store (Poster + Apresentação ao Vivo) ----------
 * 1. Palco cinemático com cenário animado exclusivo de cada mundo (Selva, Dojo Kung Fu, Savana Rei Leão,
 *    Floresta de Eucalipto), barra de apresentação contínua (reel de golpes) + 4 cartões com imagem oficial
 * 2. Objetivo e Perfil
 * 3. Metas Diárias Calculadas + Visual Inicial */
(() => {
  const KEY_DONE = "zeca_onboard_v66";

  const SHOWCASE = {
    macaco: {
      badge: "🌿 SELVA & ACROBACIA",
      title: "Zeca, o Macaco",
      border: "#58CC02",
      accent: "#89E219",
      tagline: "Ágil, brincalhão e cheio de energia da selva!",
      moves: [
        { id: "bater_peito", label: "🦍 Peito" },
        { id: "cipo", label: "🌿 Cipó" },
        { id: "malabares", label: "🍌 Bananas" },
        { id: "comemorar", label: "🎉 Salto" }
      ]
    },
    panda: {
      badge: "🥋 MESTRE DO KUNG FU",
      title: "Pipo, o Panda",
      border: "#FACC15",
      accent: "#FDE047",
      tagline: "Mestre das artes marciais, do bambu e do foco!",
      moves: [
        { id: "kungfu", label: "🥋 Kung fu" },
        { id: "bastao", label: "🎋 Bastão" },
        { id: "comer", label: "🥟 Comer" },
        { id: "danca", label: "💃 Dança" }
      ]
    },
    leao: {
      badge: "👑 O REI DA SAVANA",
      title: "Léo, o Leão",
      border: "#F59E0B",
      accent: "#FCD34D",
      tagline: "Corajoso, majestoso e imbatível nos treinos!",
      moves: [
        { id: "rugir", label: "🦁 Rugido" },
        { id: "coroa", label: "👑 Coroa" },
        { id: "juba", label: "✨ Juba" },
        { id: "comemorar", label: "🎉 Salto" }
      ]
    },
    coala: {
      badge: "🍃 GUARDIÃO DO EUCALIPTO",
      title: "Kiko, o Coala",
      border: "#38BDF8",
      accent: "#7DD3FC",
      tagline: "Carinhoso, calmo e parceiro fiel da sua rotina!",
      moves: [
        { id: "galho", label: "🌳 Galho" },
        { id: "orelhas", label: "💨 Orelhas" },
        { id: "dormir", label: "😴 Soneca" },
        { id: "abraco", label: "🤗 Abraço" }
      ]
    }
  };
  const ORDER = ["macaco", "panda", "leao", "coala"];

  const css = document.createElement("style");
  css.textContent = `
    #zecaOnboard{position:fixed;inset:0;z-index:9999;background:#0b1511;color:#e8f4ec;display:flex;flex-direction:column;font-family:Nunito,system-ui,sans-serif;overflow-y:auto;-webkit-overflow-scrolling:touch}
    #zecaOnboard[hidden]{display:none}
    .zob-in{width:100%;max-width:460px;margin:0 auto;padding:calc(14px + env(safe-area-inset-top)) 14px calc(20px + env(safe-area-inset-bottom));display:flex;flex-direction:column;min-height:100%;gap:10px}
    .zob-bar{display:flex;align-items:center;gap:10px}
    .zob-track{flex:1;height:8px;background:#1f322a;border-radius:99px;overflow:hidden}
    .zob-fill{height:100%;background:linear-gradient(90deg,#58CC02,#89E219);border-radius:99px;transition:width .3s ease}
    .zob-skip{background:none;border:none;color:#94b8a5;font-size:13px;font-weight:700;padding:4px 8px;cursor:pointer}
    .zob-title{font-size:22px;font-weight:900;margin:0;line-height:1.15;text-align:center}
    .zob-sub{font-size:13px;color:#b2cec0;text-align:center;margin:0}
    .zob-trailer{position:relative;border-radius:24px;border:2.5px solid #58CC02;overflow:hidden;box-shadow:0 16px 36px rgba(0,0,0,.5);background:#0c1c14}
    .zob-canvas-wrap{position:relative;width:100%;height:252px}
    .zob-canvas-wrap canvas{width:100%;height:100%;display:block}
    .zob-top-hud{position:absolute;top:10px;left:10px;right:10px;display:flex;align-items:center;justify-content:space-between;pointer-events:none}
    .zob-badge{font-size:10.5px;font-weight:900;letter-spacing:.08em;padding:4px 10px;border-radius:99px;background:rgba(0,0,0,.52);backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.2)}
    .zob-now{font-size:11px;font-weight:800;padding:4px 10px;border-radius:99px;background:rgba(0,0,0,.52);color:#fff}
    .zob-nav{position:absolute;top:50%;transform:translateY(-50%);width:36px;height:36px;padding:0;display:flex;align-items:center;justify-content:center;border-radius:50%;border:1px solid rgba(255,255,255,.28);background:rgba(0,0,0,.46);color:#fff;font-size:22px;line-height:1;font-weight:900;cursor:pointer;z-index:2}
    .zob-nav.l{left:8px}.zob-nav.r{right:8px}
    .zob-reel-bars{position:absolute;bottom:8px;left:12px;right:12px;display:grid;grid-template-columns:repeat(4,1fr);gap:5px}
    .zob-reel-seg{height:4px;border-radius:99px;background:rgba(255,255,255,.25);overflow:hidden}
    .zob-reel-seg i{display:block;height:100%;width:0;background:#fff;border-radius:99px;transition:width .25s linear}
    .zob-reel-seg.done i{width:100%}.zob-reel-seg.cur i{width:100%;background:#89E219}
    .zob-panel{padding:10px 12px 12px;background:rgba(10,20,15,.92);display:flex;flex-direction:column;gap:8px;align-items:center}
    .zob-moves{display:grid;grid-template-columns:repeat(4,1fr);gap:6px;width:100%}
    .zob-move{background:#182b22;border:1px solid #2b473a;color:#e8f4ec;border-radius:12px;padding:7px 4px;font:800 11px Nunito,sans-serif;cursor:pointer;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
    .zob-move.on{border-color:#89E219;background:#214228;color:#fff}
    .zob-cards{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
    .zob-card{background:#15241e;border:2.5px solid #263d33;border-radius:18px;padding:5px 5px 7px;display:flex;flex-direction:column;align-items:center;gap:4px;color:#e8f4ec;cursor:pointer;font:800 12px Nunito,sans-serif;transition:transform .12s,border-color .15s}
    .zob-card:active{transform:scale(.95)}
    .zob-card.on{border-color:#58CC02;background:#1a3824;box-shadow:0 0 0 2px rgba(88,204,2,.28)}
    .zob-card canvas{width:100%;aspect-ratio:1/1;border-radius:13px;object-fit:cover;display:block}
    .zob-hero{display:flex;justify-content:center;align-items:center;height:165px;border-radius:22px;overflow:hidden;border:2px solid #58CC02}
    .zob-hero canvas{width:100%;height:100%;display:block}
    .zob-goals{display:grid;gap:8px}
    .zob-goal{background:#15241e;border:2px solid #283f35;border-radius:16px;padding:12px 14px;display:flex;align-items:center;gap:12px;cursor:pointer;text-align:left;color:#e8f4ec}
    .zob-goal.on{border-color:#58CC02;background:#193424}
    .zob-goal span{font-size:24px}
    .zob-goal b{display:block;font-size:15px}
    .zob-goal small{font-size:12px;color:#9cc2af}
    .zob-form{display:grid;grid-template-columns:1fr 1fr;gap:10px}
    .zob-field{display:flex;flex-direction:column;gap:4px}
    .zob-field.full{grid-column:1/-1}
    .zob-field label{font-size:12px;color:#9cc2af;margin:0}
    .zob-field input,.zob-field select{background:#15241e;border:1.5px solid #2c463b;border-radius:12px;padding:10px 12px;color:#fff;font:700 15px Nunito,sans-serif;width:100%}
    .zob-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
    .zob-stat{background:#15241e;border:1.5px solid #283f35;border-radius:16px;padding:12px 8px;text-align:center}
    .zob-stat b{display:block;font-size:20px;color:#89E219}
    .zob-stat small{font-size:11px;color:#9cc2af}
    .zob-chips{display:grid;grid-template-columns:1fr 1fr;gap:8px}
    .zob-chip{background:#15241e;border:2px solid #283f35;border-radius:14px;padding:10px;color:#e8f4ec;font-weight:700;cursor:pointer}
    .zob-chip.on{border-color:#58CC02;background:#193424}
    .zob-foot{margin-top:auto;display:flex;gap:10px;padding-top:4px}
    .zob-btn{flex:1;padding:14px;border-radius:16px;border:none;font:900 16px Nunito,sans-serif;cursor:pointer}
    .zob-btn.pri{background:linear-gradient(180deg,#68E00B,#58CC02);color:#0b2400;box-shadow:0 4px 0 #3F9E00}
    .zob-btn.pri:active{transform:translateY(2px);box-shadow:0 2px 0 #3F9E00}
    .zob-btn.sec{flex:0 0 auto;padding:14px 18px;background:#1c2e26;color:#d6ebe0}
  `;
  document.head.appendChild(css);

  let root = null, step = 0, rafId = 0, liveItem = null, demoTimer = 0, curMoveIdx = 0;

  const getInitialState = () => {
    const cfg = self.ZECA_DUO?.loadCfg?.() || { especie: "macaco", nome: "Zeca", roupa: "cachecol" };
    let perfil = {};
    try { perfil = JSON.parse(localStorage.getItem("dieta2:perfil") || "{}"); } catch {}
    const sp = ORDER.includes(cfg.especie) ? cfg.especie : "macaco";
    return {
      especie: sp,
      nome: cfg.nome || "Zeca",
      roupa: cfg.roupa || "cachecol",
      obj: String(perfil.obj ?? -400),
      peso: Number(perfil.peso) || 75,
      altura: Number(perfil.altura) || 175,
      idade: Number(perfil.idade) || 26,
      sexo: perfil.sexo || "m",
      ativ: String(perfil.ativ || "1.55")
    };
  };

  let S = getInitialState();

  function calcGoals() {
    const tmb = 10 * S.peso + 6.25 * S.altura - 5 * S.idade + (S.sexo === "m" ? 5 : -161);
    return {
      k: Math.max(1200, Math.round((tmb * Number(S.ativ) + Number(S.obj)) / 50) * 50),
      p: Math.max(60, Math.round(S.peso * 2)),
      w: Math.max(1500, Math.round(S.peso * 35))
    };
  }

  function stopLoop() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    if (demoTimer) { clearInterval(demoTimer); demoTimer = 0; }
    liveItem = null;
  }

  function startLoop() {
    if (rafId) cancelAnimationFrame(rafId);
    const tick = now => {
      if (!root || root.hidden || !liveItem) { rafId = 0; return; }
      if (liveItem.cv.isConnected && self.ZECA_DUO?.renderZeca) {
        self.ZECA_DUO.renderZeca(liveItem.cv, "oi", liveItem.st, now, { especie: S.especie, pele: "duo", roupa: S.roupa, sceneBg: true, forma: { g: .45, muscle: 0, chubby: 0 } });
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
  }

  function finish(skip = false) {
    stopLoop();
    if (!skip) {
      const cfg = self.ZECA_DUO?.loadCfg?.() || {};
      cfg.especie = S.especie;
      cfg.nome = (S.nome || "").trim() || self.ZECA_DUO?.SPECIES_META?.[S.especie]?.defNome || "Zeca";
      cfg.pele = "duo";
      cfg.roupa = S.roupa;
      self.ZECA_DUO?.saveCfg?.(cfg);

      const p = { peso: String(S.peso), altura: String(S.altura), idade: String(S.idade), sexo: S.sexo, ativ: String(S.ativ), obj: String(S.obj) };
      const g = calcGoals();
      try {
        if (typeof save === "function") { save("perfil", p); save("metas", g); }
        else {
          localStorage.setItem("dieta2:perfil", JSON.stringify(p));
          localStorage.setItem("dieta2:metas", JSON.stringify(g));
        }
        if (typeof fillForms === "function") fillForms();
        if (typeof render === "function") render();
      } catch {}
    }
    try { localStorage.setItem(KEY_DONE, "1"); } catch {}
    if (root) root.hidden = true;
    if (!skip) self.ZECA_DUO?.mostra?.("festa", `Tudo pronto! Vamos evoluir juntos com ${S.nome}! 🎉`, "dir", 4600);
  }

  function renderStep() {
    if (!root) {
      root = document.createElement("div");
      root.id = "zecaOnboard";
      document.body.appendChild(root);
    }
    root.hidden = false;
    stopLoop();
    const pct = ((step + 1) / 3) * 100;
    const meta = self.ZECA_DUO?.SPECIES_META || {};
    const goals = calcGoals();
    const sc = SHOWCASE[S.especie] || SHOWCASE.macaco;

    let body = "";
    if (step === 0) {
      curMoveIdx = 0;
      body = `
        <h1 class="zob-title">Escolha seu companheiro</h1>
        <div class="zob-trailer" style="border-color:${sc.border}">
          <div class="zob-canvas-wrap">
            <canvas id="zobHeroCv"></canvas>
            <div class="zob-top-hud">
              <span class="zob-badge" style="color:${sc.accent}">${sc.badge}</span>
              <span class="zob-now" id="zobNow">${sc.moves[0].label}</span>
            </div>
            <button type="button" class="zob-nav l" id="zobPrev">‹</button>
            <button type="button" class="zob-nav r" id="zobNextSp">›</button>
            <div class="zob-reel-bars" id="zobBars">
              ${sc.moves.map((_, i) => `<span class="zob-reel-seg ${i === 0 ? "cur" : ""}"><i></i></span>`).join("")}
            </div>
          </div>
          <div class="zob-panel">
            <div style="text-align:center">
              <b style="font-size:18px;color:#fff">${sc.title}</b>
              <p class="zob-sub" style="margin-top:2px">${sc.tagline}</p>
            </div>
            <div class="zob-moves">
              ${sc.moves.map((m, i) => `<button type="button" class="zob-move ${i === 0 ? "on" : ""}" data-mv="${i}">${m.label}</button>`).join("")}
            </div>
          </div>
        </div>
        <div class="zob-cards">
          ${ORDER.map(k => `<button type="button" class="zob-card ${S.especie === k ? "on" : ""}" style="${S.especie === k ? `border-color:${SHOWCASE[k].border}` : ""}" data-sp="${k}">
            <canvas data-cartao="${k}"></canvas>
            <span>${meta[k]?.label || k}</span>
          </button>`).join("")}
        </div>
        <div class="zob-field full">
          <label>Nome do seu companheiro</label>
          <input id="zobNome" maxlength="18" value="${S.nome.replace(/"/g, "&quot;")}" placeholder="Ex: Zeca, Pipo, Léo, Kiko">
        </div>
      `;
    } else if (step === 1) {
      body = `
        <h1 class="zob-title">Qual é o seu objetivo?</h1>
        <p class="zob-sub">Vamos montar suas metas diárias sob medida.</p>
        <div class="zob-goals">
          ${[
            ["-400", "🔥", "Emagrecer", "Déficit saudável preservando massa magra"],
            ["0",    "⚖️", "Manter & Definir", "Equilíbrio diário de energia e saúde"],
            ["300",  "💪", "Ganhar Massa", "Superávit limpo para evoluir nos treinos"]
          ].map(([v, ic, t, d]) => `<button type="button" class="zob-goal ${S.obj === v ? "on" : ""}" data-obj="${v}"><span>${ic}</span><div><b>${t}</b><small>${d}</small></div></button>`).join("")}
        </div>
        <div class="zob-form">
          <div class="zob-field"><label>Peso (kg)</label><input id="zobPeso" type="number" min="30" max="250" step="0.5" value="${S.peso}"></div>
          <div class="zob-field"><label>Altura (cm)</label><input id="zobAlt" type="number" min="110" max="230" value="${S.altura}"></div>
          <div class="zob-field"><label>Idade</label><input id="zobIdade" type="number" min="14" max="99" value="${S.idade}"></div>
          <div class="zob-field"><label>Sexo</label><select id="zobSexo"><option value="m" ${S.sexo === "m" ? "selected" : ""}>Masculino</option><option value="f" ${S.sexo === "f" ? "selected" : ""}>Feminino</option></select></div>
          <div class="zob-field full"><label>Nível de Atividade</label><select id="zobAtiv">
            <option value="1.2" ${S.ativ === "1.2" ? "selected" : ""}>Sedentário</option>
            <option value="1.375" ${S.ativ === "1.375" ? "selected" : ""}>Leve (1-3x/sem)</option>
            <option value="1.55" ${S.ativ === "1.55" ? "selected" : ""}>Moderada (3-5x/sem)</option>
            <option value="1.725" ${S.ativ === "1.725" ? "selected" : ""}>Intensa (6-7x/sem)</option>
          </select></div>
        </div>
      `;
    } else {
      body = `
        <div class="zob-hero" style="border-color:${sc.border}"><canvas id="zobFinalCv"></canvas></div>
        <h1 class="zob-title">Tudo pronto com ${S.nome}! 🎉</h1>
        <p class="zob-sub">Suas metas diárias estão configuradas:</p>
        <div class="zob-stats">
          <div class="zob-stat"><b>${goals.k}</b><small>kcal / dia</small></div>
          <div class="zob-stat"><b>${goals.p}g</b><small>proteína</small></div>
          <div class="zob-stat"><b>${goals.w}ml</b><small>água / dia</small></div>
        </div>
        <b style="font-size:12px;color:#9cc2af;text-align:center;margin-top:4px">ESCOLHA O VISUAL INICIAL</b>
        <div class="zob-chips">
          ${[["cachecol", "🧣 Cachecol"], ["medalha", "🏅 Medalha #1"], ["capa", "🦸 Capa Herói"], ["regata", "🎽 Regata Fit"]].map(([k, l]) =>
            `<button type="button" class="zob-chip ${S.roupa === k ? "on" : ""}" data-rp="${k}">${l}</button>`
          ).join("")}
        </div>
      `;
    }

    root.innerHTML = `<div class="zob-in">
      <div class="zob-bar">
        <div class="zob-track"><div class="zob-fill" style="width:${pct}%"></div></div>
        <button type="button" class="zob-skip" id="zobSkip">Pular</button>
      </div>
      ${body}
      <div class="zob-foot">
        ${step > 0 ? `<button type="button" class="zob-btn sec" id="zobBack">←</button>` : ""}
        <button type="button" class="zob-btn pri" id="zobNext">${step === 2 ? "Começar 🚀" : "Continuar →"}</button>
      </div>
    </div>`;

    root.querySelector("#zobSkip").onclick = () => finish(true);
    const back = root.querySelector("#zobBack");
    if (back) back.onclick = () => { step--; renderStep(); };
    root.querySelector("#zobNext").onclick = () => {
      if (step === 0) {
        const inp = root.querySelector("#zobNome");
        if (inp) S.nome = inp.value.trim() || meta[S.especie]?.defNome || "Zeca";
      } else if (step === 1) {
        S.peso = Number(root.querySelector("#zobPeso")?.value) || 75;
        S.altura = Number(root.querySelector("#zobAlt")?.value) || 175;
        S.idade = Number(root.querySelector("#zobIdade")?.value) || 26;
        S.sexo = root.querySelector("#zobSexo")?.value || "m";
        S.ativ = root.querySelector("#zobAtiv")?.value || "1.55";
      }
      if (step < 2) { step++; renderStep(); }
      else finish(false);
    };

    if (step === 0) {
      const cv = root.querySelector("#zobHeroCv");
      const st = self.ZECA_DUO?.newState?.() || {};
      const playIdx = idx => {
        curMoveIdx = idx;
        const mv = sc.moves[idx];
        self.ZECA_DUO?.triggerAct?.(st, mv.id, 2.8);
        const nowEl = root.querySelector("#zobNow");
        if (nowEl) nowEl.textContent = mv.label;
        root.querySelectorAll("#zobBars .zob-reel-seg").forEach((s, i) => {
          s.classList.toggle("done", i < idx);
          s.classList.toggle("cur", i === idx);
        });
        root.querySelectorAll("[data-mv]").forEach((b, i) => b.classList.toggle("on", i === idx));
      };
      liveItem = { cv, st };
      startLoop();
      playIdx(0);
      demoTimer = setInterval(() => { if (!st.act) playIdx((curMoveIdx + 1) % sc.moves.length); }, 400);
      root.querySelectorAll("[data-cartao]").forEach(c => requestAnimationFrame(() => self.ZECA_DUO?.renderZeca(c, "oi", self.ZECA_DUO.newState(), performance.now(), { especie: c.dataset.cartao, pele: "duo", roupa: "cachecol", cabeca: "topete", oculos: "nenhum", sceneBg: true, zoom: 1.45, forma: { g: .45, muscle: 0, chubby: 0 } })));

      const pickSp = sp => { S.especie = sp; S.nome = meta[sp]?.defNome || "Zeca"; renderStep(); };
      root.querySelector("#zobPrev").onclick = () => pickSp(ORDER[(ORDER.indexOf(S.especie) + ORDER.length - 1) % ORDER.length]);
      root.querySelector("#zobNextSp").onclick = () => pickSp(ORDER[(ORDER.indexOf(S.especie) + 1) % ORDER.length]);
      root.querySelectorAll("[data-sp]").forEach(b => b.onclick = () => pickSp(b.dataset.sp));
      root.querySelectorAll("[data-mv]").forEach(b => b.onclick = () => playIdx(Number(b.dataset.mv) || 0));
    } else if (step === 1) {
      root.querySelectorAll("[data-obj]").forEach(b => b.onclick = () => {
        S.obj = b.dataset.obj;
        root.querySelectorAll("[data-obj]").forEach(x => x.classList.toggle("on", x === b));
      });
    } else if (step === 2) {
      const cv = root.querySelector("#zobFinalCv");
      const st = self.ZECA_DUO?.newState?.() || {};
      self.ZECA_DUO?.triggerAct?.(st, sc.moves[0].id, 3.0);
      liveItem = { cv, st };
      startLoop();
      root.querySelectorAll("[data-rp]").forEach(b => b.onclick = () => {
        S.roupa = b.dataset.rp;
        root.querySelectorAll("[data-rp]").forEach(x => x.classList.toggle("on", x === b));
      });
    }
  }

  function open(force = false) {
    if (!force && localStorage.getItem(KEY_DONE) === "1") return;
    S = getInitialState();
    step = 0;
    renderStep();
  }

  self.ZECA_ONBOARD = { open };

  const boot = () => {
    if (localStorage.getItem(KEY_DONE) !== "1") setTimeout(() => open(false), 300);
  };
  if (document.readyState !== "loading") boot();
  else document.addEventListener("DOMContentLoaded", boot);
})();
