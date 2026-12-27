// Palco do Hoje: mascote no centro do alto, puxar abre e chega perto, subir fecha, abas embaixo, idade e corpo pelos hábitos
const { chromium } = require('playwright'), path = require('path');
let ruim = 0; const ok = (c, t, x) => { console.log((c ? 'ok    ' : 'FALHA ') + t + (c ? '' : ' ' + JSON.stringify(x))); if (!c) ruim = 1; };
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 393, height: 851 }, hasTouch: true, isMobile: true }), p = await c.newPage(), err = [];
  p.setDefaultTimeout(8000); p.on('pageerror', e => err.push(e.message)); await p.route(/^https?:/, r => r.abort());
  await p.addInitScript(() => [localStorage.setItem('zeca_onboard_v66', '1'),localStorage.setItem('caramelo_v75','1')]);
  await p.goto('file://' + path.join(__dirname, '../app.html')); await p.waitForFunction(() => typeof ready !== 'undefined' && ready && document.getElementById('zpaPainel')); await p.waitForTimeout(600);
  const e = (f, a) => p.evaluate(f, a), cdp = await c.newCDPSession(p), toque = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : [{ x, y }] });
  const arrasta = async (x0, y0, x1, y1, n = 14) => { await toque('touchStart', x0, y0); for (let i = 1; i <= n; i++) { await toque('touchMove', x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n); await p.waitForTimeout(14); } await toque('touchEnd'); await p.waitForTimeout(700); };
  const est = () => e(() => { const r = document.querySelector('#streak .spot').getBoundingClientRect(); return { a: ZECA_PALCO.aberto, y: scrollY, h: Math.round(r.height), topo: Math.round(r.top), meio: Math.abs(r.left + r.width / 2 - innerWidth / 2) }; });
  await e(() => scrollTo(0, 0)); const i = await est(); ok(i.meio < 2 && i.topo < 130 && !i.a, 'mascote no centro e no alto', i);
  await arrasta(200, 160, 205, 400); const o = await est(); ok(o.a && o.h > i.h * 1.5 && o.y === 0, 'puxar a tela abre o palco', o);
  await arrasta(200, 450, 200, 180); const f = await est(); ok(!f.a && f.h === i.h && f.y === 0, 'empurrar de volta fecha, sem rolar', f);
  await arrasta(200, 620, 200, 300); const r = await est(); ok(r.y > 100 && !r.a, 'fechado, a tela rola como sempre', r);
  await arrasta(200, 300, 200, 420); ok(!(await est()).a, 'no meio da tela, puxar só rola'); await e(() => scrollTo(0, 0)); await p.waitForTimeout(150);
  await p.click('.zpa-alca'); await p.waitForTimeout(600); const t = await est(); await p.click('.zpa-alca'); await p.waitForTimeout(600); ok(t.a && !(await est()).a, 'a alça abre e fecha no toque', t);
  for (const [aba, q] of [['brincar', 15], ['visual', 8], ['comida', 6]]) { await p.click(`[data-aba=${aba}]`); const n = await p.locator('#zpaResto button').count(); ok(n === q, `aba ${aba} mostra ${q} opções`, n); }
  await p.click('[data-aba=visual]'); await p.click('[data-zp="sp:leao"]'); ok(await e(() => ZECA_DUO.loadCfg().especie === 'leao' && ZECA_DUO.loadCfg().nome === 'Léo'), 'troca de mascote pela aba');
  await p.click('[data-aba=brincar]'); await p.click('[data-zp="faz:rugir"]'); await p.waitForTimeout(200); ok(await e(() => [...ZECA_DUO.palcos].some(q => q.st.act === 'rugir')), 'o botão faz ele agir');
  await p.click('[data-aba=estado]'); ok(await p.isVisible('#corpoz') && await p.isVisible('#evoChip'), 'fome, sede e idade na aba Estado');
  await p.click('#streak .n'); ok(await p.isVisible('#streak .week'), 'tocar no foguinho mostra a semana'); await p.click('#streak .n');
  await e(() => petDrinks(250)); await p.waitForTimeout(500); ok(await e(() => [...ZECA_DUO.palcos].some(q => ['beber', 'agua'].includes(q.st.act))), 'bebeu água: ele bebe junto');
  await arrasta(330, 560, 60, 566); ok(await e(() => $('v-hoje').hidden && !$('v-treino').hidden), 'arrastar para o lado ainda troca de aba'); await e(() => show('hoje'));
  const fo = await e(() => { const z = n => { for (let i = 1; i <= 10; i++) { const k = dayAt(-i); data[k] = { items: [{ id: 'q' + i, n: 'x', k: goals().k * n, p: 50, t: 1 }] }; } comeMemo = null; return evoState()[2]; }; return [z(1), z(1.35), z(.65)]; });
  ok(Math.abs(fo[0]) < .3 && fo[1] > fo[0] + .3 && fo[2] < fo[0], 'come demais engorda, come de menos emagrece', fo);
  ok(!err.length, 'sem erro na página', err); await b.close(); process.exit(ruim);
})().catch(e => { console.log('FALHA ' + e.message.slice(0, 400)); process.exit(1); });
