/* ---------- a cozinha em 3D: cada aparelho é uma peça que acende ao toque ----------
 * cozinha_fotos.js (mascote/cozinha) traz a cozinha apagada e cada aparelho aceso, já recortado. O aparelho é um botão de verdade: quem anima é só opacidade e tamanho, então nunca trava. */
self.COZINHA = (() => {
  const D = self.COZ_FOTO, IDS = Object.keys(D.p);
  /* cria a cozinha em um lugar. sel: Set do que está aceso. fixa: só mostra, sem escolher */
  function cria(box, sel, muda, { fixa = false } = {}) {
    const cv = document.createElement("div"), B = {}; cv.className = "cz" + (fixa ? " fixa" : ""); cv.style.aspectRatio = D.w + "/" + D.h; cv.setAttribute("role", fixa ? "img" : "group"); cv.setAttribute("aria-label", fixa ? "Cozinha com os aparelhos escolhidos" : "Cozinha: toque nos aparelhos que você tem");
    const foto = (src, c) => { const i = new Image(); i.alt = ""; i.draggable = false; i.decoding = "async"; i.src = src; if (c) i.style.cssText = `left:${c[0]}%;top:${c[1]}%;width:${c[2]}%;height:${c[3]}%`; cv.append(i); return i; };
    const f = foto(D.f); f.className = "cz-f"; const P = {}; for (const id of IDS) { P[id] = foto(D.p[id].i, D.p[id].c); P[id].className = "cz-p"; }
    if (!fixa) for (const id of IDS) { const q = D.p[id].t, fx = Math.max(1.2, (15 - q[2]) / 2), t = [Math.min(q[0] - fx, 100 - q[2] - 2 * fx), q[1] - 1, q[2] + 2 * fx, q[3] + 2], b = document.createElement("button"); b.type = "button"; b.dataset.ap = id; b.setAttribute("aria-label", RECEITAS.AP[id][0]); b.style.cssText = `left:${t[0]}%;top:${t[1]}%;width:${t[2]}%;height:${t[3]}%`; b.innerHTML = '<i><svg viewBox="0 0 24 24" aria-hidden="true"><path class="m" d="M12 5v14M5 12h14"/><path class="v" d="M5 12.5l4.5 4.5L19 7.5"/></svg></i>'; b.onclick = () => alterna(id); B[id] = b; cv.append(b); }
    const pinta = () => { for (const id of IDS) { const on = sel.has(id); P[id].classList.toggle("on", on); if (B[id]) { B[id].classList.toggle("on", on); B[id].setAttribute("aria-pressed", String(on)); } } };
    function alterna(id) { sel.has(id) ? sel.delete(id) : sel.add(id); vib(12); pinta(); muda?.(id, sel.has(id)); }
    box.append(cv); pinta(); Promise.all([f, ...Object.values(P)].map(i => i.decode?.().catch(() => { }))).then(() => cv.classList.add("ok"));
    return { cv, alterna, pede() { }, acende(id) { sel.clear(); if (id) sel.add(id); pinta(); }, para() { } };
  }
  return { cria, IDS };
})();
