/* ---------- Zeca v65 · Onboarding Play Store com Apresentação Temática por Personagem ----------
 * 1. Palco cinemático exclusivo para cada animal (Macaco, Panda Kung Fu, Leão Rei da Savana, Coala)
 *    com fundo temático, apresentação animada ao vivo, golpes/ações exclusivas e nome personalizado
 * 2. Objetivo e Perfil
 * 3. Metas Diárias Calculadas + Visual Inicial */
(() => {
  const KEY_DONE = "zeca_onboard_v65";

  const SHOWCASE = {
    macaco: {
      badge: "🌿 SELVA & ACROBACIA",
      bg: "radial-gradient(circle at 50% 35%, rgba(88,204,2,.45), rgba(16,64,28,.95) 68%, #091d10 100%)",
      border: "#58CC02",
      accent: "#89E219",
      tagline: "Ágil, divertido e cheio de energia da selva!",
      moves: [
        { id: "bater_peito", label: "🦍 Bater Peito" },
        { id: "cipo_selva",  label: "🌿 Cipó" },
        { id: "chuva_banana",label: "🍌 Bananas" },
        { id: "salto_galho", label: "🌳 Salto" }
      ]
    },
    panda: {
      badge: "🥋 MESTRE DO KUNG FU",
      bg: "radial-gradient(circle at 50% 35%, rgba(250,204,21,.34), rgba(22,52,44,.95) 68%, #0a1816 100%)",
      border: "#FACC15",
      accent: "#FDE047",
      tagline: "Inspirado no Kung Fu: forte, zen e mestre do bambu!",
      moves: [
        { id: "kung_fu_panda",  label: "🥋 Kung Fu" },
        { id: "chute_bambu",    label: "🐉 Chute Dragão" },
        { id: "mastigar_bambu", label: "🎋 Bambu" },
        { id: "panda_zen",      label: "☯️ Mestre Zen" }
      ]
    },
    leao: {
      badge: "👑 O REI DA SAVANA",
      bg: "radial-gradient(circle at 50% 32%, rgba(251,146,60,.52), rgba(124,45,18,.94) 68%, #230d06 100%)",
      border: "#F59E0B",
      accent: "#FCD34D",
      tagline: "Majestoso como o Rei Leão: coragem e força nos treinos!",
      moves: [
        { id: "rugido_rei",   label: "🦁 Rugido" },
        { id: "sacudir_juba", label: "✨ Juba" },
        { id: "salto_savana", label: "⚡ Salto" },
        { id: "leao_coroa",   label: "👑 Rei" }
      ]
    },
    coala: {
      badge: "🍃 GUARDIÃO DO EUCALIPTO",
      bg: "radial-gradient(circle at 50% 35%, rgba(56,189,248,.34), rgba(22,58,68,.95) 68%, #0a1c22 100%)",
      border: "#38BDF8",
      accent: "#7DD3FC",
      tagline: "Fofo, tranquilo e parceiro fiel da sua rotina saudável!",
      moves: [
        { id: "abracar_tronco", label: "🐨 Abraço" },
        { id: "mastigar_folha", label: "🌿 Eucalipto" },
        { id: "coala_zen",      label: "🧘 Zen" },
        { id: "coala_coracao",  label: "💙 Carinho" }
      ]
    }
  };
  const ORDER = ["macaco", "panda", "leao", "coala"];

  const css = document.createElement("style");
  css.textContent = `
    #zecaOnboard{position:fixed;inset:0;z-index:9999;background:#0b1511;color:#e8f4ec;display:flex;flex-direction:column;font-family:Nunito,system-ui,sans-serif;overflow-y:auto;-webkit-overflow-scrolling:touch}
    #zecaOnboard[hidden]{display:none}
    .zob-in{width:100%;max-width:460px;margin:0 auto;padding:calc(16px + env(safe-area-inset-top)) 16px calc(22px + env(safe-area-inset-bottom));display:flex;flex-direction:column;min-height:100%;gap:12px}
    .zob-bar{display:flex;align-items:center;gap:10px}
    .zob-track{flex:1;height:9px;background:#1f322a;border-radius:99px;overflow:hidden}
    .zob-fill{height:100%;background:linear-gradient(90deg,#58CC02,#89E219);border-radius:99px;transition:width .3s ease}
    .zob-skip{background:none;border:none;color:#94b8a5;font-size:13px;font-weight:700;padding:6px 8px;cursor:pointer}
    .zob-title{font-size:23px;font-weight:900;margin:0;line-height:1.18;text-align:center}
    .zob-sub{font-size:13.5px;color:#b2cec0;text-align:center;margin:0}
    .zob-stage{position:relative;border-radius:26px;border:2px solid #58CC02;padding:12px 12px 14px;display:flex;flex-direction:column;align-items:center;gap:6px;overflow:hidden;box-shadow:0 14px 34px rgba(0,0,0,.45)}
    .zob-badge{font-size:11px;font-weight:900;letter-spacing:.08em;padding:4px 12px;border-radius:99px;background:rgba(0,0,0,.38);border:1px solid rgba(255,255,255,.18)}
    .zob-stage-row{display:flex;align-items:center;justify-content:space-between;width:100%;gap:4px}
    .zob-nav{width:38px;height:38px;border-radius:50%;border:1px solid rgba(255,255,255,.22);background:rgba(0,0,0,.35);color:#fff;font-size:20px;font-weight:900;cursor:pointer;flex:0 0 auto}
    .zob-stage canvas{width:205px;height:215px;display:block}
    .zob-moves{display:flex;gap:6px;flex-wrap:wrap;justify-content:center;width:100%}
    .zob-move{background:rgba(0,0,0,.36);border:1px solid rgba(255,255,255,.2);color:#fff;border-radius:99px;padding:6px 11px;font:800 12px Nunito,sans-serif;cursor:pointer}
    .zob-move:active{transform:scale(.95)}
    .zob-tabs{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
    .zob-tab{background:#15241e;border:2px solid #283f35;border-radius:16px;padding:9px 4px;display:flex;flex-direction:column;align-items:center;gap:2px;color:#e8f4ec;cursor:pointer;font:800 12px Nunito,sans-serif}
    .zob-tab span{font-size:22px}
    .zob-tab.on{border-color:#58CC02;background:#193424;box-shadow:0 0 0 2px rgba(88,204,2,.25)}
    .zob-hero{display:flex;justify-content:center;align-items:center;height:156px;margin:4px 0}
    .zob-hero canvas{width:150px;height:156px}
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
    .zob-foot{margin-top:auto;display:flex;gap:10px;padding-top:6px}
    .zob-btn{flex:1;padding:14px;border-radius:16px;border:none;font:900 16px Nunito,sans-serif;cursor:pointer}
    .zob-btn.pri{background:linear-gradient(180deg,#68E00B,#58CC02);color:#0b2400;box-shadow:0 4px 0 #3F9E00}
    .zob-btn.pri:active{transform:translateY(2px);box-shadow:0 2px 0 #3F9E00}
    .zob-btn.sec{flex:0 0 auto;padding:14px 18px;background:#1c2e26;color:#d6ebe0}
  `;
  document.head.appendChild(css);

  let root = null, step = 0, rafId = 0, liveItem = null, demoTimer = 0;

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
        self.ZECA_DUO.renderZeca(liveItem.cv, "oi", liveItem.st, now, { especie: S.especie, pele: "duo", roupa: S.roupa });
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
      body = `
        <h1 class="zob-title">Escolha seu companheiro</h1>
        <div class="zob-stage" style="background:${sc.bg};border-color:${sc.border}">
          <span class="zob-badge" style="color:${sc.accent}">${sc.badge}</span>
          <div class="zob-stage-row">
            <button type="button" class="zob-nav" id="zobPrev">‹</button>
            <canvas id="zobHeroCv"></canvas>
            <button type="button" class="zob-nav" id="zobNextSp">›</button>
          </div>
          <b style="font-size:20px">${meta[S.especie]?.emoji || "🐾"} ${meta[S.especie]?.label || S.especie}</b>
          <p class="zob-sub" style="color:#e6f6ec">${sc.tagline}</p>
          <div class="zob-moves">
            ${sc.moves.map(m => `<button type="button" class="zob-move" data-mv="${m.id}">${m.label}</button>`).join("")}
          </div>
        </div>
        <div class="zob-tabs">
          ${ORDER.map(k => `<button type="button" class="zob-tab ${S.especie === k ? "on" : ""}" data-sp="${k}"><span>${meta[k]?.emoji || "🐾"}</span>${meta[k]?.label || k}</button>`).join("")}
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
        <div class="zob-hero"><canvas id="zobFinalCv"></canvas></div>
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
      let mvIdx = 0;
      self.ZECA_DUO?.triggerAct?.(st, sc.moves[0].id, 2.8);
      liveItem = { cv, st };
      startLoop();
      demoTimer = setInterval(() => {
        mvIdx = (mvIdx + 1) % sc.moves.length;
        self.ZECA_DUO?.triggerAct?.(st, sc.moves[mvIdx].id, 2.8);
      }, 3400);

      const pickSp = sp => { S.especie = sp; S.nome = meta[sp]?.defNome || "Zeca"; renderStep(); };
      root.querySelector("#zobPrev").onclick = () => pickSp(ORDER[(ORDER.indexOf(S.especie) + ORDER.length - 1) % ORDER.length]);
      root.querySelector("#zobNextSp").onclick = () => pickSp(ORDER[(ORDER.indexOf(S.especie) + 1) % ORDER.length]);
      root.querySelectorAll("[data-sp]").forEach(b => b.onclick = () => pickSp(b.dataset.sp));
      root.querySelectorAll("[data-mv]").forEach(b => b.onclick = () => {
        self.ZECA_DUO?.triggerAct?.(st, b.dataset.mv, 2.8);
      });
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
