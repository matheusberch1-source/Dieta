/* ---------- comida só por escrito, foto ou print (a pessoa pediu para tirar o áudio) ---------- */
(() => {
  /* atalho, widget e botão do painel: abre o campo já com o teclado */
  self.escreveComi = () => { show("hoje"); const t = $("text"); t.scrollIntoView({ block: "center" }); t.focus({ preventScroll: true }); self.Android?.teclado?.(); };
  /* app instalado antigo com esta página: o widget dele ainda pede para ouvir a comida */
  const ouve0 = self.onOuve; self.onOuve = (s, t) => { if (s === "abre" && t === "O que você comeu?") { try { Android.ouvePara(false); } catch {} return escreveComi(); } return ouve0?.(s, t); };

  /* "o que tem de janta?" também por foto: os nomes lidos na imagem montam o prato, sem registrar nada */
  let espera = null;
  const para = () => { espera = null; };
  self.fotoDoTem = fn => {
    if ($("photo").hidden || !self.ENVIA) return; const g = $("dlg").querySelector("form"); if (!g) return;
    const b = button("📸 Mandar foto ou print", () => { $("dlg").close(); ENVIA.escolhe(true); espera = { fn, ate: Date.now() + 5 * 6e4 }; }, "wide fotoTem"); b.type = "button"; b.style.marginTop = "10px"; g.append(b);
  };
  const escolhe0 = choose; choose = (list, ...r) => {
    const e = espera; para(); if (!e || Date.now() > e.ate || !list?.length) return escolhe0(list, ...r);
    if ($("dlg").open) $("dlg").close(); return e.fn([...new Set(list.map(i => String(i.n).split(",")[0].trim()))].join(", "));
  };
  /* tocou no botão de foto comum depois: volta a ser registro */
  document.addEventListener("click", e => { if (e.target.closest?.("#photo,#send")) para(); }, true);
})();
