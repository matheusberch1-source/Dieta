// Versão 82: treino acabado não fica aberto, aparece "Treino de segunda finalizado". node tests/finalizado.js
const { chromium } = require('playwright'), path = require('path'), fotos = process.argv[2];
let falhas = 0; const ok = (c, t, x = '') => { console.log((c ? 'ok    ' : 'FALHA ') + t, c ? '' : JSON.stringify(x)); if (!c) falhas++; };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 360, height: 740 }, colorScheme: 'light' }), erros = []; p.on('pageerror', e => erros.push(e.message)); await p.route(/^https?:/, r => r.abort());
  await p.clock.install({ time: new Date(2026, 9, 5, 18, 0) }); /* segunda, 18h */
  await p.addInitScript(() => { localStorage.setItem('zeca_onboard_v66', '1'); localStorage.setItem('caramelo_v75', '1'); }); await p.goto('file://' + path.resolve(__dirname, '../app.html')); await p.waitForFunction(() => typeof ready !== 'undefined' && ready); await p.clock.runFor(800);
  const e = (f, a) => p.evaluate(f, a), foto = async n => { if (fotos) await p.screenshot({ path: `${fotos}/${n}.png` }); }, cartao = () => e(() => document.querySelector('#v-treino .comeca')?.innerText || ''), marca = q => e(q => { const s = session(); s.ex.flatMap(x => x.sets).slice(0, q || 999).forEach(x => { x.ok = true; x.kg = 20; x.reps = 10; x.t = Date.now(); }); mem.set('sessao', s); renderTreino(); }, q);
  await e(() => { pref('montou', '0'); pref('festa', todayK()); pref('tour', '1'); pref('data', 'x'); render(); show('treino'); sub = 'musc'; renderTreino(); });
  ok(/^▶ Segunda|É hoje/.test(await cartao()), 'antes do treino, o de segunda chama para começar', await cartao());
  await e(() => { const q = plansNow()[0]; startSession(q[1], q[2]); }); await marca(); let r = await e(() => [document.querySelectorAll('.fimJa').length, [...document.querySelectorAll('#treinoBody button')].filter(x => /Finalizar treino/.test(x.textContent)).length]); ok(r.join() === '1,1', 'tudo feito: Finalizar aparece no alto', r); await foto('f1');
  await p.click('.fimJa'); await p.clock.runFor(500); await p.clock.runFor(400); await e(() => { [...document.querySelectorAll('button')].find(q => q.offsetParent && /^[✕×x]$/i.test(q.textContent.trim()) || /fechar/i.test(q.getAttribute('aria-label') || '') && q.offsetParent)?.click(); $('dlg').open && $('dlg').close(); renderTreino(); }); await p.clock.runFor(900); await foto('f2');
  const t = await cartao(); ok(/Treino de segunda finalizado/.test(t) && !/▶|É hoje/.test(t), 'aparece Treino de segunda finalizado', t);
  ok(await e(() => /Próximo: Quarta/.test(document.querySelector('.doDia').innerText)), 'e diz qual é o próximo'); r = await e(() => { show('hoje'); render(); ordena(); $('treinoHoje')?.scrollIntoView({ block: 'center' }); return $('treinoHoje')?.innerText; }); await p.clock.runFor(900); ok(/Treino de segunda finalizado/.test(r || ''), 'em Hoje também', r); await foto('f3');
  r = await e(() => { $('treinoHoje').querySelector('button').click(); return [!!session(), sub, tabNow()]; }); ok(!r[0] && r[1] === 'log' && r[2] === 1, 'tocar nele abre o histórico, não começa outro', r);
  await p.clock.fastForward(24 * 36e5); r = await e(() => { sub = 'musc'; show('treino'); renderTreino(); return document.querySelector('#v-treino .comeca').innerText; }); ok(/Quarta/.test(r) && !/finalizado/.test(r), 'no dia seguinte volta a chamar para o próximo', r);
  /* marcou tudo e esqueceu de tocar em Finalizar */
  await e(() => { const x = tr(); x.logs = []; saveTr(x); const q = plansNow()[0]; startSession(q[1], q[2]); }); await marca(); await e(() => fechaEsquecido()); ok(await e(() => !!session()), 'logo depois da última série ainda espera'); await p.clock.fastForward(6.5 * 6e4);
  r = await e(() => [!!session(), tr().logs.length, $('toast').innerText]); ok(!r[0] && r[1] === 1 && /finalizado/.test(r[2]), 'depois de 5 minutos finaliza sozinho', r);
  await e(() => { const x = tr(); x.logs = []; saveTr(x); const q = plansNow()[0]; startSession(q[1], q[2]); }); await marca(4); await p.clock.fastForward(20 * 6e4); ok(await e(() => !!session()), 'treino pela metade não fecha sozinho em 20 minutos');
  ok(!erros.length, 'sem erros', erros); await b.close(); process.exit(falhas ? 1 : 0);
})().catch(e => { console.log('FALHA ' + e.stack.slice(0, 600)); process.exit(1); });
