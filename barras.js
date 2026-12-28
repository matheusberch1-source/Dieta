/* ---------- as barras do celular e a volta para a tela principal ---------- */
(() => {
  /* em cima, a cor do céu do Caramelo quando ele está no alto da tela; embaixo, a da página. Antes as duas ficavam claras e pareciam tarjas brancas */
  let ultima = "";
  const cor = () => getComputedStyle(document.documentElement).getPropertyValue("--bg").trim() || "#f6f3f0";
  /* tem alguma tela por cima? procura, no meio da tela, algo preso nela que não seja o menu */
  const coberto = () => { if ($("dlg")?.open) return true; for (let n = document.elementFromPoint(innerWidth / 2, innerHeight / 2); n && n !== document.body; n = n.parentElement) if (n.tagName !== "NAV" && getComputedStyle(n).position === "fixed") return true; return false; };
  function tintas() {
    const base = cor(); let topo = base; const s = $("streak");
    if (s && !$("v-hoje")?.hidden && !coberto()) {
      const p = [...(self.ZECA_DUO?.palcos || [])].find(q => s.contains(q.cv)), r = p?.cv.getBoundingClientRect(), no = p?.st.P?.a.no;
      if (r && no && r.top < 24 && r.bottom > 60) topo = CARAMELO.corTopo(no);
    }
    return [topo, base];
  }
  function pinta() {
    if (!self.Android?.barras || !ready || $("abre")) return;
    const [a, b] = tintas(), k = a + b; if (k === ultima) return; ultima = k; Android.barras(a, b);
  }
  let pedido = 0; const logo = () => { if (!pedido) pedido = requestAnimationFrame(() => { pedido = 0; pinta(); }); };
  addEventListener("scroll", logo, { passive: true });
  const show0 = show; show = (...a) => { const r = show0(...a); logo(); return r; };
  const tema0 = theme; theme = (...a) => { const r = tema0(...a); ultima = ""; logo(); return r; };
  new MutationObserver(logo).observe(document.body, { childList: true });
  setInterval(() => { if (!document.hidden) pinta(); }, 1200);

  /* tocou no ícone ou voltou depois de um tempo: abre na tela principal, no alto. Só não mexe em treino, corrida ou janela aberta */
  self.voltaInicio = () => {
    if (!ready || coberto() || session() || self.gps?.()?.on || document.activeElement?.matches?.("input,textarea")) return false;
    show("hoje"); scrollTo(0, 0); return true;
  };
  self.BARRAS = { tintas, pinta };
})();
