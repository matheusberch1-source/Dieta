// Testes da versão 25 (fome e sede na tela principal): node tests/fome.js (depois de python3 -I build.py)
const {chromium} = require('playwright'), path = require('path');
let fails = 0;
const ok = (cond, name) => { console.log((cond ? 'ok    ' : 'FALHA ') + name); if (!cond) fails++; };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 390, height: 844}, hasTouch: true}), errors = [];
  p.on('pageerror', e => errors.push(e.stack)); await p.route(/^https:/, r => r.abort());
  await p.clock.install({time: new Date('2026-08-12T12:30:00')});
  await p.addInitScript(()=>{try{[localStorage.setItem('zeca_onboard_v66','1'),localStorage.setItem('caramelo_v75','1')]}catch{}});await p.goto('file://' + path.join(__dirname, '..', 'app.html')); await p.clock.runFor(800);
  const $e = (f, a) => p.evaluate(f, a), run = n => p.clock.runFor(n);
  await $e(() => { data.metas = {k: 2000, p: 150, w: 2500}; data.extra = {fase: 3, spent: 48, own: ['m_sofa', 'w_menta', 'quimono'], bonus: 60, medals: Object.fromEntries(MEDALS.map(m => [m[0], 'x']))}; data[dayAt(-1)] = {water: 100, items: [{id: 'o', n: 'Arroz', k: 300, p: 5, meal: 'almoco'}]}; pref('festa', todayK()); pref('data', 'x'); pref('tour', '1'); pref('vista', 99); });
  ok(await $e(() => { const b0 = progress().bananas, n = refundHouse(); return n === 31 && progress().bananas === b0 + 31 && xt().own.join() === 'quimono' && refundHouse() === 0; }), 'bananas dos móveis voltam uma vez só');
  await $e(() => { render(); $('party')?.remove(); if ($('dlg').open) $('dlg').close(); }); await run(500);
  const at = (h, ev, had = 0, kind = 'fome', goal = 2000) => $e(([h, ev, had, kind, goal]) => { const T = q => { const d = new Date(); d.setHours(Math.floor(q), q % 1 * 60, 0, 0); return +d; }; return levelAt(kind, ev.map(([q, v]) => [T(q), v]), T(h), goal, had); }, [h, ev, had, kind, goal]);
  const v = [await at(7, []), await at(9.5, []), await at(12, [[8, 400]]), await at(12.1, [[8, 400], [12, 800]]), await at(17, [[8, 400], [12, 800]])];
  ok(v[0] > .4 && v[1] < .05 && v[2] < .25 && v[3] > .7 && v[4] < v[3] && v[4] < .2, 'a fome cresce com as horas e passa quando come (' + v.map(x => x.toFixed(2)) + ')');
  ok(await at(20, [[8, 900], [12, 1100]], 2000) >= .6 && await at(3, []) === .75, 'meta batida ou madrugada: ele não pede comida');
  ok(await at(12, [[8, 500], [10, 500]], 0, 'sede', 2500) > await at(12, [[8, 500]], 0, 'sede', 2500), 'a sede diminui a cada gole');
  ok(await $e(() => zecaMode() === 'fome' || zecaMode() === 'sede') && await $e(() => $('corpoz').textContent.includes('Faminto') && $('corpoz').textContent.includes('Sedento')), 'sem comer e sem beber até o almoço, ele reclama');
  const pet = () => $e(() => { const q = $('zeca').querySelector('.pet').puppet, d = [...ZECA_DUO.palcos].find(x => x.cv.isConnected && x.cv.closest('#streak .spot')), k = $('zduo-peek'), v = k?.classList.contains('on') ? k.querySelector('canvas') : d.cv, r = v.getBoundingClientRect(); return [q.now?.id, q.food, r.width > 0 && r.bottom > 0 && r.top < innerHeight].join(); });
  await $e(() => scrollTo(0, 0)); await $e(() => addItems([{n: 'Arroz, cozido', g: 200, k: 260, p: 5}, {n: 'Frango, peito', g: 150, k: 240, p: 48}, {n: 'Banana', g: 100, k: 98, p: 1}])); const seen = [];
  for (let i = 0; i < 120; i++) { await run(100); const s = await pet(); if (!seen.includes(s)) seen.push(s); }
  const bites = seen.filter(s => s.startsWith('c_')); ok(bites.length === 3 && ['🍛', '🍗', '🍌'].every((f, i) => bites[i].includes(f)) && bites.map(x => x.split(',')[0]).join() === 'c_prato,c_carne,c_banana' && seen.every(s => s.endsWith('true')) && seen.some(s => /barrigudo|delicia|r_cheio/.test(s)), 'come cada alimento que eu registrei, na tela principal (' + seen.join(' ') + ')');
  ok(await $e(() => vida().fome > .5 && /Satisfeito|Cheio/.test($('corpoz').textContent)), 'medidor de fome enche');
  await $e(() => $('water').querySelector('button').click()); let drank = false; for (let i = 0; i < 20; i++) { await run(100); drank ||= (await pet()).startsWith('beber'); }
  ok(drank && await $e(() => day(todayK()).water === 250 && vida().sede > .2), 'bebi 250 ml: ele bebe junto');
  await $e(() => { const d = day(todayK()); d.water = 0; save(todayK(), d); }); ok(await $e(() => vida().sede < .05 && sips().length === 0), 'desfazer a água volta a sede'); await run(4000);
  await $e(() => { scrollTo(0, document.body.scrollHeight); }); await run(200); await $e(() => { const d = day(todayK()); d.water += 500; save(todayK(), d); }); await run(900);
  { let viu = ''; for (let i = 0; i < 40 && !viu; i++) { const s = await pet(); if (s.startsWith('beber') && s.endsWith('true')) viu = s; await run(150); } ok(viu, 'com a tela rolada, ele aparece onde eu estou e bebe'); }; if (process.env.FOTO) await p.screenshot({path: process.env.FOTO + '/f2.png'});
  await run(4000);
  await $e(() => { pref('festa', ''); data[todayK()] = {items: []}; render(); }); await run(300); await $e(() => addItems([{n: 'Pizza', g: 100, k: 270, p: 11}])); await run(600); const early = await $e(() => !!$('party')); let tarde = false, seg = 0; while (!tarde && seg < 14) { await run(1000); seg++; tarde = await $e(() => !!$("party")); } ok(!early && tarde, "primeiro ele come, depois comemora"+(early||!tarde||seg>9?" "+[early,tarde,seg,await $e(() => JSON.stringify([eating, table.length, streakInfo().done, pref("festa"), last]))]:""));
  ok(await $e(() => !document.querySelector('#den') && typeof den === 'undefined' && !$('t-zeca') && document.querySelectorAll('nav button').length === 5), 'a casa saiu');
  if (process.env.FOTO) { await $e(() => { $('party')?.remove(); $('toast').hidden = true; scrollTo(0, 0); }); await run(1500); await p.screenshot({path: process.env.FOTO + '/f1.png'}); await $e(() => { data[todayK()] = {items: []}; mem.set('goles', null); modeAt = 0; render(); }); await run(2500); await p.screenshot({path: process.env.FOTO + '/f0.png'}); await $e(() => zecaBox()); await run(500); await p.screenshot({path: process.env.FOTO + '/f3.png'}); }
  ok(!errors.length, 'nenhum erro na página ' + errors.slice(0, 3).join('\n')); await b.close(); process.exit(fails ? 1 : 0);
})();
