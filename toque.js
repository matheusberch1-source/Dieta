/* ---------- toque macio e o que o widget quadrado precisa saber ----------
 * O botão cede na hora em que o dedo encosta e volta com mola quando solta. Toque rápido também mostra o movimento inteiro. */
(() => {
  const ALVO = "button,summary,[role=button],[role=tab],.rcp-card,.rcp-item", calmo = matchMedia("(prefers-reduced-motion:reduce)");
  let no = null, desde = 0, x0 = 0, y0 = 0;
  const solta = (ja) => { const n = no; if (!n) return; no = null; const t = Math.max(0, 90 - (performance.now() - desde)); if (ja || !t) n.classList.remove("aperta"); else setTimeout(() => n.classList.remove("aperta"), t); };
  addEventListener("pointerdown", e => { solta(true); if (e.button) return; const n = e.target.closest?.(ALVO); if (!n || n.disabled || n.closest("[inert]")) return; no = n; desde = performance.now(); x0 = e.clientX; y0 = e.clientY; n.classList.add("aperta"); }, { passive: true, capture: true });
  addEventListener("pointermove", e => { if (no && Math.hypot(e.clientX - x0, e.clientY - y0) > 12) solta(true); }, { passive: true, capture: true });
  for (const t of ["pointerup", "pointercancel"]) addEventListener(t, () => solta(t === "pointercancel"), { passive: true, capture: true });
  addEventListener("click", e => { if (e.isTrusted && e.target.closest?.(ALVO)) try { vib(7); } catch {} }, { capture: true });
  document.head.append(Object.assign(document.createElement("style"), { textContent: `
button,summary,[role=button],[role=tab]{-webkit-tap-highlight-color:transparent;touch-action:manipulation;-webkit-user-select:none;user-select:none}
button,summary,[role=button],[role=tab],.rcp-card,.rcp-item{transition:scale .42s cubic-bezier(.2,1.7,.35,1),opacity .25s,background-color .2s,color .2s}
.aperta:not(:disabled){scale:.955;opacity:.86;transition:scale .09s ease-out,opacity .09s!important}
:is(.wide,.primary,.zob-pri,.zob-op,.ftL,.rcp-card,.item,summary,.je-b,.plan).aperta{scale:.978}
:is(.kn-m,#mao,.ftM,nav button,.zob-mm button).aperta{scale:.9}
@media(prefers-reduced-motion:reduce){button,summary,[role=button]{transition:none!important}.aperta:not(:disabled){scale:1;transition:none!important}}` }));

  /* última comida registrada, para o "sem comer há…" */
  function comeu() {
    let m = 0; for (let i = 0; i < 40; i++) { const k = dayAt(-i); for (const it of day(k).items) { const t = num(it.t); m = Math.max(m, t && iso(new Date(t)) === k ? t : new Date(k + "T12:00").getTime()); } if (m) break; } return Math.min(m, Date.now());
  }
  const p0 = self.panelMais; self.panelMais = () => { const j = self.JEJUM?.pode() ? xt().jejum : null; return { ...p0?.(), comeu: comeu(), jejIni: j?.ini || 0, jejH: j?.h || 0 }; };
  /* o Caramelo do widget, com a roupa e a idade dele */
  const HW = [["hw_bem", "latir", 1.7], ["hw_espera", "parado", .6], ["hw_triste", "triste", 1.5], ["hw_noite", "dormir", 2.6]];
  function busto(cena, em, ov = {}) {
    const n = 620, f = self.ZECA_DUO.foto(cena, em, n, { zoom: .82, ...ov }), d = f.getContext("2d").getImageData(0, 0, n, n).data; let a = n, b = 0, c = n, e = 0;
    for (let y = 0; y < n; y += 2) for (let x = 0; x < n; x += 2) if (d[(y * n + x) * 4 + 3] > 14) { if (x < a) a = x; if (x > b) b = x; if (y < c) c = y; if (y > e) e = y; }
    const h = Math.round((e - c) * .84), w = b - a + 4, s = Math.min(1, 420 / Math.max(w, h)), o = document.createElement("canvas"); o.width = Math.round(w * s); o.height = Math.round(h * s); o.getContext("2d").drawImage(f, a - 2, c, w, h, 0, 0, o.width, o.height); return o;
  }
  if (self.Android?.healthOpen) {
    const l0 = self.looksNovos; self.looksNovos = () => [...(l0?.() || LOOKS()), ...HW.map(([id, c, t]) => [id, "", 0, 420, { busto: [c, t] }])];
    const s0 = shot; shot = (n, u, z, o) => o?.busto ? Promise.resolve(busto(...o.busto)) : s0(n, u, z, o);
  }
  self.TOQUE = { comeu, busto, HW };
})();
