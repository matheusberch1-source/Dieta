/* ---------- Atualizar o app: o mesmo cartão em Ajustes no Android e no navegador ----------
 * Só avisa e espera: a versão nova entra quando a pessoa toca em Atualizar. Os dados não são tocados. */
self.ATUALIZA = (() => {
  const web = !self.Android && /^https?:$/.test(location.protocol); if (!self.Android && !web) return null;
  const FONTE = self.Android ? "https://raw.githubusercontent.com/matheusberch1-source/Dieta/main/versao.json" : "versao.json";
  const cx = document.getElementById("upd"), bt = document.getElementById("update"), msg = document.getElementById("updMsg"), tit = el("h2", "", "Atualização"), lista = el("ul", "up-l"); let nova = 0, novidades = [], ocupado = false, fase = "", erro = "";
  cx.prepend(tit, lista); cx.hidden = false;
  const css = document.createElement("style"); css.textContent = `#upd{display:grid;gap:10px;text-align:left}#upd h2,#upd .note{margin:0}#upd.nova{border:2px solid var(--brand)}.up-l{list-style:none;margin:0;padding:0;display:grid;gap:7px;font-size:15.5px;line-height:1.3}.up-l:empty{display:none}`; document.head.append(css);

  function pinta() {
    const tem = nova > VERSAO; cx.classList.toggle("nova", tem); bt.disabled = !!fase;
    tit.textContent = tem ? "✨ Tem nova versão disponível" : "Atualização";
    lista.replaceChildren(...(tem ? novidades : []).map(n => { const l = document.createElement("li"); l.textContent = n; return l; }));
    bt.textContent = fase === "baixa" ? "Atualizando…" : fase === "procura" ? "Procurando…" : tem ? "Atualizar" : "Procurar atualização"; bt.classList.toggle("primary", tem);
    msg.textContent = erro || (fase === "baixa" ? "Não feche o app. Leva alguns segundos." : tem ? `Versão ${nova}. Você está na ${VERSAO}. Seus dados continuam no lugar.` : `Você está na versão ${VERSAO}.`);
    const aba = document.getElementById("t-meta"), p = aba?.querySelector(".dot"); if (!tem) p?.remove(); else if (aba && !p) { const d = el("span", "dot"); d.setAttribute("aria-label", "Atualização disponível"); aba.append(d); }
  }
  function achou(v, l = []) {
    if (!(v > VERSAO)) { nova = 0; return pinta(); } nova = v; novidades = (Array.isArray(l) ? l : []).filter(n => typeof n === "string").slice(0, 5).map(n => n.slice(0, 160)); pinta();
    if (pref("avisouV") !== String(v)) { pref("avisouV", String(v)); setTimeout(() => toast("✨ Tem nova versão. Abra Ajustes e toque em Atualizar."), 1800); }
  }
  async function procura(tocou) {
    if (ocupado) return; ocupado = true; if (tocou) { erro = ""; fase = "procura"; pinta(); }
    try { const r = await fetch(FONTE + "?t=" + Date.now(), { cache: "no-store", signal: AbortSignal.timeout(12000) }); if (!r.ok) throw 0; const j = await r.json(); fase = ""; if (tocou) erro = ""; achou(+j.v, j.n); if (tocou && !nova) { msg.textContent = `Você já está na mais nova, a versão ${VERSAO}.`; } }
    catch { fase = ""; if (tocou) erro = "Não consegui agora. Confira a internet e tente de novo."; pinta(); if (tocou) erro = ""; }
    ocupado = false;
  }
  async function instala() {
    if (ocupado) return; erro = ""; fase = "baixa"; pinta(); pref("quisV", String(nova));
    if (self.Android) return Android.update();       // confere a assinatura, troca e reabre; se der errado, chama onUpdateError
    ocupado = true;
    try {
      const r = await fetch("app.html?v=" + nova + "&t=" + Date.now(), { cache: "reload" }), t = await r.clone().text();
      if (!r.ok || !t.includes("VERSAO=" + nova) || !/<\/script>\s*(<\/body>\s*)?(<\/html>)?\s*$/.test(t.slice(-200))) throw 0;   // chegou pela metade ou ainda é a antiga
      if (self.caches) { const c = await caches.open("zeca"), k = new URL("app.html", location.href).href, velha = await c.match(k); if (velha) { await (await caches.open("zeca-antes")).put(k, velha); localStorage.setItem("zeca_troca", "1"); } await c.put(k, r); }
      location.reload();
    } catch { ocupado = false; fase = ""; erro = "Não consegui baixar. Nada mudou. Tente de novo em alguns minutos."; pinta(); }
  }
  self.onUpdateError = t => { fase = ""; erro = t; pinta(); };
  bt.onclick = () => nova > VERSAO ? instala() : procura(true);
  /* pediu e continua na antiga: o servidor ainda está espalhando a nova */
  const quis = +pref("quisV") || 0; if (quis > VERSAO) erro = "A versão nova ainda está chegando. Tente de novo em 5 minutos."; if (quis) pref("quisV", "");
  /* abriu direito: a cópia da versão anterior não é mais necessária para voltar (ver o começo do index.html) */
  if (web) { const p = self.afterReady; self.afterReady = () => { p?.(); try { localStorage.removeItem("zeca_troca"); } catch {} }; }
  pinta(); return { procura, achou, instala };
})();
