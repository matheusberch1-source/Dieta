/* ---------- Melhorias 48x: Zeca 3D interativo + Interface Premium (vidro, micro-interações, haptics, privacidade, acessibilidade) ---------- */
(() => {
  const calmo = () => (typeof calm === "function" && calm()) || matchMedia("(prefers-reduced-motion:reduce)").matches;
  const vibra = (ms = 12) => { if (!calmo() && navigator.vibrate) try { navigator.vibrate(ms); } catch {} };

  /* ---- 1. Estilos globais das melhorias de interface (#21-#49) ---- */
  const css = `
/* #49 Transição suave entre temas Claro/Escuro */
body, .card, .fold, nav, #top, input, select, dialog {
  transition: background-color .35s ease, color .35s ease, border-color .35s ease, box-shadow .35s ease;
}

/* #46 Fluidez nativa, scroll suave e esconder scrollbars em listas horizontais */
html { scroll-behavior: smooth; overscroll-behavior-y: contain; }
#quick, #treinoTabs, .chips, .pills { scrollbar-width: none; -ms-overflow-style: none; }
#quick::-webkit-scrollbar, #treinoTabs::-webkit-scrollbar, .chips::-webkit-scrollbar, .pills::-webkit-scrollbar { display: none; }

/* #39 Números tabulares em métricas, relógios e valores financeiros */
.dia4 b, .finH>b, #water .top b, #streak .n, .num, time, .timer, .kcal, .meta-pulso {
  font-variant-numeric: tabular-nums;
}

/* #40 Fundo com efeito aurora ultra-suave (pausado em modo calmo) */
@keyframes z48Aurora {
  0%, 100% { filter: hue-rotate(0deg) saturate(1); }
  50% { filter: hue-rotate(8deg) saturate(1.08); }
}
body:not(.calm) #fundo { animation: z48Aurora 18s ease-in-out infinite; }
@media (prefers-reduced-motion: reduce) { #fundo { animation: none !important; } }

/* #21 Cabeçalho inteligente com vidro fosco ao rolar + saudação */
#top {
  position: sticky; top: 0; z-index: 6;
  transition: background-color .28s ease, backdrop-filter .28s ease, box-shadow .28s ease;
}
#top.z48-rolou {
  backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
  border-radius: 0 0 22px 22px;
}
:root[data-theme=light] #top.z48-rolou { background: rgba(234,246,245,.76); box-shadow: 0 6px 20px rgba(27,59,75,.10); }
:root:not([data-theme=light]) #top.z48-rolou { background: rgba(11,13,17,.74); box-shadow: 0 8px 24px rgba(0,0,0,.35); }
.z48-saudacao {
  display: inline-flex; align-items: center; gap: 6px;
  font-size: 12px; font-weight: 700; opacity: .78; letter-spacing: .2px;
  margin-bottom: 2px;
}

/* #48 Indicador de metas do dia (Pulso do Dia) */
.z48-pulso {
  display: inline-flex; align-items: center; gap: 5px;
  padding: 4px 10px; border-radius: 99px; font-size: 11px; font-weight: 800;
  background: var(--soft); border: 1px solid var(--line);
  margin-left: 8px; vertical-align: middle;
}
.z48-pulso-dots { display: inline-flex; gap: 3px; }
.z48-pulso-dots i {
  width: 7px; height: 7px; border-radius: 50%; display: block;
  background: var(--line); transition: transform .35s var(--mola), background-color .3s;
}
.z48-pulso-dots i.on { background: #22c55e; box-shadow: 0 0 8px rgba(34,197,94,.55); transform: scale(1.15); }

/* #22 Barra inferior flutuante premium nos dois temas (vidro via ::before para manter nav compatível) */
:root:not([data-theme=light]):not([data-tema=oceano]):not([data-tema=poente]):not([data-tema=preto]) nav {
  left: 12px; right: 12px; bottom: calc(12px + env(safe-area-inset-bottom));
  padding: 8px 6px; border-radius: 32px; max-width: 480px; margin: auto;
  background: rgba(16, 21, 28, .92);
  border: 1px solid rgba(255,255,255,.09);
  box-shadow: 0 10px 28px rgba(0,0,0,.5);
}
nav button b { transition: transform .4s var(--mola), background-color .3s, box-shadow .3s; }
nav button[aria-selected=true] b { transform: translateY(-2px) scale(1.04); }

/* #23 Vidro fosco real nos cartões + borda luminosa superior */
:root[data-theme=light] main .card:not(#streak):not(.fold .card):not(.g3 .card):not(.card .card),
:root[data-theme=light] main .fold:not(.card .fold):not(.g3 .fold):not(.fold .fold) {
  backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
}
:root:not([data-theme=light]) main .card:not(#streak):not(.fold .card):not(.g3 .card):not(.card .card),
:root:not([data-theme=light]) main .fold:not(.card .fold):not(.g3 .fold):not(.fold .fold) {
  border: 1px solid rgba(255,255,255,.07);
}

/* #4 Zeca Aura dinâmica + #5 Iluminação por horário + #10 Balão de fala vidro moderno */
.canto { position: relative; }
.z48-aura {
  position: absolute; left: 50%; top: 52%; width: 170px; height: 170px;
  transform: translate(-50%, -50%); border-radius: 50%; pointer-events: none; z-index: 0;
  opacity: .38; filter: blur(26px); transition: background .6s ease, opacity .6s ease;
  background: radial-gradient(circle, rgba(255,159,51,.55), transparent 70%);
}
.z48-aura.ouro { background: radial-gradient(circle, rgba(255,215,64,.68), transparent 70%); opacity: .48; }
.z48-aura.lendario { background: radial-gradient(circle, rgba(58,211,255,.72), transparent 70%); opacity: .55; }
.z48-aura.treino { background: radial-gradient(circle, rgba(255,94,26,.72), transparent 70%); opacity: .58; }
.z48-aura.noite { background: radial-gradient(circle, rgba(139,92,246,.42), transparent 70%); opacity: .34; }
.canto canvas { position: relative; z-index: 1; touch-action: pan-y; cursor: grab; }
.canto canvas:active { cursor: grabbing; }

/* #10 Balão de fala redesenhado */
.canto .diz, #streak .say {
  backdrop-filter: blur(12px); -webkit-backdrop-filter: blur(12px);
  border: 1px solid rgba(255,255,255,.22);
  box-shadow: 0 6px 18px rgba(0,0,0,.08);
  transition: transform .35s var(--mola), opacity .25s ease;
}

/* #11 Badge de evolução e humor do Zeca + #16 Atalhos rápidos no palco */
.z48-palco-bar {
  display: flex; align-items: center; justify-content: center; flex-wrap: wrap;
  gap: 6px; margin-top: 6px; position: relative; z-index: 2;
}
.z48-badge {
  display: inline-flex; align-items: center; gap: 6px;
  padding: 5px 11px; border-radius: 99px; font-size: 11px; font-weight: 800;
  background: var(--soft); border: 1px solid var(--line);
}
.z48-badge-bar {
  width: 42px; height: 5px; border-radius: 99px; background: var(--line); overflow: hidden;
}
.z48-badge-bar i {
  display: block; height: 100%; border-radius: 99px;
  background: linear-gradient(90deg, #ffd94f, #ff9f33);
}
.z48-chip-acao {
  padding: 5px 10px; border-radius: 99px; font-size: 11px; font-weight: 800;
  background: var(--soft); border: 1px solid var(--line); color: var(--fg);
  cursor: pointer; display: inline-flex; align-items: center; gap: 4px;
}

/* #1, #8, #9, #14, #18, #19 Partículas e confete do Zeca */
.z48-part {
  position: fixed; pointer-events: none; z-index: 9999;
  font-size: 20px; line-height: 1; will-change: transform, opacity;
  animation: z48Sobe 950ms cubic-bezier(.2,.8,.2,1) forwards;
}
@keyframes z48Sobe {
  0% { transform: translate(-50%,-50%) scale(.5) rotate(0deg); opacity: 0; }
  20% { opacity: 1; transform: translate(calc(-50% + var(--dx, 0px)*0.3), -65%) scale(1.15) rotate(var(--rot, 10deg)); }
  100% { transform: translate(calc(-50% + var(--dx, 0px)), calc(-50% - var(--dy, 85px))) scale(.75) rotate(var(--rot2, 24deg)); opacity: 0; }
}
.z48-flash {
  position: fixed; inset: 0; pointer-events: none; z-index: 9998;
  background: radial-gradient(circle at 50% 35%, rgba(255,217,79,.45), transparent 65%);
  animation: z48Flash 700ms ease-out forwards;
}
@keyframes z48Flash { 0% { opacity: 0; } 25% { opacity: 1; } 100% { opacity: 0; } }

/* #26 Efeito líquido animado na barra de água */
@keyframes z48AguaBrilho {
  0% { background-position: 0% 50%; }
  100% { background-position: 200% 50%; }
}
#water .bar i {
  background-size: 200% 100% !important;
  animation: z48AguaBrilho 3.5s linear infinite;
}

/* #27 Anéis de progresso vivos + destaque dourado ao fechar 100% */
.dia4 circle[stroke-dasharray], .anel circle[stroke-dasharray] {
  filter: drop-shadow(0 0 4px rgba(255,197,61,.25));
}
.z48-anel-ok {
  filter: drop-shadow(0 0 8px rgba(255,215,64,.75)) !important;
}

/* #28 Fogo da ofensiva animado + trilha dos 7 dias */
@keyframes z48FogoPulso {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.12) rotate(-3deg); }
}
#streak .n { display: inline-block; }
.z48-fogo-vivo { display: inline-block; animation: z48FogoPulso 2.2s ease-in-out infinite; }
.z48-semana {
  display: flex; gap: 5px; justify-content: center; margin-top: 6px;
}
.z48-semana i {
  width: 8px; height: 8px; border-radius: 50%; background: var(--line); display: block;
}
.z48-semana i.on { background: linear-gradient(135deg, #ffd94f, #ff7a1a); box-shadow: 0 0 6px rgba(255,159,51,.6); }

/* #29 Campo de registro de alimentos com foco iluminado + #45 Inputs/Selects refinados */
input:focus, select:focus, textarea:focus {
  outline: none !important;
  box-shadow: 0 0 0 3px rgba(255,159,51,.32) !important;
  border-color: #ff9f33 !important;
}
#quick button { min-height: 38px; padding: 8px 14px; font-weight: 700; }

/* #32 Shimmer no botão Começar Treino */
.doDia .comeca { position: relative; overflow: hidden; }
.doDia .comeca::after {
  content: ""; position: absolute; inset: 0;
  background: linear-gradient(110deg, transparent 30%, rgba(255,255,255,.38) 50%, transparent 70%);
  transform: translateX(-120%);
  animation: z48Shimmer 3.6s ease-in-out infinite;
  pointer-events: none;
}
@keyframes z48Shimmer { 0%, 60% { transform: translateX(-120%); } 100% { transform: translateX(130%); } }

/* #33 Cartões de exercício concluídos + #34 Cronômetro de descanso */
.ex.done, .ex[data-done="1"] {
  border-color: rgba(34,197,94,.45) !important;
  box-shadow: 0 0 0 1px rgba(34,197,94,.22) !important;
}
@keyframes z48TimerPulso {
  0%, 100% { transform: scale(1); }
  50% { transform: scale(1.06); color: #ff7a1a; }
}
.z48-timer-fim { animation: z48TimerPulso .65s ease-in-out infinite; }

/* #35 Finanças: modo privacidade (olhinho) */
body.z48-privado .finH>b,
body.z48-privado #v-fin .val,
body.z48-privado #v-fin [data-val] {
  filter: blur(8px); user-select: none; transition: filter .25s ease;
}
.z48-olho {
  border: 1px solid var(--line); background: var(--soft); color: var(--fg);
  border-radius: 99px; padding: 4px 10px; font-size: 12px; font-weight: 800;
  cursor: pointer; margin-left: 8px; vertical-align: middle;
}

/* #37 Modais estilo Bottom Sheet nativo + blur no fundo */
dialog::backdrop {
  background: rgba(7, 10, 15, .52);
  backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px);
}
dialog[open] {
  animation: z48Sheet .38s var(--mola) both;
}
@keyframes z48Sheet {
  from { opacity: 0; transform: translateY(34px) scale(.96); }
  to { opacity: 1; transform: none; }
}

/* #38 Toast estilo pílula moderna */
#toast {
  backdrop-filter: blur(14px); -webkit-backdrop-filter: blur(14px);
  border-radius: 99px !important;
  border: 1px solid rgba(255,255,255,.16);
  box-shadow: 0 10px 28px rgba(0,0,0,.28);
  font-weight: 800;
}

/* #41 Cartões expansíveis com seta animada */
details.fold > summary { cursor: pointer; }
details.fold[open] > *:not(summary) {
  animation: z48Abre .28s ease-out both;
}
@keyframes z48Abre { from { opacity: 0; transform: translateY(-6px); } to { opacity: 1; transform: none; } }

/* #42 Botão flutuante #mao refinado */
#mao { box-shadow: 0 10px 26px rgba(255,159,51,.42) !important; }

/* #47 Efeito ripple/brilho sutil ao tocar */
.z48-ripple {
  position: fixed; width: 16px; height: 16px; border-radius: 50%;
  pointer-events: none; z-index: 9997;
  background: radial-gradient(circle, rgba(255,217,79,.55), transparent 70%);
  transform: translate(-50%,-50%) scale(.4);
  animation: z48Rip 420ms ease-out forwards;
}
@keyframes z48Rip { to { transform: translate(-50%,-50%) scale(4.2); opacity: 0; } }

/* #44 Respeito total ao Modo Calmo */
body.calm .z48-fogo-vivo, body.calm .doDia .comeca::after, body.calm #water .bar i,
body.calm .z48-timer-fim, body.calm #fundo { animation: none !important; }
`;
  document.head.append(Object.assign(document.createElement("style"), { id: "z48-style", textContent: css }));

  /* ---- 2. Utilitário de partículas e confete (#1, #8, #9, #14, #15, #18, #19) ---- */
  function soltaParticulas(x, y, emojis, qtd = 6) {
    if (calmo()) return;
    for (let i = 0; i < qtd; i++) {
      const s = document.createElement("span");
      s.className = "z48-part";
      s.textContent = emojis[i % emojis.length];
      s.style.left = (x + (Math.random() - .5) * 44) + "px";
      s.style.top = (y + (Math.random() - .5) * 20) + "px";
      s.style.setProperty("--dx", ((Math.random() - .5) * 90).toFixed(0) + "px");
      s.style.setProperty("--dy", (60 + Math.random() * 65).toFixed(0) + "px");
      s.style.setProperty("--rot", ((Math.random() - .5) * 30).toFixed(0) + "deg");
      s.style.setProperty("--rot2", ((Math.random() - .5) * 60).toFixed(0) + "deg");
      s.style.animationDelay = (i * 40) + "ms";
      document.body.appendChild(s);
      setTimeout(() => s.remove(), 1150);
    }
  }

  function confeteMeta() {
    if (calmo()) return;
    vibra([18, 40, 28]);
    soltaParticulas(innerWidth * .5, innerHeight * .32, ["🎉", "✨", "🌟", "🔥", "💛"], 14);
    const z = typeof zecaVivo === "function" ? zecaVivo() : null;
    if (z?.fig && typeof CP !== "undefined") {
      try { z.fig.poe(CP.festa, RT.feliz, false); } catch {}
    }
  }

  /* ---- 3. Interações 3D do Zeca: toque/carinho (#1), olhar (#2), giro 360° (#3), noite (#18) ---- */
  let ultimoCarinho = 0;
  function ligaZecaInterativo() {
    document.querySelectorAll(".canto").forEach(canto => {
      if (canto.dataset.z48) return;
      canto.dataset.z48 = "1";

      /* #4 Aura atrás do Zeca */
      const aura = document.createElement("div");
      aura.className = "z48-aura";
      canto.prepend(aura);

      const canvas = canto.querySelector("canvas");
      if (!canvas) return;

      let drag = false, startX = 0, startRot = 0, moved = false;
      canvas.addEventListener("pointerdown", e => {
        const z = typeof zecaVivo === "function" ? zecaVivo() : null;
        if (!z?.fig) return;
        drag = true; moved = false; startX = e.clientX; startRot = z.fig.rotY || 0;
        z.fig.arrastando = true;
      });
      canvas.addEventListener("pointermove", e => {
        if (!drag) return;
        const dx = e.clientX - startX;
        if (Math.abs(dx) > 6) moved = true;
        const z = typeof zecaVivo === "function" ? zecaVivo() : null;
        if (z?.fig && moved) {
          z.fig.rotY = startRot + dx * 0.018;
          z.fig.rotVel = 0;
        }
      });
      const solta = e => {
        if (!drag) return;
        drag = false;
        const z = typeof zecaVivo === "function" ? zecaVivo() : null;
        if (z?.fig) z.fig.arrastando = false;
        if (!moved && Date.now() - ultimoCarinho > 450) {
          ultimoCarinho = Date.now();
          vibra(14);
          const hora = new Date().getHours();
          const emojis = hora >= 23 || hora < 5 ? ["😴", "💤", "✨"] : ["💛", "✨", "❤️", "🔥"];
          soltaParticulas(e.clientX, e.clientY, emojis, 6);
          if (z?.fig && typeof CP !== "undefined") {
            const poses = [CP.coracao, CP.oi, CP.palmas, CP.festa];
            try { z.fig.poe(poses[Math.floor(Math.random() * poses.length)], RT.feliz, false); } catch {}
          }
        }
      };
      canvas.addEventListener("pointerup", solta);
      canvas.addEventListener("pointercancel", solta);
    });
  }

  /* #2 Olhar do Zeca acompanhando o dedo na tela */
  let olhaTimer = null;
  document.addEventListener("pointerdown", e => {
    const z = typeof zecaVivo === "function" ? zecaVivo() : null;
    if (!z?.fig || !z.tela) return;
    const r = z.tela.getBoundingClientRect();
    if (!r.width) return;
    const nx = ((e.clientX - (r.left + r.width / 2)) / (innerWidth * .5));
    const ny = -((e.clientY - (r.top + r.height * .4)) / (innerHeight * .5));
    z.fig.olha(nx, ny);
    clearTimeout(olhaTimer);
    olhaTimer = setTimeout(() => { try { z.fig.olha(0, 0); } catch {} }, 1800);
  }, { passive: true });

  /* #14 Animação especial de evolução */
  self.addEventListener("zeca:evoluiu", () => {
    if (calmo()) return;
    vibra([20, 40, 35]);
    const fl = document.createElement("div");
    fl.className = "z48-flash";
    document.body.appendChild(fl);
    setTimeout(() => fl.remove(), 750);
    soltaParticulas(innerWidth / 2, innerHeight * .3, ["⭐", "🔥", "🎉", "💪", "✨"], 16);
    const z = typeof zecaVivo === "function" ? zecaVivo() : null;
    if (z?.fig) { z.fig.rotY = Math.PI * 2; z.fig.rotVel = 0; }
  });

  /* #7 Micro-animações espontâneas quando parado + #18 Modo Noite (Zzz após 23h) */
  setInterval(() => {
    if (document.hidden || calmo()) return;
    const z = typeof zecaVivo === "function" ? zecaVivo() : null;
    if (!z?.fig || z.fora_ || z.fig.comendo || z.fig.arrastando) return;
    const h = new Date().getHours();
    if (h >= 23 || h < 5) {
      if (z.tela) {
        const r = z.tela.getBoundingClientRect();
        if (r.top >= 0 && r.bottom <= innerHeight) soltaParticulas(r.left + r.width * .62, r.top + r.height * .22, ["💤"], 1);
      }
      return;
    }
    if (Math.random() < .35 && typeof CP !== "undefined") {
      const idle = [CP.alonga, CP.cocaC, CP.oi, CP.pensa];
      try { z.fig.poe(idle[Math.floor(Math.random() * idle.length)], RT.normal, false); } catch {}
    }
  }, 11000);

  /* ---- 4. Cabeçalho com blur ao rolar (#21), Saudação (#21), Pulso do Dia (#48), Privacidade Finanças (#35) ---- */
  function atualizaCabecalho() {
    const top = document.getElementById("top");
    if (!top) return;
    const h = new Date().getHours();
    const saud = h < 12 ? "☀️ Bom dia" : h < 18 ? "🌤️ Boa tarde" : "🌙 Boa noite";
    let elS = top.querySelector(".z48-saudacao");
    if (!elS) {
      elS = document.createElement("div");
      elS.className = "z48-saudacao";
      const h1 = top.querySelector("h1");
      if (h1 && h1.parentNode) h1.parentNode.insertBefore(elS, h1);
    }
    elS.textContent = saud;
  }

  addEventListener("scroll", () => {
    const top = document.getElementById("top");
    if (top) top.classList.toggle("z48-rolou", scrollY > 12);
  }, { passive: true });

  /* #4 Aura por ofensiva / aba / horário */
  function atualizaAura() {
    const aura = document.querySelector(".z48-aura");
    if (!aura) return;
    const aba = typeof tabNow === "function" ? tabNow() : "hoje";
    const h = new Date().getHours();
    const dias = (typeof streakInfo === "function" && typeof ready !== "undefined" && ready) ? (streakInfo().now ?? streakInfo().n ?? 0) : 0;
    aura.className = "z48-aura";
    if (aba === "treino") aura.classList.add("treino");
    else if (h >= 23 || h < 5) aura.classList.add("noite");
    else if (dias >= 30) aura.classList.add("lendario");
    else if (dias >= 7) aura.classList.add("ouro");
  }

  /* #11 Badge de evolução + #16 Atalhos rápidos no palco do Zeca */
  const NOME_FASE = { bebe: "Bebê", crianca: "Criança", jovem: "Jovem", forte: "Forte", gordo: "Fofinho" };
  function atualizaPalcoBar() {
    const canto = document.querySelector("#v-hoje .canto");
    if (!canto) return;
    let bar = canto.querySelector(".z48-palco-bar");
    if (!bar) {
      bar = document.createElement("div");
      bar.className = "z48-palco-bar";
      bar.innerHTML = `<span class="z48-badge"><span class="z48-fase">Zeca</span><span class="z48-badge-bar"><i></i></span></span>`
        + `<button type="button" class="z48-chip-acao" data-z48-act="agua">💧 +Água</button>`
        + `<button type="button" class="z48-chip-acao" data-z48-act="comida">🍽️ +Comida</button>`;
      canto.appendChild(bar);
      bar.addEventListener("click", e => {
        const btn = e.target.closest("[data-z48-act]");
        if (!btn) return;
        vibra(10);
        if (btn.dataset.z48Act === "agua") {
          const bAgua = document.querySelector("#water .b, #water button");
          if (bAgua) bAgua.click();
          soltaParticulas(e.clientX, e.clientY, ["💧", "🫧"], 5);
        } else if (btn.dataset.z48Act === "comida") {
          const inp = document.querySelector("#reg input");
          if (inp) { inp.scrollIntoView({ behavior: "smooth", block: "center" }); inp.focus(); }
        }
      });
    }
    const z = typeof zecaVivo === "function" ? zecaVivo() : null;
    const fase = z?.fig?.fase || "jovem";
    const prog = Math.round(((z?.fig?.g || .4) * 100));
    const fEl = bar.querySelector(".z48-fase");
    const iEl = bar.querySelector(".z48-badge-bar i");
    if (fEl) fEl.textContent = "🐒 " + (NOME_FASE[fase] || fase);
    if (iEl) iEl.style.width = Math.max(12, Math.min(100, prog)) + "%";
  }

  /* #35 Botão de privacidade (olhinho) em Finanças */
  function ligaPrivacidadeFinancas() {
    const finH = document.querySelector("#v-fin .finH");
    if (!finH || finH.querySelector(".z48-olho")) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "z48-olho";
    btn.textContent = "👁️";
    btn.title = "Ocultar/mostrar valores";
    btn.addEventListener("click", () => {
      vibra(10);
      const on = document.body.classList.toggle("z48-privado");
      btn.textContent = on ? "🙈" : "👁️";
    });
    finH.appendChild(btn);
  }

  /* #47 Ripple sutil em botões principais + #9/#15 Reações ao registrar água/comida */
  document.addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn || calmo()) return;
    if (btn.matches(".primary, #send, .comeca, #water .b, .z48-chip-acao")) {
      vibra(10);
      const r = document.createElement("span");
      r.className = "z48-ripple";
      r.style.left = e.clientX + "px";
      r.style.top = e.clientY + "px";
      document.body.appendChild(r);
      setTimeout(() => r.remove(), 450);
    }
    if (btn.closest("#water")) {
      soltaParticulas(e.clientX, e.clientY, ["💧", "🫧", "✨"], 5);
    }
    if (btn.id === "send") {
      const txt = (document.querySelector("#reg input")?.value || "").toLowerCase();
      if (/frango|ovo|whey|carne|peixe|atum|prote/.test(txt)) {
        soltaParticulas(e.clientX, e.clientY, ["💪", "✨"], 5);
      } else if (/salada|fruta|banana|maçã|maca|legume|verde/.test(txt)) {
        soltaParticulas(e.clientX, e.clientY, ["🥗", "🌿", "✨"], 5);
      } else if (/doce|chocolate|bolo|pizza|lanche|sorvete/.test(txt)) {
        soltaParticulas(e.clientX, e.clientY, ["😋", "✨"], 4);
      }
    }
  }, { passive: true });

  /* #19 Reação ao abrir Finanças + atualização ao trocar de aba */
  if (typeof show === "function") {
    const showOrig = show;
    show = function (...a) {
      const r = showOrig(...a);
      requestAnimationFrame(() => {
        atualizaAura();
        ligaZecaInterativo();
        atualizaPalcoBar();
        ligaPrivacidadeFinancas();
        if (a[0] === "fin" && !calmo()) {
          const z = typeof zecaVivo === "function" ? zecaVivo() : null;
          if (z?.tela) {
            const rc = z.tela.getBoundingClientRect();
            if (rc.width) soltaParticulas(rc.left + rc.width / 2, rc.top + 40, ["🪙", "✨"], 3);
          }
        }
      });
      return r;
    };
  }

  /* Inicialização segura após afterReady */
  const init = () => {
    atualizaCabecalho();
    ligaZecaInterativo();
    atualizaAura();
    atualizaPalcoBar();
    ligaPrivacidadeFinancas();
  };
  if (typeof self.afterReady === "function") {
    const prev = self.afterReady;
    self.afterReady = function () { prev(); requestAnimationFrame(init); };
  }
  if (document.readyState !== "loading") requestAnimationFrame(init);
  else document.addEventListener("DOMContentLoaded", () => requestAnimationFrame(init));

  self.Z48 = { confeteMeta, soltaParticulas, atualizaAura, atualizaPalcoBar };
})();
