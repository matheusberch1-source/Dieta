/* ---------- Zeca v51 César Edition: Interface 60fps ultraleve + Planeta dos Macacos + Física + Efeitos Cinematográficos ---------- */
(() => {
  const calmo = () => (typeof calm === "function" && calm()) || matchMedia("(prefers-reduced-motion:reduce)").matches;
  const vibra = (ms = 12) => { if (!calmo() && navigator.vibrate) try { navigator.vibrate(ms); } catch {} };

  const css = `
/* Fluidez nativa e zero scrollbars feias */
html { overscroll-behavior-y: contain; }
#quick, #treinoTabs, .chips, .pills, .z48-palco-bar { scrollbar-width: none; -ms-overflow-style: none; }
#quick::-webkit-scrollbar, #treinoTabs::-webkit-scrollbar, .chips::-webkit-scrollbar, .pills::-webkit-scrollbar, .z48-palco-bar::-webkit-scrollbar { display: none; }

/* Números tabulares para nunca pular largura */
.dia4 b, .finH>b, #water .top b, #streak .n, .num, time, .timer, .kcal { font-variant-numeric: tabular-nums; }

/* Paleta cinematográfica Planeta dos Macacos no modo escuro + contraste aprimorado */
:root:not([data-theme=light]):not([data-tema=oceano]):not([data-tema=poente]):not([data-tema=preto]) {
  --muted: #c2ced9;
  --line: rgba(255,255,255,.10);
}
:root:not([data-theme=light]):not([data-tema=oceano]):not([data-tema=poente]):not([data-tema=preto]) #fundo {
  background: linear-gradient(#090d0b,#090d0b00 80px),
    radial-gradient(110% 420px at 80% -40px,rgba(45,175,115,.22),transparent),
    radial-gradient(90% 380px at 15% 10%,rgba(255,176,58,.14),transparent),
    #070a09;
}

/* Cabeçalho sticky ultraleve (sem blur pesado que engasga no scroll do Android) */
#top { position: sticky; top: 0; z-index: 6; }
#top.z48-rolou { border-radius: 0 0 22px 22px; }
:root[data-theme=light] #top.z48-rolou { background: rgba(234,246,245,.94); box-shadow: 0 6px 18px rgba(27,59,75,.10); }
:root:not([data-theme=light]) #top.z48-rolou { background: rgba(9,13,11,.94); box-shadow: 0 6px 20px rgba(0,0,0,.42); }

/* Barra inferior flutuante leve nos dois temas */
:root:not([data-theme=light]):not([data-tema=oceano]):not([data-tema=poente]):not([data-tema=preto]) nav {
  left: 12px; right: 12px; bottom: calc(12px + env(safe-area-inset-bottom));
  padding: 8px 6px; border-radius: 32px; max-width: 480px; margin: auto;
  background: rgba(14, 19, 17, .96);
  border: 1px solid rgba(255,255,255,.10);
  box-shadow: 0 10px 26px rgba(0,0,0,.52);
}
nav button b { transition: transform .25s ease; }
nav button[aria-selected=true] b { transform: translateY(-2px) scale(1.04); }

/* Enquadramento do palco do Zeca (inclusive na aba Treino) */
.canto { position: relative; padding-bottom: 6px; }
#v-treino .canto { margin-bottom: 10px; }
.z48-aura {
  position: absolute; left: 50%; top: 50%; width: 190px; height: 190px;
  transform: translate(-50%, -50%); border-radius: 50%; pointer-events: none; z-index: 0;
  opacity: .34;
  background: radial-gradient(circle, rgba(64,195,130,.42), rgba(255,168,52,.14) 48%, transparent 72%);
}
.z48-aura.treino { background: radial-gradient(circle, rgba(255,120,40,.46), rgba(255,200,60,.16) 50%, transparent 72%); opacity: .42; }
.z48-aura.noite { background: radial-gradient(circle, rgba(80,140,220,.32), transparent 72%); opacity: .30; }
.canto canvas { position: relative; z-index: 1; touch-action: pan-y; cursor: grab; }
.canto canvas:active { cursor: grabbing; }

/* Balão de fala limpo e ultraleve (sem blur pesado) */
.canto .diz, #streak .say {
  border: 1px solid rgba(255,255,255,.14);
  box-shadow: 0 6px 16px rgba(0,0,0,.18);
}

/* Barra de atalhos do Zeca em 1 linha limpa (scroll horizontal suave) */
.z48-palco-bar {
  display: flex; align-items: center; gap: 6px; margin-top: 4px; padding: 2px 4px;
  overflow-x: auto; white-space: nowrap; position: relative; z-index: 2;
}
.z48-badge {
  display: inline-flex; align-items: center; gap: 6px; flex-shrink: 0;
  padding: 6px 11px; border-radius: 99px; font-size: 14px; font-weight: 800;
  background: var(--soft); border: 1px solid var(--line); cursor: pointer; color: var(--fg);
}
.z48-chip-acao {
  flex-shrink: 0; padding: 6px 11px; border-radius: 99px; font-size: 14px; font-weight: 800;
  background: var(--soft); border: 1px solid var(--line); color: var(--fg); cursor: pointer;
}

/* Faíscas cinematográficas e onda de choque (ultraleve, GPU transform only) */
.z48-spark {
  position: fixed; width: 7px; height: 7px; border-radius: 50%; pointer-events: none; z-index: 9999;
  background: var(--cor, #ffd94f); box-shadow: 0 0 8px var(--cor, #ffd94f);
  will-change: transform, opacity;
  animation: z48Spark 680ms cubic-bezier(.2,.8,.2,1) forwards;
}
@keyframes z48Spark {
  0% { transform: translate(-50%,-50%) scale(1.2); opacity: 1; }
  100% { transform: translate(calc(-50% + var(--dx, 0px)), calc(-50% + var(--dy, -70px))) scale(.1); opacity: 0; }
}
.z48-onda {
  position: fixed; width: 24px; height: 24px; border-radius: 50%; pointer-events: none; z-index: 9998;
  border: 2.5px solid var(--cor, #ffd94f); transform: translate(-50%,-50%) scale(.5);
  animation: z48Onda 520ms ease-out forwards;
}
@keyframes z48Onda { to { transform: translate(-50%,-50%) scale(5.4); opacity: 0; } }

/* Inputs refinados */
input:focus, select:focus, textarea:focus {
  outline: none !important;
  box-shadow: 0 0 0 2.5px rgba(255,159,51,.36) !important;
  border-color: #ff9f33 !important;
}

/* Modais 60fps (fundo escuro elegante sem blur pesado) */
dialog::backdrop { background: rgba(5, 8, 10, .72); }
dialog[open] { animation: z48Sheet .26s ease-out both; }
@keyframes z48Sheet { from { opacity: 0; transform: translateY(22px) scale(.97); } to { opacity: 1; transform: none; } }

/* Toast pílula limpa */
#toast { border-radius: 99px !important; border: 1px solid rgba(255,255,255,.14); font-weight: 800; }

/* Finanças: modo privacidade persistido */
body.z48-privado .finH>b, body.z48-privado #v-fin .val, body.z48-privado #v-fin [data-val] {
  filter: blur(8px); user-select: none;
}
.z48-olho {
  border: 1px solid var(--line); background: var(--soft); color: var(--fg);
  border-radius: 99px; padding: 4px 10px; font-size: 14px; font-weight: 800;
  cursor: pointer; margin-left: 8px; vertical-align: middle;
}
.z48-versao {
  text-align: center; font-size: 14px; font-weight: 800; opacity: .72;
  padding: 12px 0 4px; letter-spacing: .3px;
}
`;
  document.head.append(Object.assign(document.createElement("style"), { id: "z48-style", textContent: css }));

  /* Faíscas cinematográficas e onda de impacto */
  function faiscas(x, y, cor = "#ffd94f", qtd = 7) {
    if (calmo()) return;
    for (let i = 0; i < qtd; i++) {
      const s = document.createElement("span");
      s.className = "z48-spark";
      s.style.left = x + "px"; s.style.top = y + "px";
      s.style.setProperty("--cor", cor);
      const ang = (Math.PI * 2 * i) / qtd + Math.random() * .5;
      const dist = 36 + Math.random() * 58;
      s.style.setProperty("--dx", (Math.cos(ang) * dist).toFixed(0) + "px");
      s.style.setProperty("--dy", (Math.sin(ang) * dist - 22).toFixed(0) + "px");
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 700);
    }
  }
  function onda(x, y, cor = "#ffd94f") {
    if (calmo()) return;
    const o = document.createElement("span");
    o.className = "z48-onda";
    o.style.left = x + "px"; o.style.top = y + "px";
    o.style.setProperty("--cor", cor);
    document.body.appendChild(o);
    setTimeout(() => o.remove(), 550);
  }

  const FRASES_LIDER = [
    "Juntos somos mais fortes.",
    "Disciplina constrói o líder.",
    "Foco na meta. Um passo por vez.",
    "Cada treino forja sua força.",
    "Constância vence intensidade."
  ];
  function dizLider(txt) {
    const d = document.querySelector(".canto .diz");
    if (d) d.textContent = txt || FRASES_LIDER[Math.floor(Math.random() * FRASES_LIDER.length)];
  }

  /* Interações 3D do Zeca: gravidade, pulo duplo, giro 360, toque longo -> bater no peito */
  let ultimoToque = 0;
  function ligaZecaInterativo() {
    document.querySelectorAll(".canto").forEach(canto => {
      if (canto.dataset.z48) return;
      canto.dataset.z48 = "1";
      const aura = document.createElement("div");
      aura.className = "z48-aura";
      canto.prepend(aura);
      const canvas = canto.querySelector("canvas");
      if (!canvas) return;

      let drag = false, startX = 0, startY = 0, startT = 0, startRot = 0, moved = false, combo = 0, comboT = 0, holdT = null;
      canvas.addEventListener("pointerdown", e => {
        const z = typeof zecaVivo === "function" ? zecaVivo() : null;
        if (!z?.fig) return;
        drag = true; moved = false; startX = e.clientX; startY = e.clientY; startT = performance.now();
        startRot = z.fig.rotY || 0; z.fig.arrastando = true;
        clearTimeout(holdT);
        holdT = setTimeout(() => {
          if (!moved && drag && z.fig) {
            moved = true; vibra([22, 40, 26]);
            z.fig.epicoZoom(1.13, 1200);
            if (typeof CP !== "undefined") try { z.fig.poe(CP.peito, RT.carrega, false); } catch {}
            onda(startX, startY, "#5ef08a"); faiscas(startX, startY, "#ffd94f", 10);
            dizLider("Juntos somos mais fortes.");
          }
        }, 420);
      });
      canvas.addEventListener("pointermove", e => {
        if (!drag) return;
        const dx = e.clientX - startX, dy = e.clientY - startY;
        if (Math.abs(dx) > 6 || Math.abs(dy) > 6) { moved = true; clearTimeout(holdT); }
        const z = typeof zecaVivo === "function" ? zecaVivo() : null;
        if (z?.fig && moved) {
          z.fig.rotY = startRot + dx * 0.018; z.fig.rotVel = 0;
          z.fig.tiltAlvo = Math.max(-.2, Math.min(.2, dx * 0.002));
        }
      });
      const solta = e => {
        clearTimeout(holdT);
        if (!drag) return;
        drag = false;
        const z = typeof zecaVivo === "function" ? zecaVivo() : null;
        const dt = Math.max(16, performance.now() - startT);
        const dx = e.clientX - startX, dy = e.clientY - startY;
        if (z?.fig) {
          z.fig.arrastando = false; z.fig.tiltAlvo = 0;
          if (moved && dy < -28) {
            z.fig.lanca((dx / dt) * 320, Math.min(900, Math.abs(dy / dt) * 900 + 380));
            z.fig.rotVel = (dx / dt) * 14;
            vibra(14); faiscas(e.clientX, e.clientY, "#5ef08a", 6);
            return;
          } else if (moved) {
            z.fig.rotVel = Math.max(-18, Math.min(18, (dx / dt) * 16));
            return;
          }
        }
        if (!moved && Date.now() - ultimoToque > 180) {
          const agora = Date.now();
          combo = (agora - comboT < 900) ? combo + 1 : 1;
          comboT = agora; ultimoToque = agora;
          if (z?.fig) {
            const tipo = z.fig.pula(combo >= 3 ? 820 : 620, combo >= 3 ? 16 : 0);
            if (tipo === "duplo") {
              vibra([14, 24, 18]); onda(e.clientX, e.clientY, "#ffd94f"); faiscas(e.clientX, e.clientY, "#ffd94f", 10);
            } else {
              vibra(12); faiscas(e.clientX, e.clientY, combo >= 3 ? "#ffd94f" : "#5ef08a", 6);
            }
            if (combo >= 3) {
              z.fig.epicoZoom(1.12, 1000);
              if (typeof CP !== "undefined") try { z.fig.poe(CP.peito, RT.feliz, false); } catch {}
              dizLider();
            } else if (typeof CP !== "undefined") {
              const poses = [CP.peito, CP.musculo, CP.oi, CP.palmas];
              try { z.fig.poe(poses[Math.floor(Math.random() * poses.length)], RT.feliz, false); } catch {}
            }
          }
        }
      };
      canvas.addEventListener("pointerup", solta);
      canvas.addEventListener("pointercancel", solta);
    });
  }

  /* Aterrissagem heroica sincronizada com gravidade */
  self.addEventListener("zeca:pousou", e => {
    if (calmo()) return;
    const { imp = 0, alto = false } = e.detail || {};
    if (imp > 240) vibra(alto ? 18 : 8);
    const z = typeof zecaVivo === "function" ? zecaVivo() : null;
    if (z?.tela && imp > 300) {
      const r = z.tela.getBoundingClientRect();
      if (r.width) {
        if (alto) onda(r.left + r.width * .5, r.bottom - 14, "#5ef08a");
        faiscas(r.left + r.width * .5, r.bottom - 14, "#ffd94f", alto ? 8 : 4);
      }
    }
  });

  /* Acelerômetro / gravidade do celular */
  let ultShake = 0;
  if (typeof DeviceOrientationEvent !== "undefined") {
    addEventListener("deviceorientation", e => {
      if (calmo() || e.gamma == null) return;
      const z = typeof zecaVivo === "function" ? zecaVivo() : null;
      if (z?.fig && !z.fig.arrastando) z.fig.tiltAlvo = Math.max(-.16, Math.min(.16, (e.gamma || 0) * 0.0045));
    }, { passive: true });
  }
  if (typeof DeviceMotionEvent !== "undefined") {
    addEventListener("devicemotion", e => {
      if (calmo()) return;
      const a = e.accelerationIncludingGravity;
      if (!a) return;
      if (Math.hypot(a.x || 0, a.y || 0, a.z || 0) > 22 && Date.now() - ultShake > 1400) {
        ultShake = Date.now();
        const z = typeof zecaVivo === "function" ? zecaVivo() : null;
        if (z?.fig) { z.fig.pula(780, 14); vibra([14, 28, 14]); }
      }
    }, { passive: true });
  }

  /* Olhar seguindo o toque */
  let olhaTimer = null;
  document.addEventListener("pointerdown", e => {
    const z = typeof zecaVivo === "function" ? zecaVivo() : null;
    if (!z?.fig || !z.tela) return;
    const r = z.tela.getBoundingClientRect();
    if (!r.width) return;
    z.fig.olha((e.clientX - (r.left + r.width / 2)) / (innerWidth * .5), -((e.clientY - (r.top + r.height * .4)) / (innerHeight * .5)));
    clearTimeout(olhaTimer);
    olhaTimer = setTimeout(() => { try { z.fig.olha(0, 0); } catch {} }, 1600);
  }, { passive: true });

  /* Evolução */
  self.addEventListener("zeca:evoluiu", () => {
    if (calmo()) return;
    vibra([20, 40, 30]);
    onda(innerWidth / 2, innerHeight * .32, "#ffd94f");
    faiscas(innerWidth / 2, innerHeight * .32, "#5ef08a", 14);
    const z = typeof zecaVivo === "function" ? zecaVivo() : null;
    if (z?.fig) { z.fig.pula(820, 16); z.fig.epicoZoom(1.15, 1300); }
  });

  addEventListener("scroll", () => {
    const top = document.getElementById("top");
    if (top) top.classList.toggle("z48-rolou", scrollY > 12);
  }, { passive: true });

  function atualizaAura() {
    const aura = document.querySelector(".z48-aura");
    if (!aura) return;
    const aba = typeof tabNow === "function" ? tabNow() : "hoje";
    const h = new Date().getHours();
    aura.className = "z48-aura";
    if (aba === "treino") aura.classList.add("treino");
    else if (h >= 23 || h < 5) aura.classList.add("noite");
  }

  /* Barra de 1 linha do Zeca: Patente/Skin, Pose, Pular, Banana, Recipy, +Água */
  const PATENTE = { bebe: "Novato", crianca: "Focado", jovem: "Atleta", forte: "Monstro", gordo: "Fora de forma" };
  let poseIdx = 0;
  function atualizaPalcoBar() {
    const canto = document.querySelector("#v-hoje .canto");
    if (!canto) return;
    let bar = canto.querySelector(".z48-palco-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "z48-palco-bar";
      bar.innerHTML = `<button type="button" class="z48-badge" data-z48-act="skin"><span class="z48-fase">🦍 César</span></button>`
        + `<button type="button" class="z48-chip-acao" data-z48-act="pose">🦍 Pose</button>`
        + `<button type="button" class="z48-chip-acao" data-z48-act="pular">🦘 Pular</button>`
        + `<button type="button" class="z48-chip-acao" data-z48-act="banana">🍌 Banana</button>`
        + `<button type="button" class="z48-chip-acao" data-z48-act="recipy">📖 Recipy</button>`
        + `<button type="button" class="z48-chip-acao" data-z48-act="agua">💧 +Água</button>`;
      canto.appendChild(bar);
      bar.addEventListener("click", e => {
        const btn = e.target.closest("[data-z48-act]");
        if (!btn) return;
        vibra(10);
        const act = btn.dataset.z48Act;
        const z = typeof zecaVivo === "function" ? zecaVivo() : null;
        if (act === "skin" && typeof FOGO !== "undefined") {
          const nome = FOGO.trocaSkin();
          atualizaPalcoBar();
          faiscas(e.clientX, e.clientY, "#5ef08a", 8);
          if (typeof toast === "function") toast("Skin do Zeca: " + nome);
        } else if (act === "pose" && z?.fig && typeof CP !== "undefined") {
          const lista = [CP.peito, CP.musculo, CP.festa, CP.danca];
          const p = lista[poseIdx++ % lista.length];
          try { z.fig.poe(p, RT.carrega, false); } catch {}
          if (p === CP.peito) { z.fig.epicoZoom(1.12, 1000); onda(e.clientX, e.clientY, "#5ef08a"); }
          else faiscas(e.clientX, e.clientY, "#ffd94f", 6);
        } else if (act === "pular" && z?.fig) {
          z.fig.pula(760, (Math.random() - .5) * 14);
          faiscas(e.clientX, e.clientY, "#5ef08a", 5);
        } else if (act === "banana" && z?.fig) {
          try { z.fig.come("🍌", false, 3400); } catch {}
          faiscas(e.clientX, e.clientY, "#ffd94f", 6);
        } else if (act === "recipy") {
          self.RECIPY?.abre?.();
        } else if (act === "agua") {
          const bAgua = document.querySelector("#water .b, #water button");
          if (bAgua) bAgua.click();
          faiscas(e.clientX, e.clientY, "#3ad3ff", 6);
        }
      });
    }
    const z = typeof zecaVivo === "function" ? zecaVivo() : null;
    const fase = z?.fig?.fase || "jovem";
    const skNome = (typeof SKINS !== "undefined" && SKINS[FOGO.skin]?.nome) || "César";
    const fEl = bar.querySelector(".z48-fase");
    if (fEl) fEl.textContent = `🦍 ${PATENTE[fase] || "Guerreiro"} · ${skNome}`;
  }

  /* Finanças: olhinho com memória no localStorage */
  function ligaPrivacidadeFinancas() {
    if (localStorage.getItem("zeca_privado") === "1") document.body.classList.add("z48-privado");
    const finH = document.querySelector("#v-fin .finH");
    if (!finH || finH.querySelector(".olho, .z48-olho")) { if (finH) { document.body.classList.remove("z48-privado"); localStorage.removeItem("zeca_privado"); } return; }   // o cartão já tem o próprio olho
    const btn = document.createElement("button");
    btn.type = "button"; btn.className = "z48-olho";
    btn.textContent = document.body.classList.contains("z48-privado") ? "🙈" : "👁️";
    btn.onclick = () => {
      vibra(10);
      const on = document.body.classList.toggle("z48-privado");
      try { localStorage.setItem("zeca_privado", on ? "1" : "0"); } catch {}
      btn.textContent = on ? "🙈" : "👁️";
    };
    finH.appendChild(btn);
  }

  /* Atalho Recipy no registro de comida + Selo v51 em Ajustes */
  function ligaExtras() {
    const reg = document.getElementById("reg");
    if (reg && !reg.querySelector(".z48-recipy-btn")) {
      const b = document.createElement("button");
      b.type = "button"; b.className = "z48-chip-acao z48-recipy-btn";
      b.style.marginTop = "8px"; b.textContent = "📖 Abrir Recipy (Receitas Fit)";
      b.onclick = () => { vibra(10); self.RECIPY?.abre?.(); };
      reg.appendChild(b);
    }
    const aj = document.getElementById("v-meta");
    if (aj && !aj.querySelector(".z48-versao")) {
      const v = document.createElement("div");
      v.className = "z48-versao";
      v.textContent = "🦍 Zeca v51 · César Edition + Recipy";
      aj.appendChild(v);
    }
  }

  /* Feedback tátil leve em botões principais e séries de treino */
  document.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn || calmo()) return;
    if (btn.closest("nav")) { vibra(8); return; }
    if (btn.matches(".primary, #send, .comeca, #water .b")) {
      vibra(10);
      faiscas(e.clientX, e.clientY, btn.closest("#water") ? "#3ad3ff" : "#ffd94f", 5);
    }
    if (btn.closest("#v-treino") && btn.matches("button") && /feito|conclu|ok|✓/i.test(btn.textContent || "")) {
      const z = typeof zecaVivo === "function" ? zecaVivo() : null;
      if (z?.fig) z.fig.pula(640, 8);
      faiscas(e.clientX, e.clientY, "#5ef08a", 7);
    }
  }, { passive: true });

  if (typeof show === "function") {
    const showOrig = show;
    show = function (...a) {
      const r = showOrig(...a);
      atualizaAura(); ligaZecaInterativo(); atualizaPalcoBar(); ligaPrivacidadeFinancas(); ligaExtras();
      return r;
    };
  }

  const init = () => { ligaZecaInterativo(); atualizaAura(); atualizaPalcoBar(); ligaPrivacidadeFinancas(); ligaExtras(); };
  if (typeof self.afterReady === "function") {
    const prev = self.afterReady;
    self.afterReady = function () { prev(); requestAnimationFrame(init); };
  }
  if (document.readyState !== "loading") requestAnimationFrame(init);
  else document.addEventListener("DOMContentLoaded", () => requestAnimationFrame(init));

  self.Z48 = { faiscas, onda, soltaParticulas: (x, y) => faiscas(x, y, "#ffd94f", 8), atualizaAura, atualizaPalcoBar };
})();
/* alvo de toque confortável nos botões que eram miúdos */
(() => { const css = document.createElement("style"); css.textContent = `.rcp-cats button,.rcp-tabs button{min-height:42px}.z48-chip-acao{min-height:44px!important}.rcp-fav{min-width:44px;min-height:44px}#rcpFechar{width:44px!important;height:44px!important}.notap{min-height:40px!important}.dicaB{min-width:42px!important;min-height:42px!important}button.link{min-height:44px}nav button{letter-spacing:-.2px}@media(max-width:380px){nav button{font-size:12.5px;letter-spacing:-.4px}}`; document.head.append(css); })();
