// Mascote no motor novo: movimento igual em qualquer tela, sem saltos, sem corte na borda, pé firme e desenho leve
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), ler = f => fs.readFileSync(path.join(R, f), 'utf8');
let ruim = 0; const anota = (nome, c, d = '') => { console.log((c ? 'ok    ' : 'FALHA ') + nome + (d ? '  ' + d : '')); if (!c) ruim = 1; };
async function confere(b, SP) {
  const p = await b.newPage(), ok = (n, c, d) => anota(SP + ': ' + n, c, d);
  const erros = []; p.on('pageerror', e => erros.push(e.message));
  await p.setContent('<body></body>');
  for (const f of ['zeca_motor', 'zeca_cenas', 'zeca_objetos', 'zeca_elenco', 'zeca_rigs', 'zeca_anims', 'zeca_duo']) await p.addScriptTag({ content: ler(f + '.js') });
  await p.evaluate(SP => {
    Object.defineProperty(self, 'localStorage', { value: { getItem: () => null, setItem() {} }, configurable: true });
    self.novo = (seed = 1) => { const st = ZECA_DUO.newState(); st.seed = seed; st.lastNow = 1e4; st.nextAuto = 1e9; return st; };
    self.tela = (w, h) => { const c = document.createElement('canvas'); c.style.cssText = `width:${w}px;height:${h}px`; document.body.append(c); return c; };
    self.CFG = { especie: SP, pele: 'duo', forma: { g: .45, muscle: 0, chubby: 0 } };
    self.roda = (cena, hz, ate, cada) => { const st = novo(), c = tela(154, 162); if (cena.startsWith('repouso')) st.rep = cena; else ZECA_DUO.triggerAct(st, cena, 2.6);
      for (let i = 1; i <= ate * hz + .001; i++) { ZECA_DUO.renderZeca(c, 'oi', st, 1e4 + i * 1000 / hz, CFG); cada?.(st, i / hz, c); } c.remove(); return st; };
  }, SP);
  const cenas = ['repouso', 'repouso2', 'repouso3', 'oi', 'comemorar'], tudo = await p.evaluate(SP => Object.keys(ZecaMotor.CENAS[SP]), SP);
  ok('tem 12 ações, 3 repousos e 3 só dele', await p.evaluate(SP => { const M = ZecaMotor, Z = M.CENAS[SP]; return M.FAZ.length === 12 && M.UNICAS[SP].length === 3 && M.REPOUSOS[SP].length === 3 && M.FAZ.concat(M.UNICAS[SP]).every(q => Z[q[0]]); }, SP));
  const dif = await p.evaluate(cenas => { let pior = 0, onde = '';
    for (const c of cenas) for (const ate of [.5, 1, 1.5, 2]) { const plano = q => ({ ...q, topete: q.m.topete.x, pano: q.m.pano.x, rabo: q.m.rabo[5].x }), y = plano(roda(c, 60, ate).ator.a.pose);
      for (const hz of [90, 120]) { const B = plano(roda(c, hz, ate).ator.a.pose); for (const k of ['raizY', 'quadY', 'quadX', 'mDa', 'mEa', 'cabR', 'vira', 'topete', 'pano', 'rabo']) { const d = Math.abs(y[k] - B[k]) / (/Y|X/.test(k) ? 20 : 1); if (d > pior) { pior = d; onde = c + ' ' + k + ' ' + ate + 's a ' + hz; } } } }
    return [pior, onde]; }, cenas);
  ok('mesmo movimento em 60, 90 e 120 Hz', dif[0] < .03, 'maior diferença ' + dif[0].toFixed(4) + ' em ' + dif[1]);

  const salto = await p.evaluate(cenas => { let pior = 0, onde = ''; const CH = { cabR: 1, peitoR: 1, quadX: 30, quadY: 30, raizY: 60, mDa: 3, mEa: 3 };
    for (const a of cenas) for (const b2 of ['oi', 'comemorar']) for (const quando of [.3, .7, 1.05, 1.45, 1.9]) { const st = novo(), c = tela(154, 162); let ant = null;
      if (a.startsWith('repouso')) st.rep = a; else ZECA_DUO.triggerAct(st, a, 2.6);
      for (let i = 1; i < (quando + .5) * 120; i++) { if (i === Math.round(quando * 120)) { ZECA_DUO.triggerAct(st, b2, 2.6); }
        ZECA_DUO.renderZeca(c, 'oi', st, 1e4 + i * 1000 / 120, CFG); const q = { ...st.ator.a.sai };
        if (ant && Math.abs(i - quando * 120) < 2.5) for (const k in CH) { const d = Math.abs(q[k] - ant[k]) / CH[k]; if (d > pior) { pior = d; onde = `${a} para ${b2} em ${quando}s (${k})`; } } ant = q; } c.remove(); }
    return [pior, onde]; }, cenas);
  ok('troca de cena no meio não dá salto', salto[0] < .12, 'maior passo ' + salto[0].toFixed(3) + ', ' + salto[1]);

  const borda = await p.evaluate(tudo => { const r = [], guarda = CFG.forma;
    for (const [n, f] of [['normal', guarda], ['bebê', { g: 0, muscle: 0, chubby: 0 }], ['adulto gordo', { g: 1, muscle: 0, chubby: 1 }], ['adulto forte', { g: 1, muscle: 1, chubby: 0 }]]) { CFG.forma = f;
      for (const cena of tudo) { const dur = ZecaMotor.CENAS[CFG.especie][cena].dur; if (['galho', 'cipo', 'coroa'].includes(cena)) continue; /* o tronco, o cipó e a coroa entram de fora do quadro de propósito */
        roda(cena, 40, Math.min(dur, 6), (st, t, c) => { if (Math.round(t * 40) % 3) return; const w = c.width, h = c.height, g = c.getContext('2d', { willReadFrequently: true }); st.parts.length = 0;
          const toca = d => { let n = 0; for (let i = 3; i < d.length; i += 4) n += d[i] > 200; return n > 3; };
          if (toca(g.getImageData(0, 0, w, 1).data) || toca(g.getImageData(0, h - 1, w, 1).data) || toca(g.getImageData(0, 0, 1, h).data) || toca(g.getImageData(w - 1, 0, 1, h).data)) r.push(n + ' ' + cena + ' ' + t.toFixed(1)); }); } }
    CFG.forma = guarda; return r; }, tudo);
  ok('nada cortado na borda, em todas as cenas e corpos', !borda.length, borda.length + ': ' + [...new Set(borda.map(q => q.replace(/ [\d.]+$/, '')))].join(', '));

  const pe = await p.evaluate(cenas => { let pior = 0, onde = '';
    for (const cena of cenas) { const ini = {}; roda(cena, 60, cena[0] === 'r' ? 7 : 4.3, (st, t) => { const q = st.ator.a.pose;
      for (const s of ['peE', 'peD']) { if (q.raizY > .5 || q[s + 'y'] > .5) { ini[s] = null; continue; } const x = q[s + 'x'] + q.raizX; ini[s] ??= x; const d = Math.abs(x - ini[s]); if (d > pior) { pior = d; onde = cena + ' ' + s + ' ' + t.toFixed(2); } } }); }
    return [pior, onde]; }, cenas);
  ok('pé apoiado não escorrega', pe[0] < 1, 'soma ' + pe[0].toFixed(2) + ' em ' + pe[1]);

  const lento = await p.evaluate(() => { const st = novo(), c = tela(204, 210); c.style.width = '408px'; c.style.height = '420px'; ZECA_DUO.triggerAct(st, 'comemorar', 3); const g = c.getContext('2d'), v = [];
    for (let i = 1; i < 240; i++) { const a = performance.now(); ZECA_DUO.renderZeca(c, 'oi', st, 1e4 + i * 16.67, CFG); if (i % 8 === 0) { g.getImageData(0, 0, 1, 1); v.push((performance.now() - a)); } } v.sort((a, b) => a - b); return [v[v.length >> 1], v[Math.floor(v.length * .95)]]; });
  console.log('      desenho por quadro, com a pintura: ' + lento[0].toFixed(1) + ' ms no meio, ' + lento[1].toFixed(1) + ' ms nos piores');

  const todas = await p.evaluate(() => { const f = []; for (const a of ZecaAnims.forSpecies(CFG.especie)) { const st = novo(), c = tela(80, 84); ZECA_DUO.triggerAct(st, a.id, a.dur); for (let i = 1; i < 40; i++) { ZECA_DUO.renderZeca(c, 'oi', st, 1e4 + i * 50, CFG); const q = st.ator.a.pose; if (Object.values(q).some(v => typeof v === 'number' && !isFinite(v))) { f.push(a.id); break; } } c.remove(); } return f; });
  ok('todas as animações rodam no esqueleto novo', !todas.length, todas.join(', '));
  await p.emulateMedia({ reducedMotion: 'reduce' });
  const parado = await p.evaluate(() => { const st = novo(), c = tela(154, 162); const y = []; for (let i = 1; i < 300; i++) { ZECA_DUO.renderZeca(c, 'oi', st, 1e4 + i * 16.67, CFG); if (i > 60) y.push(st.ator.a.pose.quadX + st.ator.a.pose.vira * 9 + st.ator.a.pose.peitoY); } return Math.max(...y) - Math.min(...y); });
  ok('com movimento reduzido ele fica quieto', parado < .01, String(parado.toFixed(3)));
  ok('sem erro na página', !erros.length, erros.slice(0, 3).join(' | '));
  await p.close();
}
(async () => { const b = await chromium.launch(); await Promise.all(['macaco', 'panda', 'leao', 'coala'].map(s => confere(b, s))); await b.close(); process.exit(ruim); })();
