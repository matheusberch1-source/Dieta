// Testes da versão 22: node tests/mais.js (depois de python3 -I build.py)
const {chromium} = require('playwright'), path = require('path');
let fails = 0;
const ok = (cond, name) => { console.log((cond ? 'ok    ' : 'FALHA ') + name); if (!cond) fails++; };
(async () => {
  const b = await chromium.launch(), p = await b.newPage(), errors = [];
  p.on('pageerror', e => errors.push(e.stack));
  let online = false, sentTo = [];
  await p.route(/^https:/, r => { const u = r.request().url(); sentTo.push(u);
    const json = o => r.fulfill({status: 200, contentType: 'application/json', headers: {'access-control-allow-origin': '*'}, body: JSON.stringify(o)});
    if (u.includes('versao.json')) return json({v: 999});
    if (u.includes('api.open-meteo')) return json({daily: {temperature_2m_max: [33.4]}});
    if (u.includes('generativelanguage') && online) return json({candidates: [{content: {parts: [{text: JSON.stringify([{n: 'Banana', g: 90, k: 88, p: 1}])}]}}]});
    return r.abort(); });
  await p.addInitScript(() => { let st = 'treino'; window.LOCK = 'off';
    window.Android = {speak() {}, update() {}, remindersOn: () => true, reminders() {}, steps() {}, shared: () => '', keepOn() {}, runState: () => '{"on":false}', runStart() {}, creatine: () => '{"on":false,"h":9,"m":0,"taken":false}', booted() {},
      canRollback: () => false, secretGet: () => 'k', secretSet: () => true, backupState: () => '{"on":false}', backupWrite() {}, mascot() {}, rest(s) { window.REST = s; }, say(t) { window.SAID = t; }, listen() {}, healthState: () => 'velho', panel(j) { window.PANEL = JSON.parse(j); },
      slots(j) { window.SLOTS = JSON.parse(j); }, slotsDone() {}, notifyAsk() {}, workout() {}, ghost() {}, pending: () => '{}', bars(c) { window.BARS = c; }, lockState: () => window.LOCK, lockSet(v) { window.LOCK = v ? 'on' : 'off'; }, start() { const s = st; st = ''; return s; }}; });
  await p.addInitScript(()=>{try{[localStorage.setItem('zeca_onboard_v66','1'),localStorage.setItem('caramelo_v75','1')]}catch{}});await p.goto('file://' + path.join(__dirname, '..', 'app.html')); await p.waitForTimeout(900);
  ok(await p.evaluate(() => !$('v-treino').hidden && sub === 'musc'), 'atalho do ícone abre o treino');
  ok(await p.evaluate(() => !!$('t-meta').querySelector('.dot') && $('upd').textContent.includes('999') && $('update').textContent === 'Atualizar'), 'bolinha avisa versão nova');
  const r = await p.evaluate(async () => {
    const o = {}, wait = n => new Promise(r => setTimeout(r, n)), at = dayAt, food = (k, pr, meal, n = 'Pizza de queijo', t) => ({n, g: 100, k, p: pr, c: 0, l: 0, meal, ...(t ? {t} : {})});
    const clean = () => { for (const k of Object.keys(data)) delete data[k]; data.metas = {k: 2000, p: 150, w: 2500}; data.extra = {fase: 3, medals: Object.fromEntries(MEDALS.map(m => [m[0], 'x']))}; $('party')?.remove(); };
    clean(); render(); show('hoje');
    // animações: todas desenham em vários instantes, e nada se mexe sozinho além da respiração
    const box = document.createElement('div'); document.body.append(box); const q = new Puppet(box, 'macaco'); q.on = false; box.append(q.root); let bad = [];
    for (const z of ZECA) for (const u of [0, .25, .5, .75, .99]) { try { zecaStill(q, z, u); if (q.root.innerHTML.includes('NaN') || q.root.innerHTML.includes('undefined')) bad.push(z.id); } catch (e) { bad.push(z.id + e.message); } }
    o.anims = new Set(ZECA.map(z => z.id)).size; o.bad = [...new Set(bad)].join();
    q.now = null; q.nextIdle = 1e12; let spin = 0; for (let t = 0; t < 60000; t += 100) { q.draw(q.t0 + t); spin = Math.max(spin, Math.abs(q.sp.x.v), Math.abs(q.sp.y.v)); } o.still = spin === 0;
    o.idle = zGroup('parado').every(z => !z.r && !z.c && !z.lottie && !z.y); box.remove();
    // voz
    o.voice = ['dez com quarenta quilos', '10 com 40 kg', 'quarenta quilos dez repetições', '40 x 10', 'doze repetições com vinte e dois e meio', 'cento e vinte quilos oito vezes', 'oito', '22,5 kg 12 reps', 'pronto', 'bom dia', 'trinta e cinco por quinze', 'dez com vinte quilos e meio'].map(t => { const s = parseSet(t); return s ? `${s.kg ?? '-'}/${s.reps ?? '-'}` : 'x'; }).join(' ');
    startSession('T', [['Leg_Press', 10]]); voiceSet('doze com cem quilos'); const s1 = session().ex[0].sets; o.mark = s1[0].ok && s1[0].kg === 100 && s1[0].reps === 12 && !s1[1].ok && window.REST === restFor(session().ex[0], s1[0]) && window.REST === 105;
    // resumo e meta de carga
    data.treino = {plans: [], runs: [], logs: [28, 21, 14, 7].map((n, i) => ({d: at(-n), name: 'T', min: 50, ex: [{id: 'Leg_Press', sets: [{kg: 80 + i * 2, reps: 10}]}]}))};
    show('treino'); finishSession(); { const f = $('fimT_').textContent; o.sum = f.includes('1.200') && f.includes('40% a mais') && !!$('fimT_').querySelector('.compT'); o.sumT = f; closeLayer($('fimT_')); } await wait(50);
    data.treino.logs.pop(); o.goal = loadForecast('Leg_Press', 90).includes('2,0 kg por semana') && loadForecast('Leg_Press', 85).includes('já chegou'); o.few = loadForecast('Butterfly', 85).includes('tenho 0');
    // corrida: melhores trechos e zonas
    data.treino.runs = [{d: at(-9), tipo: 'Rua', m: 5200, ms: 1900000, splits: [400000, 360000, 330000, 340000, 390000]}, {d: at(-3), tipo: 'Esteira', m: 1000, ms: 350000}];
    o.run = [runBest(1).ms, runBest(3).ms, runBest(5).ms, runBest(1).est].join(); const z = zones(data.treino.runs[0]); o.zone = Math.abs(z.reduce((a, b) => a + b, 0) - 5200) < 1 && z[2] >= 2000;
    let t = {kmh: 12, incl: 0, ms: 0, m: 0, kcal: 0, at: Date.now() - 660000, paused: false, int: null}; t = treadTick(t); o.tread = t.splits.length === 2 && Math.abs(t.splits[0] - 300000) <= 1000;
    // água: treino e calor, sem mexer na meta base nem no passado
    clean(); data[at(-1)] = {water: 2500, train: true, items: []}; data[at(0)] = {train: true, items: []}; data.extra.cidade = {n: 'X', a: 1, o: 2}; render(); await weather(true); await wait(80);
    fillForms(); o.water = [goals().w, goals().wb, goals(at(-1)).w, $('gw').value].join();
    // rotina
    saveXt(x => { x.rotina = true; x.pausa = true; x.cama = '00:15'; }); o.slots = SLOTS.find(s => s.id === 'dormir').t === 1410 && SLOTS.filter(s => s.id === 'pausa').length === 10 && SLOTS.length <= 40;
    // baú e jogo só uma vez por dia
    clean(); data[at(0)] = {items: [food(300, 20, 'cafe')]}; render(); $('party')?.remove(); const b0 = xt().bonus; chest(); const b1 = xt().bonus; chest(); o.chest = b1 > b0 && xt().bonus === b1 && !$('streak').querySelector('.chest');
    // datas
    o.easter = [2026, 2027, 2030].map(y => iso(easter(y))).join(); saveXt(x => { x.evoD0 = '2020-01-03'; }); o.fest = ['2026-12-24', '2027-02-09', '2027-06-24', '2026-10-31', '2027-01-01', '2026-08-10'].map(k => party_(k)?.id || '-').join();
    // dias difíceis: toda sexta passa, no jantar
    clean(); for (let n = 1; n <= 56; n++) { const f = new Date(at(-n) + 'T12:00:00').getDay() === 5; data[at(-n)] = {items: [food(700, 50, 'almoco'), food(f ? 2000 : 400, 40, 'janta')]}; } const h = hardDays(); o.hard = h.worst.i === 5 && h.worst.n === 8 && h.worst.over === 8 && h.meal[0] === 'janta';
    // fome
    saveXt(x => { x.fome = []; }); show('hoje'); $('hungry').querySelectorAll('button')[1].click(); o.hungry = xt().fome.length === 1 && xt().fome[0].v === 'vontade'; $('hungry').querySelectorAll('button')[1].click(); o.unhungry = xt().fome.length === 0;
    // liga
    const l = league(); o.league = l.length >= 1 && l.filter(x => x.now).length === 1 && l.every((x, i) => !i || l[i - 1].pts >= x.pts);
    // perguntas
    clean(); data['2026-11-03'] = {items: [food(800, 40, 'janta')]}; data['2026-11-10'] = {items: [food(600, 60, 'janta')], water: 2000}; data['2026-10-01'] = {items: [food(999, 99, 'janta')]};
    o.ask = answer(parseAsk('Quanto comi de proteína em novembro de 2026?')); o.ask2 = answer(parseAsk('quantas vezes comi pizza em novembro de 2026?')); o.ask3 = answer({q: 'agua', de: '2026-11-01', ate: '2026-11-30'}); o.ask4 = answer({q: '__proto__'}); o.ask5 = parseAsk('qual o sentido da vida');
    // temas, trava e apresentação
    pref('claro', '0'); pref('tema', 'oceano'); theme(); o.theme = BARS === '#06141f' && getComputedStyle(document.documentElement).getPropertyValue('--brand').trim() === '#4fd1ff'; pref('claro', '1'); theme(); o.theme &&= document.documentElement.dataset.theme === 'light' && !document.documentElement.dataset.tema; pref('claro', '0'); pref('tema', 'selva'); theme();
    lookCard($('lookBox')); [...$('lookBox').querySelectorAll('button')].find(x => x.textContent.includes('Trancar')).click(); o.lock = LOCK === 'on';
    tour(); for (let i = 0; i < 9 && $('tour'); i++) [...$('tour').querySelectorAll('button')].at(-1).click(); o.tour = !$('tour') && pref('tour') === '1';
    breathe(1); for (let i = 0; i < 40 && !$('zen').textContent.includes('Inspire'); i++) await wait(100); o.breathe = $('zen').textContent.includes('Inspire'); $('zen').querySelector('button').click(); o.breatheEnd = !$('zen');
    o.game = typeof game === 'undefined' && typeof gamesBox === 'undefined' && !ZECA.some(z => /banho|brincar/.test(z.group));
    clean(); render(); show('hoje'); return o;
  });
  ok(r.anims > 100 && !r.bad, r.anims + ' animações diferentes desenham sem erro ' + r.bad);
  ok(r.still && r.idle, 'parado ele não gira nem sai do lugar');
  ok(r.voice === '40/10 40/10 40/10 40/10 22.5/12 120/8 -/8 22.5/12 -/- x 35/15 20.5/10', 'entende a série falada: ' + r.voice); ok(r.mark, 'voz marca a série e começa o descanso');
  ok(r.sum, 'resumo do treino compara com o anterior ' + (r.sum ? '' : r.sumT)); ok(r.goal && r.few, 'meta de carga com previsão');
  ok(r.run === '330000,1030000,1820000,false' && r.zone && r.tread, 'recordes e zonas de corrida (' + r.run + ')');
  ok(r.water === '3600,2500,2500,2500', 'água extra só hoje e fora da meta base (' + r.water + ')'); ok(r.slots, 'avisos de dormir e levantar');
  ok(r.chest, 'baú abre uma vez por dia'); ok(r.easter === '2026-04-05,2027-03-28,2030-04-21' && r.fest === 'natal,carnaval,junina,bruxas,ano,-', 'datas especiais (' + r.fest + ')');
  ok(r.hard, 'dias mais difíceis'); ok(r.hungry && r.unhungry, 'fome ou vontade'); ok(r.league, 'liga semanal');
  ok(r.ask.includes('Média de 50 g') && r.ask.includes('Total: 100 g em 2') && r.ask2.startsWith('2 vez') && r.ask3.startsWith('2 litros') && r.ask4.startsWith('Não entendi') && r.ask5 === null, 'perguntas aos dados: ' + r.ask);
  ok(r.theme && r.lock, 'tema e trava'); ok(r.tour, 'tour termina'); ok(r.breathe && r.breatheEnd, 'respiração guiada'); ok(r.game, 'os jogos saíram');
  // sem internet, o que o app não conhece vai para a fila; quando volta, pede confirmação e entra no dia certo
  await p.evaluate(() => understand('um xyzabc')); await p.waitForTimeout(300);
  ok(await p.evaluate(async () => (await waiting()).length === 1 && !$('queueBox').hidden && day(todayK()).items.length === 0), 'sem internet a fala fica na fila');
  await p.evaluate(async () => { const q = (await waiting())[0]; q.day = dayAt(-1); q.meal = 'almoco'; await store('readwrite', s => s.put(q)); });
  online = true; await p.evaluate(() => drain(true)); await p.waitForSelector('dialog [data-g]', { state: 'attached' }); await p.click('dialog .primary'); await p.waitForTimeout(400);
  ok(await p.evaluate(async () => day(dayAt(-1)).items[0]?.n === 'Banana' && day(todayK()).items.length === 0 && (await waiting()).length === 0), 'com internet, entra no dia em que foi dito');
  // reação ao comer e volta a ficar parado
  await p.evaluate(() => { data[todayK()] = {items: [{n: 'x', k: 1, p: 1, meal: 'cafe'}]}; pref('festa', todayK()); render(); addItems([{n: 'Pizza', g: 100, k: 200, p: 9}]); });
  ok(await p.waitForFunction(() => [...ZECA_DUO.palcos].some(q => q.cv.closest('#streak .spot') && q.st.act === 'comer'), null, { timeout: 8000, polling: 60 }).then(() => true, () => false), 'ao registrar pizza ele come');
  await p.waitForFunction(() => !eating); ok(await p.waitForFunction(() => !eating && [...ZECA_DUO.palcos].every(q => !q.cv.closest('#streak .spot') || q.st.act !== 'comer'), null, { timeout: 9000, polling: 60 }).then(() => true, () => false), 'depois volta a só respirar');
  ok(!sentTo.some(u => !/versao\.json|open-meteo|generativelanguage|matheusberch1-source\/Dieta\/main\/offline\/(leitor|fotos)\.bin/.test(u)), 'não fala com nenhum outro servidor'); ok(errors.length === 0, 'sem erros de JavaScript ' + errors.join(' | '));
  await b.close(); process.exit(fails ? 1 : 0);
})();
