/* ---------- Zeca no iPhone: aberto pelo endereço e guardado na Tela de Início ----------
 * O iPhone separa o que é do Safari do que é do ícone. Por isso o convite vem antes de a pessoa se apresentar:
 * quem começa no Safari e depois guarda o ícone teria de começar de novo. No Android nada daqui roda. */
(() => {
  if (self.Android || !/^https?:$/.test(location.protocol)) return;
  const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1), icone = navigator.standalone === true || matchMedia("(display-mode:standalone)").matches, VISTO = "zeca_tela_inicio";
  document.documentElement.classList.add("naweb"); if (iOS) document.documentElement.classList.add("ios");
  const css = document.createElement("style"); css.textContent = `
.ios input,.ios select,.ios textarea{font-size:max(16px,1em)}
.naweb.icone body{overscroll-behavior-y:none}
#ziOS{position:fixed;inset:0;z-index:2147483000;overflow-y:auto;background:#0d2818;color:#eef6f0;display:grid;justify-items:center;align-content:safe center;gap:14px;padding:calc(22px + env(safe-area-inset-top)) 22px calc(26px + env(safe-area-inset-bottom));text-align:center}
#ziOS img{width:104px;height:104px;border-radius:24px}#ziOS h1{margin:0;font-size:27px;line-height:1.15;text-wrap:balance}#ziOS p{margin:0;max-width:34ch;font-size:16.5px;color:#cfe3d6}
#ziOS ol{list-style:none;margin:4px 0;padding:0;width:100%;max-width:400px;display:grid;gap:10px;text-align:left}#ziOS li{display:grid;grid-template-columns:36px 1fr;gap:12px;align-items:center;padding:13px 14px;border-radius:18px;background:#163a25;font-size:17px;font-weight:700}
#ziOS li>i{display:grid;place-items:center;width:36px;height:36px;border-radius:50%;background:#ffd23f;color:#2d2200;font-style:normal;font-weight:900}#ziOS svg{width:22px;height:22px;vertical-align:-5px;fill:none;stroke:#6cb8ff;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
#ziOS button{min-height:48px;border:0;background:none;box-shadow:none;color:#a9c9b4;font-size:16px;font-weight:800;text-decoration:underline}`;
  document.head.append(css); if (icone) { document.documentElement.classList.add("icone"); navigator.storage?.persist?.().catch(() => {}); }

  /* convite: só no Safari do iPhone, e antes da apresentação */
  let visto = null; try { visto = localStorage.getItem(VISTO); } catch {}
  if (iOS && !icone && !visto) {
    const o = document.createElement("div"); o.id = "ziOS"; o.setAttribute("role", "dialog"); o.setAttribute("aria-label", "Pôr o Zeca na Tela de Início");
    o.innerHTML = `<img src="iphone-180.png" alt=""><h1>Coloque o Zeca no seu iPhone</h1><p>Leva 10 segundos. Depois ele abre pelo ícone, em tela cheia e sem internet.</p><ol><li><i>1</i><span>Toque em <b>Compartilhar</b> <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 15V3M8 7l4-4 4 4M7 11H5v10h14V11h-2"/></svg> no Safari</span></li><li><i>2</i><span>Role e toque em <b>Adicionar à Tela de Início</b></span></li><li><i>3</i><span>Toque em <b>Adicionar</b> e abra pelo ícone</span></li></ol><p>Se não achar Compartilhar, toque nos três pontinhos do Safari.</p><button type="button">Usar só no navegador</button>`;
    o.querySelector("button").onclick = () => { try { localStorage.setItem(VISTO, "1"); } catch {} o.remove(); }; document.body.append(o);
  }

  /* sem internet e atualização: a página guardada abre sempre; a nova só entra inteira */
  if (!("serviceWorker" in navigator) || !self.isSecureContext) return;
  navigator.serviceWorker.register("sw.js").catch(() => {});
  let nova = 0, baixando = false; const cartao = document.getElementById("upd"), bt = document.getElementById("update"), msgU = document.getElementById("updMsg");
  const diz = t => { if (msgU) msgU.textContent = t; };
  async function procura(tocou) {
    if (baixando) return; baixando = true;
    try {
      if (tocou) diz("Procurando…"); const v = (await (await fetch("versao.json?" + Date.now(), { cache: "no-store" })).json()).v;
      if (v > VERSAO && nova < v) {
        if (tocou) diz("Baixando a versão " + v + "…"); const r = await fetch("app.html?v=" + v, { cache: "reload" }), t = await r.clone().text();
        if (!r.ok || !t.includes("VERSAO=" + v) || !/<\/script>\s*(<\/body>\s*)?(<\/html>)?\s*$/.test(t.slice(-200))) throw 0;   // chegou pela metade ou ainda é a antiga
        const c = await caches.open("zeca"); await c.put(new URL("app.html", location.href).href, r); nova = v;
      }
      if (nova) { diz("Versão " + nova + " pronta. Toque para abrir."); if (bt) bt.textContent = "✨ Abrir a versão nova"; if (!tocou) toast("Versão nova pronta. Ela entra quando você abrir o app de novo."); } else if (tocou) diz("Você já tem a mais nova. Versão " + VERSAO);
    } catch { if (tocou) diz("Não consegui agora. Confira a internet e tente de novo."); }
    baixando = false;
  }
  if (cartao && bt) { cartao.hidden = false; diz("Versão " + VERSAO); bt.onclick = () => nova ? location.reload() : procura(true); }
  const pronto = self.afterReady; self.afterReady = () => { pronto?.(); setTimeout(() => procura(false), 6000); };
})();
