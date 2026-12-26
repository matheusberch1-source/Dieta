/* ---------- a voz e os barulhos de cada mascote: gravações de verdade, no quadro exato do gesto ---------- */
/* Os sons entram como eventos das cenas ("segundo som*volume@tom"), então andam juntos com a animação mesmo se ela atrasar.
   Só fala quem a pessoa vê e pode tocar (st.fala). Sozinho ele é discreto; quando a pessoa chama, sai inteiro. */
self.ZecaSom = (() => {
  const M = self.ZecaMotor, BICHOS = /^(leao|panda|zeca|kiko)_/;
  let ctx, buf, saida, abrindo, vivos = [], ultimoRep = -1e9, cenaAte = 0;
  const mudo = () => document.hidden || (typeof pref === "function" && pref("som") === "0"), nivel = () => self.volAgora?.() ?? 1, sorte = l => l[Math.floor(Math.random() * l.length)];
  const especie = () => { try { return self.ZECA_DUO.loadCfg().especie; } catch { return "macaco"; } };
  function abre() {
    if (typeof SFX !== "undefined") ctx ||= SFX.context(); ctx ||= new (self.AudioContext || self.webkitAudioContext)();
    if (buf || abrindo) return abrindo;
    saida = ctx.createGain(); const k = ctx.createDynamicsCompressor(); k.threshold.value = -12; k.ratio.value = 6; k.attack.value = .003; saida.connect(k).connect(ctx.destination);
    const b = atob(ZECA_FITA.mp3), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    return abrindo = ctx.decodeAudioData(u.buffer).then(x => { buf = x; ZECA_FITA.mp3 = ""; }).catch(() => { abrindo = null; });
  }
  function toca(nome, { vol = 1, tom = 1, em = 0 } = {}) {
    if (mudo()) return false; const c = ZECA_FITA.mapa[nome]; if (!c) return false;
    try { abre(); } catch { return false; }
    const vai = () => {
      if (!buf || mudo()) return; const t = ctx.currentTime + .005 + em, s = ctx.createBufferSource(), g = ctx.createGain();
      s.buffer = buf; s.playbackRate.value = tom * (.97 + Math.random() * .06) * (BICHOS.test(nome) ? self.ZecaVida?.tom?.() || 1 : 1); g.gain.value = vol * nivel(); s.connect(g).connect(saida); s.start(t, c[0], c[1]);
      vivos.push([s, g]); s.onended = () => { vivos = vivos.filter(v => v[0] !== s); }; if (vivos.length > 14) try { vivos[0][0].stop(); } catch {}
    };
    if (ctx.state !== "running") ctx.resume?.(); const pedido = performance.now(); buf ? vai() : abrindo?.then(() => performance.now() - pedido < 700 && vai()); return true;
  }
  /* trocou de cena no meio: o som comprido some depressa, sem estalo */
  function corta() { if (ctx) for (const [s, g] of vivos) try { g.gain.setTargetAtTime(0, ctx.currentTime, .05); s.stop(ctx.currentTime + .3); } catch {} }

  /* ---- cada cena, em cada bicho ---- */
  const T = {
    macaco: {
      repouso: "4.18 vup*.7@1.5", repouso2: "2 pano", repouso3: "2 zeca_uh*.8",
      oi: "0 vup*.7, .15 zeca_uh, .45 zeca_grito, 2.1 zeca_uh2*.7", comemorar: "0 zeca_uh@1.2, .9 vup2, 1 zeca_grito3@1.12, 1.74 pesado, 2.24 brilho, 2.3 zeca_grito2@1.1, 2.4 torcida*.5",
      comer: "0 pano*.8, .42 vup, .5 zeca_uh, 1.42 croc3@1.1, 1.76 croc1@1.05, 2.1 croc3, 2.6 mastiga1, 3.1 mastiga2, 3.86 zeca_grito@1.05", beber: "0 tampa, .9 gole1, 1.2 gole2, 1.49 gole3, 1.78 gole4, 2.07 gole2@.92, 2.58 zeca_ufa, 3.52 pano",
      treinar: ".25 ferro*.8, .5 vup*.6, 1.2 peso*.5, 1.4 zeca_uh2, 2.4 peso*.5, 2.85 zeca_bronca, 3.75 ferro, 4.3 zeca_uh", triste: ".1 zeca_uh2@.8, 1.76 passo, 3.1 ofega*.9, 4.3 zeca_uh2@.72",
      dormir: ".6 bocejo@1.1, 2.19 pesado*.6, 3.9 kiko_sono*.6@1.3, 5.2 kiko_sono*.6@1.25, 6.4 kiko_sono*.55@1.3, 7.3 zeca_grito2@1.15, 8.2 pano", carinho: ".1 zeca_uh@1.1, .6 carinho, 1.2 zeca_uh2*.8, 1.3 carinho, 2 carinho, 2.2 zeca_uh*.7",
      toque: "0 zeca_grito@1.3, .3 bolha, 1 zeca_grito3@1.2, 2.3 zeca_uh, 3 zeca_uh2", pensar: ".1 zeca_uh2@.85, .7 passo*.7, 1.04 passo*.7, 1.38 passo*.7, 2 passo*.7, 2.45 zeca_uh@1.2, 2.95 brilho, 3 zeca_grito",
      cipo: ".1 range, .55 vup2@.8, .7 zeca_grito3, 1.6 vup2@.7, 2.4 vup2@.7, 2.45 zeca_grito2, 3.2 vup2@.8, 3.76 pesado, 4 zeca_uh@1.1, 4 folhas*.7",
      bater_peito: "0 zeca_ufa, .5 peito1, .65 peito2, .8 peito1, .95 peito2, 1.1 peito1, 1.25 peito2, 1.4 peito1, 1.55 peito2, 1.8 zeca_gorila, 1.95 zeca_grito3@.86, 3 soluco, 3.2 soluco@.9, 3.8 zeca_uh2", malabares: ".35 vup@1.2, .89 vup@1.4, 1.43 vup@1.2, 1.97 vup@1.4, 2.51 vup@1.2, 2.5 zeca_uh, 3.05 vup@1.4, 3.59 vup@1.2, 4.13 vup@1.4, 4.35 brilho, 4.4 zeca_grito, 4.6 torcida*.5"
    },
    panda: {
      repouso: "3 panda_hum*.7", repouso2: ".95 vup, 2.1 panda_bale2*.8, 3.1 pesado*.7", repouso3: "1 panda_hum, 3.3 leao_hum2*.7@.7, 4.3 panda_hum2",
      oi: ".36 pano, 1.32 panda_bale, 1.6 brilho*.6, 2.4 panda_hum", comemorar: ".3 panda_hum, .7 panda_kiai, 1.2 pesado, 1.42 panda_bale@1.1, 1.92 pesado*1.2@.85, 2.1 torcida*.6, 2.4 panda_urso2, 3.3 panda_bale",
      comer: ".1 panda_hum, 1.27 mastiga2@.85, 1.65 mastiga1, 2.17 mastiga2@.85, 2.55 mastiga1, 3.07 mastiga2@.8, 3.6 mastiga1, 4.05 mastiga2, 4.5 gole3@.8, 4.85 panda_urso*.8, 5.2 peito2*.4", beber: ".2 enche*.8, 1.4 gole1@.85, 1.73 gole2@.85, 2.06 gole4@.85, 2.39 gole3@.85, 2.75 panda_hum, 3.5 soluco*1.2@.85, 4.3 panda_hum2",
      treinar: ".2 range*.8, .7 panda_hum2, 1.1 madeira, 1.15 panda_kiai*.7, 2.45 panda_urso, 2.6 range, 3.3 madeira2, 3.4 panda_urso2*.8, 4.1 panda_hum", triste: ".2 panda_bale2@.85, 1 pesado, 2.8 ofega, 3.4 panda_urso*.6@.8, 4.5 panda_bale2*.7@.8",
      dormir: "0 bocejo@.85, 1.3 pesado, 3.6 panda_hum2, 4.6 kiko_ronco*.7@.9, 6.1 kiko_ronco2*.7@.9, 7.5 panda_bale@1.15, 8.2 panda_hum", carinho: ".2 panda_hum@1.1, .7 carinho, .9 panda_bale*.8, 1.4 carinho, 2.1 carinho, 2.3 panda_hum2",
      toque: ".05 panda_bale@1.2, .18 pano2, .75 vup, .95 vup2, 1.3 panda_bale2@1.1, 1.84 pesado, 2.1 panda_hum@1.2, 2.4 panda_hum2@1.2, 2.7 panda_hum@1.1", pensar: ".45 passo*.6, .8 panda_hum2, 1.8 panda_hum@.9, 3 brilho, 3.1 madeira@.8, 3.2 panda_bale@1.1",
      kungfu: "0 pano2, .72 vup2, .8 panda_kiai, .86 peito1, 1.08 vup2, 1.15 panda_kiai@.92, 1.21 peito2, 1.64 vup2@.8, 1.7 panda_urso2@1.1, 1.76 pesado*.8, 2.86 pesado, 3.6 panda_hum",
      bastao: ".2 pano, .75 bastao, 1.05 bastao2, 1.35 bastao, 1.65 bastao2, 1.95 bastao, 2.25 bastao2, 2.55 madeira, 2.6 panda_kiai, 4 panda_bale2, 4.5 panda_hum", danca: ".05 peito1, .5 peito2, .55 panda_hum, 1 peito1, 1.5 peito2, 1.55 panda_hum2, 2 peito1, 2.5 peito2, 2.55 panda_bale, 3 peito1, 3.5 peito2, 4.05 pano2, 4.3 panda_bale@1.1, 4.4 torcida*.6"
    },
    leao: {
      repouso: "2.4 leao_hum*.8", repouso2: "2.3 pano, 2.8 pano, 3.6 brilho*.7, 3.7 leao_hum", repouso3: ".5 leao_bufa*.8, 1.2 bocejo@.75, 2.7 leao_hum2",
      oi: ".05 leao_hum, .55 pano2, 1.7 leao_urro*.8, 2.8 leao_hum2", comemorar: ".1 leao_hum, .45 leao_bufa, 1.12 leao_rugido, 2.6 vup2@.7, 3 brilho, 3 leao_urro*.9, 3.2 torcida*.6",
      comer: ".1 leao_hum, 1.24 croc2@.85, 1.45 leao_rosna2*.6, 2.14 croc1@.85, 2.35 leao_rosna*.6, 3.04 croc2@.8, 3.25 leao_rosna2*.6, 3.9 mastiga1@.85, 4.3 mastiga2@.85, 5.4 leao_hum2", beber: ".2 enche*.7, .6 vup*.5, 1.85 gole1@.8, 2.23 gole2@.8, 2.61 gole4@.8, 3.2 leao_ronrom*.7, 4 sino*.8@1.3, 4.1 leao_hum",
      treinar: ".2 ferro*.7, .3 leao_hum2, 1.1 peso*.5, 1.4 ferro*.7, 1.5 leao_hum, 2.4 peso*.5, 2.7 leao_rosna, 3.3 leao_urro, 3.5 brilho*.8", triste: ".05 leao_ranzinza*.8, 1.5 leao_hum2, 2.4 leao_bufa*.7@.9, 4.8 leao_hum2@.8",
      dormir: "0 bocejo@.72, 1.7 pesado, 2.1 leao_hum, 4.1 kiko_ronco2*.9@.72, 5.7 kiko_ronco*.9@.72, 7.6 leao_urro*.8@1.15, 8.7 leao_hum", carinho: ".1 leao_ranzinza*.6, 1.5 leao_ronrom*1.3, 1.8 carinho, 2.5 carinho, 3.2 carinho, 3.95 leao_hum2",
      toque: ".05 leao_urro*.9@1.2, 1.1 leao_bufa*.8, 2.2 leao_rosna@1.2, 2.55 leao_hum@1.15, 2.8 leao_hum2@1.15, 3.1 leao_hum@1.1", pensar: ".5 leao_hum2, 1.9 leao_ronrom*.6, 3.05 leao_urro*.7, 3.1 brilho",
      rugir: ".3 leao_bufa, .7 vup2@.5, 1.42 leao_rugido*1.35, 1.5 leao_rugido2*.9@.92, 1.6 folhas*.8, 3.1 leao_hum2@1.2, 4 leao_hum", coroa: ".1 leao_hum, .75 vup2@.8, 1.06 ferro*.9@1.3, 1.08 sino, 1.2 leao_hum2, 1.9 ferro*.5@1.6, 2.7 leao_ronrom*.9, 4.05 brilho, 4.1 leao_urro*.7",
      juba: ".3 folhas*.5, .55 vup2@.8, .9 vup2@.75, 1.25 vup2@.8, 1.7 leao_ronrom*.8, 1.75 brilho, 2.7 leao_urro*.8, 2.9 brilho*.8"
    },
    coala: {
      repouso: "1.6 kiko_hum*.7", repouso2: ".7 folhas*.6, 3 folhas*.4, 4.8 kiko_hum2*.7", repouso3: "2.9 vup*.6, 4.2 kiko_hum*.7",
      oi: ".6 kiko_hum, 1.5 kiko_ronco*.7@1.15, 1.6 carinho, 3 kiko_hum2", comemorar: "1 kiko_hum@1.25, 1.7 kiko_hum2, 1.98 kiko_urro@1.2, 2.1 folhas*.7, 2.48 pesado*.7, 3 torcida*.4, 4.3 carinho, 4.4 kiko_ronco*.7",
      comer: ".2 folhas*.5, 1.48 croc1*.7@1.15, 1.9 folhinha, 3.18 croc3*.7@1.15, 3.6 folhinha@.95, 4.88 croc1*.7@1.1, 5.4 folhinha@.9, 6.3 kiko_hum, 6.4 carinho*.8", beber: ".9 gole2*.8, 1.4 gole3*.8, 1.9 gole1*.8, 2.4 gole4*.8, 2.95 kiko_hum2, 4 kiko_ronco*.7, 4.1 carinho*.8",
      treinar: ".4 peso*.4, .7 kiko_hum2, 1.35 kiko_ronco@1.1, 1.9 kiko_urro*.8, 2.8 ferro*.6, 3 brilho*.6, 4.6 peso*.4, 5.2 bocejo*.6@.95", triste: ".4 kiko_hum2@.85, 1.3 kiko_urro*.5@.85, 2.9 ofega*.8@.9, 5.2 kiko_hum2@.8",
      dormir: ".1 bocejo@.9, 1.8 pesado*.5, 3.4 kiko_ronco*.8, 4.45 kiko_assobio, 5.5 kiko_ronco2*.8, 6.7 kiko_assobio, 7.6 kiko_ronco*.7, 8.66 bolha*1.6, 8.75 kiko_hum@1.2", carinho: ".3 kiko_hum, 1 carinho, 1.2 kiko_ronco*.8, 1.9 carinho, 2.6 kiko_ronco2*.7, 2.8 carinho",
      toque: ".05 bolha*.8, 1 kiko_hum@1.15, 2 kiko_ronco*.8@1.1, 2.4 carinho", pensar: ".4 kiko_hum2, 1.9 kiko_sono*.8, 3.5 kiko_hum@1.3, 3.55 brilho, 4.1 kiko_ronco*.7@1.1",
      galho: ".3 pano, .8 range*.8, 1.1 kiko_hum, 1.8 carinho, 2 kiko_ronco2*.7, 2.8 folhas*.8, 4.5 kiko_ronco*.7, 4.9 carinho", orelhas: ".1 kiko_hum, .9 vup@.8, 1.15 vup, 1.4 vup@.8, 1.65 vup, 1.9 vup2, 2 kiko_urro*.8@1.2, 2.3 vup, 2.6 vup@.8, 2.9 vup, 3.2 vup@.8, 3.5 vup, 3.8 vup@.8, 4.1 vup, 4.4 kiko_hum2@1.2, 4.78 pesado, 5.1 kiko_hum",
      abraco: ".2 kiko_hum, 1.9 pano2, 2.1 kiko_ronco2*.8, 2.4 carinho, 3 carinho, 3.6 kiko_ronco*.7, 3.7 carinho"
    }
  };
  for (const sp in T) {
    const Z = M.CENAS[sp], d = Z.correr.dur;
    T[sp].correr = `${(d * .02).toFixed(3)} passo, ${(d * .5).toFixed(3)} passo@.92`; T[sp].mexer = `${(Z.mexer.dur * .1).toFixed(2)} pano*.6, ${(Z.mexer.dur * .55).toFixed(2)} madeira*.3@1.3`;
    for (const cena in T[sp]) for (const q of T[sp][cena].split(",")) {
      const [, t, p, v = 1, r = 1] = q.trim().match(/^([\d.]+) (\w+)(?:\*([\d.]+))?(?:@([\d.]+))?$/) || [];
      if (!p || !ZECA_FITA.mapa[p] || +t >= Z[cena].dur) throw new Error("som errado: " + sp + " " + cena + " " + q); (Z[cena].eventos = Z[cena].eventos.slice()).push({ t: Math.max(.02, +t), tipo: "som", p, v: +v, r: +r });
    }
  }
  /* chamado pelo desenho a cada evento de som; modo diz por que ele está fazendo aquilo */
  function evento(ev, st, id, ato) {
    if (!st.fala) return; const n = performance.now(); let v = ev.v;
    if (/^repouso/.test(id)) { if (n - ultimoRep < 26000) return; ultimoRep = n; v *= .42; }            // parado: de vez em quando, baixinho
    else if (!ato) { if (st.somId !== id || n - (st.somEm || 0) > 9e3 && n - (st.somFim || 0) > 4e3) { st.somId = id; st.somEm = n; } st.somFim = n; if (n - st.somEm > 9000) return; v *= .8; }   // repetindo sem parar: cala depois de um tempo
    else { if (st.sozinho) v *= .5; cenaAte = n + 1600; }
    toca(ev.p, { vol: v, tom: ev.r });
  }

  /* ---- a voz de sempre do app era de macaco: agora cada um responde com a sua ---- */
  const FALA = {
    panda: { voz: ["panda_hum", "panda_hum2", "panda_bale", "panda_bale2"], riso: ["panda_hum", "panda_hum2"], forte: ["panda_urso2", "panda_kiai"], oba: ["panda_bale", "panda_urso2"], triste: ["panda_bale2"] },
    leao: { voz: ["leao_hum", "leao_hum2", "leao_rosna2"], riso: ["leao_hum", "leao_rosna"], forte: ["leao_urro", "leao_rosna"], oba: ["leao_urro", "leao_rugido2"], triste: ["leao_bufa", "leao_ranzinza"] },
    coala: { voz: ["kiko_hum", "kiko_hum2"], riso: ["kiko_hum", "kiko_ronco"], forte: ["kiko_urro"], oba: ["kiko_urro", "kiko_ronco2"], triste: ["kiko_hum2"] }
  };
  const TIPO = { riso: "riso", oba: "oba", aha: "oba", wahoo: "forte", bravo: "forte", ordem: "forte", esforco: "forte", triste: "triste", manha: "triste", ai: "triste", resmunga: "triste" }, IGUAL = { bocejo: "bocejo", arroto: "arroto", ofega: "ofega", beijo: "carinho" };
  if (typeof VOZ !== "undefined") {
    const som0 = VOZ.som, fala0 = VOZ.fala;
    VOZ.som = function (n, o = {}) {
      if (performance.now() < cenaAte) return true;                     // a cena já está falando por ele
      const F = FALA[especie()]; if (!F) return som0.call(VOZ, n, o);
      return toca(IGUAL[n] || (n === "ronco" ? "kiko_ronco" : sorte(F[TIPO[n] || "voz"])), { vol: o.volume ?? .8, tom: o.rate || 1 });
    };
    VOZ.fala = function (texto, p, o = {}) {
      const F = FALA[especie()]; if (!F) return fala0.call(VOZ, texto, p, o); if (mudo() || !texto) return 0;
      const n = Math.max(1, Math.min(5, Math.round(String(texto).length / 16))); let t = 0; for (let i = 0; i < n; i++) { toca(sorte(F.voz.slice(0, i ? 2 : 4)), { vol: (o.volume ?? .75) * .85, tom: (.94 + Math.random() * .16) * (o.rate || 1), em: t }); t += .3 + Math.random() * .14; }
      return t * 1000;
    };
  }
  return { toca, evento, corta, abre: () => { try { return abre(); } catch {} }, cenas: T, FALA, get pronto() { return !!buf; } };
})();
