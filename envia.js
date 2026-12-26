/* ---------- Mandar foto ou print: abre sempre, no Android e no navegador ----------
 * Print com texto é lido no próprio aparelho, sem chave. Foto de prato precisa da IA: aí, e só aí, o app oferece a chave.
 * Toda leitura mostra o andamento e termina com o resultado ou com o que fazer agora. */
(() => {
  const dlg = $("dlg"), abreD = HTMLDialogElement.prototype.showModal; dlg.showModal = () => { if (!dlg.open) abreD.call(dlg); };
  const css = el("style"); css.textContent = `.env{display:grid;gap:12px;justify-items:center;text-align:center}.env img{max-width:100%;max-height:30vh;border-radius:14px;object-fit:contain}.env p{margin:0}.env ol{margin:0;padding-left:22px;text-align:left;display:grid;gap:8px}.env code{word-break:break-all}`; document.head.append(css);

  /* pedir a chave só quando faz falta, com o passo a passo; depois de salvar, segue de onde parou */
  const SITE = "https://aistudio.google.com/apikey";
  askKey = depois => {
    const a = dialog("Ligar a leitura de fotos", `<div class="env"><ol><li>Abra <b>aistudio.google.com/apikey</b> no navegador e entre com sua conta Google.</li><li>Crie uma chave e copie. É grátis.</li><li>Volte aqui e cole.</li></ol></div><input id="keyIn" type="password" autocomplete="off" placeholder="cole a chave" aria-label="Chave" style="margin-top:12px">`), i = $("keyIn");
    if (self.Android) a.append(button("Copiar o endereço", () => { const t = el("textarea"); t.value = SITE; dlg.append(t); t.select(); let ok = false; try { ok = document.execCommand("copy"); } catch {} t.remove(); toast(ok ? "Copiado. Cole no navegador." : "Digite o endereço no navegador."); }));
    else { const l = el("a", "", "Abrir o site da chave"); l.href = SITE; l.target = "_blank"; l.rel = "noopener"; l.style.cssText = "display:grid;place-items:center;min-height:48px;color:var(--ink);font-weight:800"; a.append(l); }
    a.append(button("Salvar", () => { const v = i.value.trim(); if (!v) return toast("Cole a chave primeiro."); setKey(v); dlg.close(); useKey(); if (typeof depois === "function") depois(); else toast("Pronto. Já pode mandar foto de prato."); }, "primary"), button("Agora não", () => dlg.close()));
  };

  /* andamento e fim de cada leitura */
  const mostra = async (file, lendo) => {
    if (busy) return void toast("Ainda estou lendo a outra imagem.");
    const url = URL.createObjectURL(file); dialog("Lendo a imagem", `<div class="env"><img alt="" src="${url}"><p id="envMsg" role="status">Começando…</p></div>`);
    const nosso = $("envMsg"), espelho = new MutationObserver(() => { const t = $("msg").textContent; if (t) nosso.textContent = t; }); espelho.observe($("msg"), { childList: true, characterData: true, subtree: true });
    let r; try { r = await lendo(); } finally { espelho.disconnect(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
    if (r === "ok") return r;
    const aberto = nosso.isConnected && dlg.open, t = $("msg").textContent; if (!aberto) return r;
    msg("");
    const a = dialog(r === "offline" ? "Guardei a imagem" : "Não deu para ler", `<div class="env"><p>${esc(t || "Não achei comida nesta imagem.")}</p></div>`);
    if (r !== "offline") {
      if (!sample) a.append(button("Ligar a leitura de fotos", () => askKey(() => lerVarios([file])), "primary"));
      a.append(button("Mandar outra imagem", () => { dlg.close(); escolhe(); }), button("Escrever o que comi", () => { dlg.close(); show("hoje"); $("text").focus(); }));
    }
    a.closeBtn(); return r;
  };
  const varios = lerVarios; let dentro = 0;
  lerVarios = async files => {
    const l = [...files || []]; if (!l.length) return; if (!ready) return toast("Abrindo seus dados. Tente de novo em instantes.");
    const img = l.filter(f => /^image\//.test(f.type || "image/")); if (!img.length) return toast("Escolha uma imagem.");
    if (dentro) return toast("Ainda estou lendo a outra imagem."); dentro = 1;
    try { return await mostra(img[0], () => varios(img)); } finally { dentro = 0; }
  };
  const escolhe = () => { const f = $("file"); f.value = ""; f.click(); };   // vazio antes: escolher a mesma imagem de novo também vale

  /* imagem compartilhada de outro app: lê direto, sem pedir chave */
  checkShared = () => {
    const s = self.Android?.shared?.(); if (s) pending = s.split("\n").filter(Boolean).slice(0, 6).map(b => new Blob([Uint8Array.from(atob(b), c => c.charCodeAt(0))], { type: "image/jpeg" }));
    if (!pending || !ready) return; const f = [].concat(pending); pending = null; show("hoje"); lerVarios(f);
  };
  const liga = () => { $("photo").hidden = false; $("photo").onclick = escolhe; $("file").multiple = true; $("file").onchange = e => lerVarios(e.target.files); $("aiCard").hidden = false; $("aiKey").onclick = () => askKey(); if (!sample) useKey(); if (self.Android) self.checkShared = checkShared; };
  const antes = self.afterReady; self.afterReady = () => { antes?.(); liga(); if (pending) checkShared(); }; liga();
  self.ENVIA = { escolhe };
})();
