/* ---------- jejum: ele dorme enquanto você está em jejum e acorda na hora de comer. Só para maiores de 18 anos ---------- */
(() => {
  const X = () => xt().jejum, H = 36e5, META = [12, 14, 16], adulto = () => +(data.perfil?.idade || 0) >= 18;
  const magro = () => { const p = data.perfil || {}, a = num(p.altura) / 100; return a > 0 && num(p.peso) > 0 && num(p.peso) / a ** 2 < 18.5; }, pode = () => adulto() && !magro();
  const passou = () => (Date.now() - X().ini) / H, dormindo = () => { try { return ready && !!X() && pode() && passou() < X().h; } catch { return false; } };
  const hora = t => new Date(t).toLocaleTimeString("pt-BR", { hour: "2-digit", minute: "2-digit" }), dur = h => { const m = Math.max(0, Math.floor(h * 60)); return `${Math.floor(m / 60)}h${String(m % 60).padStart(2, "0")}`; };
  const soa = (n, o) => self.ZecaSom?.toca(n, o);
  function comeca(h, ini = Date.now()) { saveXt(x => { x.jejum = { ini, h }; x.jejumH = h; }); soa("cao_boceja"); pinta(1); self.ZECA_PALCO?.faz("dormir"); self.ZECA_PALCO?.diz?.("Vou tirar um cochilo. Me acorda na hora de comer!"); }
  function acaba(motivo) {
    const j = X(); if (!j) return; const f = (Date.now() - j.ini) / H, ok = f >= j.h - .02;
    saveXt(x => { delete x.jejum; if (f > 1) x.jejuns = [...(x.jejuns || []), { d: todayK(), h: Math.round(f * 10) / 10, ok }].slice(-60); if (ok) x.bonus++; });
    pinta(1); self.ZECA_PALCO?.faz(ok ? "festa" : "alongar"); self.ZECA_PALCO?.diz?.(ok ? "Acordei! Jejum completo. Bora comer! ❤️ +1" : motivo || "Acordei! Hora de comer bem."); if (ok) soa("coracao");
  }
  function escolhe() {
    const a = dialog("Jejum", `<p>Ele dorme enquanto você está em jejum e acorda na hora de comer. Água pode à vontade.</p><div class="je-op"></div><p class="note">Não faça jejum na gravidez, com diabetes, se você toma remédio para glicose ou se já teve transtorno alimentar. Sentiu tontura ou fraqueza? Pare e coma. Na dúvida, fale com um médico ou nutricionista.</p>`), g = a.querySelector?.(".je-op") || $("dlg").querySelector(".je-op");
    for (const h of META) g.append(button(`<b>${h} horas</b><small>${h === 12 ? "Para começar" : h === 14 ? "Já tenho costume" : "O máximo aqui"}</small>`, () => { $("dlg").close(); comeca(h); }, "je-b")); a.closeBtn();
  }
  let relogio = 0;
  function pinta(forca) {
    const m = $("water"); if (!m || !ready) return; let c = $("jejumC"); if (!pode()) { c?.remove(); return; }
    if (!c) { c = el("div", "card"); c.id = "jejumC"; m.after(c); } const j = X(), k = j ? "on" + j.ini : "off"; clearTimeout(relogio);
    if (c.dataset.k !== k || forca) {
      c.dataset.k = k; if (!j) { c.innerHTML = `<div class="je-l"><div><b class="je-n">Jejum</b><span>Ele dorme e acorda na hora de comer</span></div></div>`; c.firstChild.append(button("Começar", escolhe, "je-c")); return; }
      c.innerHTML = `<div class="je-l"><div><b class="je-n"></b><span></span></div></div><div class="bar"><i style="background:var(--gord)"></i></div>`; c.firstChild.append(button("Comer agora", () => acaba(), "je-c"));
    }
    if (!j) return; const f = passou(), falta = j.h - f;
    if (falta <= 0) { const n = c.querySelector(".je-n"); if (n.textContent !== "Hora de comer!") { n.textContent = "Hora de comer!"; if (!j.tocou && !document.hidden) { saveXt(x => { if (x.jejum) x.jejum.tocou = 1; }); soa("sino"); self.ZECA_PALCO?.faz("latir"); self.ZECA_PALCO?.diz?.("Acordei com fome! Jejum completo."); } } c.querySelector("span").textContent = `${dur(f)} de jejum`; c.querySelector(".je-c").textContent = "Encerrar"; }
    else { c.querySelector(".je-n").textContent = dur(falta) + " para comer"; c.querySelector("span").textContent = `Começou às ${hora(j.ini)} · termina às ${hora(j.ini + j.h * H)}`; }
    c.querySelector(".bar i").style.width = Math.min(100, f / j.h * 100) + "%"; relogio = setTimeout(pinta, 2e4);
  }
  /* comeu durante o jejum: ele acorda e come junto, sem bronca */
  if (typeof petEats === "function") { const f = petEats; petEats = (...a) => { const r = f(...a); if (ready && X() && pode()) setTimeout(() => acaba("Acordei com o cheirinho! Bora comer."), 0); return r; }; }
  const r0 = self.renderIdeias; self.renderIdeias = () => { r0(); pinta(); }; const p0 = self.afterReady; self.afterReady = () => { p0(); pinta(); };
  document.head.append(Object.assign(document.createElement("style"), { textContent: `#v-hoje>#jejumC{order:31!important}.je-l{display:flex;align-items:center;justify-content:space-between;gap:12px}.je-n{display:block;font-size:22px;font-weight:900;letter-spacing:-.4px}.je-l span{display:block;font-size:15px;font-weight:700;color:var(--muted)}.je-c{flex:none;min-height:50px;padding:0 20px;border:0;border-radius:99px;background:var(--tinta);color:var(--papel);font-weight:900}#jejumC .bar{height:11px;margin-top:14px}.je-op{display:grid;gap:9px;margin:12px 0}.je-b{min-height:64px;text-align:left;padding:8px 18px;border-radius:20px}.je-b b,.je-b small{display:block}.je-b b{font-size:19px}` }));
  self.JEJUM = { dormindo, comeca, acaba, pinta, pode };
})();
