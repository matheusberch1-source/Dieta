/* ---------- a cozinha em 3D: gira com o dedo e acende o aparelho que a pessoa tem ----------
 * As imagens vêm de cozinha_fotos.js (mascote/cozinha): 11 ângulos com tudo aceso, 11 com tudo apagado e o mapa que diz qual aparelho está em cada ponto. */
self.COZINHA = (() => {
  const IDS = ["fogao", "forno", "micro", "airfryer", "liquidificador", "pressao", "sanduicheira", "geladeira"], N = 11, LA = 640, AA = 588;
  let fotos = null;
  const abre = s => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = s; });
  function mapa(img) {   // cada ponto vira o número do aparelho; guarda também o meio e o topo de cada um
    const c = document.createElement("canvas"); c.width = LA; c.height = AA; const x = c.getContext("2d", { willReadFrequently: true }); x.imageSmoothingEnabled = false; x.drawImage(img, 0, 0, LA, AA);
    const d = x.getImageData(0, 0, LA, AA).data, m = new Uint8Array(LA * AA), p = IDS.map(() => ({ x: 0, y: 0, n: 0, topo: AA }));
    for (let i = 0; i < m.length; i++) { const v = Math.round(d[i * 4] / 28); if (v > 0 && v < 9) { m[i] = v; const q = p[v - 1]; q.x += i % LA; q.y += i / LA | 0; q.n++; if ((i / LA | 0) < q.topo) q.topo = i / LA | 0; } }
    for (const q of p) if (q.n) { q.x /= q.n; q.y /= q.n; } return { m, p };
  }
  async function carrega() {   // primeiro o ângulo do meio, para aparecer logo; os outros vêm depois
    if (fotos) return fotos.meio; const D = self.COZ_FOTO, f = fotos = { on: [], off: [], map: [] };
    const um = async k => { const [a, b, c] = await Promise.all([abre(D.on[k]), abre(D.off[k]), abre(D.map[k])]); f.map[k] = mapa(c); f.on[k] = a; f.off[k] = b; };
    f.meio = um(5); f.resto = f.meio.then(async () => { for (const k of [4, 6, 3, 7, 2, 8, 1, 9, 0, 10]) { await um(k); await new Promise(r => setTimeout(r, 12)); } });
    return f.meio;
  }
  /* cria a cozinha em um lugar. sel: Set do que está aceso. fixa: só mostra, sem escolher */
  function cria(box, sel, muda, { fixa = false } = {}) {
    const cv = document.createElement("canvas"), x = cv.getContext("2d"); cv.className = "cz"; cv.width = LA; cv.height = AA; cv.setAttribute("role", "img"); cv.setAttribute("aria-label", "Cozinha com fogão, forno, micro-ondas, airfryer, liquidificador, panela de pressão, sanduicheira e geladeira. Toque em um aparelho para escolher."); box.append(cv);
    let ang = 5, vel = 0, dedo = null, raf = 0, vivo = true, onda = null, fala = null, mostra = calm() ? 0 : 1, t0 = 0, ult = 0; const pronto = new Map();
    const chave = s => IDS.map(i => s.has(i) ? 1 : 0).join("");
    function monta(k, s) {   // apagado + pedaço aceso dos escolhidos
      const id = k + chave(s); if (pronto.has(id)) return pronto.get(id); const c = document.createElement("canvas"); c.width = LA; c.height = AA; const y = c.getContext("2d");
      if (s.size) { const M = fotos.map[k].m, im = y.createImageData(LA, AA), d = im.data, on = IDS.map(i => s.has(i)); for (let i = 0; i < M.length; i++) if (M[i] && on[M[i] - 1]) d[i * 4 + 3] = 255; const b = document.createElement("canvas"); b.width = LA; b.height = AA; b.getContext("2d").putImageData(im, 0, 0); y.filter = "blur(.8px)"; y.drawImage(b, 0, 0); y.filter = "none"; y.globalCompositeOperation = "source-in"; y.drawImage(fotos.on[k], 0, 0, LA, AA); y.globalCompositeOperation = "destination-over"; }
      y.drawImage(fotos.off[k], 0, 0, LA, AA); if (pronto.size > 14) pronto.delete(pronto.keys().next().value); pronto.set(id, c); return c;
    }
    const perto = a => { let k = Math.round(a); if (fotos.on[k]) return k; for (let d = 1; d < N; d++) { if (fotos.on[k - d]) return k - d; if (fotos.on[k + d]) return k + d; } return 5; };
    function pino(q, txt, esc, forte) {
      x.save(); x.translate(q.x, Math.max(34, q.topo - 14)); x.scale(esc, esc); x.font = "900 " + (txt ? 21 : 20) + "px Nunito,system-ui,sans-serif"; const w = txt ? x.measureText(txt).width + 58 : 34;
      const fim = prende(q.x, w / 2 + 6, LA - w / 2 - 6) - q.x; x.translate(fim, 0); x.fillStyle = "#2b1a1f22"; x.beginPath(); x.roundRect(-w / 2, -15, w, 34, 17); x.fill(); x.fillStyle = forte ? "#1f9d5b" : "#fff"; x.beginPath(); x.roundRect(-w / 2, -18, w, 34, 17); x.fill();
      x.strokeStyle = x.fillStyle = forte ? "#fff" : "#8a7a73"; x.lineWidth = 4; x.lineCap = x.lineJoin = "round"; const cx = txt ? -w / 2 + 18 : 0; x.beginPath(); if (forte) { x.moveTo(cx - 7, -1); x.lineTo(cx - 2, 5); x.lineTo(cx + 7, -6); } else { x.moveTo(cx - 6, -1); x.lineTo(cx + 6, -1); x.moveTo(cx, -7); x.lineTo(cx, 5); } x.stroke();
      if (txt) { x.fillStyle = forte ? "#fff" : "#2b1a1f"; x.textBaseline = "middle"; x.fillText(txt, cx + 16, 0); } x.restore();
    }
    const prende = (v, a, b) => Math.max(a, Math.min(b, v));
    function pinta(t) {
      if (!fotos?.on[5]) return; const k = perto(ang), P = fotos.map[k].p; x.clearRect(0, 0, LA, AA);
      if (onda) { const u = prende((t - onda.t) / 420, 0, 1), e = 1 - (1 - u) ** 3, q = P[IDS.indexOf(onda.id)]; x.drawImage(monta(k, onda.antes), 0, 0); x.save(); x.beginPath(); x.arc(q.x, q.y, 10 + e * 330, 0, 7); x.clip(); x.drawImage(monta(k, sel), 0, 0); x.restore(); if (u >= 1) onda = null; }
      else x.drawImage(monta(k, sel), 0, 0);
      if (!fixa) for (const id of IDS) if (P[IDS.indexOf(id)].n > 300) { const f = fala?.id === id ? Math.max(0, t - fala.t) : 1e9; if (f < 1500) { const e = Math.min(1, f / 260); pino(P[IDS.indexOf(id)], RECEITAS.AP[id][0], .6 + .4 * e + Math.sin(e * Math.PI) * .16, sel.has(id)); } else pino(P[IDS.indexOf(id)], "", .92, sel.has(id)); }
    }
    function quadro(t) {
      raf = 0; if (!vivo || !cv.isConnected) return; const dt = Math.min(50, t - (ult || t)); ult = t; let mexe = !!onda || fala && t - fala.t < 1600;
      if (mostra && !dedo) { t0 ||= t; const u = (t - t0) / (fixa ? 5200 : 2600); ang = 5 + Math.sin(u * Math.PI * 2) * (fixa ? 3.4 : 2.2); mexe = true; if (u >= 1 && !fixa) { mostra = 0; ang = 5; } }
      else if (!dedo && Math.abs(vel) > .0006) { ang += vel * dt; vel *= Math.exp(-dt / 170); if (ang < 0 || ang > N - 1) { ang = prende(ang, 0, N - 1); vel = 0; } mexe = true; }
      pinta(t); if (mexe) pede();
    }
    const pede = () => { if (!raf && vivo) raf = requestAnimationFrame(quadro); };
    const qual = e => { const r = cv.getBoundingClientRect(), X = (e.clientX - r.left) / r.width * LA, Y = (e.clientY - r.top) / r.height * AA, M = fotos?.map[perto(ang)]; if (!M) return null; let v = 0; for (const [a, b] of [[0, 0], [14, 0], [-14, 0], [0, 14], [0, -14], [22, 22], [-22, -22], [22, -22], [-22, 22]]) { const i = (Y + b | 0) * LA + (X + a | 0); if ((v = M.m[i])) break; } if (v) return IDS[v - 1]; let id = null, d0 = 46; for (let i = 0; i < 8; i++) { const q = M.p[i], d = Math.hypot(q.x - X, q.topo - 14 - Y); if (q.n > 300 && d < d0) { d0 = d; id = IDS[i]; } } return id; };
    function alterna(id) { const antes = new Set(sel); sel.has(id) ? sel.delete(id) : sel.add(id); const t = performance.now(); onda = calm() ? null : { id, antes, t }; fala = { id, t }; vib(12); muda?.(id, sel.has(id)); pede(); }
    cv.addEventListener("pointerdown", e => { if (fixa) return; dedo = { x: e.clientX, y: e.clientY, a: ang, t: performance.now(), ux: e.clientX, ut: performance.now(), foi: false }; mostra = 0; vel = 0; try { cv.setPointerCapture(e.pointerId); } catch {} });
    cv.addEventListener("pointermove", e => { if (!dedo) return; const dx = e.clientX - dedo.x; if (!dedo.foi && Math.abs(dx) > 8) dedo.foi = true; if (dedo.foi) { const n = performance.now(); ang = prende(dedo.a - dx / cv.clientWidth * 13, 0, N - 1); vel = -(e.clientX - dedo.ux) / cv.clientWidth * 13 / Math.max(8, n - dedo.ut); dedo.ux = e.clientX; dedo.ut = n; pede(); } });
    cv.addEventListener("pointerup", e => { const d = dedo; dedo = null; if (!d) return; if (!d.foi && Math.abs(e.clientY - d.y) < 10) { const id = qual(e); if (id) alterna(id); } else { if (performance.now() - d.ut > 80) vel = 0; pede(); } });
    cv.addEventListener("pointercancel", () => { dedo = null; pede(); });
    carrega().then(() => { cv.classList.add("ok"); pede(); }).catch(() => box.classList.add("cz-sem"));
    return { cv, alterna, pede, acende(id) { const antes = new Set(sel); sel.clear(); if (id) sel.add(id); onda = { id: id || "fogao", antes, t: performance.now() }; pede(); }, para() { vivo = false; cancelAnimationFrame(raf); pronto.clear(); } };
  }
  return { cria, IDS };
})();
