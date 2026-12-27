// Versão 29: poses, lugares que não tapam nada, um jeito em cada aba e sons que variam. node tests/jeito.js (depois de python3 -I build.py)
const {chromium} = require('playwright'), path = require('path'); let fails = 0; const ok = (c, n) => { if (!c) fails++; console.log((c ? 'ok    ' : 'FALHA ') + n); };
(async () => {
  const b = await chromium.launch(), errors = [];
  const abre = async () => {
    const p = await b.newPage({viewport: {width: 390, height: 844}, hasTouch: true}); p.on('pageerror', e => errors.push(String(e.stack).slice(0, 300)));
    await p.route(/^https:/, r => r.abort()); await p.clock.install({time: new Date('2026-10-14T15:00:00')}); await p.addInitScript(()=>{try{[localStorage.setItem('zeca_onboard_v66','1'),localStorage.setItem('caramelo_v75','1')]}catch{}});await p.goto('file://' + path.join(__dirname, '..', 'app.html')); await p.clock.runFor(1200);
    await p.evaluate(() => { serve = () => {}; data.metas = {k: 2000, p: 150, w: 2500}; data.extra = {fase: 3, medals: Object.fromEntries(MEDALS.map(m => [m[0], dayAt(-1)]))}; for (const [k, v] of [['festa', todayK()], ['tour', '1'], ['vista', '99']]) pref(k, v); $('party')?.remove(); if ($('dlg').open) $('dlg').close();
      for (let i = 0; i < 20; i++) data[dayAt(-i)] = {items: [{id: 'a' + i, n: 'Arroz', g: 200, k: 1500, p: 120, meal: 'almoco', t: Date.now()}], water: 1500, steps: 7000}; saveTr({...tr(), logs: [9, 7, 5, 2].map(n => ({d: dayAt(-n), h: 1, name: PLANS[0][1], min: 55, ex: [{id: 'Barbell_Squat', sets: [{kg: 60, reps: 8, ok: true}]}]}))}); self.renderIdeias(); });
    return p;
  };
  const p = await abre(), e = (f, a) => p.evaluate(f, a);
  // corpo
  const ruim = await e(() => { const out = [], box = document.createElement('div'); document.body.append(box); const q = new Puppet(box, 'macaco'); q.on = false; const v = t => { if (/NaN|undefined|Infinity/.test(q.root.innerHTML)) out.push(t); };
    for (const id in CORPOS) for (const lado of [1, -1]) for (const passo of [null, 0, -.3, -.8]) { Object.assign(q, {pose0: id, lado, passo, tn: 0}); q.draw(performance.now()); v(id + lado + passo); }
    q.passo = null; for (const id in PEDE) for (const u of [0, .3, .6, .95]) { zecaStill(q, ZECA.find(z => z.id === id), u); v(id + u); if (!PEDE[id].split(' ').every(x => CORPOS[x])) out.push(id); } for (const id in JEITO) { q.trajado = ''; q.now = null; veste(q, id); q.tn = 0; q.draw(performance.now()); v(id); } box.remove(); return out; });
  ok(!ruim.length, 'todas as poses, passos e trajes desenham sem erro ' + ruim);
  ok(await e(() => Object.keys(CORPOS).every(k => CAIXA[k]) && Object.values(JEITO).every(j => Object.keys(j.poses).every(k => CORPOS[k]) && j.faz.every(f => ZECA.some(z => z.id === f)) && j.sons.every(s => VOZ.tem(s)))), 'cada jeito só usa poses, animações e sons que existem');
  // cada aba tem o seu
  const abas = {}; for (const t of ['hoje', 'treino', 'corrida', 'hist', 'meta']) { await e(t => { sub = t === 'corrida' ? 'run' : 'musc'; show(t === 'corrida' ? 'treino' : t); renderTreino(); }, t); await p.clock.runFor(4500);
    abas[t] = await e(() => { const q = zecaVivo(); return {id: jeitoId(), casa: Solto.casa, pose: q.pose0 || 'sentado', jeito: q.repouso.join(), alt: VOZ.estilo.alt, diz: viewNow().querySelector('.canto:not([hidden]) .diz')?.textContent || '', larg: document.documentElement.scrollWidth}; }); }
  ok(Object.entries(abas).every(([t, a]) => a.id === t && a.casa && a.larg <= 390), 'ele chega ao cantinho dele nas cinco telas ' + Object.entries(abas).map(([t, a]) => [t, a.id, a.casa, a.larg, a.pose].join(' '))); ok(abas.treino.jeito === 'cintura,0' && abas.corrida.jeito === 'parado,0' && abas.hist.jeito === 'pensa,0,senta' && abas.hoje.jeito === 'senta,1,senta' && new Set(Object.values(abas).map(a => a.jeito)).size === 5, 'postura própria em cada aba e sentado em Hoje', JSON.stringify(abas));
  ok(['treino', 'corrida', 'hist', 'meta'].every(t => abas[t].diz.length > 8) && new Set(Object.values(abas).map(a => a.alt)).size === 5, 'fala e tom de voz próprios em cada aba');
  // no alto de cada aba, sem tapar nada; ao descer a tela ele fica lá em cima e não vem atrás
  const p2 = [], sobe = []; for (const t of ['hoje', 'treino', 'fin', 'hist', 'meta']) { await e(t => { sub = 'musc'; show(t); renderTreino(); scrollTo(0, 0); }, t); await p.clock.runFor(3000);
    const m = () => e(() => { const z = $('zeca').getBoundingClientRect(), s = [...viewNow().querySelectorAll('.spot')].find(n => n.offsetParent).getBoundingClientRect(); return {dx: Math.round(z.left + z.width / 2 - s.left - s.width / 2), y: Math.round(z.top + z.height * FEET - s.bottom - 3 - z.height * 0), some: Solto.some, y0: Math.round(z.top + scrollY)}; });
    const a = await m(); if (Math.abs(a.dx) > 2 || a.some) p2.push([t, a]); await e(() => scrollTo(0, 500)); await p.clock.runFor(4000); const c = await m(); if (Math.abs(c.y0 - a.y0) > 2) sobe.push([t, a.y0, c.y0]); }
  ok(!p2.length, 'ele fica no lugar dele no alto das cinco abas ' + JSON.stringify(p2)); ok(!sobe.length, 'rolar a tela não faz ele andar ' + JSON.stringify(sobe));
  const mot = await e(() => { data[todayK()].water = 0; show('hoje'); const m = motivo(); return m?.id; }); ok(mot === 'agua', 'vai até a água quando ela está atrasada');
  // sons
  const som = await e(() => { const s = new Set(); for (let i = 0; i < 12; i++) s.add(JSON.stringify(VOZ.falaSeq('Bora treinar hoje!').seq)); VOZ.estilo = JEITO.treino.voz; const g = VOZ.falaSeq('Bora treinar!').seq.some(x => x[0] === 'g'); VOZ.estilo = JEITO.hoje.voz; return {n: s.size, g, h: VOZ.falaSeq('Bora treinar!').seq.some(x => x[0] === 'g')}; }); ok(som.n === 12 && som.g && !som.h, 'a mesma frase nunca sai igual e o personal fala mais grosso');
  const grav = await e(async () => { const o = {}; for (const n of ['ordem', 'hmm', 'manha', 'curioso', 'ofega', 'aha', 'macaco', 'riso']) { const a = await VOZ.grava(n, 22050); let m = 0; for (const v of a) m = Math.max(m, Math.abs(v)); o[n] = +m.toFixed(2); } return o; }); ok(Object.values(grav).every(v => v > .03 && v <= 1.01), 'sons novos tocam ' + JSON.stringify(grav));
  ok(!errors.length, 'sem erros na página ' + errors.slice(0, 2)); await b.close(); process.exit(fails ? 1 : 0);
})().catch(e => { console.log('FALHA ' + e.stack.slice(0, 500)); process.exit(1); });
