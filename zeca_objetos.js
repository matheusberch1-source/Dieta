/* ---------- objetos que os mascotes usam em cena: comida, copo, peso, bastão, cipó ----------
 * Cada um recebe (g, mãoE, mãoD, q, t, ta, dados). Chão em y = 0, meio do corpo em x = 0.
 * q.tras: passa duas vezes, antes e depois dos braços. ta: tempo dentro da cena. dados.mord: quando ele morde. */
(() => {
  const { PI, sin, cos, min, max, hypot, atan2, abs } = Math, TAU = PI * 2;
  const mordidas = (d, ta) => (d.mord || []).filter(x => ta >= x).length;
  const cheio = (g, c, f) => { g.fillStyle = c; g.beginPath(); f(); g.fill(); };
  const naMao = (g, h, r, f, dy = 0) => { g.save(); g.translate(h.x, h.y); g.rotate(r); g.translate(0, dy); f(); g.restore(); };
  const some = (d, ta) => (d.some && ta > d.some) || (d.surge && ta < d.surge);
  const entra = (d, ta) => { const u = d.surge ? min(1, (ta - d.surge) / .16) : 1, v = u - 1; return max(.01, 1 + 2.9 * v * v * v + 1.9 * v * v); };
  /* o que se come vai sumindo por cima, com a marca do dente */
  const come = (g, topo, y, w, f) => { g.save(); if (topo) { g.beginPath(); g.moveTo(-60, 90); g.lineTo(-60, y); for (let i = 0; i < 3; i++) g.quadraticCurveTo(-w + w * 2 * (i + .5) / 3, y + 9, -w + w * 2 * (i + 1) / 3, y - 1); g.lineTo(60, y); g.lineTo(60, 90); g.clip(); } f(); g.restore(); };

  self.ZecaObjetos = {
    banana(g, E, D, q, t, ta, d) {
      if (q.tras || some(d, ta)) return;
      const n = mordidas(d, ta), k = entra(d, ta) * 1.25;
      naMao(g, D, -.12 - q.p.mDb * .5, () => {
        g.scale(k, k);
        come(g, n, -40 + n * 11, 12, () => { cheio(g, "#F0DDA0", () => g.roundRect(-8, -42, 17, 44, 8)); cheio(g, "#FFF4CF", () => g.roundRect(-8, -42, 12, 44, 6)); });
        cheio(g, "#FFC928", () => g.roundRect(-10, -8, 20, 30, 8));
        for (const [r, c] of [[-1.15, "#E5A912"], [1.15, "#E5A912"], [.25, "#FFD84F"]]) { g.save(); g.translate(0, -5); g.rotate(r + sin(t * 9) * .03); cheio(g, c, () => { g.moveTo(-6, 0); g.quadraticCurveTo(-8, 18, 0, 25); g.quadraticCurveTo(8, 18, 6, 0); }); g.restore(); }
      }, -2);
    },
    garrafa(g, E, D, q, t, ta, d) {
      if (q.tras) return;
      const k = max(0, min(1, q.p.mDt)), v = atan2(q.boca[1] - D.y, q.boca[0] - D.x) + PI / 2;
      naMao(g, D, -.1 * (1 - k) + (v < -PI ? v + TAU : v > 0 ? v - TAU : v) * k, () => { g.translate(0, k * -4);
        cheio(g, "#0B7FC0", () => g.roundRect(-11, -32, 22, 44, 8)); cheio(g, "#3DB5F2", () => g.roundRect(-11, -32, 17, 42, 7));
        cheio(g, "#BFE6FB", () => g.roundRect(-7, -26, 4, 24, 2)); cheio(g, "#E4F4FD", () => g.roundRect(-6, -42, 12, 11, 3));
      }, -3);
    },
    barra(g, E, D, q) {
      if (!q.tras) return;
      const a = atan2(D.y - E.y, D.x - E.x);
      g.save(); g.translate((E.x + D.x) / 2, (E.y + D.y) / 2 - 8); g.rotate(a);
      cheio(g, "#94A3B8", () => g.roundRect(-128, -4, 256, 8, 4));
      for (const l of [-1, 1]) { cheio(g, "#27334A", () => g.roundRect(l * 106 - 8, -29, 16, 58, 7)); cheio(g, "#EF4444", () => g.roundRect(l * 119 - 6, -21, 12, 42, 5)); }
      g.restore();
    },
    /* barra de bambu com dois pãezinhos: o treino do panda */
    barraBambu(g, E, D, q) {
      if (!q.tras) return;
      const a = atan2(D.y - E.y, D.x - E.x);
      g.save(); g.translate((E.x + D.x) / 2, (E.y + D.y) / 2 - 8); g.rotate(a);
      cheio(g, "#5FA83A", () => g.roundRect(-124, -5, 248, 10, 5)); cheio(g, "#8ACB58", () => g.roundRect(-124, -5, 248, 5, 3));
      for (const x of [-70, -20, 30, 76]) cheio(g, "#4A8A2B", () => g.rect(x, -6, 3.5, 12));
      for (const l of [-1, 1]) { cheio(g, "#D9C9AE", () => g.arc(l * 114, 2, 27, 0, TAU)); cheio(g, "#FFF6E4", () => g.arc(l * 114 - 1.5, -1, 25, 0, TAU)); g.strokeStyle = "#D9C9AE"; g.lineWidth = 3; g.lineCap = "round"; g.beginPath(); for (const r of [-.7, 0, .7]) { g.moveTo(l * 114 - 1, -13); g.lineTo(l * 114 - 1 + sin(r) * 12, -13 - cos(r) * 8); } g.stroke(); }
      g.restore();
    },
    halter(g, E, D, q, t, ta, d) {
      if (q.tras) return;
      for (const h of d.dois ? [E, D] : [D]) naMao(g, h, d.r || 0, () => { const k = d.k || 1; g.scale(k, k); cheio(g, "#94A3B8", () => g.roundRect(-24, -4, 48, 8, 4)); for (const l of [-1, 1]) { cheio(g, "#27334A", () => g.roundRect(l * 24 - 7, -16, 14, 32, 6)); cheio(g, d.cor || "#EF4444", () => g.roundRect(l * 33 - 4, -11, 8, 22, 4)); } }, -8);
    },
    baozi(g, E, D, q, t, ta, d) {
      if (q.tras || some(d, ta)) return;
      const n = mordidas(d, ta), k = entra(d, ta), x = (E.x + D.x) / 2, y = (E.y + D.y) / 2 - 12;
      g.save(); g.translate(x, y); g.scale(k * 1.12, k * 1.12);
      come(g, n, -20 + n * 8, 20, () => {
        cheio(g, "#DCC7A4", () => { g.moveTo(-28, 10); g.bezierCurveTo(-32, -14, -12, -24, 0, -27); g.bezierCurveTo(12, -24, 32, -14, 28, 10); g.quadraticCurveTo(0, 21, -28, 10); });
        cheio(g, "#FFF6E4", () => { g.moveTo(-28, 6); g.bezierCurveTo(-31, -14, -12, -24, 0, -27); g.bezierCurveTo(12, -24, 28, -14, 25, 7); g.quadraticCurveTo(-2, 16, -28, 6); });
        g.strokeStyle = "#DCC7A4"; g.lineWidth = 2.8; g.lineCap = "round"; g.beginPath(); for (const r of [-.9, 0, .9]) { g.moveTo(0, -24); g.quadraticCurveTo(r * 7, -17, r * 11, -10); } g.stroke();
        if (n) cheio(g, "#B5673A", () => g.ellipse(0, -14 + n * 8, 14, 5, 0, 0, TAU));
      });
      g.restore();
    },
    cumbuca(g, E, D, q) {
      if (q.tras) return;
      const k = (q.p.mEb + q.p.mDb) / 2, x = (E.x + D.x) / 2, y = (E.y + D.y) / 2 - 12;
      g.save(); g.translate(x, y); g.rotate(-k * .1);
      if (k < .6) cheio(g, "#59C1F5", () => g.ellipse(0, -9, 25, 7 * (1 - k), 0, 0, TAU));
      cheio(g, "#A93226", () => { g.moveTo(-29, -9); g.bezierCurveTo(-27, 20, 27, 20, 29, -9); g.quadraticCurveTo(0, 4 - k * 6, -29, -9); });
      cheio(g, "#D94A3D", () => { g.moveTo(-29, -9); g.bezierCurveTo(-27, 15, 21, 17, 25, -7); g.quadraticCurveTo(0, 4 - k * 6, -29, -9); });
      cheio(g, "#F7D9A8", () => g.roundRect(-13, 9, 24, 5, 2)); g.restore();
    },
    bastao(g, E, D, q, t, ta, d) {
      if (q.tras) return;
      const a = d.gira && ta > d.gira[0] && ta < d.gira[1] ? (ta - d.gira[0]) * 21 : atan2(D.y - E.y, D.x - E.x), so = d.gira && ta > d.gira[0] && ta < d.gira[1], x = so ? D.x : (E.x + D.x) / 2, y = so ? D.y - 8 : (E.y + D.y) / 2 - 8;
      g.save(); g.translate(x, y); g.rotate(a);
      if (so) for (const l of [0, PI]) { g.strokeStyle = "rgba(138,203,88,.30)"; g.lineWidth = 13; g.beginPath(); g.arc(0, 0, 80, l - .95, l); g.stroke(); }
      cheio(g, "#4F9430", () => g.roundRect(-92, -5.5, 184, 11, 5)); cheio(g, "#86C955", () => g.roundRect(-92, -5.5, 184, 6, 4));
      for (const v of [-56, -16, 24, 62]) cheio(g, "#3F7A25", () => g.rect(v, -6.5, 4, 13)); g.restore();
    },
    coxa(g, E, D, q, t, ta, d) {
      if (q.tras || some(d, ta)) return;
      const n = mordidas(d, ta), k = entra(d, ta);
      naMao(g, D, -.1 - q.p.mDb * .7, () => {
        g.scale(k, k); cheio(g, "#F3E3C6", () => { g.roundRect(-4.5, -14, 9, 32, 4); g.arc(-5, 19, 6, 0, TAU); g.arc(5, 19, 6, 0, TAU); });
        come(g, n, -56 + n * 13, 19, () => { cheio(g, "#8E4420", () => { g.moveTo(-6, -8); g.bezierCurveTo(-34, -26, -26, -60, 0, -61); g.bezierCurveTo(27, -60, 33, -26, 6, -8); }); cheio(g, "#C4693A", () => { g.moveTo(-6, -11); g.bezierCurveTo(-33, -28, -26, -60, -1, -61); g.bezierCurveTo(20, -58, 25, -28, 2, -11); }); cheio(g, "#E59A64", () => g.ellipse(-11, -43, 4.5, 8, .4, 0, TAU)); });
      });
    },
    taca(g, E, D, q) {
      if (q.tras) return;
      naMao(g, D, -.05 - q.p.mDb * .85, () => {
        cheio(g, "#C98A12", () => { g.roundRect(-3.5, -8, 7, 18, 2); g.roundRect(-13, 8, 26, 6, 3); });
        cheio(g, "#D99A17", () => { g.moveTo(-19, -40); g.bezierCurveTo(-19, -10, 19, -10, 19, -40); });
        cheio(g, "#FFD04A", () => { g.moveTo(-19, -40); g.bezierCurveTo(-19, -14, 12, -12, 14, -40); });
        cheio(g, "#59C1F5", () => g.ellipse(0, -40, 17, 4.5, 0, 0, TAU)); cheio(g, "#E2483D", () => g.arc(-2, -27, 4, 0, TAU));
      });
    },
    copinho(g, E, D, q) {
      if (q.tras) return;
      const x = (E.x + D.x) / 2, y = (E.y + D.y) / 2 - 12, b = q.boca;
      g.save(); g.strokeStyle = "#FF8F7A"; g.lineWidth = 5; g.lineCap = "round"; g.beginPath(); g.moveTo(x, y - 10); g.lineTo(x + 5, y - 30); g.quadraticCurveTo(x + 6, y - 36, x + (b[0] - x) * .55, y - 38); g.stroke();
      cheio(g, "#2F9E8F", () => { g.moveTo(x - 17, y - 20); g.lineTo(x + 17, y - 20); g.lineTo(x + 13, y + 16); g.quadraticCurveTo(x, y + 20, x - 13, y + 16); });
      cheio(g, "#63D0BE", () => { g.moveTo(x - 17, y - 20); g.lineTo(x + 11, y - 20); g.lineTo(x + 8, y + 16); g.quadraticCurveTo(x - 3, y + 18, x - 13, y + 16); });
      cheio(g, "#D6F5EE", () => g.roundRect(x - 19, y - 23, 38, 6, 3)); g.restore();
    },
    folha(g, E, D, q, t, ta, d) {
      if (q.tras || some(d, ta)) return;
      const n = mordidas(d, ta), k = entra(d, ta);
      naMao(g, D, -.2 - q.p.mDb * .5 + sin(t * 2.4) * .05, () => {
        g.scale(k, k); g.strokeStyle = "#7A5B34"; g.lineWidth = 4.5; g.lineCap = "round"; g.beginPath(); g.moveTo(0, 14); g.quadraticCurveTo(-3, -16, 1, -38 + n * 9); g.stroke();
        [[0, -44, 0], [8, -34, 1], [-8, -28, -1], [8, -17, 1.1]].slice(n).forEach(([x, y, r]) => { g.save(); g.translate(x * .3, y + 12); g.rotate(r * .95); cheio(g, "#2F9E6E", () => { g.moveTo(0, 2); g.bezierCurveTo(-13, -8, -10, -24, 1, -31); g.bezierCurveTo(12, -22, 12, -8, 0, 2); }); cheio(g, "#58CB98", () => { g.moveTo(0, 2); g.bezierCurveTo(-13, -8, -10, -24, 1, -31); g.quadraticCurveTo(3, -14, 0, 2); }); g.restore(); });
      });
    },
    /* tronco que o coala abraça */
    tronco(g, E, D, q, t, ta, d) {
      if (!q.tras) return;
      const u = min(1, ta / .45, max(0, (d.fim - ta) / .4)); g.save(); g.translate(120 * (1 - u) * (1 - u), 0);
      cheio(g, "#7E6A55", () => { g.moveTo(44, 4); g.quadraticCurveTo(54, -150, 46, -330); g.lineTo(92, -330); g.quadraticCurveTo(84, -150, 100, 4); });
      cheio(g, "#A38D74", () => { g.moveTo(44, 4); g.quadraticCurveTo(54, -150, 46, -330); g.lineTo(76, -330); g.quadraticCurveTo(70, -150, 80, 4); });
      for (const [x, y] of [[62, -46], [70, -128], [58, -226]]) cheio(g, "#8D7860", () => g.ellipse(x, y, 7, 3.5, .1, 0, TAU));
      cheio(g, "#3FAF7E", () => { g.ellipse(102, -232, 21, 9, -.5, 0, TAU); g.ellipse(38, -276, 18, 8, .5, 0, TAU); }); g.restore();
    },
    cipo(g, E, D, q, t, ta, d) {
      if (!q.tras) return;
      const so = max(0, ta - 3.58), r = q.p.giro, x = so ? 52 : D.x, y = (so ? -150 : D.y - 6) - so * so * 900;
      if (so > 1) return;
      g.save(); g.translate(x, y); g.rotate(-r * .6); g.lineCap = "round";
      for (const [c, w, o] of [["#3D7A22", 11, 1.5], ["#63A83A", 8, 0]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(o, 64); g.quadraticCurveTo(o + 8, 26, o, 0); g.quadraticCurveTo(o - 8, -130, o + 4, -330); g.stroke(); }
      for (const [v, l] of [[-46, 1], [-92, -1], [38, -1], [-150, 1]]) { g.save(); g.translate(l * 3, v); g.rotate(l * .9); cheio(g, "#84C94E", () => g.ellipse(0, -10, 6.5, 13, 0, 0, TAU)); g.restore(); }
      g.restore();
    },
    malabares(g, E, D, q, t, ta, d) {
      if (q.tras || ta < d.de || ta > d.ate) return;
      for (let i = 0; i < 3; i++) {
        const u = ((ta - d.de) / 1.08 + i / 3) % 1, v = u * 2 % 1, ida = u < .5, a = ida ? E : D, b = ida ? D : E, k = min(1, (ta - d.de) / .3) * min(1, (d.ate - ta) / .15);
        g.save(); g.translate(a.x + (b.x - a.x) * v, a.y + (b.y - a.y) * v - 16 - 4 * v * (1 - v) * 178 * k); g.rotate(ta * 8 + i * 2);
        g.lineCap = "round"; for (const [c, w, o] of [["#E0A413", 13, 1.5], ["#FFD23B", 11, 0]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.arc(0, -10 + o, 17, .5, PI - .5); g.stroke(); }
        g.restore();
      }
    },
    /* a coroa cai do alto e assenta na cabeça */
    coroaCai(g, E, D, q, t, ta, d) {
      if (q.tras || ta < d.de || ta > d.ate) return;
      const u = min(1, (ta - d.de) / .34), f = ta > d.ate - .2 ? (d.ate - ta) / .2 : 1, quica = ta - d.de - .34, y = -(1 - u * u) * 150 - (quica > 0 && quica < .24 ? sin(quica / .24 * PI) * 9 : 0);
      g.save(); g.translate(q.topo[0], q.topo[1] + 5 + y); g.rotate(q.cabeca.r + .12); g.scale(f, f); g.lineJoin = "round";
      for (const [c, o] of [["#D08A0E", 3], ["#FFCB2E", 0]]) { g.fillStyle = g.strokeStyle = c; g.lineWidth = 6; g.beginPath(); g.moveTo(-26, 8 + o); g.lineTo(-32, -20 + o); g.lineTo(-13, -7 + o); g.lineTo(0, -29 + o); g.lineTo(13, -7 + o); g.lineTo(32, -20 + o); g.lineTo(26, 8 + o); g.closePath(); g.fill(); g.stroke(); }
      cheio(g, "#E2483D", () => g.arc(0, 0, 5, 0, TAU)); for (const l of [-1, 1]) cheio(g, "#3DB5F2", () => g.arc(l * 16, 1, 3.6, 0, TAU)); g.restore();
    },
    /* bolha de sono no nariz */
    bolha(g, E, D, q, t, ta, d) {
      if (q.tras || ta < d.de || ta > d.ate) return;
      const r = 7 + 11 * (.5 - .5 * cos((ta - d.de) / 2.1 * TAU)), x = q.boca[0] + 12 + r * .7, y = q.boca[1] - 14 - r * .3;
      cheio(g, "rgba(170,222,248,.6)", () => g.arc(x, y, r, 0, TAU)); g.strokeStyle = "rgba(255,255,255,.85)"; g.lineWidth = 2; g.stroke(); cheio(g, "rgba(255,255,255,.9)", () => g.ellipse(x - r * .35, y - r * .38, r * .2, r * .3, .6, 0, TAU));
    },
    tigela(g, E, D, q) {
      if (q.tras) return;
      const y = q.quadril.y - 14;
      g.strokeStyle = "#B4703A"; g.lineWidth = 7; g.lineCap = "round"; g.beginPath(); g.moveTo(D.x - 2, D.y - 16); g.lineTo(q.quadril.x + (D.x - q.quadril.x) * .35, y + 4); g.stroke();
      g.save(); g.translate(q.quadril.x, y - 4); g.scale(1.14, 1.14);
      cheio(g, "#FFF0CC", () => g.ellipse(0, 0, 36, 8, 0, 0, TAU)); cheio(g, "#0F7FB8", () => { g.moveTo(-37, 0); g.bezierCurveTo(-34, 38, 34, 38, 37, 0); g.quadraticCurveTo(0, 14, -37, 0); }); cheio(g, "#3DB5F2", () => { g.moveTo(-37, 0); g.bezierCurveTo(-34, 32, 26, 34, 31, 3); g.quadraticCurveTo(-4, 14, -37, 0); }); g.restore();
    }
  };
})();
