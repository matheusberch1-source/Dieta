// Telas arejadas: comida em um lugar, água em um botão, treino do dia, corrida em um cartão, + só no Hoje; e o macaco novo. node tests/arejado.js
const { chromium } = require('playwright'), path = require('path'), ex = require('../.claude/skills/cyberchomp/scripts/exemplo.js');
let falhas = 0; const ok = (c, t, x = '') => { console.log((c ? 'ok   ' : 'FALHA') + ' ' + t, typeof x === 'string' ? x : JSON.stringify(x)); if (!c) falhas++ };
(async () => {
  const b = await chromium.launch(), erros = [], p = await b.newPage({ viewport: { width: 390, height: 844 }, hasTouch: true }); p.on('pageerror', e => erros.push(e.stack.slice(0, 300)));
  await p.route(/^https?:/, r => r.abort()); await p.goto('file://' + path.resolve(__dirname, '../app.html')); await p.waitForTimeout(500); await p.evaluate(ex); await p.waitForTimeout(900);
  const e = (f, a) => p.evaluate(f, a), espera = n => p.waitForTimeout(n);
  await e(() => { serve = () => {}; self.vis = s => [...document.querySelectorAll(s)].filter(n => n.checkVisibility() && n.offsetWidth > 2 && n.offsetHeight > 2).length; show('hoje') });
  let r = await e(() => [vis('#logo'), vis('#v-hoje #temBox .falaT'), $('reg').contains($('temBox')), vis('#streak .week')]); ok(r.join() === '0,1,true,0', 'topo limpo, comida em um cartão, semana guardada', r);
  await p.click('#streak .n'); r = await e(() => vis('#streak .week')); await p.click('#streak .n'); ok(r === 1 && await e(() => vis('#streak .week')) === 0, 'tocar no fogo mostra e guarda a semana');
  const a0 = await e(() => day(todayK()).water); await p.click('#water .water button'); r = await e(() => [day(todayK()).water, vis('#water .water button')]); ok(r[0] === a0 + 250 && r[1] === 1, 'água em um botão', r);
  await e(() => { $('toast').hidden = true; $('water').scrollIntoView({ block: 'center' }) }); const q = await (await p.$('#water .water button')).boundingBox(); await p.mouse.move(q.x + 40, q.y + 20); await p.mouse.down(); await espera(700); await p.mouse.up(); await espera(200);
  r = await e(() => [day(todayK()).water, $('dlg').open, vis('.aguaM button')]); ok(r[0] === a0 + 250 && r[1] && r[2] === 6, 'segurar abre as outras quantidades sem somar', r);
  await p.click('.aguaM button:has-text("Tirar 250")'); ok(await e(() => day(todayK()).water) === a0, 'e dá para tirar');
  r = await e(() => { const o = {}; for (const t of ['hoje', 'treino', 'fin', 'hist', 'meta']) { show(t); o[t] = vis('#mao') } return o }); ok(r.hoje === 1 && !r.treino && !r.fin && !r.hist && !r.meta, 'botão + só no Hoje', r);
  await e(() => { sub = 'musc'; show('treino'); renderTreino() }); await espera(100); const g = () => e(() => [vis('.comeca'), vis('.outros .plan'), vis('.p12b,.cargas'), vis('#testeMes,.pronto')]);
  const f1 = await g(); await p.click('.outros>summary'); await espera(200); const f2 = await g(); await p.click('.outros>summary'); await espera(200); const f3 = await g();
  ok(f1.join() === '1,0,0,0' && f2[1] >= 2 && f2[2] >= 1 && f2[3] >= 1 && f3.join() === f1.join(), 'treino só com o do dia; o resto em um toque', [f1, f2, f3]);
  r = await e(async () => { sub = 'run'; renderTreino(); await new Promise(r => setTimeout(r, 100)); return [vis('#treinoBody>.card'), vis('.correC #kmMes .feito'), vis('#kmMes .stage'), vis('.horaC'), vis('#zeca canvas')] }); ok(r.join() === '1,1,0,0,1', 'corrida em um cartão, com a meta dentro', r);
  await p.click('.maisL'); ok(await e(() => vis('#treinoBody>.card')) >= 3, 'plano, recordes e tempo abrem em um toque'); await p.click('#kmMes'); ok(await e(() => $('dlg').open), 'tocar na meta muda a meta'); await e(() => $('dlg').close());
  r = await e(async () => { show('fin'); await new Promise(r => setTimeout(r, 900)); const l = ['gastos', 'contasF', 'guardF'].map(i => $('g3_' + i).getBoundingClientRect()); return [Math.round(l[1].top - l[0].bottom), Math.round(l[2].top - l[1].bottom)] }); ok(r.every(v => Math.abs(v) <= 1), 'finanças em uma lista só', r);
  r = await e(() => ['.card', '.fold'].map(s => getComputedStyle(document.querySelector(s)).borderTopColor)); ok(r.every(c => /, 0\)$/.test(c)), 'cartões sem contorno', r);
  /* macaco */
  r = await e(async () => { show('hoje'); const z = zecaVivo(), o = {}; z.fixaSenta = true; const modo = z.mode; z.mode = () => 'normal'; for (let i = 0; i < 40 && !o.senta; i++) { z.now && z.finish(); await new Promise(r => setTimeout(r, 100)); o.senta = /^senta/.test(z.fig?.clipe || ''); } z.fixaSenta = false; for (const i of ['cocaCabeca', 'cocaBarriga', 'd_medalha', 'd_forca']) { o[i] = FOGO.jeito({ now: ZECA.find(q => q.id === i), mode: () => '' })[0] } z.mode = modo; z.play('escutar', { quiet: 1 }); o.orelha = 0; for (let i = 0; i < 40; i++) { await new Promise(r => setTimeout(r, 15)); o.orelha = Math.max(o.orelha, Math.abs(z.fig.B.mola.earL1.v)) } const s = streakInfo; streakInfo = () => ({ ...s(), now: 0, n: 0 }); o.f0 = FOGO.chama(); streakInfo = () => ({ ...s(), now: 31, n: 31 }); o.f31 = FOGO.chama(); streakInfo = s; return o });
  ok(r.senta && r.cocaCabeca === 30 && r.cocaBarriga === 31 && r.d_medalha === 32 && r.d_forca === 32 && r.orelha > .2 && r.f0 === 0 && r.f31 === 1, 'senta, se coça, bate no peito, mexe a orelha e a chama segue os dias', r);
  ok(!erros.length, 'sem erros', erros.slice(0, 3)); await b.close(); process.exit(falhas ? 1 : 0);
})().catch(e => { console.log('FALHA', e.stack.slice(0, 500)); process.exit(1) });
