// Testes da versão 26 (melhorar o que já existe): node tests/melhor.js (depois de python3 -I build.py)
const {chromium} = require('playwright'), path = require('path');
let fails = 0;
const ok = (cond, name) => { console.log((cond ? 'ok    ' : 'FALHA ') + name); if (!cond) fails++; };
(async () => {
  const b = await chromium.launch(), p = await b.newPage({viewport: {width: 390, height: 844}, hasTouch: true}), errors = [];
  p.on('pageerror', e => errors.push(e.stack)); await p.route(/^https:/, r => r.abort());
  await p.clock.install({time: new Date('2026-08-12T15:00:00')}); // quarta-feira
  await p.addInitScript(() => { self.RUN = '{"on":false}'; self.Android = {runState: () => self.RUN, slots: j => self.SLOTS = JSON.parse(j), slotsDone: (d, j) => self.DONE = JSON.parse(j), rest: s => self.REST = s, booted() { self.BOOTS = (self.BOOTS || 0) + 1; }, shared: () => '', secretGet: () => '', secretSet: () => true, remindersOn: () => true, reminders() {}, steps() {}, notifyAsk() {}, runStart() {}, workout() {}, say() {}, creatine: () => '{"on":false,"h":9,"m":0,"taken":false}', backupState: () => '{"on":false}', canRollback: () => false}; });
  await p.goto('file://' + path.join(__dirname, '..', 'app.html')); await p.clock.runFor(700);
  const $e = (f, a) => p.evaluate(f, a), run = n => p.clock.runFor(n);
  ok(await $e(() => BOOTS === 1 && typeof Object.getOwnPropertyDescriptor(ANIM, 'chefe_rex').get === 'function' && !exs[0][5] && exHow(exs[0]).length > 1), 'abre uma vez só e deixa o pesado para depois');
  await $e(() => { data.metas = {k: 2000, p: 150, w: 2500}; data.extra = {fase: 3, medals: Object.fromEntries(MEDALS.map(m => [m[0], 'x']))}; const F = (n, g, k, pr, meal, d, h) => ({id: n + d, n, g, k, p: pr, c: 0, l: 0, meal, t: +new Date(d + 'T' + h)});
    for (let i = 1; i <= 40; i++) { const d = dayAt(-i); data[d] = {water: 2000, items: [F('Pão de queijo', 60, 200, 4, 'cafe', d, '07:30'), F('Frango, peito, sem pele, grelhado', 200, 318, 64, 'almoco', d, '12:15'), F('Arroz, tipo 1, cozido', 150, 192, 4, 'janta', d, '19:40')]}; }
    data[todayK()] = {water: 0, items: []}; pref('festa', todayK()); pref('data', 'x'); pref('tour', '1'); pref('vista', 99); render(); $('party')?.remove(); if ($('dlg').open) $('dlg').close(); });
  // busca
  const find = q => $e(q => search(q, 4).map(f => f[0]).join('|'), q);
  ok(/^Frango, peito/.test(await find('frango')) && /Frango/.test(await find('frnago')) && /^Pão de queijo/.test(await find('pao de qeijo')) && /[Bb]anana/.test(await find('bananna')), 'busca aceita erro de digitação e mostra primeiro o que ele come');
  // água e comida pelo mesmo campo
  ok(await $e(() => ['bebi 2 copos de água', 'meio litro de água', '500 ml de água'].map(x => waterIn(x)?.ml).join() === '500,500,500' && !waterIn('água de coco') && !waterIn('comi arroz')), 'entende quanto de água');
  await $e(() => understand('bebi 500 ml de água')); ok(await $e(() => day(todayK()).water === 500 && !day(todayK()).items.length), 'beber entra na água, não na comida');
  // print do iFood: conta por fatia, aceita correção e lembra dela no próximo
  const PRINT = {total: 60, itens: [{n: 'Pizza grande calabresa', unidade: 'fatia', qtd: 8, g: 100, k: 280, p: 12, c: 30, l: 12}, {n: 'Refrigerante lata', unidade: 'lata', qtd: 1, g: 350, k: 140, p: 0, c: 35, l: 0}]};
  await $e(r => choose(photoItems(r), 0), PRINT);
  await p.click('dialog [data-i="0"] >> text=Corrigir'); await p.fill('dialog [data-i="0"] [data-f=g]', '130'); await p.click('dialog >> text=Vou comer');
  ok(await $e(r => { const i = day(todayK()).items, n = photoItems(r)[0], other = photoItems({itens: [{n: 'Pizza calabresa grande', unidade: 'fatia', qtd: 4, g: 90, k: 250, p: 9}]})[0]; return i.length === 1 && /fatias?\)/.test(i[0].n) && n.g === 130 && n.k === 364 && n.sei === 1 && other.g === 130 && photoPrompt().includes('130 g, 364 kcal'); }, PRINT), 'print do iFood: a correção vale para o próximo pedido');
  await $e(() => { data[todayK()] = {water: 500, items: []}; render(); });
  // carga
  const adv = (l, reps = 10, id = 'Leg_Press') => $e(([l, reps, id]) => { data.treino = {plans: [], runs: [], logs: l.map((s, i) => ({d: dayAt(-3 * (l.length - i)), name: 'A', min: 50, ex: [{id, sets: s.map(([kg, r, e]) => ({kg, reps: r, ...(e ? {e} : {})}))}]}))}; const a = advice(id, reps), n = newEx([id, reps]); return [a.act, a.kg, n.sets[0].kg].join(); }, [l, reps, id]);
  const three = (kg, r, e) => [[kg, r, e], [kg, r, e], [kg, r, e]];
  const A = [await adv([]), await adv([three(100, 10)]), await adv([three(100, 10, 3)]), await adv([three(100, 8)]), await adv([three(100, 6), three(100, 6)]), await adv([three(20, 10)], 10, 'Dumbbell_Bicep_Curl'), await adv([three(40, 10)], 10, 'Barbell_Curl')];
  ok(A.join(' ') === 'nova,0,0 subir,105,105 manter,100,100 manter,100,100 baixar,90,90 subir,22,22 subir,42.5,42.5', 'quando subir, manter ou baixar, e quanto (' + A.join(' ') + ')');
  // tela do treino
  await $e(() => { data.treino = {plans: [], runs: [], logs: [{d: dayAt(-7), name: 'T', min: 50, ex: [{id: 'Leg_Press', sets: [{kg: 100, reps: 10}, {kg: 100, reps: 10}, {kg: 100, reps: 10}]}]}]}; show('treino'); sub = 'musc'; startSession('T', [['Leg_Press', 10], ['Barbell_Curl', 10]]); });
  ok(await $e(() => { const t = document.querySelector('.agora').textContent; return t.includes('Subir 100 → 105 kg') && t.includes('Última vez: 100 × 10') && t.includes('Recorde: 100 kg') && parseFloat(getComputedStyle(document.querySelector('.grande input')).fontSize) >= 36 && document.querySelector('.marcaS').offsetHeight >= 60; }), 'série da vez em letras grandes, com a última vez e o recorde');
  await p.click('.grande [aria-label="Mais kg"]'); await p.click('.marcaS'); await run(300);
  ok(await $e(() => { const q = session().ex[0].sets; return q[0].ok && q[0].kg === 107.5 && q[1].kg === 107.5 && self.REST === restFor(session().ex[0], q[0]) && !$('restCard').hidden && /1:(45|44)/.test($('sRest').textContent) && document.querySelector('.set.sel').textContent.includes('Série 2'); }), 'marcou: guarda, passa para a próxima e mostra o descanso');
  await $e(() => [...$('restCard').querySelectorAll('button')].at(-1).click()); ok(await $e(() => self.REST === 120 || self.REST === 119), 'descanso: mais 15 segundos');
  await $e(() => document.querySelectorAll('.filaS .item')[1].click()); ok(await $e(() => session().cur === 1 && document.querySelector('.nomeEx').textContent.includes('Rosca')), 'pular para outro exercício');
  await $e(() => voiceSet('dez com vinte quilos')); ok(await $e(() => session().ex[1].sets[0].ok && session().ex[1].sets[0].kg === 20), 'a voz marca no exercício escolhido'); await $e(() => { mem.set('sessao', null); restEnd = 0; renderTreino(); });
  ok(await $e(() => document.querySelector('.comeca').textContent.includes('Quarta') && document.querySelectorAll('.cargas .item').length === PLANS.find(q => q[0] === 3)[2].length), 'o treino do dia vem primeiro, com a carga de cada exercício');
  // corrida
  ok(await $e(() => { const P = [], r = (() => { let s = 5; return () => (s = s * 16807 % 2147483647) / 2147483647 - .5; })(); for (let i = 0; i < 1000; i++) P.push([-22.2 + i * 3 / 111195 + r() * 4e-5, -50.9 + r() * 4e-5]); P[500] = [P[500][0], P[500][1] + .002]; const c = cleanPath(P), side = Math.max(...c.map(q => Math.abs(q[1] + 50.9))); return c.length <= 150 && Math.abs(meters(c) - 2997) < 60 && side < 4e-5; }), 'percurso sem tremida nem salto, com a mesma distância');
  ok(await $e(() => { trail = []; let g; for (let i = 0; i <= 60; i++) g = paceNow({ms: i * 1000, m: i < 30 ? i * 2 : 60 + (i - 30) * 4}); return g; }).then(x => x.startsWith('04:1') || x.startsWith('04:0')), 'ritmo de agora usa só os últimos 30 segundos');
  ok(await $e(() => { const h = route([...Array(500)].map((_, i) => [-22.2 + i * 5 / 111195, -50.9, i * 2])); return (h.match(/<text/g) || []).length === 2 && h.includes('início') && !h.includes('NaN'); }), 'mapa marca início, fim e cada quilômetro');
  // progresso
  await $e(() => show('hist'));
  ok(await $e(() => { const m = monthSum('2026-08'); return m.dias === 11 && Math.round(m.prot) === 72 && $('mesBox').textContent.includes('Agosto 2026') && $('mesBox').textContent.includes('julho'); }), 'mês em números, comparado ao anterior');
  ok(await $e(() => $('grafBox').querySelectorAll('path').length === 11 && $('grafBox').textContent.includes('meta 2.000')), 'gráfico: uma barra por dia e a linha da meta');
  const seenAll = await $e(() => { const o = []; for (const s of ['Dia a dia', 'Mês a mês']) { [...$('grafBox').querySelectorAll('button')].find(b => b.textContent === s).click(); for (const n of ['Calorias', 'Proteína', 'Água', 'Peso', 'Carga', 'Corrida']) { [...$('grafBox').querySelectorAll('button')].find(b => b.textContent === n).click(); if (/NaN|undefined/.test($('grafBox').innerHTML)) o.push(n + s); } } [...$('grafBox').querySelectorAll('button')].find(b => b.textContent === 'Proteína').click(); return o.join(); });
  ok(!seenAll && await $e(() => { const d = $('grafBox').querySelector('details'); d.open = true; d.ontoggle(); return $('grafBox').querySelectorAll('tr').length >= 2; }), 'todos os gráficos e a tabela ' + seenAll);
  await $e(() => { metric = 'kcal'; span = 'mes'; chartCard(); }); await p.locator('#grafBox svg').scrollIntoViewIfNeeded(); const g = await p.locator('#grafBox svg').boundingBox(); await p.mouse.move(g.x + 60, g.y + 80); await p.mouse.down(); await p.mouse.up(); ok(await $e(() => !$('grafBox').querySelector('output').hidden && /kcal/.test($('grafBox').querySelector('output').textContent)), 'tocar na barra mostra o valor');
  ok(await $e(() => ['report', 'weightBox', 'sleepBox', 'hardBox', 'ligaBox', 'recapBox'].every(i => $(i).closest('.grupo')) && $('v-meta').querySelectorAll(':scope>.fold:not([hidden])').length <= 7 && ['goals', 'profile', 'lookBox', 'rem', 'backup'].every(i => $(i).closest('.grupo'))), 'progresso e ajustes em poucos grupos');
  // falas
  await $e(() => { show('hoje'); mem.set('falas', null); data[todayK()] = {water: 500, items: [{id: 'q', n: 'Frango, peito, sem pele, grelhado', g: 100, k: 159, p: 32, meal: 'almoco', t: Date.now() - 6 * 36e5}]}; });
  ok(await $e(() => { const all = topics(), n = new Set(all.flatMap(t => t.say)).size, s = [...Array(all.length)].map(() => speak()); return all.length >= 6 && new Set(s).size === s.length && !s.some(x => /NaN|undefined|Infinity/.test(x)) && s.some(x => x.includes('118 g de proteína') && x.includes('frango')) && s.some(x => /6 h/.test(x)) && n >= all.length; }), 'fala do dia de verdade, sem repetir frase');
  ok(await $e(() => { data.extra.papo = null; let n = 0; while (n < 9) { const t = papo(); if (!t) break; t.opts.at(-1).run(); n++; } return n <= 2; }), 'puxa conversa no máximo duas vezes por dia');
  // comer
  ok(await $e(() => { const L = {'Banana': 'c_banana', 'Maçã': 'c_fruta', 'Pizza calabresa': 'c_pizza', 'X-burguer': 'c_lanche', 'Picanha': 'c_carne', 'Chocolate ao leite': 'c_doce', 'Sorvete': 'c_gelado', 'Café': 'c_cafe', 'Suco de laranja': 'c_copo', 'Alface': 'c_folha', 'Arroz': 'c_prato', 'Amendoim': 'c_crocante', 'Salmão': 'c_peixe'}; return Object.entries(L).filter(([n, id]) => biteOf(foodIcon(n))[1] !== id).map(x => x[0]).join() + (BITES.every(q => ZECA.some(z => z.id === q[1])) ? '' : 'falta'); }) === '', 'cada comida tem o seu jeito');
  ok(await $e(() => { const at = id => { const d = document.createElement('div'); document.body.append(d); const q = new Puppet(d, 'macaco'); q.on = false; d.append(q.root); zecaStill(q, ZECA.find(z => z.id === id), .25); const h = q.hand; d.remove(); return h; }; return at('c_carne')[1] < 640 && at('t_forca')[1] < 430 && ZECA.every(z => z.ch); }), 'o corpo se mexe em todas as animações');
  ok(await $e(() => { const f = track('0 10 10 -5 0', Number); let top = 0, low = 0, jump = 0, last = 0; for (let u = 0; u <= 1; u += .002) { const v = f(u); top = Math.max(top, v); low = Math.min(low, v); jump = Math.max(jump, Math.abs(v - last)); last = v; } return top <= 10.001 && low >= -5.001 && jump < .4; }), 'movimento contínuo, sem passar do ponto');
  // avisos
  await $e(() => { data[todayK()] = {water: 0, items: []}; render(); });
  ok(await $e(() => SLOTS.length <= 6 && !SLOTS.some(s => s.id === 'lanche') && SLOTS.filter(s => /^agua/.test(s.id)).length === 2 && SLOTS.find(s => s.id === 'almoco').t === 745 && !DONE.includes('agua1')), 'só as refeições que ele costuma fazer e dois avisos de água');
  await $e(() => { data[todayK()] = {water: 1800, items: [{id: 'q', n: 'Frango', g: 100, k: 500, p: 60, meal: 'almoco', t: Date.now()}]}; render(); });
  ok(await $e(() => DONE.includes('agua1') && DONE.includes('almoco') && /Cabem 1.500 kcal e faltam 90 g/.test(SLOTS.find(s => s.id === 'janta').hoje) && SLOTS.find(s => s.id === 'janta').dia === todayK()), 'água em dia não avisa, e o jantar diz o que falta');
  ok(await $e(() => { for (const t of TABS) show(t[0]); return !/NaN|undefined|\[object/.test(document.body.innerText); }), 'sem textos quebrados');
  ok(!errors.length, 'sem erros de página ' + errors.slice(0, 3).join('\n')); await b.close(); process.exit(fails ? 1 : 0);
})();
