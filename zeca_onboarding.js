/* ---------- Zeca v63 · Onboarding Play Store (Configuração do Zero) ----------
 * Fluxo guiado em 4 passos estilo Duolingo para novos usuários da Play Store:
 * 1. Boas-vindas com mascote vivo 60fps
 * 2. Escolha do Mascote (Macaco, Panda, Coala ou Lagartixa) com prévia 60fps ao vivo + nome
 * 3. Objetivo e Perfil (peso, altura, idade, sexo, atividade)
 * 4. Metas Calculadas + Estilo Inicial -> Salva tudo e entra no app! */
(() => {
  const KEY_DONE = "zeca_onboard_v63";

  const css = document.createElement("style");
  css.textContent = `
    #zecaOnboard{position:fixed;inset:0;z-index:9999;background:radial-gradient(600px 420px at 50% 12%,rgba(88,204,2,.22),transparent 70%),#0b1511;color:#e8f4ec;display:flex;flex-direction:column;font-family:Nunito,system-ui,sans-serif;overflow-y:auto;-webkit-overflow-scrolling:touch}
    #zecaOnboard[hidden]{display:none}
    .zob-in{width:100%;max-width:460px;margin:0 auto;padding:calc(18px + env(safe-area-inset-top)) 18px calc(24px + env(safe-area-inset-bottom));display:flex;flex-direction:column;min-height:100%;gap:14px}
    .zob-bar{display:flex;align-items:center;gap:10px}
    .zob-track{flex:1;height:10px;background:#1f322a;border-radius:99px;overflow:hidden}
    .zob-fill{height:100%;background:linear-gradient(90deg,#58CC02,#89E219);border-radius:99px;transition:width .3s ease}
    .zob-skip{background:none;border:none;color:#94b8a5;font-size:13px;font-weight:700;padding:6px 8px;cursor:pointer}
    .zob-title{font-size:24px;font-weight:900;margin:2px 0 0;line-height:1.2;text-align:center}
    .zob-sub{font-size:14px;color:#b2cec0;text-align:center;margin:0}
    .zob-hero{display:flex;justify-content:center;align-items:center;height:190px;margin:4px 0}
    .zob-hero canvas{width:180px;height:190px}
    .zob-pets{display:grid;grid-template-columns:1fr 1fr;gap:10px}
    .zob-pet{background:#15241e;border:2px solid #283f35;border-radius:20px;padding:10px 8px;display:flex;flex-direction:column;align-items:center;gap:4px;cursor:pointer;transition:transform .12s,border-color .15s,background .15s}
    .zob-pet:active{transform:scale(.97)}
    .zob-pet.on{border-color:#58CC02;background:#193424;box-shadow:0 0 0 3px rgba(88,204,2,.2)}
    .zob-pet canvas{width:110px;height:115px;pointer-events:none}
    .zob-pet b{font-size:15px}
    .zob-pet small{font-size:11px;color:#9cc2af;text-align:center;line-height:1.25}
    .zob-goals{display:grid;gap:8px}
    .zob-goal{background:#15241e;border:2px solid #283f35;border-radius:16px;padding:12px 14px;display:flex;align-items:center;gap:12px;cursor:pointer;text-align:left}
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
    .zob-foot{margin-top:auto;display:flex;gap:10px;padding-top:8px}
    .zob-btn{flex:1;padding:15px;border-radius:16px;border:none;font:900 16px Nunito,sans-serif;cursor:pointer}
    .zob-btn.pri{background:linear-gradient(180deg,#68E00B,#58CC02);color:#0b2400;box-shadow:0 4px 0 #3F9E00}
    .zob-btn.pri:active{transform:translateY(2px);box-shadow:0 2px 0 #3F9E00}
    .zob-btn.sec{flex:0 0 auto;padding:15px 18px;background:#1c2e26;color:#d6ebe0}
  `;
  document.head.appendChild(css);

  let root = null, step = 0, rafId = 0, liveCanvases = [];

  const getInitialState = () => {
    const cfg = self.ZECA_DUO?.loadCfg?.() || { especie: "macaco", nome: "Zeca", roupa: "cachecol" };
    let perfil = {};
    try { perfil = JSON.parse(localStorage.getItem("dieta2:perfil") || "{}"); } catch {}
    return {
      especie: cfg.especie || "macaco",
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
    liveCanvases = [];
  }

  function startLoop() {
    stopLoop();
    const tick = now => {
      if (!root || root.hidden) { rafId = 0; return; }
      for (const item of liveCanvases) {
        if (item.cv.isConnected && self.ZECA_DUO?.renderZeca) {
          self.ZECA_DUO.renderZeca(item.cv, "oi", item.st, now, { especie: item.sp, pele: "duo", roupa: item.roupa || S.roupa });
        }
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
    if (!skip) self.ZECA_DUO?.mostra?.("festa", `Tudo pronto! Vamos evoluir juntos com ${S.nome}! 🎉🔥`, "dir", 4600);
  }

  function renderStep() {
    if (!root) {
      root = document.createElement("div");
      root.id = "zecaOnboard";
      document.body.appendChild(root);
    }
    root.hidden = false;
    stopLoop();
    const pct = ((step + 1) / 4) * 100;
    const meta = self.ZECA_DUO?.SPECIES_META || {};
    const goals = calcGoals();

    let body = "";
    if (step === 0) {
      body = `
        <div class="zob-hero"><canvas id="zobHeroCv"></canvas></div>
        <h1 class="zob-title">Bem-vindo ao Zeca! 🚀</h1>
        <p class="zob-sub">Seu app de dieta, treino e evolução com mascotes animados a 60fps que crescem junto com você.</p>
        <div class="zob-goals" style="margin-top:6px">
          <div class="zob-goal on"><span>🐾</span><div><b>4 Mascotes Exclusivos</b><small>Macaco, Panda, Coala e Lagartixa — 112+ animações cada!</small></div></div>
          <div class="zob-goal on"><span>🥗</span><div><b>Dieta + Recipy + Treino</b><small>Metas inteligentes, receitas fit e evolução real do seu corpo.</small></div></div>
        </div>
      `;
    } else if (step === 1) {
      body = `
        <h1 class="zob-title">Escolha seu Mascote</h1>
        <p class="zob-sub">Todos evoluem com você e têm mais de 112 animações a 60fps!</p>
        <div class="zob-pets">
          ${["macaco", "panda", "coala", "lagartixa"].map(k => {
            const m = meta[k] || { label: k, emoji: "🐾", desc: "" };
            return `<button type="button" class="zob-pet ${S.especie === k ? "on" : ""}" data-sp="${k}">
              <canvas data-sp-cv="${k}"></canvas>
              <b>${m.emoji} ${m.label}</b>
              <small>${m.desc}</small>
            </button>`;
          }).join("")}
        </div>
        <div class="zob-field full">
          <label>Nome do seu mascote</label>
          <input id="zobNome" maxlength="18" value="${S.nome.replace(/"/g, "&quot;")}" placeholder="Ex: Zeca, Pipo, Kiko, Léo">
        </div>
      `;
    } else if (step === 2) {
      body = `
        <h1 class="zob-title">Qual é o seu objetivo?</h1>
        <p class="zob-sub">Vamos calcular suas metas diárias sob medida.</p>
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
        <div class="zob-hero" style="height:150px"><canvas id="zobFinalCv" style="width:145px;height:150px"></canvas></div>
        <h1 class="zob-title">Tudo pronto com ${S.nome}! 🎉</h1>
        <p class="zob-sub">Suas metas diárias calculadas automaticamente:</p>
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
        <button type="button" class="zob-btn pri" id="zobNext">${step === 3 ? "Entrar no App 🚀" : "Continuar →"}</button>
      </div>
    </div>`;

    root.querySelector("#zobSkip").onclick = () => finish(true);
    const back = root.querySelector("#zobBack");
    if (back) back.onclick = () => { step--; renderStep(); };
    root.querySelector("#zobNext").onclick = () => {
      if (step === 1) {
        const inp = root.querySelector("#zobNome");
        if (inp) S.nome = inp.value.trim() || meta[S.especie]?.defNome || "Zeca";
      } else if (step === 2) {
        S.peso = Number(root.querySelector("#zobPeso")?.value) || 75;
        S.altura = Number(root.querySelector("#zobAlt")?.value) || 175;
        S.idade = Number(root.querySelector("#zobIdade")?.value) || 26;
        S.sexo = root.querySelector("#zobSexo")?.value || "m";
        S.ativ = root.querySelector("#zobAtiv")?.value || "1.55";
      }
      if (step < 3) { step++; renderStep(); }
      else finish(false);
    };

    if (step === 0) {
      const cv = root.querySelector("#zobHeroCv");
      const st = self.ZECA_DUO?.newState?.() || {};
      self.ZECA_DUO?.triggerAct?.(st, "aceno", 3.0);
      liveCanvases = [{ cv, st, sp: S.especie }];
      startLoop();
    } else if (step === 1) {
      liveCanvases = [];
      root.querySelectorAll("[data-sp-cv]").forEach(cv => {
        const sp = cv.dataset.spCv;
        const st = self.ZECA_DUO?.newState?.() || {};
        const exc = { macaco: "bater_peito", panda: "mastigar_bambu", coala: "abracar_tronco", lagartixa: "lingua_rapida" };
        self.ZECA_DUO?.triggerAct?.(st, exc[sp] || "feliz", 3.2);
        liveCanvases.push({ cv, st, sp });
      });
      startLoop();
      root.querySelectorAll("[data-sp]").forEach(b => b.onclick = () => {
        S.especie = b.dataset.sp;
        S.nome = meta[S.especie]?.defNome || "Zeca";
        renderStep();
      });
    } else if (step === 2) {
      root.querySelectorAll("[data-obj]").forEach(b => b.onclick = () => {
        S.obj = b.dataset.obj;
        root.querySelectorAll("[data-obj]").forEach(x => x.classList.toggle("on", x === b));
      });
    } else if (step === 3) {
      const cv = root.querySelector("#zobFinalCv");
      const st = self.ZECA_DUO?.newState?.() || {};
      self.ZECA_DUO?.triggerAct?.(st, "festa", 3.2);
      liveCanvases = [{ cv, st, sp: S.especie }];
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
    if (localStorage.getItem(KEY_DONE) !== "1") setTimeout(() => open(false), 350);
  };
  if (document.readyState !== "loading") boot();
  else document.addEventListener("DOMContentLoaded", boot);
})();
