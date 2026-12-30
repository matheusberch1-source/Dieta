/* ---------- Mandar foto ou print: abre sempre, no Android e no navegador ----------
 * Print com texto é lido no próprio aparelho, sem chave. Foto de prato precisa da IA: aí, e só aí, o app oferece a chave.
 * Toda leitura mostra o andamento e termina com o resultado ou com o que fazer agora. */
(() => {
  const dlg = $("dlg"), abreD = HTMLDialogElement.prototype.showModal; dlg.showModal = () => { if (!dlg.open) abreD.call(dlg); };
  const css = el("style"); css.textContent = `.env{display:grid;gap:12px;justify-items:center;text-align:center}.env img{max-width:100%;max-height:30vh;border-radius:14px;object-fit:contain}.env p{margin:0}.env ol{margin:0;padding-left:22px;text-align:left;display:grid;gap:8px}.env-2{display:grid;grid-template-columns:1fr 1fr;gap:10px}.env-2 button{display:grid;justify-items:center;align-content:center;gap:3px;min-height:138px;padding:14px 8px;border:0;border-radius:26px;background:var(--soft);color:var(--fg);box-shadow:none}.env-2 i{font-style:normal;font-size:42px;line-height:1.1}.env-2 b{font-size:18px;font-weight:900}.env-2 small{font-size:14px;font-weight:700;color:var(--muted)}.lg-t{margin:0 0 12px;font-weight:700;color:var(--muted)}.lg{list-style:none;counter-reset:l;margin:0 0 12px;padding:0;display:grid;gap:16px;text-align:left}.lg li{counter-increment:l;position:relative;padding-left:46px}.lg li::before{content:counter(l);position:absolute;left:0;top:0;width:33px;height:33px;border-radius:50%;display:grid;place-items:center;background:var(--tinta);color:var(--papel);font-weight:900}.lg b{display:block;font-size:17px;font-weight:900;line-height:1.3;padding-top:4px}.lg span{display:block;font-size:15px;color:var(--muted);font-weight:600}.lg :is(.lg-b,.lg-c){margin-top:9px;display:flex;gap:8px}.lg .lg-b :is(a,button){flex:1;display:grid;place-items:center;min-height:50px;border:0;border-radius:99px;background:var(--soft);color:var(--fg);font-weight:900;text-decoration:none;font-size:16px}.lg .lg-c input{flex:1;min-width:0;min-height:50px}.lg .lg-c button{width:auto;min-height:50px;padding:0 20px;border-radius:99px;border:0;background:var(--soft);color:var(--fg);font-weight:900}`; document.head.append(css);

  /* ligar a leitura de prato: três passos, a chave é conferida na hora e a foto que estava esperando segue sozinha */
  const SITE = "https://aistudio.google.com/apikey", abreSite = () => !!self.Android?.clip;
  const confere = async k => { try { const r = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=1", { headers: { "x-goog-api-key": k }, signal: timeoutSig(12000) }); return r.ok || r.status === 429 ? "ok" : [400, 401, 403].includes(r.status) ? "ruim" : "talvez"; } catch { return "talvez"; } };
  askKey = depois => {
    const a = dialog("Ligar a foto de prato", `<p class="lg-t">É grátis e só precisa uma vez.</p><ol class="lg"><li><b>Abra o site do Google</b><span>Entre com a sua conta.</span><div class="lg-b"></div></li><li><b>Toque em Criar chave e copie</b><span>Em inglês, aparece como Create API key.</span></li><li><b>Volte aqui e cole</b><div class="lg-c"><input id="keyIn" type="password" autocomplete="off" placeholder="Sua chave" aria-label="Chave"></div></li></ol><p class="note" id="keyMsg" role="status">A chave fica só neste celular. No plano grátis, o Google pode usar as fotos para melhorar os produtos dele.</p>`), i = $("keyIn"), diz = t => { $("keyMsg").textContent = t; };
    const passo1 = dlg.querySelector(".lg-b");
    if (self.Android && !abreSite()) passo1.append(button("Copiar o endereço", () => { const t = el("textarea"); t.value = SITE; dlg.append(t); t.select(); let ok = false; try { ok = document.execCommand("copy"); } catch {} t.remove(); toast(ok ? "Copiado. Cole no navegador." : "Digite aistudio.google.com/apikey no navegador."); }));
    else if (self.Android) passo1.append(button("Abrir o site", () => Android.site(SITE)));
    else { const l = el("a", "", "Abrir o site"); l.href = SITE; l.target = "_blank"; l.rel = "noopener"; passo1.append(l); }
    if (abreSite() || navigator.clipboard?.readText) dlg.querySelector(".lg-c").append(button("Colar", async () => { let t = ""; try { t = abreSite() ? Android.clip() : await navigator.clipboard.readText(); } catch {} t = String(t || "").trim(); if (!/^[\w.-]{20,120}$/.test(t)) return diz("Não achei uma chave copiada. Copie no site e toque em Colar de novo."); i.value = t; salva(); }));
    let indo = false; const b = button("Salvar", () => salva(), "primary");
    const salva = async () => {
      const v = i.value.trim(); if (!v) return diz("Cole a chave primeiro."); if (indo) return; indo = true; b.disabled = true; b.textContent = "Conferindo…"; const r = await confere(v); indo = false; b.disabled = false; b.textContent = "Salvar"; if (!i.isConnected || !dlg.open) return;
      if (r === "ruim") return diz("Essa chave não funcionou. Copie de novo no site, inteira, e cole aqui.");
      setKey(v); dlg.close(); useKey(); self.ZecaSom?.toca("coracao"); if (typeof depois === "function") depois(); else toast(r === "ok" ? "Pronto! Já pode mandar foto de prato." : "Salvei. Sem internet, confiro na primeira foto.");
    };
    a.append(b, button("Agora não", () => dlg.close()));
  };

  /* andamento e fim de cada leitura */
  const mostra = async (file, lendo) => {
    if (busy) return void toast("Ainda estou lendo a outra imagem.");
    const url = URL.createObjectURL(file); dialog("Lendo a imagem", `<div class="env"><img alt="" src="${url}" onerror="this.hidden=true"><p id="envMsg" role="status">Começando…</p></div>`);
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
  const galeria = () => { const f = $("file"); f.value = ""; f.click(); };   // vazio antes: escolher a mesma imagem de novo também vale
  const camera = el("input"); Object.assign(camera, { type: "file", accept: "image/*", hidden: true, id: "fileCam" }); camera.setAttribute("capture", "environment"); camera.onchange = () => { const f = camera.files[0]; if (f) lerVarios([f]); }; document.body.append(camera);
  const temCamera = () => self.Android ? !!Android.healthOpen : matchMedia("(pointer:coarse)").matches;
  /* câmera ou galeria para outra finalidade: entrega o arquivo escolhido (ou lista se multi) */
  const pega = (titulo, dica, fn, multi) => {
    const abre = cam => { const i = el("input"); Object.assign(i, { type: "file", accept: "image/*", hidden: true, className: "filePega" }); if (cam) i.setAttribute("capture", "environment"); else if (multi && (!self.Android || !!Android.imagem)) i.multiple = true; const sai = l => { i.remove(); fn(multi ? l : l[0]); }; i.onchange = () => sai([...i.files]); i.oncancel = () => sai([]); document.querySelectorAll(".filePega").forEach(x => x.remove()); document.body.append(i); i.click(); };
    if (!temCamera()) return abre(false); let foi = 0; const a = dialog(titulo, `<div class="env-2"></div>`);
    dlg.querySelector(".env-2").append(button(`<i>📷</i><b>Tirar foto</b><small>${dica}</small>`, () => { foi = 1; dlg.close(); abre(true); }), button("<i>🖼️</i><b>Galeria</b><small>foto que já tirei</small>", () => { foi = 1; dlg.close(); abre(false); })); a.closeBtn();
    if (multi) dlg.addEventListener("close", () => { if (!foi) fn([]); }, { once: true });
  };
  const escolhe = so => {
    if (so === true && !temCamera()) return galeria(); const a = dialog("Mandar uma imagem", `<div class="env-2"></div>`), g = dlg.querySelector(".env-2");
    if (temCamera()) g.append(button("<i>📷</i><b>Tirar foto</b><small>prato ou marmita</small>", () => { dlg.close(); camera.value = ""; camera.click(); })); g.append(button("<i>🖼️</i><b>Galeria</b><small>foto, marmita ou print</small>", () => { dlg.close(); galeria(); }));
    if (so !== true) { const t = button("<i>🏷️</i><b>Tabela nutricional</b><small>soma quanto vai dar</small>", () => { dlg.close(); rotuloFoto(); }); if (temCamera()) t.style.gridColumn = "1/-1"; g.append(t); }
    if (!sample) a.append(button("Ligar a leitura de foto de prato", () => askKey(), "wide")); a.closeBtn();
  };

  /* imagem compartilhada de outro app: lê direto, sem pedir chave */
  checkShared = () => {
    const s = self.Android?.shared?.(); if (s) pending = s.split("\n").filter(Boolean).slice(0, 6).map(b => new Blob([Uint8Array.from(atob(b), c => c.charCodeAt(0))], { type: "image/jpeg" }));
    if (!pending || !ready) return; const f = [].concat(pending); pending = null; show("hoje"); lerVarios(f);
  };
  const liga = () => { $("photo").hidden = false; $("photo").onclick = () => escolhe(); $("file").multiple = !self.Android || !!Android.imagem; /* app antigo: escolher várias fazia a foto única sumir em algumas galerias */ $("file").onchange = e => lerVarios(e.target.files); $("aiCard").hidden = false; $("aiKey").onclick = () => askKey(); $("aiKey").classList.toggle("primary", !sample); if (!sample) useKey(); if (self.Android) self.checkShared = checkShared; };
  const antes = self.afterReady; self.afterReady = () => { antes?.(); liga(); if (pending) checkShared(); }; liga();
  self.ENVIA = { escolhe, galeria, pega };
})();
