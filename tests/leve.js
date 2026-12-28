// Leveza: app pequeno, nada desligado dentro, aba na hora, e quem está coberto não é desenhado · node tests/leve.js
const { chromium } = require('playwright'), path = require('path'), fs = require('fs');
let ruim = 0; const ok = (c, n, d) => { console.log((c ? 'ok    ' : 'FALHA ') + n + (c || d === undefined ? '' : ' ' + JSON.stringify(d))); if (!c) ruim = 1; };
(async () => {
  const arq = path.join(__dirname, '../app.html'), t = fs.readFileSync(arq, 'utf8'); ok(t.length < 6.6e6 && !/id="d-z3/.test(t), 'app abaixo de 6,6 MB (cozinha 3D, 60 pratos e 175 peças das receitas sem fim) e sem o boneco antigo', t.length);
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 393, height: 851 }, isMobile: true, hasTouch: true }), err = []; p.on('pageerror', e => err.push(e.message)); await p.route(/^https?:/, r => r.abort()); await p.addInitScript(() => [localStorage.setItem('zeca_onboard_v66', '1'),localStorage.setItem('caramelo_v75','1')]);
  await p.goto('file://' + arq); await p.waitForFunction(() => typeof ready !== 'undefined' && ready && document.getElementById('zpaPainel')); await p.waitForTimeout(1500); const e = f => p.evaluate(f);
  await e(() => { for (let i = 0; i < 20; i++) { const k = dayAt(-i); data[k] = { water: 2000, items: [{ id: 'a' + i, n: 'Arroz', k: 500, p: 20, t: 1, meal: 'almoco' }] }; } render(); }); await p.waitForTimeout(400);
  ok(await e(() => { show('hist'); scrollTo(0, 400); const y = scrollY; show('hoje'); const z = scrollY; show('hist'); return y === 400 && z === 0 && scrollY === 400; }), 'troca de aba na hora, e volta onde parou');
  await e(() => { show('hoje'); scrollTo(0, 0); }); await p.click('#maisOlhar'); ok(await e(() => [...document.querySelectorAll('#v-hoje>*')].some(n => /O que comi hoje/.test(n.textContent) && n.offsetParent)), 'dá para ver e corrigir o que comi hoje'); await p.click('#maisOlhar'); await e(() => scrollTo(0, 0)); await p.waitForTimeout(500);
  await e(() => { const cv = document.querySelector('#streak canvas.z60-rive'), c = cv.getContext('2d'), o = c.save; window.nq = 0; c.save = function (...a) { nq++; return o.apply(this, a); }; }); await p.waitForTimeout(700); const a = await e(() => nq);
  await e(() => ZECA_DUO.abreStudio()); await p.waitForTimeout(900); await e(() => { nq = 0; }); await p.waitForTimeout(700); const c = await e(() => nq); await p.click('#zsFechar'); await p.waitForTimeout(900); await e(() => { nq = 0; }); await p.waitForTimeout(700); const d = await e(() => nq);
  ok(a > 15 && c === 0 && d > 15, 'coberto pelo Visual, ele descansa; ao fechar, volta', [a, c, d]);
  ok(!err.length, 'sem erro na página', err); await b.close(); process.exit(ruim);
})().catch(e => { console.log('FALHA ' + e.message.slice(0, 400)); process.exit(1); });
