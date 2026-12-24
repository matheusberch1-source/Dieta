// Versão 29: poses, lugares que não tapam nada, um jeito em cada aba e sons que variam. node tests/jeito.js (depois de python3 -I build.py)
const {chromium} = require('playwright'), path = require('path'); let fails = 0; const ok = (c, n) => { if (!c) fails++; console.log((c ? 'ok    ' : 'FALHA ') + n); };
(async () => {
  const b = await chromium.launch(), errors = [];
  const abre = async () => {
    const p = await b.newPage({viewport: {width: 390, height: 844}, hasTouch: true}); p.on('pageerror', e => errors.push(String(e.stack).slice(0, 300)));
    await p.route(/^https:/, r => r.abort()); await p.clock.install({time: new Date('2026-10-14T15:00:00')}); await p.goto('file://' + path.join(__dirname, '..', 'app.html')); await p.clock.runFor(1200);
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
    abas[t] = await e(() => { const q = zecaVivo(); return {id: jeitoId(), casa: Solto.casa, pose: q.pose0 || 'sentado', faixa: !!q.q.jface.innerHTML, pesc: !!q.q.jneck.innerHTML, tenis: !!q.tenis, mao: q.leva || '', alt: VOZ.estilo.alt, diz: viewNow().querySelector('.canto:not([hidden]) .diz')?.textContent || '', larg: document.documentElement.scrollWidth}; }); }
  ok(Object.entries(abas).every(([t, a]) => a.id === t && a.casa && a.larg <= 390), 'ele chega ao cantinho dele nas cinco telas ' + Object.entries(abas).map(([t, a]) => [t, a.id, a.casa, a.larg, a.pose].join(' '))); ok(abas.treino.faixa && abas.treino.pesc && abas.corrida.tenis && abas.corrida.mao === 'cronometro' && abas.hist.faixa && !abas.hist.pesc && abas.meta.mao === 'chave' && !abas.hoje.faixa, 'traje próprio em cada aba');
  ok(['treino', 'corrida', 'hist', 'meta'].every(t => abas[t].diz.length > 8) && new Set(Object.values(abas).map(a => a.alt)).size === 5, 'fala e tom de voz próprios em cada aba');
  // trocar de pose sem sair do lugar também muda o tamanho
  { const p = await abre(); await p.evaluate(() => { show('hoje'); scrollTo(0, 608); }); await p.clock.runFor(3000);
    const t = s => p.evaluate(s => { const el = $('water'), r = el.getBoundingClientRect(); vai({el, f: .5, x: r.left + r.width * .5, y: r.top + 2, s, pose: 'encolhido', lado: -1, c: 0}, 'ja'); }, s);
    await t(.5); await p.clock.runFor(1500); await t(.42); await p.clock.runFor(400); const s = await p.evaluate(() => [Solto.s, Solto.poleiro.s]); await p.close();
    ok(Math.abs(s[0] - s[1]) < .01, 'no mesmo lugar ele fica do tamanho que foi medido ' + s); }
  // não fica sempre igual e, parado, não tapa nada: cada aba em uma página
  const vistas = {}, tapou = []; let parado = 0, saiu = 0;
  await Promise.all(['hoje', 'treino', 'fin', 'hist', 'meta'].map(async t => {
    const p = await abre(), e = (f, a) => p.evaluate(f, a), s = new Set(); await e(t => show(t), t);
    for (let i = 0; i < 8; i++) { await p.clock.runFor(7000); s.add(await e(() => zecaVivo().pose0 || 'sentado')); } vistas[t] = s.size;
    for (let i = 0; i < 5; i++) {
      await p.clock.runFor(4500); const r = await e(() => { const q = zecaVivo(), d = Solto.poleiro; if (d.fora) return {fora: 1}; return {c: custo(tapados(), ocupa(Solto.x, Solto.y - scrollY, Solto.s, q.now ? d.pose : q.pose0 || 'sentado', q.lado, d.giro || 0)), run: !!Solto.run || indo(), d: (d.lat ? 'lat ' : d.casa ? 'casa ' : '') + d.pose}; });
      if (r.fora) saiu++; else if (!r.run) { parado++; if (r.c > .03) tapou.push(t + i + ' ' + r.d + ' ' + r.c.toFixed(3)); } await e(() => scrollBy(0, 380));
    } await p.close();
  }));
  ok(Object.values(vistas).every(n => n >= 3), 'em um minuto ele troca de pose várias vezes ' + JSON.stringify(vistas));
  ok(parado >= 10 && !tapou.length, `parado em ${parado} lugares (${saiu} fora) sem tapar texto nem botão ${tapou}`);
  // sabe para onde vai
  const ida = await e(() => { show('hoje'); scrollTo(0, 0); return new Promise(r => setTimeout(() => { confere = () => {}; const q = zecaVivo(), x = Solto.x, y = Solto.y - scrollY; vai({x: x - 150, y, s: 1, pose: 'sentado', lado: 1, casa: true, el: Solto.poleiro.el}); setTimeout(() => { const a = [q.lado, q.passo != null, Solto.x < x]; setTimeout(() => { const chegou = q.passo == null; vai({x, y, s: 1, pose: 'beira', lado: 1, casa: true, el: Solto.poleiro.el}); setTimeout(() => r([...a, chegou, q.lado, q.passo != null]), 900); }, 4500); }, 900); }, 3000)); }).catch(() => null) || [];
  ok(ida.join() === '1,true,true,true,-1,true', 'olha para o destino, anda com as pernas e vira para o lado certo ' + ida);
  const mot = await e(() => { data[todayK()].water = 0; show('hoje'); const m = motivo(); return m?.id; }); ok(mot === 'agua', 'vai até a água quando ela está atrasada');
  // sons
  const som = await e(() => { const s = new Set(); for (let i = 0; i < 12; i++) s.add(JSON.stringify(VOZ.falaSeq('Bora treinar hoje!').seq)); VOZ.estilo = JEITO.treino.voz; const g = VOZ.falaSeq('Bora treinar!').seq.some(x => x[0] === 'g'); VOZ.estilo = JEITO.hoje.voz; return {n: s.size, g, h: VOZ.falaSeq('Bora treinar!').seq.some(x => x[0] === 'g')}; }); ok(som.n === 12 && som.g && !som.h, 'a mesma frase nunca sai igual e o personal fala mais grosso');
  const grav = await e(async () => { const o = {}; for (const n of ['ordem', 'hmm', 'manha', 'curioso', 'ofega', 'aha', 'macaco', 'riso']) { const a = await VOZ.grava(n, 22050); let m = 0; for (const v of a) m = Math.max(m, Math.abs(v)); o[n] = +m.toFixed(2); } return o; }); ok(Object.values(grav).every(v => v > .03 && v <= 1.01), 'sons novos tocam ' + JSON.stringify(grav));
  // toque em qualquer pose cai na parte certa
  const toque = await e(() => { const q = zecaVivo(), out = []; for (const id of ['sentado', 'empe', 'brucos', 'agachado']) { Object.assign(q, {pose0: id, lado: 1, passo: null, now: null, tn: 0, cp: null}); q.draw(performance.now()); const c = q.cp, k = (q.G || 1) * (q.orig ? 1 : c.k), u = q.orig ? [0, 0] : c.u; out.push(zoneOf(q.local(480 + (360 + u[0] - 480) * k, 960 + (428 + u[1] - 960) * k))); } return out; }); ok(toque.every(z => z === 'nariz'), 'tocar no nariz funciona em todas as poses ' + toque);
  ok(!errors.length, 'sem erros na página ' + errors.slice(0, 2)); await b.close(); process.exit(fails ? 1 : 0);
})().catch(e => { console.log('FALHA ' + e.stack.slice(0, 500)); process.exit(1); });
